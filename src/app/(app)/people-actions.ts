"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth";
import { copy } from "@/lib/copy";
import { prisma } from "@/lib/db";
import { alertAdmins, isAdmin } from "@/lib/admin";
import { MAX_BIO, MAX_MESSAGE, canActOn, groupMeetup, meetup } from "@/lib/people";
import { MAX_PHOTO_BYTES, photosEnabled, uploadAvatar } from "@/lib/storage";
import { displayName, metersBetween } from "@/lib/activities";

export async function saveProfile(form: FormData) {
  const user = await requireUser();
  const name = String(form.get("name") ?? "").trim().split(/\s+/)[0].slice(0, 30);
  const bio = String(form.get("bio") ?? "").trim().slice(0, MAX_BIO);
  if (!name || !bio || form.get("adult") !== "on") redirect("/profile?status=invalid");
  await prisma.user.update({ where: { id: user.id }, data: { name, bio, adultConfirmedAt: new Date() } });
  redirect("/profile?status=saved");
}

export async function sendMessage(activityId: string, form: FormData) {
  const user = await requireUser();
  const body = String(form.get("body") ?? "").trim().slice(0, MAX_MESSAGE);
  const found = await groupMeetup(activityId, user.id);
  if (body && found?.chatOpen) await prisma.message.create({ data: { activityId, senderId: user.id, body } });
  revalidatePath(`/chat/${activityId}`);
}

export async function uploadPhoto(form: FormData) {
  const user = await requireUser();
  const file = form.get("photo");
  if (!photosEnabled || !(file instanceof File) || file.size === 0 || file.size > MAX_PHOTO_BYTES) return { ok: false as const };
  try {
    const url = await uploadAvatar(user.id, new Uint8Array(await file.arrayBuffer()));
    await prisma.user.update({ where: { id: user.id }, data: { image: url } });
    revalidatePath("/profile");
    return { ok: true as const };
  } catch {
    return { ok: false as const };
  }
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
    // Serious reasons pause the account until an admin looks. Admins are never locked out.
    const target = await prisma.user.findUnique({ where: { id: targetId }, select: { email: true } });
    if (target && (reason === copy.safety.reasons[0] || reason === copy.safety.reasons[1]) && !(await isAdmin(target.email))) {
      await prisma.user.update({ where: { id: targetId }, data: { suspendedAt: new Date() } });
      await prisma.session.deleteMany({ where: { userId: targetId } });
    }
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

/** One-time check against the venue. The location is compared and thrown away; only a chat line is saved. */
export async function arriveAtVenue(activityId: string, from: { latitude: number; longitude: number }) {
  const user = await requireUser();
  const found = await groupMeetup(activityId, user.id);
  const valid = Number.isFinite(from?.latitude) && Number.isFinite(from?.longitude);
  if (!found?.chatOpen || !valid) return { ok: false as const };
  const venue = await prisma.venue.findUnique({ where: { id: found.activity.venueId }, select: { latitude: true, longitude: true } });
  if (!venue || metersBetween(from, venue) > 100) return { ok: false as const };
  await prisma.message.create({ data: { activityId, senderId: user.id, body: copy.safety.arrivedMessage(displayName(user.name)) } });
  revalidatePath(`/chat/${activityId}`);
  return { ok: true as const };
}
