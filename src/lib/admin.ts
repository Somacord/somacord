import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { normalizeEmail } from "@/lib/allowlist";
import { prisma } from "@/lib/db";

export async function isAdmin(email: string): Promise<boolean> {
  const row = await prisma.allowedEmail.findUnique({ where: { email: normalizeEmail(email) } });
  return row?.isAdmin === true;
}

/** Everyone else sees "not found". */
export async function requireAdmin() {
  const user = await requireUser();
  if (!(await isAdmin(user.email))) notFound();
  return user;
}

/** Tells admins a report arrived, if Resend is set up. Carries no names or report details. */
export async function alertAdmins() {
  const key = process.env.AUTH_RESEND_KEY;
  if (!key) return;
  try {
    const admins = await prisma.allowedEmail.findMany({ where: { isAdmin: true }, select: { email: true } });
    if (admins.length === 0) return;
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM ?? "Somacord <signin@somacord.com>",
        to: admins.map((a) => a.email),
        subject: "New Somacord safety report",
        text: "A new report is waiting: https://somacord.com/reports",
      }),
    });
    if (!response.ok) console.error(`Report alert failed: ${response.status}`);
  } catch (error) {
    // The report is already saved; a failed alert must not break reporting.
    console.error("Report alert failed", error);
  }
}
