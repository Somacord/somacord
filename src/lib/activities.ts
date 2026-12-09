import { prisma } from "@/lib/db";
import { copy } from "@/lib/copy";
import { formatApproxDistance } from "@/lib/distance";
import { openSignup } from "@/lib/allowlist";

// Server-only queries. Nothing returned here may include coordinates or email addresses.

/** Provisional (blueprint §11 is undecided): an activity lasts one hour from its start. */
export const ACTIVITY_MINUTES = 60;
export const MAX_ACTIVITY_NOTE = 80;
export const MAX_NOTE = 140;

export type Coords = { latitude: number; longitude: number };

/** First name only; never fall back to the email address. */
export function displayName(name: string | null): string {
  return name?.trim().split(/\s+/)[0] || copy.activity.someone;
}

export function formatTime(date: Date): string {
  // The launch area is in Mountain Time. The server runs in UTC, so the zone must be explicit.
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Denver",
    weekday: "short",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

/** No activity may start from 11 PM up to 6 AM, Mountain Time. */
export function inQuietHours(date: Date): boolean {
  const hour = Number(
    new Intl.DateTimeFormat("en-US", { timeZone: "America/Denver", hour: "numeric", hourCycle: "h23" }).format(date),
  );
  return hour >= 23 || hour < 6;
}

/** "Tue 7:00 PM – 8:00 PM" */
export function formatWindow(startsAt: Date, endsAt: Date): string {
  const end = new Intl.DateTimeFormat("en-US", { timeZone: "America/Denver", hour: "numeric", minute: "2-digit" });
  return `${formatTime(startsAt)} – ${end.format(endsAt)}`;
}

export function metersBetween(a: Coords, b: Coords): number {
  const rad = (d: number) => (d * Math.PI) / 180;
  const h =
    Math.sin(rad(b.latitude - a.latitude) / 2) ** 2 +
    Math.cos(rad(a.latitude)) * Math.cos(rad(b.latitude)) * Math.sin(rad(b.longitude - a.longitude) / 2) ** 2;
  return 2 * 6_371_000 * Math.asin(Math.sqrt(h));
}

/** Ids of everyone this person blocked or was blocked by. Blocks hide both directions. */
export async function blockedIds(userId: string): Promise<string[]> {
  const rows = await prisma.block.findMany({
    where: { OR: [{ blockerId: userId }, { blockedId: userId }] },
    select: { blockerId: true, blockedId: true },
  });
  return rows.map((r) => (r.blockerId === userId ? r.blockedId : r.blockerId));
}

export async function flaggedVenueIds(): Promise<string[]> {
  const rows = await prisma.venueFlag.findMany({ select: { venueId: true } });
  return rows.map((r) => r.venueId);
}

/** An activity this viewer is allowed to see, or null. Ended activities stay hidden. */
export async function visibleActivity(id: string, viewerId: string) {
  const [blocked, flagged] = await Promise.all([blockedIds(viewerId), flaggedVenueIds()]);
  const activity = await prisma.activity.findFirst({
    where: { id, endsAt: { gt: new Date() }, userId: { notIn: blocked }, venueId: { notIn: flagged }, user: { suspendedAt: null } },
    include: {
      venue: { select: { name: true, neighborhood: true } },
      user: { select: { name: true, email: true, bio: true, image: true } },
      requests: {
        where: { requesterId: { notIn: blocked } },
        orderBy: { createdAt: "asc" },
        include: { requester: { select: { name: true, bio: true, image: true } } },
      },
    },
  });
  if (!activity) return null;
  // Someone removed from the invite list disappears from view.
  const invited = await prisma.allowedEmail.findUnique({ where: { email: activity.user.email.toLowerCase() } });
  return openSignup() || invited ? activity : null;
}

export type Card = {
  id: string;
  title: string;
  note: string | null;
  group: boolean;
  spots: number;
  who: string;
  photo: string | null;
  venue: string;
  neighborhood: string | null;
  time: string;
  distance: string | null;
};

export async function nearbyCards(viewerId: string, from: Coords | null): Promise<Card[]> {
  const [blocked, flagged, allowed] = await Promise.all([
    blockedIds(viewerId),
    flaggedVenueIds(),
    prisma.allowedEmail.findMany({ select: { email: true } }),
  ]);
  const rows = await prisma.activity.findMany({
    where: {
      endsAt: { gt: new Date() },
      userId: { notIn: [viewerId, ...blocked] },
      venueId: { notIn: flagged },
      user: { suspendedAt: null, ...(openSignup() ? {} : { email: { in: allowed.map((a) => a.email), mode: "insensitive" as const } }) },
    },
    include: { venue: true, user: { select: { name: true, image: true } }, requests: { where: { status: "approved" }, select: { id: true } } },
    orderBy: { startsAt: "asc" },
    take: 100,
  });
  return rows
    .filter((row) => row.requests.length < row.capacity)
    .map((row) => ({ row, meters: from ? metersBetween(from, row.venue) : null }))
    .sort((a, b) => (a.meters ?? 0) - (b.meters ?? 0))
    .map(({ row, meters }) => ({
      id: row.id,
      title: row.title,
      note: row.note,
      group: row.capacity > 1,
      spots: row.capacity - row.requests.length,
      who: displayName(row.user.name),
      photo: row.user.image,
      venue: row.venue.name,
      neighborhood: row.venue.neighborhood,
      time: formatWindow(row.startsAt, row.endsAt),
      distance: meters === null ? null : formatApproxDistance(meters),
    }));
}
