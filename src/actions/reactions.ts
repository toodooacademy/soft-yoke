"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { reactions } from "@/config/tags";
import { presentUser } from "@/lib/identity";
import { bumpInteraction, bumpSkill, createNotification, refreshPoints, tagsForPost } from "@/lib/community";

export async function setReaction(targetType: "post" | "reply", targetId: string, emoji: string) {
  const user = await requireUser();
  if (!reactions.includes(emoji as (typeof reactions)[number])) {
    return { ok: false as const, error: "That reaction is not one we use." };
  }
  const existing = await prisma.reaction.findUnique({
    where: { userId_targetType_targetId: { userId: user.id, targetType, targetId } },
  });
  if (existing?.emoji === emoji) {
    await prisma.reaction.delete({ where: { id: existing.id } });
  } else if (existing) {
    await prisma.reaction.update({ where: { id: existing.id }, data: { emoji } });
  } else {
    await prisma.reaction.create({ data: { userId: user.id, targetType, targetId, emoji } });
    if (targetType === "post") {
      const post = await prisma.post.findUnique({ where: { id: targetId }, include: { author: true } });
      if (post && post.authorId !== user.id) {
        const tagSlugs = await tagsForPost(post.id);
        await bumpInteraction(user.id, post.authorId, tagSlugs, 1);
        const identity = presentUser(user, { forceAlias: true, viewerRegion: post.author.region });
        await createNotification({
          userId: post.authorId,
          kind: "reaction",
          title: `${identity.name} sat with your note`,
          body: identity.far ? `A quiet reaction came from ${identity.region}.` : `They left ${emoji}.`,
          href: `/post/${post.id}`,
        });
      }
    } else {
      const reply = await prisma.reply.findUnique({
        where: { id: targetId },
        include: { author: true, post: true },
      });
      if (reply && reply.authorId !== user.id) {
        const tagSlugs = await tagsForPost(reply.postId);
        await bumpInteraction(user.id, reply.authorId, tagSlugs, 1);
        await bumpSkill(reply.authorId, tagSlugs, 1);
        await refreshPoints(reply.authorId);
        const identity = presentUser(user, { forceAlias: true, viewerRegion: reply.author.region });
        await createNotification({
          userId: reply.authorId,
          kind: "reaction",
          title: `${identity.name} received your words`,
          body: identity.far ? `From ${identity.region}, they left ${emoji}.` : `They left ${emoji}.`,
          href: `/post/${reply.postId}#reply-${reply.id}`,
        });
      }
    }
  }
  revalidatePath("/");
  return { ok: true as const };
}
