import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Resend from "next-auth/providers/resend";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { isEmailAllowed } from "@/lib/allowlist";

/** Email links appear only once a Resend key is set in Vercel. */
export const emailSignInEnabled = Boolean(process.env.AUTH_RESEND_KEY);

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: { strategy: "database" },
  pages: { signIn: "/sign-in", error: "/sign-in", verifyRequest: "/sign-in/check-email" },
  providers: [
    // AUTH_GOOGLE_ID and AUTH_GOOGLE_SECRET are read from the environment automatically.
    // Account linking by email is safe here because we only accept Google emails Google has verified (below).
    Google({ allowDangerousEmailAccountLinking: true }),
    ...(emailSignInEnabled ? [Resend({ from: process.env.EMAIL_FROM ?? "Somacord <signin@somacord.com>" })] : []),
  ],
  callbacks: {
    // Invite-only gate. Runs when someone finishes Google sign-in, BEFORE any account is created,
    // so an uninvited Google account leaves nothing behind. Only Google-verified emails count.
    async signIn({ user, account, profile }) {
      if (account?.provider === "google" && profile?.email_verified !== true) return false;
      return isEmailAllowed(user.email);
    },
  },
});

/**
 * Use at the top of every signed-in page/layout. Re-checks the allowlist so removing
 * someone from `allowed_emails` ends their access immediately, not only at next sign-in.
 */
export async function requireUser() {
  const session = await auth();
  const user = session?.user;
  if (!user?.id || !(await isEmailAllowed(user.email))) {
    if (user?.id) await prisma.session.deleteMany({ where: { userId: user.id } });
    redirect("/sign-in");
  }
  const row = await prisma.user.findUnique({ where: { id: user.id }, select: { suspendedAt: true } });
  if (row?.suspendedAt) {
    await prisma.session.deleteMany({ where: { userId: user.id } });
    redirect("/sign-in?error=Suspended");
  }
  return { id: user.id, email: user.email!, name: user.name ?? null };
}
