import { requireUser } from "@/lib/auth";
import { displayName } from "@/lib/activities";
import { copy } from "@/lib/copy";
import { prisma } from "@/lib/db";
import { meetup } from "@/lib/people";
import { ReportBlock } from "@/components/report-block";
import { card, secondaryButton } from "@/components/ui";
import { answerCheckin } from "../../people-actions";

const shell = "mx-auto flex w-full max-w-md flex-1 flex-col gap-4 px-4 py-8";

export default async function CheckinPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;
  const found = await meetup(id, user.id);
  if (!found?.ended) return <main className={shell}><p>{copy.states.activityEnded}</p></main>;

  const answer = await prisma.feedback.findUnique({ where: { requestId_userId: { requestId: id, userId: user.id } } });
  const options = [
    ["safe", copy.safety.safe],
    ["no_show", copy.safety.noShow],
    ["unsafe", copy.safety.unsafe],
  ] as const;

  return (
    <main className={shell}>
      <div className={`flex flex-col gap-3 ${card}`}>
        <p className="font-semibold">{displayName(found.other.name)} · {found.request.activity.venue.name}</p>
        <h1 className="text-xl font-bold">{copy.safety.question}</h1>
        <p className="text-sm text-muted">{copy.safety.private}</p>
        {answer ? (
          <p role="status">{copy.safety.thanks}</p>
        ) : (
          options.map(([value, label]) => (
            <form key={value} action={answerCheckin.bind(null, id, value)}>
              <button type="submit" className={secondaryButton}>{label}</button>
            </form>
          ))
        )}
      </div>
      <ReportBlock targetId={found.other.id} open={Boolean(answer && answer.outcome !== "safe")} />
    </main>
  );
}
