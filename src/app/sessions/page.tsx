import Link from "next/link";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { identitySelect, presentUser } from "@/lib/identity";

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

  return (
    <div>
      <h1 className="font-display text-[32px] leading-none font-bold tracking-[-0.04em]">Listen</h1>
      <p className="mt-2 text-[15px] text-[#8E8E93]">Shared readings. Same line for everyone.</p>
      <Link href="/sessions/read" className="ios-card mt-4 block p-4">
        <p className="text-[17px] font-semibold">Read aloud</p>
        <p className="mt-1 text-[14px] text-[#6C6C70]">Today’s passage, a browser voice, soft music, and a sleep timer.</p>
      </Link>
      {invites.length > 0 ? (
        <section className="mt-5 grid gap-2">
          {invites.map((invite) => {
            const who = presentUser(invite.fromUser, { forceAlias: true, viewerRegion: viewer?.region });
            return (
              <p key={invite.id} className="rounded-2xl bg-secondary px-4 py-3 text-sm">
                {who.name} invited you to “{invite.session.title}”.{" "}
                <Link href={`/sessions/${invite.sessionId}`} className="text-primary">Sit in if you want.</Link>
              </p>
            );
          })}
        </section>
      ) : null}
      <div className="mt-6 grid gap-4">
        {sessions.map((session) => {
          const host = presentUser(session.host, { forceAlias: true, viewerRegion: viewer?.region });
          const live = Boolean(session.liveStartedAt);
          const upcoming = !live && session.startsAt.getTime() > Date.now();
          return (
            <article key={session.id} className="paper rounded-3xl p-5">
              <p className="text-xs tracking-wide text-primary uppercase">
                {live ? "Listening now" : upcoming ? "Scheduled" : "Ready when you are"}
                {session.group ? ` · ${session.group.name}` : ""}
              </p>
              <h2 className="mt-1 font-heading text-3xl">
                <Link href={`/sessions/${session.id}`} className="hover:text-primary">{session.title}</Link>
              </h2>
              <p className="mt-2 text-muted-foreground">{session.passage.reference}</p>
              {session.description ? <p className="mt-2 max-w-xl">{session.description}</p> : null}
              <p className="mt-3 text-sm text-muted-foreground">
                Opened by {host.name} · {host.flag} {host.region}
                {host.far ? " · from far away" : ""} · {session._count.participants} have sat here
              </p>
              {upcoming ? (
                <p className="mt-2 text-sm">
                  Begins {session.startsAt.toLocaleString("en", { weekday: "long", hour: "numeric", minute: "2-digit" })}.
                </p>
              ) : null}
            </article>
          );
        })}
      </div>
    </div>
  );
}
