import { requireUser } from "@/lib/auth";
import { displayName, formatWindow } from "@/lib/activities";
import { copy } from "@/lib/copy";
import { prisma } from "@/lib/db";
import { MAX_MESSAGE, groupMeetup } from "@/lib/people";
import { ReportBlock } from "@/components/report-block";
import { card, input, secondaryButton } from "@/components/ui";
import { sendMessage } from "../../people-actions";
import { ArriveButton } from "./arrive-button";
import { Refresh } from "./refresh";

const shell = "mx-auto flex w-full max-w-md flex-1 flex-col gap-4 px-4 py-8";

export default async function ChatPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;
  const found = await groupMeetup(id, user.id);
  if (!found || found.blocked) return <main className={shell}><p>{copy.states.activityEnded}</p></main>;

  const { activity, others, chatOpen } = found;
  const messages = chatOpen
    ? await prisma.message.findMany({
        where: { activityId: id },
        include: { sender: { select: { name: true } } },
        orderBy: { createdAt: "asc" },
        take: 200,
      })
    : [];
  const send = sendMessage.bind(null, id);

  return (
    <main className={shell}>
      <div className={card}>
        <h1 className="text-xl font-bold">{others.map((p) => displayName(p.name)).join(", ")}</h1>
        <p className="font-semibold">{activity.venue.name}</p>
        <p className="text-muted">{formatWindow(activity.startsAt, activity.endsAt)}</p>
        <p className="mt-2 text-sm text-muted">{copy.approval.chatExpiry}</p>
      </div>
      {chatOpen ? (
        <>
          <Refresh />
          <p className="text-muted">{copy.approval.chatIntro}</p>
          <ul className="flex flex-col gap-2">
            {messages.map((m) => {
              const own = m.senderId === user.id;
              return (
                <li key={m.id} className={`flex max-w-[85%] flex-col ${own ? "items-end self-end" : "self-start"}`}>
                  {!own && others.length > 1 && <span className="text-xs text-muted">{displayName(m.sender.name)}</span>}
                  <span className={`break-words rounded-2xl px-4 py-2 ${own ? "bg-blue-strong text-white" : "bg-surface"}`}>{m.body}</span>
                </li>
              );
            })}
          </ul>
          <ArriveButton activityId={id} />
          <form action={send}>
            <input type="hidden" name="body" value={copy.approval.quickMessage} />
            <button type="submit" className={secondaryButton}>{copy.approval.quickMessage}</button>
          </form>
          <form action={send} className="flex gap-2">
            <input name="body" required maxLength={MAX_MESSAGE} placeholder={copy.messages.placeholder} autoComplete="off" className={input} />
            <button type="submit" className="min-h-12 rounded-full bg-blue-strong px-5 font-semibold text-white">{copy.messages.send}</button>
          </form>
        </>
      ) : (
        <p>{copy.states.chatExpired}</p>
      )}
      <div className="flex flex-col gap-1">
        <a href="tel:911" className={`${secondaryButton} flex items-center justify-center`}>{copy.safety.sos}</a>
        <p className="text-sm text-muted">{copy.safety.sosHelp}</p>
      </div>
      {others.map((p) => (
        <ReportBlock key={p.id} targetId={p.id} name={displayName(p.name)} />
      ))}
    </main>
  );
}
