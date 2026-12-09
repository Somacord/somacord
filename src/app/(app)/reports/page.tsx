import { formatTime } from "@/lib/activities";
import { requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/db";
import { copy } from "@/lib/copy";
import { card, secondaryButton } from "@/components/ui";
import { closeReport, removeAccess, restoreAccess } from "./actions";

export default async function ReportsPage() {
  await requireAdmin();
  const person = { select: { id: true, name: true, email: true, suspendedAt: true } };
  const [reports, concerns] = await Promise.all([
    prisma.report.findMany({
      include: { reporter: person, reported: person },
      orderBy: [{ status: "desc" }, { createdAt: "desc" }],
      take: 100,
    }),
    prisma.feedback.findMany({
      where: { outcome: { not: "safe" } },
      include: { user: person, request: { include: { requester: person, activity: { include: { user: person } } } } },
      orderBy: { createdAt: "desc" },
      take: 50,
    }),
  ]);

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-4 px-4 py-8">
      <h1 className="text-3xl font-bold">{copy.reports.title}</h1>
      {reports.length === 0 && <p className="text-muted">{copy.reports.none}</p>}
      {reports.map((r) => (
        <article key={r.id} className={`flex flex-col gap-2 break-words ${card}`}>
          <p className="font-bold">{r.reason} · {r.status}</p>
          <p className="text-sm text-muted">{formatTime(r.createdAt)}</p>
          <p className="text-sm">{copy.reports.about}: {r.reported.name} ({r.reported.email})</p>
          <p className="text-sm">{copy.reports.from}: {r.reporter.name} ({r.reporter.email})</p>
          {r.details && <p>{r.details}</p>}
          {r.reported.suspendedAt && (
            <form action={restoreAccess.bind(null, r.reportedId)}>
              <button type="submit" className={secondaryButton}>{copy.reports.restore}</button>
            </form>
          )}
          <form action={removeAccess.bind(null, r.reportedId)}>
            <button type="submit" className={`${secondaryButton} text-error`}>{copy.reports.remove}</button>
          </form>
          {r.status !== "closed" && (
            <form action={closeReport.bind(null, r.id)}>
              <button type="submit" className={secondaryButton}>{copy.reports.close}</button>
            </form>
          )}
        </article>
      ))}
      <h2 className="text-xl font-semibold">{copy.reports.checkins}</h2>
      {concerns.length === 0 && <p className="text-muted">{copy.reports.none}</p>}
      {concerns.map((f) => {
        const about = f.userId === f.request.requesterId ? f.request.activity.user : f.request.requester;
        return (
          <article key={f.id} className={`break-words text-sm ${card}`}>
            <p className="font-bold">{f.outcome === "no_show" ? copy.safety.noShow : copy.safety.unsafe}</p>
            <p>{copy.reports.about}: {about.name} ({about.email})</p>
            <p>{copy.reports.from}: {f.user.name} ({f.user.email})</p>
          </article>
        );
      })}
    </main>
  );
}
