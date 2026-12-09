import { MAX_ACTIVITY_NOTE } from "@/lib/activities";
import { copy } from "@/lib/copy";
import { ShareForm } from "./share-form";

export default function SharePage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-4 py-8">
      <h1 className="text-3xl font-bold">{copy.share.title}</h1>
      <ShareForm maxNote={MAX_ACTIVITY_NOTE} />
    </main>
  );
}
