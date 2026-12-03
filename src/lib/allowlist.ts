import { prisma } from "@/lib/db";

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function looksLikeEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254;
}

/** Private-group phase: is this email on the invite list? */
export async function isEmailAllowed(email: string | null | undefined): Promise<boolean> {
  if (!email) return false;
  const row = await prisma.allowedEmail.findUnique({ where: { email: normalizeEmail(email) } });
  return row !== null;
}
