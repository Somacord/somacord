import { prisma } from "@/lib/db";
import { blockedIds } from "@/lib/activities";

export const MAX_BIO = 100;
export const MAX_MESSAGE = 300;
/** Chat closes this long after the activity ends. */
export const CHAT_GRACE_MS = 60 * 60_000;

export async function profileComplete(userId: string): Promise<boolean> {
  const u = await prisma.user.findUnique({ where: { id: userId }, select: { name: true, bio: true, adultConfirmedAt: true } });
  return Boolean(u?.name && u.bio && u.adultConfirmedAt);
}

/** An approved meetup this person is part of, or null. */
export async function meetup(requestId: string, userId: string) {
  const request = await prisma.joinRequest.findFirst({
    where: { id: requestId, status: "approved", OR: [{ requesterId: userId }, { activity: { userId } }] },
    include: {
      requester: { select: { id: true, name: true } },
      activity: { include: { venue: { select: { name: true } }, user: { select: { id: true, name: true } } } },
    },
  });
  if (!request) return null;
  const other = request.requesterId === userId ? request.activity.user : request.requester;
  const blocked = (await blockedIds(userId)).includes(other.id);
  const now = Date.now();
  const ends = request.activity.endsAt.getTime();
  return { request, other, blocked, chatOpen: !blocked && now < ends + CHAT_GRACE_MS, ended: now >= ends };
}

/** Report and block are only for people you have actually come across. */
export async function canActOn(userId: string, targetId: string): Promise<boolean> {
  if (userId === targetId) return false;
  const [request, listing] = await Promise.all([
    prisma.joinRequest.findFirst({
      where: {
        OR: [
          { requesterId: userId, activity: { userId: targetId } },
          { requesterId: targetId, activity: { userId } },
        ],
      },
      select: { id: true },
    }),
    prisma.activity.findFirst({ where: { userId: targetId, endsAt: { gt: new Date() } }, select: { id: true } }),
  ]);
  return Boolean(request || listing);
}

const NO_SHOW_LIMIT = 3;
const WINDOW_MS = 30 * 24 * 60 * 60_000;

/** Three different people reporting a no-show within 30 days pauses sharing and joining. */
export async function canUsePass(userId: string): Promise<boolean> {
  const rows = await prisma.feedback.findMany({
    where: {
      outcome: "no_show",
      createdAt: { gt: new Date(Date.now() - WINDOW_MS) },
      userId: { not: userId },
      request: { OR: [{ requesterId: userId }, { activity: { userId } }] },
    },
    select: { userId: true },
  });
  return new Set(rows.map((r) => r.userId)).size < NO_SHOW_LIMIT;
}

/** A meetup of one or more approved people around one activity. Everyone approved shares one chat. */
export async function groupMeetup(activityId: string, userId: string) {
  const activity = await prisma.activity.findUnique({
    where: { id: activityId },
    include: {
      venue: { select: { name: true } },
      user: { select: { id: true, name: true } },
      requests: { where: { status: "approved" }, include: { requester: { select: { id: true, name: true } } } },
    },
  });
  if (!activity || activity.requests.length === 0) return null;
  if (activity.userId !== userId && !activity.requests.some((r) => r.requesterId === userId)) return null;
  const others = [activity.user, ...activity.requests.map((r) => r.requester)].filter((p) => p.id !== userId);
  const blockedList = await blockedIds(userId);
  // A block with anyone at the table closes the chat for the person who is blocked or blocking.
  const blocked = others.some((p) => blockedList.includes(p.id));
  const now = Date.now();
  const ends = activity.endsAt.getTime();
  return { activity, others, blocked, chatOpen: !blocked && now < ends + CHAT_GRACE_MS, ended: now >= ends };
}
