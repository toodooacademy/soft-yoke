import Link from "next/link";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { identitySelect, greeting, presentUser } from "@/lib/identity";
import { tags } from "@/config/tags";
import { reactions } from "@/config/tags";
import { ago } from "@/lib/format";
import { levelFor } from "@/lib/ranking";
import { PlaceLine } from "@/components/identity";
import { GentleAvatar } from "@/components/identity";
import { ReactionBar } from "@/components/reaction-bar";
import { Badge } from "@/components/ui/badge";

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
  const hello = viewer ? `${greeting(viewer.timezone)}, ${presentUser(viewer).name}.` : "A quiet room is open.";

  return (
    <div>
      <section className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-heading text-4xl">{hello}</h1>
          <p className="mt-2 max-w-xl text-muted-foreground">
            Help can come from anywhere in the world. Names here are quiet names. Regions are shown. Cities are not.
          </p>
        </div>
        <Link href={viewer ? "/compose" : "/login"} className="inline-flex h-11 items-center rounded-full bg-primary px-5 text-sm text-primary-foreground">
          Share what you are carrying
        </Link>
      </section>
      <div className="flex gap-2 overflow-x-auto pb-2">
        <Link href={needs ? "/?sort=needs" : "/"} className={`shrink-0 rounded-full px-3 py-1.5 text-sm ${!tag ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>
          All
        </Link>
        {tags.map((item) => (
          <Link key={item.slug} href={`/?tag=${item.slug}${needs ? "&sort=needs" : ""}`} className={`shrink-0 rounded-full px-3 py-1.5 text-sm ${tag === item.slug ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>
            {item.label}
          </Link>
        ))}
      </div>
      <div className="mt-3 flex gap-2 text-sm">
        <Link href={tag ? `/?tag=${tag}` : "/"} className={!needs ? "text-foreground" : "text-muted-foreground"}>
          Newest
        </Link>
        <span className="text-muted-foreground">·</span>
        <Link href={`/?sort=needs${tag ? `&tag=${tag}` : ""}`} className={needs ? "text-foreground" : "text-muted-foreground"}>
          Needs support
        </Link>
      </div>
      {needs ? <p className="mt-1 text-sm text-muted-foreground">Notes with few replies. A kind word would matter, whenever you have one.</p> : null}
      <div className="mt-5 grid gap-4">
        {posts.map((post) => {
          const identity = presentUser(post.author, { forceAlias: post.anonymous, viewerRegion: viewer?.region });
          const mineReactions = reactionRows.filter((reaction) => reaction.targetId === post.id);
          const counts = Object.fromEntries(reactions.map((emoji) => [emoji, mineReactions.filter((reaction) => reaction.emoji === emoji).length]));
          const mine = mineReactions.find((reaction) => reaction.userId === viewer?.id)?.emoji ?? null;
          return (
            <article key={post.id} className="paper rounded-3xl p-4 sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex gap-3">
                  <GentleAvatar seed={identity.avatarSeed} />
                  <div>
                    {post.anonymous ? (
                      <p className="font-medium">{identity.name}</p>
                    ) : (
                      <Link href={`/profile/${post.authorId}`} className="font-medium hover:text-primary">{identity.name}</Link>
                    )}
                    <PlaceLine identity={identity} />
                    <p className="text-xs text-muted-foreground">{ago(post.createdAt)} · {levelFor(post.author.supportPoints).name}</p>
                  </div>
                </div>
                {identity.aliasMode ? <span className="text-xs text-muted-foreground">Quiet name</span> : null}
              </div>
              <Link href={`/post/${post.id}`} className="mt-3 block text-lg leading-relaxed hover:text-primary">
                {post.summary}
              </Link>
              <div className="mt-3 flex flex-wrap gap-2">
                {post.tags.map((item) => (
                  <Badge key={item.tagSlug} variant="secondary">{item.tag.label}</Badge>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                {viewer ? <ReactionBar targetType="post" targetId={post.id} counts={counts} mine={mine} compact /> : <p className="text-sm text-muted-foreground">Enter to leave a quiet reaction.</p>}
                <Link href={`/post/${post.id}`} className="text-sm text-muted-foreground">
                  {post._count.replies === 0 ? "No replies yet" : `${post._count.replies} ${post._count.replies === 1 ? "reply" : "replies"}`}
                </Link>
              </div>
            </article>
          );
        })}
        {posts.length === 0 ? (
          <div className="paper rounded-3xl p-6">
            <h2 className="font-heading text-2xl">Nothing in this corner yet</h2>
            <p className="mt-2 text-muted-foreground">You can choose another situation, or set down the first note.</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
