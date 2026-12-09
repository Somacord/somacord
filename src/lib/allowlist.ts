import { prisma } from "@/lib/db";

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

/** Off unless OPEN_SIGNUP="true" is set in Vercel. */
export const openSignup = () => process.env.OPEN_SIGNUP === "true";

/** Private-group phase: is this email on the invite list? */
export async function isEmailAllowed(email: string | null | undefined): Promise<boolean> {
  if (!email) return false;
  if (openSignup()) return true;
  const row = await prisma.allowedEmail.findUnique({ where: { email: normalizeEmail(email) } });
  return row !== null;
}
