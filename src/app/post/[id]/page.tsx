import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { identitySelect, presentUser } from "@/lib/identity";
import { reactions } from "@/config/tags";
import { ago } from "@/lib/format";
import { needsCare } from "@/lib/crisis";
import { suggestPassages, toPassageLite } from "@/lib/passages";
import { markAnswered, prayForPost, sendThanks } from "@/actions/features";
import { TranslateText } from "@/components/translate-text";
import { PageKicker } from "@/components/magazine";
import { ExampleBadge, GentleAvatar, PlaceLine } from "@/components/identity";
import { ReactionBar } from "@/components/reaction-bar";
import { ReportDialog } from "@/components/report-dialog";
import { BlockDialog } from "@/components/block-dialog";
import { blockedAuthorIds } from "@/lib/blocks";
import { ReplyDesk } from "@/components/reply-desk";
import { PlainWords } from "@/components/plain-words";
import { CrisisNote } from "@/components/crisis-note";
import { intentLabel } from "@/config/intents";
import { viewerSeesNearby } from "@/lib/feed";

const kindLabel: Record<string, string> = {
  relatable: "I'm going through this too",
  support: "Words of support",
  scripture: "A scripture passage",
  quick: "A quiet word",
};

export default async function PostPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ reported?: string; blocked?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  const viewer = await getCurrentUser();
  const blocked = new Set(await blockedAuthorIds(viewer?.id));
  const post = await prisma.post.findUnique({
    where: { id },
    include: {
      author: { select: identitySelect },
      tags: { include: { tag: true } },
      replies: {
        where: { hidden: false },
        orderBy: { createdAt: "asc" },
        include: {
          author: { select: identitySelect },
          passage: true,
          appreciations: true,
        },
      },
    },
  });
  if (!post || (post.hidden && !viewer?.isAdmin && !viewer?.isModerator)) notFound();
  const authorBlocked = blocked.has(post.authorId);
  const visibleReplies = post.replies.filter((reply) => !blocked.has(reply.authorId));
  if (authorBlocked) {
    const hiddenName = presentUser(post.author, { forceAlias: true, viewerRegion: viewer?.region }).name;
    return (
      <article className="grid gap-4">
        <PageKicker info="Blocking hides someone’s notes and replies for you. You can undo it on the You tab. They are not told." />
        {query.blocked ? <p className="text-[15px] text-[#6E6E73]">Blocked. Their notes and replies are hidden for you.</p> : null}
        <div className="ios-card p-4">
          <h1 className="text-[22px] leading-snug">Hidden</h1>
          <p className="mt-2 text-[15px] leading-snug text-[#6E6E73]">
            You blocked {hiddenName}. Their notes and replies stay out of your view. You can undo this on the You tab.
          </p>
          <Link href="/profile/me" className="mt-4 inline-block text-[15px] text-[#2C4A7A]">Open You</Link>
        </div>
      </article>
    );
  }
  const prayerCount = post.prayerRequest ? await prisma.prayer.count({ where: { postId: post.id } }) : 0;
  const prayed = viewer && post.prayerRequest
    ? await prisma.prayer.findUnique({ where: { postId_userId: { postId: post.id, userId: viewer.id } } })
    : null;
  const reactionRows = await prisma.reaction.findMany({
    where: {
      OR: [
        { targetType: "post", targetId: post.id },
        ...(visibleReplies.length
          ? [{ targetType: "reply" as const, targetId: { in: visibleReplies.map((reply) => reply.id) } }]
          : []),
      ],
    },
  });
  const tagSlugs = post.tags.map((tag) => tag.tagSlug);
  const care = needsCare(tagSlugs, `${post.summary}\n${post.details ?? ""}`);
  const library = await prisma.passage.findMany({ include: { tags: true } });
  const passages = suggestPassages(
    library.map((passage) => toPassageLite(passage)),
    tagSlugs,
    `${post.summary}\n${post.details ?? ""}`,
  );
  const sentQuick = viewer
    ? visibleReplies.filter((reply) => reply.authorId === viewer.id && reply.kind === "quick").map((reply) => reply.body)
    : [];
  const identity = presentUser(post.author, { forceAlias: post.anonymous, viewerRegion: viewer?.region });
  const nearby = await viewerSeesNearby(viewer ? { id: viewer.id, region: viewer.region } : null, post);
  const postReactions = reactionRows.filter((reaction) => reaction.targetType === "post");
  const counts = Object.fromEntries(reactions.map((emoji) => [emoji, postReactions.filter((reaction) => reaction.emoji === emoji).length]));

  return (
    <article className="grid gap-4">
      <PageKicker info="Replies can be a shared struggle, a few kind words, or a King James passage. Translate uses a free service when it is available. A quiet thanks is seen only by the person who wrote the reply." />
      {query.reported ? <p className="text-[15px] text-[#6E6E73]">Sent to caretakers.</p> : null}
      {query.blocked ? <p className="text-[15px] text-[#6E6E73]">Blocked. Their notes and replies are hidden for you.</p> : null}
      {post.hidden ? <p className="mb-3 text-[13px] text-[#8E8E93]">Hidden from the feed.</p> : null}
      <div className="ios-card p-4">
        <div className="flex items-center gap-2.5">
          <GentleAvatar seed={identity.avatarSeed} name={identity.name} size={36} />
          <div>
            <h1 className="flex items-center gap-1.5 text-[15px] font-semibold">
              {identity.name}
              {identity.example ? <ExampleBadge /> : null}
            </h1>
            {nearby ? (
              <p className="text-[12px] font-semibold tracking-wide text-[#6B4E2E]">Nearby</p>
            ) : (
              <PlaceLine identity={identity} compact />
            )}
            <p className="text-[12px] tracking-wide text-[#6B4E2E]">{intentLabel(post.intent)}</p>
            <p className="text-[12px] text-[#8E8E93]">{ago(post.createdAt)}</p>
          </div>
        </div>
        <p className="mt-3 text-[22px] leading-snug">{post.summary}</p>
        {post.details ? <p className="mt-3 text-[15px] leading-[1.35] whitespace-pre-wrap text-[#1C1C1E]">{post.details}</p> : null}
        <TranslateText text={`${post.summary}${post.details ? `\n\n${post.details}` : ""}${post.answered && post.answeredNote ? `\n\nAnswered. ${post.answeredNote}` : ""}`} preferred={viewer?.preferredLanguage ?? "en"} />
        {post.prayerRequest ? (
          <div className="mt-3 rounded-[12px] bg-[#F2F2F7] p-3">
            <p className="text-[13px] text-[#6C6C70]">{prayerCount === 0 ? "No one has prayed yet." : prayerCount === 1 ? "1 person prayed." : `${prayerCount} people prayed.`}</p>
            {post.answered ? (
              <p className="mt-2 flex items-start gap-2 text-[15px] text-[#6E6E73]">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#34C759]" aria-hidden />
                <span>Answered. {post.answeredNote}</span>
              </p>
            ) : null}
            {viewer && !prayed ? (
              <form action={prayForPost} className="mt-2">
                <input type="hidden" name="postId" value={post.id} />
                <button type="submit" className="text-[15px] text-[#2C4A7A]">I prayed for you</button>
              </form>
            ) : null}
            {prayed ? <p className="mt-2 text-[15px] text-[#6E6E73]">You prayed.</p> : null}
            {viewer?.id === post.authorId && !post.answered ? (
              <form action={markAnswered} className="mt-3 grid gap-2">
                <input name="note" required maxLength={280} placeholder="A short update" className="h-11 rounded-[12px] bg-white px-3" />
                <input type="hidden" name="postId" value={post.id} />
                <button type="submit" className="h-10 w-fit rounded-full bg-[#2C4A7A] px-4 text-white">Mark answered</button>
              </form>
            ) : null}
          </div>
        ) : null}
        <div className="mt-3 flex flex-wrap gap-1">
          {post.tags.map((tag) => (
            <span key={tag.tagSlug} className="rounded-[8px] bg-[#F2F2F7] px-1.5 py-0.5 text-[11px] text-[#6C6C70]">{tag.tag.label}</span>
          ))}
        </div>
        {care ? <div className="mt-4"><CrisisNote /></div> : null}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          {viewer ? (
            <ReactionBar
              targetType="post"
              targetId={post.id}
              counts={counts}
              mine={reactions.filter((emoji) => postReactions.some((reaction) => reaction.userId === viewer.id && reaction.emoji === emoji))}
            />
          ) : (
            <Link href="/login" className="text-[13px] text-[#2C4A7A]">Sign in</Link>
          )}
          {viewer ? (
            <span className="flex items-center gap-3">
              {viewer.id !== post.authorId ? (
                <BlockDialog userId={post.authorId} name={identity.name} returnTo={`/post/${post.id}`} />
              ) : null}
              <ReportDialog targetType="post" targetId={post.id} />
            </span>
          ) : null}
        </div>
      </div>
      <section className="ios-card mt-3 overflow-hidden">
        <h2 className="px-4 pt-3 text-[15px] font-semibold">Replies</h2>
        {visibleReplies.length === 0 ? <p className="px-4 py-3 text-[13px] text-[#8E8E93]">Be the first to sit with this.</p> : null}
        {visibleReplies.map((reply) => {
          const who = presentUser(reply.author, { forceAlias: reply.anonymous, viewerRegion: viewer?.region });
          const replyReactions = reactionRows.filter((reaction) => reaction.targetType === "reply" && reaction.targetId === reply.id);
          const replyCounts = Object.fromEntries(reactions.map((emoji) => [emoji, replyReactions.filter((reaction) => reaction.emoji === emoji).length]));
          const thanked = reply.appreciations.some((item) => item.fromUserId === post.authorId);
          return (
            <div key={reply.id} id={`reply-${reply.id}`} className="border-t border-[rgba(60,60,67,0.12)] px-4 py-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex gap-2.5">
                  <GentleAvatar seed={who.avatarSeed} name={who.name} size={28} />
                  <div>
                    <p className="flex items-center gap-1.5 text-[15px] font-semibold">{who.name}{who.example ? <ExampleBadge /> : null}</p>
                    <PlaceLine identity={who} compact />
                  </div>
                </div>
                <p className="text-[11px] text-[#8E8E93]">{kindLabel[reply.kind] ?? "Reply"}</p>
              </div>
              <p className="mt-2 text-[15px] leading-[1.35] whitespace-pre-wrap">{reply.body}</p>
              {reply.passage?.plainText ? (
                <PlainWords plain={reply.passage.plainText} note={reply.passage.plainNote} reference={reply.passage.reference} tone="ios" />
              ) : null}
              <TranslateText text={reply.body} preferred={viewer?.preferredLanguage ?? "en"} />
              {reply.passage ? <p className="mt-1 text-[13px] text-[#2C4A7A]">{reply.passage.reference}</p> : null}
              <div className="mt-3 flex flex-wrap items-center gap-3">
                {viewer ? (
                  <ReactionBar
                    targetType="reply"
                    targetId={reply.id}
                    counts={replyCounts}
                    mine={reactions.filter((emoji) => replyReactions.some((reaction) => reaction.userId === viewer.id && reaction.emoji === emoji))}
                    compact
                  />
                ) : null}
                {viewer?.id === post.authorId && viewer.id !== reply.authorId ? (
                  thanked ? (
                    <span className="text-[15px] text-[#6E6E73]">Sent quietly</span>
                  ) : (
                    <form action={sendThanks} className="flex flex-wrap items-center gap-2">
                      <input type="hidden" name="replyId" value={reply.id} />
                      <input name="note" maxLength={280} placeholder="A quiet thanks" className="h-9 rounded-full bg-[#F2F2F7] px-3 text-[13px]" />
                      <button type="submit" className="h-9 rounded-full bg-[#F2F2F7] px-3 text-[13px]">Send</button>
                    </form>
                  )
                ) : null}
                {viewer ? (
                  <span className="flex items-center gap-3">
                    {viewer.id !== reply.authorId ? (
                      <BlockDialog userId={reply.authorId} name={who.name} returnTo={`/post/${post.id}`} />
                    ) : null}
                    <ReportDialog targetType="reply" targetId={reply.id} />
                  </span>
                ) : null}
              </div>
            </div>
          );
        })}
      </section>
      {viewer ? (
        <ReplyDesk postId={post.id} alias={viewer.alias} passages={passages} sentQuick={sentQuick} />
      ) : (
        <p className="mt-4 text-[13px] text-[#8E8E93]">
          <Link href="/login" className="text-[#2C4A7A]">Sign in</Link> to reply.
        </p>
      )}
    </article>
  );
}
