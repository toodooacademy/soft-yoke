import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { json, options } from "@/lib/http";

export const dynamic = "force-dynamic";

export function OPTIONS() {
  return options();
}

export async function GET() {
  const viewer = await getCurrentUser();
  const groups = await prisma.supportGroup.findMany({
    include: { tag: true, _count: { select: { members: true } }, members: { select: { userId: true } } },
    orderBy: { createdAt: "asc" },
  });
  return json({
    circles: groups.map((group) => ({
      id: group.id,
      name: group.name,
      intention: group.intention,
      tag: group.tag.label,
      members: group._count.members,
      joined: viewer ? group.members.some((member) => member.userId === viewer.id) : false,
    })),
  });
}
