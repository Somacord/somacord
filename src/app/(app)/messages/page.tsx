import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { blockedIds, formatTime } from "@/lib/activities";
import { prisma } from "@/lib/db";
import { copy } from "@/lib/copy";
import { card } from "@/components/ui";

// Until chat is built, this lists current activities so people can find requests and answers.
export default async function MessagesPage() {
  const user = await requireUser();
  const blocked = await blockedIds(user.id);
  const live = { endsAt: { gt: new Date() } };
  const [yours, asked] = await Promise.all([
    prisma.activity.findMany({ where: { ...live, userId: user.id }, orderBy: { startsAt: "asc" } }),
    prisma.activity.findMany({
      where: { ...live, userId: { notIn: blocked }, requests: { some: { requesterId: user.id } } },
      orderBy: { startsAt: "asc" },
    }),
  ]);
  const sections = [
    { title: copy.messages.yours, rows: yours },
    { title: copy.messages.asked, rows: asked },
  ].filter((s) => s.rows.length > 0);

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-4 py-8">
      <h1 className="text-3xl font-bold">{copy.messages.title}</h1>
      {sections.length === 0 && <p className="text-muted">{copy.messages.empty}</p>}
      {sections.map((section) => (
        <section key={section.title} className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold">{section.title}</h2>
          {section.rows.map((a) => (
            <Link key={a.id} href={`/activity/${a.id}`} className={card}>
              <p className="font-semibold">{a.title}</p>
              <p className="text-muted">{formatTime(a.startsAt)}</p>
            </Link>
          ))}
        </section>
      ))}
      {sections.length > 0 && <p className="text-muted">{copy.messages.chatSoon}</p>}
    </main>
  );
}
