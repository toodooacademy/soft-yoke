import Link from "next/link";
import { CloudRain, HeartPulse, Moon, Users, Wind } from "lucide-react";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { identitySelect, greeting, presentUser } from "@/lib/identity";
import { tags, reactions } from "@/config/tags";
import { ExampleBadge, GentleAvatar, PlaceLine } from "@/components/identity";
import { ReactionBar } from "@/components/reaction-bar";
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
  const who = viewer ? presentUser(viewer).name : "friend";
  const hello = viewer ? greeting(viewer.timezone) : "Hello";
  const moreTags = tags.filter((item) => !iconTags.some((icon) => icon.slug === item.slug));

  return (
    <div>
      <h1 className="font-display text-[34px] leading-[1.02] font-bold tracking-[-0.045em] whitespace-pre-line">
        {`${hello},\n${who}.`}
      </h1>
      {wall ? null : <img src="/art/1-feed-header.png" alt="" width={1600} height={900} className="mt-4 h-auto w-full rounded-[18px]" loading="lazy" />}
      {!wall && verse ? (
        <section className="ios-card mt-4 p-4">
          <p className="text-[12px] font-semibold tracking-[0.04em] text-[#8E8E93]">TODAY</p>
          <p className="mt-1 text-[13px] font-semibold text-[#007AFF]">{verse.reference}</p>
          <p className="mt-1 text-[15px] leading-[1.35]">{verse.text}</p>
          <p className="mt-3 text-[13px] text-[#6C6C70]">One word for today, if you want. It only suggests passages.</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {feelings.map((item) => (
              viewer ? (
                <form key={item.id} action={saveMood}>
                  <input type="hidden" name="mood" value={item.id} />
                  <button type="submit" className={`h-8 rounded-full px-3 text-[13px] ${feeling?.id === item.id ? "bg-[#007AFF] text-white" : "bg-[#F2F2F7] text-[#1C1C1E]"}`}>
                    {item.label}
                  </button>
                </form>
              ) : (
                <Link key={item.id} href={`/?mood=${item.id}`} className={`inline-flex h-8 items-center rounded-full px-3 text-[13px] ${feeling?.id === item.id ? "bg-[#007AFF] text-white" : "bg-[#F2F2F7]"}`}>
                  {item.label}
                </Link>
              )
            ))}
          </div>
          {feeling && suggestions.length > 0 ? (
            <ul className="mt-3 grid gap-2">
              {suggestions.map((passage) => (
                <li key={passage.id}>
                  <Link href={`/library/passage/${passage.id}`} className="text-[14px] text-[#007AFF]">{passage.reference}</Link>
                  <p className="text-[13px] text-[#6C6C70]">{passage.text.slice(0, 140)}</p>
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ) : null}
      <div className="mt-4 grid grid-cols-5 gap-2">
        {iconTags.map((item) => {
          const Icon = item.icon;
          const on = tag === item.slug;
          return (
            <Link
              key={item.slug}
              href={on ? (needs ? "/?sort=needs" : "/") : `/?tag=${item.slug}${needs ? "&sort=needs" : ""}`}
              className="flex h-[74px] flex-col items-center justify-center gap-1 rounded-[16px] bg-white shadow-[0_1px_0_rgba(0,0,0,.04)]"
            >
              <Icon size={22} strokeWidth={1.75} color={on ? "#007AFF" : "#1C1C1E"} />
              <span className="text-[10px] text-[#6C6C70]">{item.label}</span>
            </Link>
          );
        })}
      </div>
      <div className="mt-3 flex flex-nowrap gap-3 overflow-x-auto text-[13px] whitespace-nowrap">
        <Link href={tag ? `/?tag=${tag}` : "/"} className={!needs && !wall ? "text-[#007AFF]" : "text-[#8E8E93]"}>Newest</Link>
        <Link href={`/?sort=needs${tag ? `&tag=${tag}` : ""}`} className={needs ? "text-[#007AFF]" : "text-[#8E8E93]"}>Needs support</Link>
        <Link href={`/?wall=1${tag ? `&tag=${tag}` : ""}`} className={wall ? "text-[#007AFF]" : "text-[#8E8E93]"}>Prayer wall</Link>
        {moreTags.map((item) => (
          <Link key={item.slug} href={`/?tag=${item.slug}${needs ? "&sort=needs" : ""}`} className={`shrink-0 ${tag === item.slug ? "text-[#007AFF]" : "text-[#8E8E93]"}`}>
            {item.label}
          </Link>
        ))}
      </div>
      <section className="ios-card mt-4 overflow-hidden">
        {posts.length === 0 ? (
          <div className="px-4 py-8 text-center">
            <img src="/art/6-empty-no-posts.png" alt="" width={640} height={480} className="mx-auto h-auto w-44" loading="lazy" />
            <p className="mt-3 text-[15px] text-[#8E8E93]">No notes here.</p>
          </div>
        ) : null}
        {posts.map((post, index) => {
          const identity = presentUser(post.author, { forceAlias: post.anonymous, viewerRegion: viewer?.region });
          const mineReactions = reactionRows.filter((reaction) => reaction.targetId === post.id);
          const counts = Object.fromEntries(reactions.map((emoji) => [emoji, mineReactions.filter((reaction) => reaction.emoji === emoji).length]));
          const mine = mineReactions.find((reaction) => reaction.userId === viewer?.id)?.emoji ?? null;
          return (
            <article key={post.id} className={`px-4 py-3.5 ${index > 0 ? "border-t border-[rgba(60,60,67,0.12)]" : ""}`}>
              <div className="flex items-center gap-2.5">
                <GentleAvatar seed={identity.avatarSeed} name={identity.name} size={36} />
                <div className="min-w-0">
                  <p className="flex items-center gap-1.5">
                    {post.anonymous ? (
                      <span className="text-[15px] font-semibold">{identity.name}</span>
                    ) : (
                      <Link href={`/profile/${post.authorId}`} className="text-[15px] font-semibold">{identity.name}</Link>
                    )}
                    {identity.example ? <ExampleBadge /> : null}
                  </p>
                  <PlaceLine identity={identity} compact />
                </div>
              </div>
              <Link href={`/post/${post.id}`} className="mt-2 block text-[15px] leading-[1.35]">
                {post.summary}
              </Link>
              {post.prayerRequest ? (
                <p className="mt-1 text-[12px] text-[#6C6C70]">
                  {post.answered ? "Answered. " : ""}
                  {(prayerCounts.get(post.id) ?? 0) === 0 ? "On the prayer wall." : `${prayerCounts.get(post.id)} prayed.`}
                </p>
              ) : null}
              <div className="mt-2.5 flex items-end justify-between gap-2">
                <div className="flex flex-wrap gap-1">
                  {post.tags.map((item) => (
                    <span key={item.tagSlug} className="rounded-[8px] bg-[#F2F2F7] px-1.5 py-0.5 text-[11px] text-[#6C6C70]">
                      {item.tag.label}
                    </span>
                  ))}
                  <Link href={`/post/${post.id}`} className="self-center text-[11px] text-[#8E8E93]">
                    {post._count.replies === 0 ? "No replies" : `${post._count.replies}`}
                  </Link>
                </div>
                {viewer ? <ReactionBar targetType="post" targetId={post.id} counts={counts} mine={mine} compact /> : null}
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
