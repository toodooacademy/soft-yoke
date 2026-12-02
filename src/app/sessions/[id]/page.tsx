import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { sessionSnapshot } from "@/lib/live";
import { SessionRoom } from "@/components/session-room";
import type { VerseLine } from "@/lib/reading";

export default async function SessionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const viewer = await getCurrentUser();
  const session = await prisma.listeningSession.findUnique({
    where: { id },
    include: { passage: true, group: { include: { members: true } } },
  });
  if (!session) notFound();
  const snapshot = await sessionSnapshot(id, viewer);
  if (!snapshot) notFound();
  const verses = JSON.parse(session.passage.versesJson) as VerseLine[];
  const isMember = session.group ? session.group.members.some((member) => member.userId === viewer?.id) : true;
  const canBegin = Boolean(
    viewer && (session.startsAt.getTime() <= Date.now() || viewer.id === session.hostId || (session.groupId && isMember)),
  );
  return (
    <SessionRoom
      sessionId={session.id}
      title={session.title}
      description={session.description}
      reference={session.passage.reference}
      verses={verses}
      liveStartedAt={snapshot.liveStartedAt}
      canBegin={canBegin}
      initialMessages={snapshot.messages}
      initialPeople={snapshot.people}
      viewerId={viewer?.id ?? null}
    />
  );
}
