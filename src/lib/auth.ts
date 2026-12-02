import NextAuth from "next-auth";
import Resend from "next-auth/providers/resend";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { isEmailAllowed, normalizeEmail } from "@/lib/allowlist";

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: { strategy: "database" },
  pages: { signIn: "/sign-in", verifyRequest: "/sign-in/check-email", error: "/sign-in" },
  providers: [
    Resend({
      // AUTH_RESEND_KEY is read from the environment automatically.
      from: process.env.EMAIL_FROM,
      normalizeIdentifier: normalizeEmail,
    }),
  ],
  callbacks: {
    // Invite-only gate. Runs when the link is requested AND again when it is clicked,
    // so an email removed from the allowlist in between cannot sign in.
    async signIn({ user }) {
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
  return { id: user.id, email: user.email!, name: user.name ?? null };
}
