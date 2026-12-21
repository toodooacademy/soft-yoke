import { calmTracks } from "@/lib/calm-music";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { dailyVerseKey } from "@/lib/daily";
import { json, options } from "@/lib/http";

export const dynamic = "force-dynamic";

export function OPTIONS() {
  return options();
}

export async function GET() {
  const viewer = await getCurrentUser();
  const [sessions, passage] = await Promise.all([
    prisma.listeningSession.findMany({
      include: { passage: true, _count: { select: { participants: true } } },
      orderBy: { startsAt: "asc" },
      take: 12,
    }),
    prisma.passage.findUnique({ where: { key: dailyVerseKey() } }),
  ]);
  return json({
    signedIn: Boolean(viewer),
    reading: passage
      ? {
          id: passage.id,
          reference: passage.reference,
          text: passage.text,
          plain: passage.plainText,
        }
      : null,
    rooms: sessions.map((session) => ({
      id: session.id,
      title: session.title,
      reference: session.passage.reference,
      people: session._count.participants,
      open: Boolean(session.liveStartedAt),
    })),
    tracks: calmTracks.map((track) => ({
      id: track.id,
      name: track.name,
      group: track.group,
      blurb: track.blurb,
    })),
  });
}
