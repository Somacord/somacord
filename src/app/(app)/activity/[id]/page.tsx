import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { ReportBlock } from "@/components/report-block";
import { MAX_NOTE, displayName, formatTime, formatWindow, visibleActivity } from "@/lib/activities";
import { copy } from "@/lib/copy";
import { answerRequest, askToJoin } from "../../actions";
import { Avatar, Tag, card, input, primaryButton as primary, secondaryButton } from "@/components/ui";
import { TellFriend } from "./tell-friend";

const shell = "mx-auto flex w-full max-w-md flex-1 flex-col gap-4 px-4 py-8";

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
      <div className={`flex flex-col gap-3 ${card}`}>
        <div><Tag>{copy.activity.publicPlace}</Tag></div>
        <h1 className="text-2xl font-bold">{activity.title}</h1>
        <p className="font-semibold">{formatWindow(activity.startsAt, activity.endsAt)}</p>
        <p className="text-muted">{place}</p>
        {activity.note && <p className="break-words rounded-xl bg-cream px-3 py-2">{activity.note}</p>}
        <p className="flex items-center gap-2 border-t border-border pt-3 font-semibold">
          <Avatar name={displayName(activity.user.name)} image={activity.user.image} />
          {mine ? copy.activity.yours : displayName(activity.user.name)}
        </p>
        {!mine && activity.user.bio && <p className="break-words text-muted">{activity.user.bio}</p>}
      </div>
      {approved && (mine || approved.requesterId === user.id) && (
        <Link href={`/chat/${approved.id}`} className={`${primary} flex items-center justify-center`}>
          {copy.messages.openChat}
        </Link>
      )}
      {meeting && (
        <TellFriend text={copy.activity.shareText({ title: activity.title, place, time: formatTime(activity.startsAt), who: meeting })} />
      )}

      {mine ? (
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold">{copy.activity.requests}</h2>
          {activity.requests.length === 0 && <p className="text-muted">{copy.activity.noRequests}</p>}
          {activity.requests.map((r) => (
            <div key={r.id} className={card}>
              <p className="flex items-center gap-2 font-semibold">
                <Avatar name={displayName(r.requester.name)} image={r.requester.image} />
                {displayName(r.requester.name)}
              </p>
              {r.requester.bio && <p className="mt-2 break-words text-sm">{r.requester.bio}</p>}
              {r.note && <p className="break-words text-muted">{r.note}</p>}
              {r.status === "pending" && !filled ? (
                <div className="mt-3 flex gap-2">
                  <form action={answerRequest.bind(null, activity.id, r.id, "approved")} className="flex-1">
                    <button type="submit" className={primary}>{copy.activity.approve}</button>
                  </form>
                  <form action={answerRequest.bind(null, activity.id, r.id, "declined")} className="flex-1">
                    <button type="submit" className={secondaryButton}>{copy.activity.decline}</button>
                  </form>
                </div>
              ) : (
                <p className="mt-2 text-muted">{status[r.status as keyof typeof status]}</p>
              )}
              <div className="mt-3">
                <ReportBlock targetId={r.requesterId} />
              </div>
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
          <input id="note" name="note" maxLength={MAX_NOTE} className={input} />
          <p className="text-muted">{copy.activity.helper}</p>
          <button type="submit" className={primary}>{copy.activity.primaryAction}</button>
        </form>
      )}
      {!mine && <ReportBlock targetId={activity.userId} />}
    </main>
  );
}
