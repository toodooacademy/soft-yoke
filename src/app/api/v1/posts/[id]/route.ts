import { getCurrentUser } from "@/lib/auth";
import { blockedAuthorIds } from "@/lib/blocks";
import { prisma } from "@/lib/db";
import { identitySelect, presentUser } from "@/lib/identity";
import { json, options } from "@/lib/http";

export const dynamic = "force-dynamic";

export function OPTIONS() {
  return options();
}

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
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
        include: { author: { select: identitySelect } },
      },
    },
  });
  if (!post || post.hidden) return json({ error: "This note is not here." }, 404);
  if (blocked.has(post.authorId)) {
    return json({ hidden: true, id: post.id, alias: post.author.alias });
  }
  const identity = presentUser(post.author, { forceAlias: post.anonymous, viewerRegion: viewer?.region });
  return json({
    hidden: false,
    id: post.id,
    summary: post.summary,
    details: post.details,
    intent: post.intent,
    createdAt: post.createdAt.toISOString(),
    authorId: post.authorId,
    author: identity.name,
    mine: viewer?.id === post.authorId,
    tags: post.tags.map((tag) => tag.tag.label),
    replies: post.replies
      .filter((reply) => !blocked.has(reply.authorId))
      .map((reply) => {
        const who = presentUser(reply.author, { forceAlias: reply.anonymous, viewerRegion: viewer?.region });
        return {
          id: reply.id,
          body: reply.body,
          kind: reply.kind,
          authorId: reply.authorId,
          author: who.name,
          mine: viewer?.id === reply.authorId,
          createdAt: reply.createdAt.toISOString(),
        };
      }),
  });
}
