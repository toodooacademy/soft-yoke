import { prisma } from "@/lib/db";

/** Permanently removes an account and the personal data tied to it. */
export async function deleteUserData(userId: string) {
  await prisma.$transaction(
    async (tx) => {
      const groups = await tx.supportGroup.findMany({
        where: { createdById: userId },
        select: { id: true },
      });
      const groupIds = groups.map((group) => group.id);
      await tx.listeningSession.deleteMany({
        where: {
          OR: [{ hostId: userId }, ...(groupIds.length ? [{ groupId: { in: groupIds } }] : [])],
        },
      });
      if (groupIds.length) {
        await tx.supportGroup.deleteMany({ where: { id: { in: groupIds } } });
      }
      await tx.accountabilityPair.deleteMany({
        where: { OR: [{ userAId: userId }, { userBId: userId }] },
      });
      await tx.user.delete({ where: { id: userId } });
    },
    { timeout: 20000 },
  );
}
