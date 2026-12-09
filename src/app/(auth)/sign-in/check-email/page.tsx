import { copy } from "@/lib/copy";

export default function CheckEmailPage() {
  return (
    <main className="mx-auto w-full max-w-md px-4 py-16">
      <p className="text-lg font-semibold">{copy.signIn.checkEmail}</p>
    </main>
  );
}
