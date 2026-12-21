import { prisma } from "@/lib/db";

export async function blockedAuthorIds(viewerId: string | undefined | null) {
  if (!viewerId) return [];
  const rows = await prisma.block.findMany({
    where: { blockerId: viewerId },
    select: { blockedId: true },
  });
  return rows.map((row) => row.blockedId);
}

export async function blockQuietName(blockerId: string, blockedId: string) {
  if (!blockedId || blockerId === blockedId) return { ok: false as const, error: "You can block another quiet name." };
  const person = await prisma.user.findUnique({ where: { id: blockedId }, select: { id: true, alias: true } });
  if (!person) return { ok: false as const, error: "That quiet name is not here." };
  await prisma.block.upsert({
    where: { blockerId_blockedId: { blockerId, blockedId } },
    update: {},
    create: { blockerId, blockedId },
  });
  return { ok: true as const, alias: person.alias };
}

export async function unblockQuietName(blockerId: string, blockedId: string) {
  await prisma.block.deleteMany({ where: { blockerId, blockedId } });
}
