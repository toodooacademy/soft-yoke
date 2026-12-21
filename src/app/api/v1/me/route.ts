import { getCurrentUser } from "@/lib/auth";
import { deleteUserData } from "@/lib/account";
import { prisma } from "@/lib/db";
import { json, options } from "@/lib/http";

export const dynamic = "force-dynamic";

export function OPTIONS() {
  return options();
}

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return json({ error: "Sign in first." }, 401);
  const blocked = await prisma.block.findMany({
    where: { blockerId: user.id },
    orderBy: { createdAt: "desc" },
    include: { blocked: { select: { id: true, alias: true } } },
  });
  return json({
    user: {
      id: user.id,
      alias: user.alias,
      displayName: user.displayName,
      email: user.email,
      region: user.region,
    },
    blocked: blocked.map((row) => ({ id: row.blocked.id, alias: row.blocked.alias })),
  });
}

export async function DELETE() {
  const user = await getCurrentUser();
  if (!user) return json({ error: "Sign in first." }, 401);
  await deleteUserData(user.id);
  return json({ ok: true });
}
