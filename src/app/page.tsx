import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { greeting } from "@/lib/identity";
import { tags } from "@/config/tags";
import { HomeFeed } from "@/components/home-feed";
import { cleanIntent, cleanTag, loadHomeFeed } from "@/lib/feed";
import { Hero, InfoButton } from "@/components/magazine";
import { PeopleDrift } from "@/components/people-drift";
import { artStrip } from "@/components/magazine-art";
import { dailyVerseKey } from "@/lib/daily";
import { feelingById } from "@/config/feelings";
import { HomeToolbar } from "@/components/home-toolbar";

export default async function FeedPage({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string; sort?: string; wall?: string; mood?: string; intent?: string; error?: string }>;
}) {
  const params = await searchParams;
  const tag = cleanTag(params.tag);
  const intent = cleanIntent(params.intent);
  const needs = params.sort === "needs";
  const wall = params.wall === "1";
  const feeling = feelingById(params.mood);
  const viewer = await getCurrentUser();
  const feed = await loadHomeFeed({
    viewer: viewer ? { id: viewer.id, region: viewer.region } : null,
    tag,
    intent,
    wall,
    needs,
  });
  const verse = await prisma.passage.findFirst({
    where: { key: dailyVerseKey() },
  });
  const suggestions = feeling
    ? await prisma.passage.findMany({
        where: { tags: { some: { tagSlug: feeling.tag } } },
        take: 3,
        orderBy: { reference: "asc" },
      })
    : [];
  const hello = viewer ? greeting(viewer.timezone) : "Hello";
  const [groups, rooms] = await Promise.all([
    prisma.supportGroup.findMany({ take: 6, orderBy: { createdAt: "asc" }, include: { tag: true } }),
    prisma.listeningSession.findMany({ take: 4, orderBy: { startsAt: "asc" }, include: { passage: true } }),
  ]);

  const verseLine = verse?.text.split(/(?<=\.)\s/)[0] ?? verse?.text;
  const withYou = [
    ...groups.map((group, index) => ({
      href: `/circles/${group.id}`,
      src: artStrip[index % artStrip.length],
      title: group.name,
      line: group.tag.label,
    })),
    ...rooms.map((room, index) => ({
      href: `/sessions/${room.id}`,
      src: artStrip[(index + 2) % artStrip.length],
      title: room.title,
      line: room.passage.reference,
    })),
  ];
  return (
    <div className="grid min-w-0 max-w-full gap-4">
      <div className="flex justify-end">
        <InfoButton text="A word for today only suggests passages. Notes stay under quiet names. Prayer wall counts are gentle, not a score. Mood, circles, topics, and sorts live under Filter." />
      </div>
      {wall ? (
        <Hero src="/art/5-library-header.png" kicker="PRAYER" title="The wall" compact />
      ) : (
        <Hero src="/art/1-feed-header.png" kicker={hello.toUpperCase()} verse={verseLine} compact />
      )}
      {!wall ? <PeopleDrift compact /> : null}
      {!wall && withYou.length === 0 ? (
        <p className="text-[15px] leading-snug text-[#6E6E73]">Circles and listening rooms appear here once someone opens one. The library is ready whenever you want a passage.</p>
      ) : null}
      <HomeToolbar
        signedIn={Boolean(viewer)}
        feelingId={feeling?.id}
        tag={tag}
        intent={intent}
        needs={needs}
        wall={wall}
        suggestions={suggestions.map((passage, index) => ({
          id: passage.id,
          reference: passage.reference,
          src: artStrip[index % artStrip.length],
        }))}
        withYou={wall ? [] : withYou}
        topics={tags.map((item, index) => ({ slug: item.slug, label: item.label, src: artStrip[index % artStrip.length] }))}
      />
      <section className="grid min-w-0 max-w-full gap-3">
        <HomeFeed
          key={`${needs ? "needs" : "newest"}-${tag ?? "all"}-${intent ?? "any"}-${wall ? "wall" : "feed"}-${feed.nearOn ? "near" : ""}-${feed.worldOn ? "world" : ""}`}
          posts={feed.posts}
          nextCursor={feed.nextCursor}
          nearOn={feed.nearOn}
          worldOn={feed.worldOn}
          nearQuiet={feed.nearQuiet}
          showPrompt={feed.showPrompt}
          signedIn={Boolean(viewer)}
          alias={viewer?.alias}
          sort={needs ? "needs" : "newest"}
          tag={tag}
          intent={intent}
          wall={wall}
          placeError={params.error === "place"}
        />
      </section>
    </div>
  );
}
