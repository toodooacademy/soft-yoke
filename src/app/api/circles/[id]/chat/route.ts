import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { circleMessages } from "@/lib/live";
import { prisma } from "@/lib/db";

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const user = await getCurrentUser();
  const group = await prisma.supportGroup.findUnique({ where: { id } });
  if (!group) return NextResponse.json({ error: "missing" }, { status: 404 });
  const messages = await circleMessages(id, user);
  return NextResponse.json({ messages });
}
