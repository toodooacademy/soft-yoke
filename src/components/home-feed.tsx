"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import Link from "next/link";
import type { FeedPost } from "@/lib/feed-types";
import { intentLabel } from "@/config/intents";
import { ExampleBadge, GentleAvatar, PlaceLine } from "@/components/identity";
import { LocationOptIn } from "@/components/location-controls";
import { ReactionBar } from "@/components/reaction-bar";
import { setFeedScope } from "@/actions/feed";
import { togglePrayer } from "@/actions/features";
import { ReplyComposer } from "@/components/reply-desk";
import { PlainReading } from "@/components/plain-words";
import { CrisisNote } from "@/components/crisis-note";
import { countLabel } from "@/lib/format";

function ScopeToggles({ nearOn, worldOn }: { nearOn: boolean; worldOn: boolean }) {
  const pill = (on: boolean) => `h-10 rounded-full px-4 text-[15px] disabled:opacity-100 ${on ? "bg-[#1C1C1E] text-white" : "bg-white text-[#6E6E73]"}`;
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Whose notes">
      <form action={setFeedScope}>
        <input type="hidden" name="near" value={nearOn ? "0" : "1"} />
        <input type="hidden" name="world" value={worldOn ? "1" : "0"} />
        <button type="submit" aria-pressed={nearOn} disabled={nearOn && !worldOn} className={pill(nearOn)}>
          Near you
        </button>
      </form>
      <form action={setFeedScope}>
        <input type="hidden" name="near" value={nearOn ? "1" : "0"} />
        <input type="hidden" name="world" value={worldOn ? "0" : "1"} />
        <button type="submit" aria-pressed={worldOn} disabled={worldOn && !nearOn} className={pill(worldOn)}>
          Worldwide
        </button>
      </form>
    </div>
  );
}

function PassageForThis({ passage }: { passage: FeedPost["passages"][number] }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button type="button" onClick={() => setOpen((value) => !value)} className="text-left text-[12px] font-semibold text-[#2C4A7A]" aria-expanded={open}>
        A passage for this
      </button>
      <p className="text-[12px] text-[#6B4E2E]">{passage.reference} · KJV</p>
      {open ? (
        <div className="mt-1">
          <p className="text-[14px] leading-snug">{passage.text}</p>
          <PlainReading plain={passage.plain} note={passage.plainNote} reference={passage.reference} tone="ios" />
          <Link href={`/library/passage/${passage.id}`} className="mt-1 inline-block text-[12px] text-[#2C4A7A]">Open the passage</Link>
        </div>
      ) : null}
    </div>
  );
}

function PrayWith({ post }: { post: FeedPost }) {
  const [count, setCount] = useState(post.prayerCount);
  const [mine, setMine] = useState(post.prayed);
  const [pending, start] = useTransition();

  function tap() {
    start(async () => {
      const result = await togglePrayer(post.id);
      if (!result.ok) return;
      setCount(result.count);
      setMine(result.mine);
    });
  }

  return (
    <div className="grid gap-1">
      <button
        type="button"
        onClick={tap}
        disabled={pending}
        aria-pressed={mine}
        className={`h-9 rounded-full px-3 text-[13px] ${mine ? "bg-[#1C1C1E] text-white" : "bg-[#F4EFE4] text-[#1C1C1E]"}`}
      >
        {mine ? "Praying with you" : "Pray with"}
        {count > 0 ? ` · ${count}` : ""}
      </button>
      {post.passages[0] ? <PassageForThis passage={post.passages[0]} /> : null}
    </div>
  );
}

