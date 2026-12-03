"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { FeedPost } from "@/lib/feed-types";
import { ExampleBadge, GentleAvatar, PlaceLine } from "@/components/identity";
import { LocationOptIn } from "@/components/location-controls";
import { ReactionBar } from "@/components/reaction-bar";

function SectionBanner({ kicker, title, line }: { kicker: string; title: string; line: string }) {
  return (
    <div className="rounded-[22px] bg-[#E9D8BE] px-4 py-4">
      <p className="text-[11px] font-semibold tracking-[0.16em] text-[#7A5B32]">{kicker}</p>
      <h2 className="library-quote mt-1 text-[32px] leading-none text-[#1C1C1E]">{title}</h2>
      <p className="mt-2 text-[13px] leading-snug text-[#5C5348]">{line}</p>
    </div>
  );
}

function PostCard({ post, signedIn, compact = false }: { post: FeedPost; signedIn: boolean; compact?: boolean }) {
  return (
    <article className={`rounded-[22px] bg-white p-4 ${compact ? "w-[240px] shrink-0" : ""}`}>
      <div className="flex items-center gap-2.5">
        <GentleAvatar seed={post.identity.avatarSeed} name={post.identity.name} size={36} />
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-[15px] font-semibold">
            {post.anonymous ? post.identity.name : <Link href={`/profile/${post.authorId}`}>{post.identity.name}</Link>}
            {post.identity.example ? <ExampleBadge /> : null}
          </p>
          <PlaceLine identity={post.identity} compact />
        </div>
      </div>
      {post.nearby ? <p className="mt-2 text-[12px] font-semibold tracking-wide text-[#6B4E2E]">Nearby</p> : null}
      <Link href={`/post/${post.id}`} className={`mt-2 block text-[17px] leading-snug ${compact ? "line-clamp-4" : ""}`}>{post.summary}</Link>
      {post.prayerRequest ? (
        <p className="mt-2 text-[15px] text-[#6E6E73]">
          {post.answered ? "Answered. " : ""}
          {post.prayerCount === 0 ? "On the wall." : `${post.prayerCount} prayed.`}
        </p>
      ) : null}
      <div className="mt-3 flex items-end justify-between gap-2">
        <Link href={`/post/${post.id}`} className="text-[13px] text-[#8E8E93]">{post.replyCount === 0 ? "No replies" : `${post.replyCount} replies`}</Link>
        {signedIn ? <ReactionBar targetType="post" targetId={post.id} counts={post.counts} mine={post.mine} compact /> : null}
      </div>
    </article>
  );
}

export function HomeFeed({
  nearby,
  posts,
  nextCursor,
  showPrompt,
  signedIn,
  sort,
  tag,
  wall,
  placeError,
}: {
  nearby: FeedPost[];
  posts: FeedPost[];
  nextCursor: string | null;
  showPrompt: boolean;
  signedIn: boolean;
  sort: "newest" | "needs";
  tag?: string;
  wall: boolean;
  placeError: boolean;
}) {
  const [items, setItems] = useState(posts);
  const [cursor, setCursor] = useState(nextCursor);
  const [loading, setLoading] = useState(false);
  const cursorRef = useRef(nextCursor);
  const loadingRef = useRef(false);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const queryRef = useRef({ sort, tag, wall });
  queryRef.current = { sort, tag, wall };

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || !cursor) return;
    let cancelled = false;

    async function loadMore() {
      const current = cursorRef.current;
      if (!current || loadingRef.current) return;
      loadingRef.current = true;
      setLoading(true);
      try {
        const params = new URLSearchParams({ cursor: current });
        const query = queryRef.current;
        if (query.sort === "needs") params.set("sort", "needs");
        if (query.tag) params.set("tag", query.tag);
        if (query.wall) params.set("wall", "1");
        const response = await fetch(`/api/feed?${params.toString()}`, { cache: "no-store" });
        if (!response.ok || cancelled) return;
        const data = (await response.json()) as { posts: FeedPost[]; nextCursor: string | null };
        setItems((currentItems) => {
          const seen = new Set(currentItems.map((item) => item.id));
          return [...currentItems, ...data.posts.filter((item) => !seen.has(item.id))];
        });
        cursorRef.current = data.nextCursor;
        setCursor(data.nextCursor);
      } finally {
        loadingRef.current = false;
        setLoading(false);
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) void loadMore();
      },
      { rootMargin: "320px" },
    );
    observer.observe(node);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [cursor]);

  return (
    <div className="grid gap-6">
      {showPrompt ? <LocationOptIn placeError={placeError} /> : null}
      {nearby.length > 0 ? (
        <section id="near-you" className="grid scroll-mt-16 gap-3" aria-label="Near you">
          <SectionBanner
            kicker="NEAR YOU"
            title="Near you"
            line="People who may be going through the same thing. No map, no city, and no distance."
          />
          <div className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-1">
            {nearby.map((post) => (
              <PostCard key={post.id} post={post} signedIn={signedIn} compact />
            ))}
          </div>
        </section>
      ) : null}
      <section id="worldwide" className="grid scroll-mt-16 gap-3" aria-label="Worldwide">
        <SectionBanner
          kicker="WORLDWIDE"
          title="Worldwide"
          line={sort === "needs" ? "Fewest replies first, from anywhere." : "Newest notes, from anywhere."}
        />
        {items.length === 0 ? (
          <div className="rounded-[22px] bg-white px-4 py-8 text-center">
            <img src="/art/6-empty-no-posts.png" alt="" width={640} height={480} className="mx-auto h-auto w-36" />
            <p className="mt-3 text-[15px] text-[#6E6E73]">No notes here.</p>
          </div>
        ) : null}
        {items.map((post) => (
          <PostCard key={post.id} post={post} signedIn={signedIn} />
        ))}
        <div ref={sentinelRef} className="h-6">
          {loading ? <p className="text-center text-[13px] text-[#8E8E93]">Loading more</p> : null}
          {!cursor && items.length > 0 ? <p className="text-center text-[13px] text-[#8E8E93]">That is all for now.</p> : null}
        </div>
      </section>
    </div>
  );
}
