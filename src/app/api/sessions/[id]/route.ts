import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { sessionSnapshot } from "@/lib/live";

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const user = await getCurrentUser();
  const body = await request.json().catch(() => ({}));
  const session = await prisma.listeningSession.findUnique({ where: { id } });
  if (!session) return NextResponse.json({ error: "missing" }, { status: 404 });
  if (user) {
    await prisma.sessionParticipant.upsert({
      where: { sessionId_userId: { sessionId: id, userId: user.id } },
      create: { sessionId: id, userId: user.id },
      update: { lastSeen: new Date() },
    });
    const text = String(body.message ?? "").trim().slice(0, 500);
    if (text) {
      await prisma.sessionMessage.create({ data: { sessionId: id, userId: user.id, body: text } });
    }
  }
  const snapshot = await sessionSnapshot(id, user);
  return NextResponse.json(snapshot);
}
