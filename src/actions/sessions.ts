"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { isMutualAppreciation, createNotification } from "@/lib/community";
import { presentUser } from "@/lib/identity";

export async function beginReading(sessionId: string) {
  const user = await requireUser();
  const session = await prisma.listeningSession.findUnique({ where: { id: sessionId } });
  if (!session) return { ok: false as const, error: "That room is not here." };
  const member = session.groupId
    ? await prisma.groupMember.findUnique({ where: { groupId_userId: { groupId: session.groupId, userId: user.id } } })
    : true;
  if (!member && user.id !== session.hostId) {
    return { ok: false as const, error: "This reading belongs to a circle you have not joined." };
  }
  await prisma.listeningSession.update({
    where: { id: sessionId },
    data: { liveStartedAt: new Date() },
  });
  await prisma.sessionParticipant.upsert({
    where: { sessionId_userId: { sessionId, userId: user.id } },
    create: { sessionId, userId: user.id },
    update: { lastSeen: new Date() },
  });
  revalidatePath(`/sessions/${sessionId}`);
  return { ok: true as const };
}

export async function inviteToSession(formData: FormData) {
  const user = await requireUser();
  const sessionId = String(formData.get("sessionId") ?? "");
  const toUserId = String(formData.get("toUserId") ?? "");
  if (!sessionId || !toUserId) redirect("/sessions");
  const mutual = await isMutualAppreciation(user.id, toUserId);
  if (!mutual) redirect(`/profile/${toUserId}?error=invite`);
  await prisma.sessionInvite.upsert({
    where: { sessionId_fromUserId_toUserId: { sessionId, fromUserId: user.id, toUserId } },
    create: { sessionId, fromUserId: user.id, toUserId },
    update: { status: "pending" },
  });
  const [session, from] = await Promise.all([
    prisma.listeningSession.findUnique({ where: { id: sessionId } }),
    prisma.user.findUnique({ where: { id: user.id } }),
  ]);
  if (session && from) {
    const identity = presentUser(from, {});
    await createNotification({
      userId: toUserId,
      kind: "invite",
      title: `${identity.name} invited you to listen`,
      body: `“${session.title}” is a quiet room. You can come or leave it for another day.`,
      href: `/sessions/${session.id}`,
      dedupeKey: `invite:${session.id}:${user.id}`,
    });
  }
  redirect(`/profile/${toUserId}?invited=1`);
}

export async function startCircleReading(formData: FormData) {
  const user = await requireUser();
  const groupId = String(formData.get("groupId") ?? "");
  const group = await prisma.supportGroup.findUnique({
    where: { id: groupId },
    include: { members: true, tag: true },
  });
  if (!group) redirect("/circles");
  if (!group.members.some((member) => member.userId === user.id)) redirect(`/circles/${groupId}`);
  const passage = await prisma.passage.findFirst({
    where: { tags: { some: { tagSlug: group.tagSlug } } },
    orderBy: { reference: "asc" },
  });
  if (!passage) redirect(`/circles/${groupId}`);
  const existing = await prisma.listeningSession.findFirst({
    where: { groupId, liveStartedAt: { not: null } },
    orderBy: { liveStartedAt: "desc" },
  });
  if (existing) redirect(`/sessions/${existing.id}`);
  const session = await prisma.listeningSession.create({
    data: {
      title: `${group.name} listens`,
      description: `A shared reading for the circle around ${group.tag.label.toLowerCase()}.`,
      passageId: passage.id,
      hostId: user.id,
      groupId: group.id,
      startsAt: new Date(),
      liveStartedAt: new Date(),
    },
  });
  await prisma.sessionParticipant.create({ data: { sessionId: session.id, userId: user.id } });
  const host = presentUser(user, { forceAlias: true });
  await Promise.all(
    group.members
      .filter((member) => member.userId !== user.id)
      .map((member) =>
        createNotification({
          userId: member.userId,
          kind: "session",
          title: `${group.name} is listening`,
          body: `${host.name} opened a reading. Come if you want. The passage will still be there later.`,
          href: `/sessions/${session.id}`,
          dedupeKey: `session:${session.id}`,
        }),
      ),
  );
  redirect(`/sessions/${session.id}`);
}
