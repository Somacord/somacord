import { prisma } from "@/lib/db";

// Daily. Deletes activities that ended over 30 days ago, with their requests, chats and check-in answers.
// Reports and blocks are kept. Vercel sends CRON_SECRET as a bearer token; without it set, this refuses.
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 });
  }
  const { count } = await prisma.activity.deleteMany({ where: { endsAt: { lt: new Date(Date.now() - 30 * 24 * 60 * 60_000) } } });
  return Response.json({ deleted: count });
}
