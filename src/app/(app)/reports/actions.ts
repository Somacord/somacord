"use server";

import { revalidatePath } from "next/cache";
import { normalizeEmail } from "@/lib/allowlist";
import { requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/db";

export async function closeReport(reportId: string) {
  await requireAdmin();
  await prisma.report.update({ where: { id: reportId }, data: { status: "closed", reviewedAt: new Date() } });
  revalidatePath("/reports");
}

/** Takes the reported person off the invite list, which ends their access at once. */
export async function removeAccess(userId: string) {
  await requireAdmin();
  const person = await prisma.user.findUnique({ where: { id: userId }, select: { email: true } });
  if (person) {
    // Never removes an admin, so you cannot lock yourself out.
    const { count } = await prisma.allowedEmail.deleteMany({ where: { email: normalizeEmail(person.email), isAdmin: false } });
    if (count) await prisma.session.deleteMany({ where: { userId, user: { email: person.email } } });
  }
  revalidatePath("/reports");
}

export async function restoreAccess(userId: string) {
  await requireAdmin();
  await prisma.user.update({ where: { id: userId }, data: { suspendedAt: null } });
  revalidatePath("/reports");
}
