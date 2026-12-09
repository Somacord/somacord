import Link from "next/link";
import { copy } from "@/lib/copy";
import { emailSignInEnabled } from "@/lib/auth";
import { input, secondaryButton } from "@/components/ui";
import { signInWithEmail, signInWithGoogle } from "./actions";
import { GoogleButton } from "./google-button";

export default async function SignInPage({ searchParams }: PageProps<"/sign-in">) {
  const { error } = await searchParams;
  // Auth.js sends AccessDenied when the signIn callback refuses (not invited, or email not verified).
  const message = error ? (error === "AccessDenied" ? copy.signIn.notInvited : error === "Suspended" ? copy.signIn.suspended : copy.signIn.failed) : null;

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-between gap-10 px-4 pt-[max(3rem,env(safe-area-inset-top))] pb-[max(2rem,env(safe-area-inset-bottom))]">
      <div className="flex flex-col gap-6 pt-8">
        <p className="text-sm font-semibold tracking-wide text-muted uppercase">{copy.brand.name}</p>
        <h1 className="text-3xl font-bold text-foreground">{copy.signIn.title}</h1>
        <p className="text-base text-muted">{copy.signIn.private}</p>
      </div>

      <div className="flex flex-col gap-4">
        {message && (
          <p role="alert" className="rounded-lg bg-error-bg px-3 py-3 text-base text-error">
            {message}
          </p>
        )}
        <form action={signInWithGoogle}>
          <GoogleButton />
        </form>
        {emailSignInEnabled && (
          <form action={signInWithEmail} className="flex flex-col gap-3">
            <label htmlFor="email" className="font-semibold">{copy.signIn.emailLabel}</label>
            <input id="email" name="email" type="email" autoComplete="email" required className={input} />
            <button type="submit" className={secondaryButton}>{copy.signIn.emailAction}</button>
          </form>
        )}
        <p className="text-center text-sm text-muted">{copy.signIn.helper}</p>
        <p className="flex justify-center gap-6 text-sm font-semibold text-blue-strong">
          <Link href="/rules" className="py-2">{copy.legal.rulesTitle}</Link>
          <Link href="/privacy" className="py-2">{copy.legal.privacyTitle}</Link>
        </p>
      </div>
    </main>
  );
}
