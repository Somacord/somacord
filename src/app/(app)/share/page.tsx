import { copy } from "@/lib/copy";

// Placeholder. The real Share flow is built in the first vertical slice.
export default function SharePage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-4 py-8">
      <h1 className="text-3xl font-bold text-foreground">{copy.share.title}</h1>
      <p className="text-base text-muted">{copy.share.comingSoon}</p>
    </main>
  );
}
