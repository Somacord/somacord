import { requireUser, signOut } from "@/lib/auth";
import { copy } from "@/lib/copy";

export default async function ProfilePage() {
  const user = await requireUser();
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-4 py-8">
      <h1 className="text-3xl font-bold text-foreground">{copy.profile.title}</h1>
      <p className="text-base text-muted">{user.email}</p>
      <form
        action={async () => {
          "use server";
          await signOut({ redirectTo: "/sign-in" });
        }}
      >
        <button
          type="submit"
          className="h-12 w-full rounded-xl border border-slate/40 bg-surface px-5 text-base font-semibold text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
        >
          {copy.signIn.signOut}
        </button>
      </form>
      <p className="text-xs text-muted">{copy.profile.attribution}</p>
    </main>
  );
}
