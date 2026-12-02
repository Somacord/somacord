import { signOut } from "@/lib/auth";
import { copy } from "@/lib/copy";

// Placeholder home. The real Nearby list is built in the first vertical slice.
export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-4 py-12">
      <h1 className="text-3xl font-bold text-foreground">{copy.nearby.heading}</h1>
      <p className="text-base text-muted">{copy.nearby.supporting}</p>
      <div className="rounded-2xl bg-surface p-5">
        <p className="text-lg font-semibold text-foreground">{copy.nearby.emptyTitle}</p>
        <p className="mt-1 text-base text-muted">{copy.nearby.emptyBody}</p>
      </div>
      <form
        action={async () => {
          "use server";
          await signOut({ redirectTo: "/sign-in" });
        }}
      >
        <button type="submit" className="text-base font-medium text-blue-strong underline underline-offset-4">
          {copy.signIn.signOut}
        </button>
      </form>
    </main>
  );
}
