"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth";
import { copy } from "@/lib/copy";
import { prisma } from "@/lib/db";
import { alertAdmins } from "@/lib/admin";
import { MAX_BIO, MAX_MESSAGE, canActOn, meetup } from "@/lib/people";

export async function saveProfile(form: FormData) {
  const user = await requireUser();
  const name = String(form.get("name") ?? "").trim().split(/\s+/)[0].slice(0, 30);
  const bio = String(form.get("bio") ?? "").trim().slice(0, MAX_BIO);
  if (!name || !bio || form.get("adult") !== "on") redirect("/profile?status=invalid");
  await prisma.user.update({ where: { id: user.id }, data: { name, bio, adultConfirmedAt: new Date() } });
  redirect("/profile?status=saved");
}

export async function sendMessage(requestId: string, form: FormData) {
  const user = await requireUser();
  const body = String(form.get("body") ?? "").trim().slice(0, MAX_MESSAGE);
  const found = await meetup(requestId, user.id);
  if (body && found?.chatOpen) await prisma.message.create({ data: { requestId, senderId: user.id, body } });
  revalidatePath(`/chat/${requestId}`);
}

async function block(userId: string, targetId: string) {
  await prisma.block.createMany({ data: [{ blockerId: userId, blockedId: targetId }], skipDuplicates: true });
}

export async function blockPerson(targetId: string) {
  const user = await requireUser();
  if (await canActOn(user.id, targetId)) await block(user.id, targetId);
  redirect("/");
}

export async function reportPerson(targetId: string, form: FormData) {
  const user = await requireUser();
  const reason = String(form.get("reason") ?? "");
  const reasons: readonly string[] = copy.safety.reasons;
  if (reasons.includes(reason) && (await canActOn(user.id, targetId))) {
    const details = String(form.get("details") ?? "").trim().slice(0, 1000) || null;
    await prisma.report.create({ data: { reporterId: user.id, reportedId: targetId, reason, details } });
    await block(user.id, targetId);
    await alertAdmins();
  }
  redirect("/");
}

export async function answerCheckin(requestId: string, outcome: "safe" | "no_show" | "unsafe") {
  const user = await requireUser();
  const found = await meetup(requestId, user.id);
  if (!found?.ended || !["safe", "no_show", "unsafe"].includes(outcome)) return;
  await prisma.feedback.createMany({ data: [{ requestId, userId: user.id, outcome }], skipDuplicates: true });
  revalidatePath(`/checkin/${requestId}`);
}
