import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { blockedIds, displayName, formatTime } from "@/lib/activities";
import { prisma } from "@/lib/db";
import { copy } from "@/lib/copy";
import { CHAT_GRACE_MS } from "@/lib/people";
import { card } from "@/components/ui";

export default async function MessagesPage() {
  const user = await requireUser();
  const blocked = await blockedIds(user.id);
  const now = Date.now();
  const live = { endsAt: { gt: new Date(now) } };
  const mineEitherWay = { OR: [{ requesterId: user.id }, { activity: { userId: user.id } }] };
  const people = { requester: { select: { id: true, name: true } }, activity: { include: { user: { select: { id: true, name: true } } } } };

  const [yours, asked, chats, due] = await Promise.all([
    prisma.activity.findMany({ where: { ...live, userId: user.id }, orderBy: { startsAt: "asc" } }),
    prisma.activity.findMany({
      where: { ...live, userId: { notIn: blocked }, requests: { some: { requesterId: user.id, status: { not: "approved" } } } },
      orderBy: { startsAt: "asc" },
    }),
    prisma.joinRequest.findMany({
      where: { ...mineEitherWay, status: "approved", activity: { endsAt: { gt: new Date(now - CHAT_GRACE_MS) } } },
      include: people,
    }),
    prisma.joinRequest.findMany({
      where: {
        ...mineEitherWay,
        status: "approved",
        activity: { endsAt: { lte: new Date(now), gt: new Date(now - 14 * 24 * 60 * 60_000) } },
        feedback: { none: { userId: user.id } },
      },
      include: people,
    }),
  ]);

  type Meet = (typeof chats)[number];
  const other = (r: Meet) => (r.requesterId === user.id ? r.activity.user : r.requester);
  const meetRows = (list: Meet[], base: string) =>
    list.map((r) => ({ key: r.id, href: `${base}/${r.id}`, title: `${displayName(other(r).name)} · ${r.activity.title}`, time: formatTime(r.activity.startsAt) }));
  const activityRows = (list: typeof yours) =>
    list.map((a) => ({ key: a.id, href: `/activity/${a.id}`, title: a.title, time: formatTime(a.startsAt) }));

  const seen = new Set<string>();
  const chatRows = chats
    .filter((r) => !blocked.includes(other(r).id))
    .filter((r) => !seen.has(r.activityId) && seen.add(r.activityId))
    .map((r) => ({ key: r.activityId, href: `/chat/${r.activityId}`, title: r.activity.title, time: formatTime(r.activity.startsAt) }));

  const sections = [
    { title: copy.messages.checkins, rows: meetRows(due, "/checkin") },
    { title: copy.messages.open, rows: chatRows },
    { title: copy.messages.yours, rows: activityRows(yours) },
    { title: copy.messages.asked, rows: activityRows(asked) },
  ].filter((s) => s.rows.length > 0);

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-4 py-8">
      <h1 className="text-3xl font-bold">{copy.messages.title}</h1>
      {sections.length === 0 && <p className="text-muted">{copy.messages.empty}</p>}
      {sections.map((section) => (
        <section key={section.title} className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold">{section.title}</h2>
          {section.rows.map((row) => (
            <Link key={row.key} href={row.href} className={card}>
              <p className="font-semibold">{row.title}</p>
              <p className="text-muted">{row.time}</p>
            </Link>
          ))}
        </section>
      ))}
    </main>
  );
}
