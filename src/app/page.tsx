import Link from "next/link";
import { CloudRain, HeartPulse, Moon, Users, Wind } from "lucide-react";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { identitySelect, greeting, presentUser } from "@/lib/identity";
import { tags, reactions } from "@/config/tags";
import { ExampleBadge, GentleAvatar, PlaceLine } from "@/components/identity";
import { ReactionBar } from "@/components/reaction-bar";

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
  searchParams: Promise<{ tag?: string; sort?: string }>;
}) {
  const params = await searchParams;
  const tag = tags.some((item) => item.slug === params.tag) ? params.tag : undefined;
  const needs = params.sort === "needs";
  const viewer = await getCurrentUser();
  const posts = await prisma.post.findMany({
    where: {
      hidden: false,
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
  const who = viewer ? presentUser(viewer).name : "friend";
  const hello = viewer ? greeting(viewer.timezone) : "Hello";
  const moreTags = tags.filter((item) => !iconTags.some((icon) => icon.slug === item.slug));

  return (
    <div>
      <h1 className="font-display text-[34px] leading-[1.02] font-bold tracking-[-0.045em] whitespace-pre-line">
        {`${hello},\n${who}.`}
      </h1>
      <img src="/art/1-feed-header.png" alt="" width={1600} height={900} className="mt-4 h-auto w-full rounded-[18px]" loading="lazy" />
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
        <Link href={tag ? `/?tag=${tag}` : "/"} className={needs ? "text-[#8E8E93]" : "text-[#007AFF]"}>Newest</Link>
        <Link href={`/?sort=needs${tag ? `&tag=${tag}` : ""}`} className={needs ? "text-[#007AFF]" : "text-[#8E8E93]"}>Needs support</Link>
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
