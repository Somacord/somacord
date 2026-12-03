import { copy } from "@/lib/copy";
import { signInWithGoogle } from "./actions";
import { GoogleButton } from "./google-button";

export default async function SignInPage({ searchParams }: PageProps<"/sign-in">) {
  const { error } = await searchParams;
  // Auth.js sends AccessDenied when the signIn callback refuses (not invited, or email not verified).
  const message = error ? (error === "AccessDenied" ? copy.signIn.notInvited : copy.signIn.failed) : null;

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-between gap-10 px-4 pt-[max(3rem,env(safe-area-inset-top))] pb-[max(2rem,env(safe-area-inset-bottom))]">
      <div className="flex flex-col gap-6 pt-8">
        <p className="text-sm font-semibold tracking-wide text-muted uppercase">{copy.brand.name}</p>
        <h1 className="text-3xl font-bold text-foreground">{copy.signIn.title}</h1>
        <p className="text-base text-muted">{copy.signIn.private}</p>
      </div>

      <form action={signInWithGoogle} className="flex flex-col gap-4">
        {message && (
          <p role="alert" className="rounded-lg bg-error-bg px-3 py-3 text-base text-error">
            {message}
          </p>
        )}
        <GoogleButton />
        <p className="text-center text-sm text-muted">{copy.signIn.helper}</p>
      </form>
    </main>
  );
}
