"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { canUsePass, profileComplete } from "@/lib/people";
import { copy } from "@/lib/copy";
import {
  ACTIVITY_MINUTES,
  MAX_NOTE,
  MAX_ACTIVITY_NOTE,
  flaggedVenueIds,
  inQuietHours,
  nearbyCards,
  visibleActivity,
  type Coords,
} from "@/lib/activities";

// Every action re-checks the signed-in user: actions can be called directly, not only from our screens.

/** The viewer's location is used to sort and label results, then discarded. It is never stored. */
export async function loadNearby(from: Coords) {
  const user = await requireUser();
  const valid =
    Number.isFinite(from?.latitude) && Number.isFinite(from?.longitude) &&
    Math.abs(from.latitude) <= 90 && Math.abs(from.longitude) <= 180;
  return nearbyCards(user.id, valid ? from : null);
}

export async function searchVenues(query: string) {
  await requireUser();
  const q = String(query).trim().slice(0, 60);
  if (q.length < 2) return [];
  return prisma.venue.findMany({
    where: { name: { contains: q, mode: "insensitive" }, id: { notIn: await flaggedVenueIds() } },
    select: { id: true, name: true, neighborhood: true },
    orderBy: { name: "asc" },
    take: 20,
  });
}

export async function shareActivity(input: { title: string; note: string; venueId: string; inMinutes: number; group: boolean }) {
  const user = await requireUser();
  if (!(await profileComplete(user.id))) redirect("/profile");
  if (!(await canUsePass(user.id))) redirect("/profile?status=paused");
  const title = String(input.title);
  const note = String(input.note ?? "").trim().slice(0, MAX_ACTIVITY_NOTE) || null;
  const venueId = String(input.venueId);
  const tags: readonly string[] = copy.share.tags;
  if (!tags.includes(title) || ![0, 30, 60].includes(input.inMinutes)) return { ok: false as const, quiet: false };
  const venue = await prisma.venue.findUnique({ where: { id: venueId }, select: { id: true } });
  if (!venue || (await flaggedVenueIds()).includes(venueId)) return { ok: false as const, quiet: false };

  const startsAt = new Date(Date.now() + input.inMinutes * 60_000);
  if (inQuietHours(startsAt)) return { ok: false as const, quiet: true };
  const endsAt = new Date(startsAt.getTime() + ACTIVITY_MINUTES * 60_000);
  const activity = await prisma.activity.create({ data: { userId: user.id, venueId, title, note, startsAt, endsAt, capacity: input.group === true ? 3 : 1 } });
  revalidatePath("/");
  redirect(`/activity/${activity.id}`);
}

export async function askToJoin(activityId: string, form: FormData) {
  const user = await requireUser();
  if (!(await profileComplete(user.id))) redirect("/profile");
  if (!(await canUsePass(user.id))) redirect("/profile?status=paused");
  const activity = await visibleActivity(activityId, user.id);
  if (activity && activity.userId !== user.id && activity.requests.filter((r) => r.status === "approved").length < activity.capacity) {
    const note = String(form.get("note") ?? "").trim().slice(0, MAX_NOTE) || null;
    // Asking twice changes nothing, so a declined request cannot be re-sent.
    await prisma.joinRequest.createMany({
      data: [{ activityId, requesterId: user.id, note }],
      skipDuplicates: true,
    });
  }
  revalidatePath(`/activity/${activityId}`);
}

export async function answerRequest(activityId: string, requestId: string, answer: "approved" | "declined") {
  const user = await requireUser();
  if (answer !== "approved" && answer !== "declined") return;
  const activity = await visibleActivity(activityId, user.id);
  const request = activity?.requests.find((r) => r.id === requestId);
  if (!activity || activity.userId !== user.id || request?.status !== "pending") return;
  // An open table takes up to its capacity; approvals past that are ignored.
  if (answer === "approved" && activity.requests.filter((r) => r.status === "approved").length >= activity.capacity) return;
  await prisma.joinRequest.updateMany({ where: { id: requestId, status: "pending" }, data: { status: answer } });
  revalidatePath(`/activity/${activityId}`);
}
