import Link from "next/link";
import { copy } from "@/lib/copy";

export default function CheckEmailPage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center gap-4 px-4 pt-[max(3rem,env(safe-area-inset-top))] pb-[max(3rem,env(safe-area-inset-bottom))]">
      <h1 className="text-3xl font-bold text-foreground">{copy.signIn.sentTitle}</h1>
      <p className="text-base text-muted">{copy.signIn.sentBody}</p>
      <Link href="/sign-in" className="inline-flex min-h-11 items-center text-base font-medium text-blue-strong underline underline-offset-4">
        {copy.signIn.tryAgain}
      </Link>
    </main>
  );
}
