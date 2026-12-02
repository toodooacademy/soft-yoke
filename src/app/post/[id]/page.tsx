import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { identitySelect, presentUser } from "@/lib/identity";
import { reactions, replyKinds, quickReplies } from "@/config/tags";
import { ago } from "@/lib/format";
import { needsCare } from "@/lib/crisis";
import { suggestPassages } from "@/lib/passages";
import { appreciateReply } from "@/actions/replies";
import { GentleAvatar, PlaceLine } from "@/components/identity";
import { ReactionBar } from "@/components/reaction-bar";
import { ReportDialog } from "@/components/report-dialog";
import { ReplyDesk } from "@/components/reply-desk";
import { CrisisNote } from "@/components/crisis-note";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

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
  searchParams: Promise<{ reported?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  const viewer = await getCurrentUser();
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
  if (!post || (post.hidden && !viewer?.isAdmin)) notFound();
  const reactionRows = await prisma.reaction.findMany({
    where: {
      OR: [
        { targetType: "post", targetId: post.id },
        { targetType: "reply", targetId: { in: post.replies.map((reply) => reply.id) } },
      ],
    },
  });
  const tagSlugs = post.tags.map((tag) => tag.tagSlug);
  const care = needsCare(tagSlugs, `${post.summary}\n${post.details ?? ""}`);
  const library = await prisma.passage.findMany({ include: { tags: true } });
  const passages = suggestPassages(
    library.map((passage) => ({ id: passage.id, reference: passage.reference, text: passage.text, tags: passage.tags.map((tag) => tag.tagSlug) })),
    tagSlugs,
    `${post.summary}\n${post.details ?? ""}`,
  );
  const identity = presentUser(post.author, { forceAlias: post.anonymous, viewerRegion: viewer?.region });
  const postReactions = reactionRows.filter((reaction) => reaction.targetType === "post");
  const counts = Object.fromEntries(reactions.map((emoji) => [emoji, postReactions.filter((reaction) => reaction.emoji === emoji).length]));

  return (
    <article>
      {query.reported ? <p className="mb-4 rounded-2xl bg-secondary px-4 py-3 text-sm">A caretaker will see this. Thank you for saying so.</p> : null}
      {post.hidden ? <p className="mb-4 rounded-2xl bg-accent px-4 py-3 text-sm">Caretakers have set this note aside. It is hidden from the feed.</p> : null}
      <div className="paper rounded-3xl p-5">
        <div className="flex gap-3">
          <GentleAvatar seed={identity.avatarSeed} size={48} />
          <div>
            <h1 className="font-heading text-3xl leading-tight">{identity.name}</h1>
            <PlaceLine identity={identity} />
            <p className="text-xs text-muted-foreground">{ago(post.createdAt)}{identity.aliasMode ? " · sharing under a quiet name" : ""}</p>
          </div>
        </div>
        <p className="mt-5 text-lg leading-relaxed">{post.summary}</p>
        {post.details ? <p className="mt-4 leading-relaxed whitespace-pre-wrap text-foreground/90">{post.details}</p> : null}
        <div className="mt-4 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Badge key={tag.tagSlug} variant="secondary">{tag.tag.label}</Badge>
          ))}
        </div>
        {care ? <div className="mt-4"><CrisisNote /></div> : null}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          {viewer ? (
            <ReactionBar targetType="post" targetId={post.id} counts={counts} mine={postReactions.find((reaction) => reaction.userId === viewer.id)?.emoji ?? null} />
          ) : (
            <Link href="/login" className="text-sm text-primary">Enter to react</Link>
          )}
          {viewer ? <ReportDialog targetType="post" targetId={post.id} /> : null}
        </div>
      </div>
      <section className="mt-6 grid gap-3">
        <h2 className="font-heading text-2xl">Replies</h2>
        {post.replies.length === 0 ? <p className="text-muted-foreground">No replies yet. There is no hurry.</p> : null}
        {post.replies.map((reply) => {
          const who = presentUser(reply.author, { forceAlias: reply.anonymous, viewerRegion: viewer?.region });
          const replyReactions = reactionRows.filter((reaction) => reaction.targetType === "reply" && reaction.targetId === reply.id);
          const replyCounts = Object.fromEntries(reactions.map((emoji) => [emoji, replyReactions.filter((reaction) => reaction.emoji === emoji).length]));
          const thanked = reply.appreciations.some((item) => item.fromUserId === post.authorId);
          return (
            <div key={reply.id} id={`reply-${reply.id}`} className="paper rounded-3xl p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex gap-3">
                  <GentleAvatar seed={who.avatarSeed} size={36} />
                  <div>
                    <p className="font-medium">{who.name}</p>
                    <PlaceLine identity={who} />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">{kindLabel[reply.kind] ?? "Reply"} · {ago(reply.createdAt)}</p>
              </div>
              <p className="mt-3 leading-relaxed whitespace-pre-wrap">{reply.body}</p>
              {reply.passage ? <p className="mt-2 text-sm text-primary">{reply.passage.reference}</p> : null}
              <div className="mt-3 flex flex-wrap items-center gap-3">
                {viewer ? (
                  <ReactionBar targetType="reply" targetId={reply.id} counts={replyCounts} mine={replyReactions.find((reaction) => reaction.userId === viewer.id)?.emoji ?? null} compact />
                ) : null}
                {viewer?.id === post.authorId && viewer.id !== reply.authorId ? (
                  thanked ? (
                    <span className="text-sm text-primary">You said this helped</span>
                  ) : (
                    <form action={appreciateReply}>
                      <input type="hidden" name="replyId" value={reply.id} />
                      <Button type="submit" variant="secondary" className="h-9 rounded-full">This helped</Button>
                    </form>
                  )
                ) : null}
                {viewer ? <ReportDialog targetType="reply" targetId={reply.id} /> : null}
              </div>
            </div>
          );
        })}
      </section>
      {viewer ? (
        <ReplyDesk postId={post.id} alias={viewer.alias} passages={passages} />
      ) : (
        <p className="mt-6 text-muted-foreground">
          <Link href="/login" className="text-primary">Enter</Link> to reply. Suggested passages are waiting on the other side: {passages.map((passage) => passage.reference).join(", ")}.
        </p>
      )}
      <p className="mt-6 text-xs text-muted-foreground">
        Reply kinds: {replyKinds.map((item) => item.label).join(", ")}. Quiet words include {quickReplies.slice(0, 3).join(", ")}.
      </p>
    </article>
  );
}
