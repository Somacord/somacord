import { copy } from "@/lib/copy";

export default function MessagesPage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-4 py-8">
      <h1 className="text-3xl font-bold text-foreground">{copy.messages.title}</h1>
      <p className="text-base text-muted">{copy.messages.empty}</p>
    </main>
  );
}
