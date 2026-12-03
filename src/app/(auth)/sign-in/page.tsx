import { copy } from "@/lib/copy";
import { SignInForm } from "./sign-in-form";

export default function SignInPage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center gap-6 px-4 pt-[max(3rem,env(safe-area-inset-top))] pb-[max(3rem,env(safe-area-inset-bottom))]">
      <p className="text-sm font-semibold tracking-wide text-muted uppercase">{copy.brand.name}</p>
      <h1 className="text-3xl font-bold text-foreground">{copy.signIn.title}</h1>
      <p className="text-base text-muted">{copy.signIn.private}</p>
      <SignInForm />
    </main>
  );
}