function PostCard({ post, signedIn, showBadge, alias }: { post: FeedPost; signedIn: boolean; showBadge: boolean; alias?: string }) {
  return (
    <article className="rounded-[22px] bg-white p-4">
      <div className="flex items-start gap-2.5">
        <GentleAvatar seed={post.identity.avatarSeed} name={post.identity.name} size={36} />
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-1.5 text-[15px] font-semibold">
            {post.anonymous ? post.identity.name : <Link href={`/profile/${post.authorId}`}>{post.identity.name}</Link>}
            {post.identity.example ? <ExampleBadge /> : null}
            {showBadge ? (
              <span className="rounded-full bg-[#E9D8BE] px-2 py-0.5 text-[11px] font-semibold tracking-wide text-[#6B4E2E]">
                {post.nearby ? "Nearby" : "Worldwide"}
              </span>
            ) : null}
          </p>
          {post.nearby ? null : <PlaceLine identity={post.identity} compact />}
        </div>
      </div>
      <p className="mt-2 text-[12px] tracking-wide text-[#6B4E2E]">{intentLabel(post.intent)}</p>
      <Link href={`/post/${post.id}`} className="mt-1 block text-[17px] leading-snug">{post.summary}</Link>
      {post.care ? <div className="mt-3"><CrisisNote compact /></div> : null}
      {post.answered ? <p className="mt-2 text-[15px] text-[#6E6E73]">Answered.</p> : null}
      <div className="mt-3 grid gap-2 border-t border-[rgba(60,60,67,0.12)] pt-3">
        {signedIn ? <ReactionBar targetType="post" targetId={post.id} counts={post.counts} mine={post.mine} compact /> : (
          <Link href="/login" className="text-[13px] text-[#2C4A7A]">Sign in to sit with this</Link>
        )}
        {signedIn ? (
          <div className="flex flex-wrap items-start gap-2">
            <ReplyComposer postId={post.id} alias={alias ?? ""} passages={post.passages.map((passage) => ({ ...passage, tags: [] }))} embedded />
            <PrayWith post={post} />
          </div>
        ) : null}
        <Link href={`/post/${post.id}`} className="text-[13px] text-[#8E8E93]">{post.replyCount === 0 ? "Be the first to sit with this" : countLabel(post.replyCount, "reply", "replies")}</Link>
      </div>
    </article>
  );
}

export function HomeFeed({
  posts,
  nextCursor,
  nearOn,
  worldOn,
  nearQuiet,
  showPrompt,
  signedIn,
  alias,
  sort,
  tag,
  intent,
  wall,
  placeError,
}: {
  posts: FeedPost[];
  nextCursor: string | null;
  nearOn: boolean;
  worldOn: boolean;
  nearQuiet: boolean;
  showPrompt: boolean;
  signedIn: boolean;
  alias?: string;
  sort: "newest" | "needs";
  tag?: string;
  intent?: string;
  wall: boolean;
  placeError: boolean;
}) {
  const [items, setItems] = useState(posts);
  const [cursor, setCursor] = useState(nextCursor);
  const [loading, setLoading] = useState(false);
  const cursorRef = useRef(nextCursor);
  const loadingRef = useRef(false);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const queryRef = useRef({ sort, tag, intent, wall });
  queryRef.current = { sort, tag, intent, wall };
  const showBadge = nearOn && worldOn;

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || !cursor || nearQuiet) return;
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
        if (query.intent) params.set("intent", query.intent);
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
  }, [cursor, nearQuiet]);

  return (
    <div className="grid gap-4">
      {showPrompt ? <LocationOptIn placeError={placeError} /> : null}
      <ScopeToggles nearOn={nearOn} worldOn={worldOn} />
      {nearQuiet ? (
        <section className="rounded-[22px] bg-[#E9D8BE] px-4 py-5">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-[#7A5B32]">NEAR YOU</p>
          <h2 className="library-quote mt-1 text-[28px] leading-none">A quiet radius</h2>
          <p className="mt-2 text-[15px] leading-snug">There aren’t enough notes nearby to show this without pointing at people. Worldwide is open whenever you want it.</p>
          <form action={setFeedScope}>
            <input type="hidden" name="near" value="1" />
            <input type="hidden" name="world" value="1" />
            <button type="submit" className="mt-3 h-10 rounded-full bg-[#1C1C1E] px-4 text-[15px] text-white">
              Show worldwide
            </button>
          </form>
        </section>
      ) : null}
      {items.map((post) => (
        <PostCard key={post.id} post={post} signedIn={signedIn} showBadge={showBadge} alias={alias} />
      ))}
      {!nearQuiet && items.length === 0 ? (
        <div className="rounded-[22px] bg-white px-4 py-8 text-center">
          <img src="/art/6-empty-no-posts.png" alt="" width={640} height={480} className="mx-auto h-auto w-36" />
          <p className="mt-3 text-[15px] leading-snug text-[#6E6E73]">No notes yet. Be the first to share a quiet word.</p>
          <Link href={signedIn ? "/compose" : "/signup"} className="mt-3 inline-flex h-10 items-center rounded-full bg-[#2C4A7A] px-4 text-[15px] text-white">
            {signedIn ? "Share a note" : "Create a quiet name"}
          </Link>
        </div>
      ) : null}
      <div ref={sentinelRef} className="h-6">
        {loading ? <p className="text-center text-[13px] text-[#8E8E93]">Loading more</p> : null}
        {!nearQuiet && !cursor && items.length > 0 ? <p className="text-center text-[13px] text-[#8E8E93]">That is all for now.</p> : null}
      </div>
    </div>
  );
}
