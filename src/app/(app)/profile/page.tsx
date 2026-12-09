import Link from "next/link";
import { isAdmin } from "@/lib/admin";
import { requireUser, signOut } from "@/lib/auth";
import { copy } from "@/lib/copy";
import { prisma } from "@/lib/db";
import { MAX_BIO } from "@/lib/people";
import { Avatar, card, input, primaryButton } from "@/components/ui";
import { photosEnabled } from "@/lib/storage";
import { saveProfile } from "../people-actions";
import { PhotoField } from "./photo-field";

export default async function ProfilePage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const user = await requireUser();
  const { status } = await searchParams;
  const me = await prisma.user.findUniqueOrThrow({ where: { id: user.id } });
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-4 py-8">
      <h1 className="text-3xl font-bold text-foreground">{copy.profile.title}</h1>
      <p className="text-base text-muted">{user.email}</p>
      {!me.adultConfirmedAt && <p className="font-semibold">{copy.profile.finish}</p>}
      {status === "saved" && <p role="status" className="text-success">{copy.profile.saved}</p>}
      {status === "paused" && <p role="alert" className="text-error">{copy.profile.paused}</p>}
      {status === "invalid" && <p role="alert" className="text-error">{copy.profile.invalid}</p>}
      {photosEnabled && <PhotoField />}
      <form action={saveProfile} className={`flex flex-col gap-3 ${card}`}>
        <Avatar name={me.name ?? "?"} image={me.image} />
        <label className="flex flex-col gap-1 font-semibold">
          {copy.profile.firstName}
          <input name="name" required maxLength={30} defaultValue={me.name?.split(" ")[0] ?? ""} className={input} />
        </label>
        <label className="flex flex-col gap-1 font-semibold">
          {copy.profile.bio}
          <input name="bio" required maxLength={MAX_BIO} defaultValue={me.bio ?? ""} className={input} />
        </label>
        <label className="flex min-h-11 items-center gap-3">
          <input type="checkbox" name="adult" required defaultChecked={Boolean(me.adultConfirmedAt)} className="size-5" />
          {copy.profile.adult}
        </label>
        <button type="submit" className={primaryButton}>{copy.profile.save}</button>
      </form>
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
      {(await isAdmin(user.email)) && (
        <Link href="/reports" className="py-2 text-center font-semibold text-blue-strong">{copy.reports.title}</Link>
      )}
      <p className="flex justify-center gap-6 text-sm font-semibold text-blue-strong">
          <Link href="/rules" className="py-2">{copy.legal.rulesTitle}</Link>
          <Link href="/privacy" className="py-2">{copy.legal.privacyTitle}</Link>
        </p>
      <p className="text-xs text-muted">{copy.profile.attribution}</p>
    </main>
  );
}
