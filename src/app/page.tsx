import Link from "next/link";
import { CloudRain, HeartPulse, Moon, Users, Wind } from "lucide-react";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { greeting } from "@/lib/identity";
import { tags } from "@/config/tags";
import { HomeFeed } from "@/components/home-feed";
import { cleanIntent, cleanTag, loadHomeFeed } from "@/lib/feed";
import { noteIntents } from "@/config/intents";
import { Hero, HScroll, InfoButton, PictureCard, SectionTitle } from "@/components/magazine";
import { PeopleDrift } from "@/components/people-drift";
import { artStrip } from "@/components/magazine-art";
import { dailyVerseKey } from "@/lib/daily";
import { feelingById, feelings } from "@/config/feelings";
import { saveMood } from "@/actions/features";

function feedQuery(next: { tag?: string; intent?: string; sort?: string; wall?: boolean }) {
  const params = new URLSearchParams();
  if (next.sort) params.set("sort", next.sort);
  if (next.tag) params.set("tag", next.tag);
  if (next.intent) params.set("intent", next.intent);
  if (next.wall) params.set("wall", "1");
  const query = params.toString();
  return query ? `/?${query}` : "/";
}

const iconTags = [
  { slug: "grief", label: "Grief", icon: CloudRain },
  { slug: "anxiety", label: "Anxiety", icon: Wind },
  { slug: "family", label: "Family", icon: Users },
  { slug: "health", label: "Health", icon: HeartPulse },
  { slug: "loneliness", label: "Lonely", icon: Moon },
];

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
  const moreTags = tags.filter((item) => !iconTags.some((icon) => icon.slug === item.slug));
  const [groups, rooms] = await Promise.all([
    prisma.supportGroup.findMany({ take: 6, orderBy: { createdAt: "asc" }, include: { tag: true } }),
    prisma.listeningSession.findMany({ take: 4, orderBy: { startsAt: "asc" }, include: { passage: true } }),
  ]);

  const verseLine = verse?.text.split(/(?<=\.)\s/)[0] ?? verse?.text;
  return (
    <div className="grid gap-6">
      <div className="flex justify-end">
        <InfoButton text="A word for today only suggests passages. Notes stay under quiet names. Prayer wall counts are gentle, not a score." />
      </div>
      {wall ? (
        <Hero src="/art/5-library-header.png" kicker="PRAYER" title="The wall" />
      ) : (
        <Hero src="/art/1-feed-header.png" kicker={hello.toUpperCase()} verse={verseLine} />
      )}
      {!wall ? <PeopleDrift compact /> : null}
      {!wall ? (
        <div className="flex flex-wrap gap-2">
          {feelings.map((item) => (
            viewer ? (
              <form key={item.id} action={saveMood}>
                <input type="hidden" name="mood" value={item.id} />
                <button type="submit" className={`h-8 rounded-full px-3 text-[13px] ${feeling?.id === item.id ? "bg-[#1C1C1E] text-white" : "bg-white text-[#1C1C1E]"}`}>
                  {item.label}
                </button>
              </form>
            ) : (
              <Link key={item.id} href={`/?mood=${item.id}`} className={`inline-flex h-8 items-center rounded-full px-3 text-[13px] ${feeling?.id === item.id ? "bg-[#1C1C1E] text-white" : "bg-white"}`}>
                {item.label}
              </Link>
            )
          ))}
        </div>
      ) : null}
      {feeling && suggestions.length > 0 ? (
        <HScroll>
          {suggestions.map((passage, index) => (
            <PictureCard key={passage.id} href={`/library/passage/${passage.id}`} src={artStrip[index % artStrip.length]} title={passage.reference} line={feeling.label} />
          ))}
        </HScroll>
      ) : null}
      {!wall ? (
        <section className="grid gap-3">
          <SectionTitle>With you</SectionTitle>
          <HScroll>
            {groups.map((group, index) => (
              <PictureCard key={group.id} href={`/circles/${group.id}`} src={artStrip[index % artStrip.length]} title={group.name} line={group.tag.label} />
            ))}
            {rooms.map((room, index) => (
              <PictureCard key={room.id} href={`/sessions/${room.id}`} src={artStrip[(index + 2) % artStrip.length]} title={room.title} line={room.passage.reference} />
            ))}
          </HScroll>
        </section>
      ) : null}
      <section className="grid gap-3">
        <div className="flex items-end justify-between gap-3">
          <SectionTitle>{wall ? "Prayers" : "Notes"}</SectionTitle>
          <div className="flex gap-3 pb-1 text-[13px] whitespace-nowrap">
            <Link href={feedQuery({ tag, intent })} className={!needs && !wall ? "text-[#1C1C1E]" : "text-[#8E8E93]"}>Newest</Link>
            <Link href={feedQuery({ tag, intent, sort: "needs" })} className={needs ? "text-[#1C1C1E]" : "text-[#8E8E93]"}>Needs support</Link>
            <Link href={feedQuery({ tag, intent, wall: true })} className={wall ? "text-[#1C1C1E]" : "text-[#8E8E93]"}>Prayer</Link>
          </div>
        </div>
        <HScroll>
          {iconTags.concat(moreTags.map((item) => ({ ...item, icon: CloudRain }))).slice(0, 8).map((item, index) => {
            const on = tag === item.slug;
            return (
              <Link key={item.slug} href={on ? feedQuery({ intent, wall }) : feedQuery({ tag: item.slug, intent, wall })} className="w-[112px] shrink-0">
                <img src={artStrip[index % artStrip.length]} alt="" className={`h-16 w-full rounded-[14px] object-cover object-[center_62%] ${on ? "ring-2 ring-[#1C1C1E]" : ""}`} />
                <p className="mt-1 text-[13px] font-semibold">{item.label}</p>
              </Link>
            );
          })}
        </HScroll>
        <div className="flex flex-wrap gap-2" aria-label="Note intent">
          <Link href={feedQuery({ tag, sort: needs ? "needs" : undefined, wall })} className={`shrink-0 rounded-full px-3 py-1.5 text-[13px] ${!intent ? "bg-[#1C1C1E] text-white" : "bg-white text-[#1C1C1E]"}`}>All</Link>
          {noteIntents.map((item) => (
            <Link key={item.id} href={feedQuery({ tag, intent: item.id, sort: needs ? "needs" : undefined, wall })} className={`shrink-0 rounded-full px-3 py-1.5 text-[13px] ${intent === item.id ? "bg-[#1C1C1E] text-white" : "bg-[#F4EFE4] text-[#1C1C1E]"}`}>
              {item.label}
            </Link>
          ))}
        </div>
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
