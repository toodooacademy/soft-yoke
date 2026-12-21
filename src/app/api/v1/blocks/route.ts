import { getCurrentUser } from "@/lib/auth";
import { blockQuietName } from "@/lib/blocks";
import { prisma } from "@/lib/db";
import { json, options, readJson, text } from "@/lib/http";

export const dynamic = "force-dynamic";

export function OPTIONS() {
  return options();
}

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return json({ error: "Sign in first." }, 401);
  const rows = await prisma.block.findMany({
    where: { blockerId: user.id },
    orderBy: { createdAt: "desc" },
    include: { blocked: { select: { id: true, alias: true } } },
  });
  return json({ blocked: rows.map((row) => ({ id: row.blocked.id, alias: row.blocked.alias })) });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return json({ error: "Sign in first." }, 401);
  const body = await readJson(request);
  const result = await blockQuietName(user.id, text(body.userId, 40));
  if (!result.ok) return json({ error: result.error }, 400);
  return json({ ok: true, alias: result.alias });
}
