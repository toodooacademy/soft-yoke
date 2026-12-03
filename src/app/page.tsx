import Link from "next/link";
import { CloudRain, HeartPulse, Moon, Users, Wind } from "lucide-react";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { identitySelect, greeting, presentUser } from "@/lib/identity";
import { tags, reactions } from "@/config/tags";
import { ExampleBadge, GentleAvatar, PlaceLine } from "@/components/identity";
import { ReactionBar } from "@/components/reaction-bar";
import { Hero, HScroll, InfoButton, PictureCard, SectionTitle } from "@/components/magazine";
import { PeopleDrift } from "@/components/people-drift";
import { artStrip } from "@/components/magazine-art";
import { dailyVerseKey } from "@/lib/daily";
import { feelingById, feelings } from "@/config/feelings";
import { saveMood } from "@/actions/features";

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
  searchParams: Promise<{ tag?: string; sort?: string; wall?: string; mood?: string }>;
}) {
  const params = await searchParams;
  const tag = tags.some((item) => item.slug === params.tag) ? params.tag : undefined;
  const needs = params.sort === "needs";
  const wall = params.wall === "1";
  const feeling = feelingById(params.mood);
  const viewer = await getCurrentUser();
  const posts = await prisma.post.findMany({
    where: {
      hidden: false,
      ...(wall ? { prayerRequest: true } : {}),
      ...(tag ? { tags: { some: { tagSlug: tag } } } : {}),
    },
    include: {
      author: { select: identitySelect },
      tags: { include: { tag: true } },
      _count: { select: { replies: true } },
    },
    orderBy: needs ? [{ replies: { _count: "asc" } }, { createdAt: "desc" }] : { createdAt: "desc" },
    take: 40,
  });
  const reactionRows = posts.length
    ? await prisma.reaction.findMany({
        where: { targetType: "post", targetId: { in: posts.map((item) => item.id) } },
      })
    : [];
  const prayerRows = posts.length
    ? await prisma.prayer.groupBy({
        by: ["postId"],
        where: { postId: { in: posts.map((item) => item.id) } },
        _count: true,
      })
    : [];
  const prayerCounts = new Map(prayerRows.map((row) => [row.postId, row._count]));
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
            <Link href={tag ? `/?tag=${tag}` : "/"} className={!needs && !wall ? "text-[#1C1C1E]" : "text-[#8E8E93]"}>Newest</Link>
            <Link href={`/?sort=needs${tag ? `&tag=${tag}` : ""}`} className={needs ? "text-[#1C1C1E]" : "text-[#8E8E93]"}>Needs support</Link>
            <Link href={`/?wall=1${tag ? `&tag=${tag}` : ""}`} className={wall ? "text-[#1C1C1E]" : "text-[#8E8E93]"}>Prayer</Link>
          </div>
        </div>
        <HScroll>
          {iconTags.concat(moreTags.map((item) => ({ ...item, icon: CloudRain }))).slice(0, 8).map((item, index) => {
            const on = tag === item.slug;
            return (
              <Link key={item.slug} href={on ? "/" : `/?tag=${item.slug}${wall ? "&wall=1" : ""}`} className="w-[112px] shrink-0">
                <img src={artStrip[index % artStrip.length]} alt="" className={`h-16 w-full rounded-[14px] object-cover object-[center_62%] ${on ? "ring-2 ring-[#1C1C1E]" : ""}`} />
                <p className="mt-1 text-[13px] font-semibold">{item.label}</p>
              </Link>
            );
          })}
        </HScroll>
        {posts.length === 0 ? (
          <div className="rounded-[22px] bg-white px-4 py-8 text-center">
            <img src="/art/6-empty-no-posts.png" alt="" width={640} height={480} className="mx-auto h-auto w-36" />
            <p className="mt-3 text-[15px] text-[#6E6E73]">No notes here.</p>
          </div>
        ) : null}
        {posts.map((post) => {
          const identity = presentUser(post.author, { forceAlias: post.anonymous, viewerRegion: viewer?.region });
          const mineReactions = reactionRows.filter((reaction) => reaction.targetId === post.id);
          const counts = Object.fromEntries(reactions.map((emoji) => [emoji, mineReactions.filter((reaction) => reaction.emoji === emoji).length]));
          const mine = mineReactions.find((reaction) => reaction.userId === viewer?.id)?.emoji ?? null;
          return (
            <article key={post.id} className="rounded-[22px] bg-white p-4">
              <div className="flex items-center gap-2.5">
                <GentleAvatar seed={identity.avatarSeed} name={identity.name} size={36} />
                <div className="min-w-0">
                  <p className="flex items-center gap-1.5 text-[15px] font-semibold">
                    {post.anonymous ? identity.name : <Link href={`/profile/${post.authorId}`}>{identity.name}</Link>}
                    {identity.example ? <ExampleBadge /> : null}
                  </p>
                  <PlaceLine identity={identity} compact />
                </div>
              </div>
              <Link href={`/post/${post.id}`} className="mt-3 block text-[17px] leading-snug">{post.summary}</Link>
              {post.prayerRequest ? (
                <p className="mt-2 text-[15px] text-[#6E6E73]">
                  {post.answered ? "Answered. " : ""}
                  {(prayerCounts.get(post.id) ?? 0) === 0 ? "On the wall." : `${prayerCounts.get(post.id)} prayed.`}
                </p>
              ) : null}
              <div className="mt-3 flex items-end justify-between gap-2">
                <Link href={`/post/${post.id}`} className="text-[13px] text-[#8E8E93]">{post._count.replies === 0 ? "No replies" : `${post._count.replies} replies`}</Link>
                {viewer ? <ReactionBar targetType="post" targetId={post.id} counts={counts} mine={mine} compact /> : null}
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
