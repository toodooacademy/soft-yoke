"use server";

import { Prisma } from "@prisma/client";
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
    where: { userId_targetType_targetId_emoji: { userId: user.id, targetType, targetId, emoji } },
  });

  let added = false;
  if (existing) {
    await prisma.reaction.delete({ where: { id: existing.id } });
  } else {
    try {
      await prisma.reaction.create({ data: { userId: user.id, targetType, targetId, emoji } });
      added = true;
    } catch (error) {
      if (!(error instanceof Prisma.PrismaClientKnownRequestError) || error.code !== "P2002") throw error;
    }
  }

  if (added && targetType === "post") {
    const post = await prisma.post.findUnique({ where: { id: targetId }, include: { author: true } });
    if (post && post.authorId !== user.id) {
      const tagSlugs = await tagsForPost(post.id);
      await bumpInteraction(user.id, post.authorId, tagSlugs, 1);
      const identity = presentUser(user, { forceAlias: true, viewerRegion: post.author.region });
      await createNotification({
        userId: post.authorId,
        kind: "reaction",
        title: `${identity.name} left an emoji on your note`,
        body: identity.far ? `They left ${emoji} from ${identity.region}.` : `They left ${emoji} on your note.`,
        href: `/post/${post.id}`,
      });
    }
  } else if (added) {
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
        title: `${identity.name} left an emoji on your reply`,
        body: identity.far ? `From ${identity.region}, they left ${emoji} on your words.` : `They left ${emoji} on your reply.`,
        href: `/post/${reply.postId}#reply-${reply.id}`,
      });
    }
  }

  revalidatePath("/");
  if (targetType === "post") {
    revalidatePath(`/post/${targetId}`);
  } else {
    const reply = await prisma.reply.findUnique({ where: { id: targetId }, select: { postId: true } });
    if (reply) revalidatePath(`/post/${reply.postId}`);
  }
  return { ok: true as const };
}
