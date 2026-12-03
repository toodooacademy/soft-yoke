import { prisma } from "@/lib/db";
import { identitySelect, presentUser, type IdentityUser } from "@/lib/identity";

export async function sessionSnapshot(sessionId: string, viewer: IdentityUser | null) {
  const session = await prisma.listeningSession.findUnique({ where: { id: sessionId } });
  if (!session) return null;
  const [messages, people] = await Promise.all([
    prisma.sessionMessage.findMany({
      where: { sessionId },
      orderBy: { createdAt: "asc" },
      take: 80,
      include: { user: { select: identitySelect } },
    }),
    prisma.sessionParticipant.findMany({
      where: { sessionId },
      include: { user: { select: identitySelect } },
      orderBy: { joinedAt: "asc" },
    }),
  ]);
  return {
    serverNow: Date.now(),
    liveStartedAt: session.liveStartedAt?.toISOString() ?? null,
    messages: messages.map((message) => ({
      id: message.id,
      body: message.body,
      createdAt: message.createdAt.toISOString(),
      identity: presentUser(message.user, { forceAlias: true, viewerRegion: viewer?.region }),
    })),
    people: people.map((person) => ({
      userId: person.userId,
      lastSeen: person.lastSeen.toISOString(),
      identity: presentUser(person.user, { forceAlias: true, viewerRegion: viewer?.region }),
    })),
  };
}

export async function circleMessages(groupId: string, viewer: IdentityUser | null) {
  const messages = await prisma.groupMessage.findMany({
    where: { groupId },
    orderBy: { createdAt: "asc" },
    take: 80,
    include: {
      user: { select: identitySelect },
      passage: { select: { text: true, plainText: true, plainNote: true, reference: true } },
    },
  });
  const aboutIds = [...new Set(messages.map((message) => message.aboutUserId).filter(Boolean))] as string[];
  const aboutUsers = aboutIds.length
    ? await prisma.user.findMany({ where: { id: { in: aboutIds } }, select: identitySelect })
    : [];
  const aboutName = new Map(
    aboutUsers.map((user) => [user.id, presentUser(user, { forceAlias: true, viewerRegion: viewer?.region }).name]),
  );
  return messages.map((message) => ({
    id: message.id,
    kind: message.kind,
    body: message.body,
    createdAt: message.createdAt.toISOString(),
    identity: presentUser(message.user, { forceAlias: true, viewerRegion: viewer?.region }),
    aboutName: message.aboutUserId ? aboutName.get(message.aboutUserId) ?? null : null,
    passage: message.passage
      ? {
          reference: message.passage.reference,
          text: message.passage.text,
          plainText: message.passage.plainText,
          plainNote: message.passage.plainNote,
        }
      : null,
  }));
}
