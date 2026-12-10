import Link from "next/link";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { identitySelect, presentUser } from "@/lib/identity";
import { Hero, HScroll, PageKicker, PictureCard, SectionTitle } from "@/components/magazine";
import { artStrip } from "@/components/magazine-art";

export default async function SessionsPage() {
  const viewer = await getCurrentUser();
  const sessions = await prisma.listeningSession.findMany({
    include: {
      passage: true,
      host: { select: identitySelect },
      group: true,
      _count: { select: { participants: true } },
    },
    orderBy: { startsAt: "asc" },
  });
  const invites = viewer
    ? await prisma.sessionInvite.findMany({
        where: { toUserId: viewer.id, status: "pending" },
        include: { session: true, fromUser: { select: identitySelect } },
      })
    : [];

  const evening = sessions.find((session) => /evening|psalm 23/i.test(`${session.title} ${session.passage.reference}`));
  const hero = evening ?? sessions[0];
  return (
    <div className="grid gap-6">
      <PageKicker info="Everyone in a room follows the same line. Read aloud uses your browser’s voice and a sleep timer. Nothing is recorded." />
      <Hero
        src="/art/2-listening-evening.png"
        kicker="EVENING"
        title="Listen"
        verse={hero ? hero.passage.reference : "A shared reading, whenever you are ready"}
        href={hero ? `/sessions/${hero.id}` : "/sessions/read"}
      />
      {sessions.length === 0 ? (
        <p className="text-[15px] leading-snug text-[#6E6E73]">No shared room yet. Read aloud is here for a quiet voice and a timer. When a circle is ready, you can listen together.</p>
      ) : null}
      <section className="grid gap-3">
        <SectionTitle>Rooms</SectionTitle>
        <HScroll>
          <PictureCard href="/sessions/read" src="/art/3-listening-morning.png" title="Read aloud" line="Sleep timer" />
          {sessions.map((session, index) => {
            const live = Boolean(session.liveStartedAt);
            return (
              <PictureCard key={session.id} href={`/sessions/${session.id}`} src={artStrip[index % artStrip.length]} title={session.title} line={live ? "Open" : session.passage.reference} />
            );
          })}
        </HScroll>
      </section>
      {invites.length > 0 ? (
        <section className="grid gap-2">
          {invites.map((invite) => {
            const who = presentUser(invite.fromUser, { forceAlias: true, viewerRegion: viewer?.region });
            return (
              <p key={invite.id} className="rounded-[18px] bg-white px-4 py-3 text-[15px]">
                {who.name} invited you to {invite.session.title}. <Link href={`/sessions/${invite.sessionId}`} className="text-[#2C4A7A]">Sit in</Link>
              </p>
            );
          })}
        </section>
      ) : null}
    </div>
  );
}
