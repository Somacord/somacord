import { requireUser } from "@/lib/auth";
import { MAX_NOTE, displayName, formatTime, visibleActivity } from "@/lib/activities";
import { copy } from "@/lib/copy";
import { answerRequest, askToJoin } from "../../actions";
import { TellFriend } from "./tell-friend";

const shell = "mx-auto flex w-full max-w-md flex-1 flex-col gap-4 px-4 py-8";
const primary = "min-h-14 w-full rounded-xl bg-blue-strong text-lg font-semibold text-white";

export default async function ActivityPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;
  const activity = await visibleActivity(id, user.id);
  if (!activity) {
    return <main className={shell}><p>{copy.states.activityEnded}</p></main>;
  }

  const mine = activity.userId === user.id;
  const request = activity.requests.find((r) => r.requesterId === user.id);
  const approved = activity.requests.find((r) => r.status === "approved");
  const filled = Boolean(approved);
  const place = [activity.venue.name, activity.venue.neighborhood].filter(Boolean).join(" · ");
  // Offered only to the two people meeting, once approved.
  const meeting = mine ? approved && displayName(approved.requester.name) : request?.status === "approved" && displayName(activity.user.name);
  const status = { pending: copy.activity.pending, approved: copy.approval.approved, declined: copy.activity.declined };

  return (
    <main className={shell}>
      <h1 className="text-3xl font-bold">{activity.title}</h1>
      <p className="text-muted">{mine ? copy.activity.yours : displayName(activity.user.name)} · {formatTime(activity.startsAt)}</p>
      {activity.note && <p className="break-words">{activity.note}</p>}
      <p>{place}</p>
      <p className="text-muted">{copy.activity.publicPlace}</p>
      {meeting && (
        <TellFriend text={copy.activity.shareText({ title: activity.title, place, time: formatTime(activity.startsAt), who: meeting })} />
      )}

      {mine ? (
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold">{copy.activity.requests}</h2>
          {activity.requests.length === 0 && <p className="text-muted">{copy.activity.noRequests}</p>}
          {activity.requests.map((r) => (
            <div key={r.id} className="rounded-2xl bg-surface p-5">
              <p className="font-semibold">{displayName(r.requester.name)}</p>
              {r.note && <p className="break-words text-muted">{r.note}</p>}
              {r.status === "pending" && !filled ? (
                <div className="mt-3 flex gap-2">
                  <form action={answerRequest.bind(null, activity.id, r.id, "approved")} className="flex-1">
                    <button type="submit" className={primary}>{copy.activity.approve}</button>
                  </form>
                  <form action={answerRequest.bind(null, activity.id, r.id, "declined")} className="flex-1">
                    <button type="submit" className="min-h-14 w-full rounded-xl border border-slate/40 font-semibold">{copy.activity.decline}</button>
                  </form>
                </div>
              ) : (
                <p className="mt-2 text-muted">{status[r.status as keyof typeof status]}</p>
              )}
            </div>
          ))}
        </section>
      ) : request ? (
        <p role="status">
          {request.status === "approved" ? copy.approval.approved : request.status === "declined" ? copy.states.requestDeclined : copy.states.requestPending}
        </p>
      ) : filled ? (
        <p>{copy.states.activityEnded}</p>
      ) : (
        <form action={askToJoin.bind(null, activity.id)} className="flex flex-col gap-3">
          <label htmlFor="note" className="font-semibold">{copy.activity.notePrompt}</label>
          <input id="note" name="note" maxLength={MAX_NOTE} className="min-h-12 rounded-xl border border-slate/40 bg-surface px-4" />
          <p className="text-muted">{copy.activity.helper}</p>
          <button type="submit" className={primary}>{copy.activity.primaryAction}</button>
        </form>
      )}
    </main>
  );
}
