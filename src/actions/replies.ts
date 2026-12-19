"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { appConfig } from "@/config/app";
import { presentUser } from "@/lib/identity";
import { bumpInteraction, bumpSkill, createNotification, refreshPoints, tagsForPost } from "@/lib/community";
import { blockedLanguage } from "@/lib/safety";

const kinds = new Set(["relatable", "support", "scripture", "quick"]);

function replyNotice(kind: string, name: string, body: string, far: boolean, region: string, passageRef?: string | null) {
  if (kind === "scripture") {
    return {
      title: `${name} shared a scripture passage`,
      body: far
        ? `A King James passage came from ${region}${passageRef ? `: ${passageRef}` : ""}.`
        : passageRef
          ? `${passageRef}. A short excerpt is on your note.`
          : body.slice(0, 140),
    };
  }
  if (kind === "quick") {
    return {
      title: `${name} sent a quiet phrase`,
      body: far ? `“${body}” came from ${region}.` : `They wrote: ${body}`,
    };
  }
  if (kind === "relatable") {
    return {
      title: `${name} said they are going through this too`,
      body: far ? `A shared struggle came from ${region}.` : body.slice(0, 140),
    };
  }
  return {
    title: `${name} left kind words`,
    body: far ? `A reply came from ${region}. From far away is welcome.` : body.slice(0, 140),
  };
}

export async function createReply(input: {
  postId: string;
  kind: string;
  body: string;
  passageId?: string | null;
  anonymous: boolean;
}) {
  const user = await requireUser();
  const kind = kinds.has(input.kind) ? input.kind : "support";
  const body = input.body.trim().slice(0, appConfig.replyMaxChars);
  if (body.length < 2) return { ok: false as const, error: "A few words are enough, when you are ready." };
  if (blockedLanguage(body)) return { ok: false as const, error: "That wording wasn’t kept. Unkind words aren’t part of this room." };
  const post = await prisma.post.findUnique({
    where: { id: input.postId },
    include: { author: true },
  });
  if (!post || post.hidden) return { ok: false as const, error: "This note is no longer here." };
  if (kind === "quick") {
    const already = await prisma.reply.findFirst({
      where: { postId: post.id, authorId: user.id, kind: "quick", body, hidden: false },
      select: { id: true },
    });
    if (already) return { ok: false as const, error: "That quiet phrase is already with them." };
  }
  const passage = input.passageId
    ? await prisma.passage.findUnique({ where: { id: input.passageId } })
    : null;
  const reply = await prisma.reply.create({
    data: {
      postId: post.id,
      authorId: user.id,
      kind,
      body,
      passageId: passage?.id,
      anonymous: input.anonymous,
    },
  });
  const tagSlugs = await tagsForPost(post.id);
  await bumpInteraction(user.id, post.authorId, tagSlugs, 2);
  if (user.id !== post.authorId) {
    const identity = presentUser(user, { forceAlias: input.anonymous, viewerRegion: post.author.region });
    const notice = replyNotice(kind, identity.name, body, identity.far, identity.region, passage?.reference);
    await createNotification({
      userId: post.authorId,
      kind: "reply",
      title: notice.title,
      body: notice.body,
      href: `/post/${post.id}#reply-${reply.id}`,
    });
  }
  revalidatePath(`/post/${post.id}`);
  revalidatePath("/");
  return { ok: true as const };
}

export async function appreciateReply(formData: FormData) {
  const user = await requireUser();
  const replyId = String(formData.get("replyId") ?? "");
  const reply = await prisma.reply.findUnique({
    where: { id: replyId },
    include: { post: true, author: true },
  });
  if (!reply || reply.hidden || reply.post.hidden) redirect("/");
  if (reply.post.authorId !== user.id || reply.authorId === user.id) redirect(`/post/${reply.postId}`);
  const existing = await prisma.appreciation.findUnique({
    where: { fromUserId_replyId: { fromUserId: user.id, replyId } },
  });
  if (existing) redirect(`/post/${reply.postId}`);
  await prisma.appreciation.create({
    data: { fromUserId: user.id, toUserId: reply.authorId, replyId },
  });
  const tagSlugs = await tagsForPost(reply.postId);
  await bumpInteraction(user.id, reply.authorId, tagSlugs, 4);
  await bumpSkill(reply.authorId, tagSlugs, 5);
  await refreshPoints(reply.authorId);
  const identity = presentUser(user, { forceAlias: reply.post.anonymous, viewerRegion: reply.author.region });
  await createNotification({
    userId: reply.authorId,
    kind: "thanks",
    title: `${identity.name} sent a quiet thank-you`,
    body: "No score is being kept. They wanted you to know the words mattered.",
    href: `/post/${reply.postId}#reply-${reply.id}`,
  });
  const reverse = await prisma.appreciation.findFirst({
    where: { fromUserId: reply.authorId, toUserId: user.id },
  });
  if (reverse) {
    const pair = [user.id, reply.authorId].sort().join(":");
    const other = presentUser(reply.author, { viewerRegion: user.region });
    await createNotification({
      userId: user.id,
      kind: "mutual",
      title: `You and ${other.name} have been a help to each other`,
      body: other.far
        ? `You are in different parts of the world. If you ever want to sit in a listening room together, you can invite them. There is no hurry.`
        : "If you ever want to sit in a listening room together, you can invite them. There is no hurry.",
      href: `/profile/${reply.authorId}`,
      dedupeKey: `mutual:${pair}`,
    });
    const self = presentUser(user, { viewerRegion: reply.author.region });
    await createNotification({
      userId: reply.authorId,
      kind: "mutual",
      title: `You and ${self.name} have been a help to each other`,
      body: self.far
        ? `You are far apart on the map, and that is welcome. A listening room is open if you ever want to sit together.`
        : "A listening room is open if you ever want to sit together. Nothing is required.",
      href: `/profile/${user.id}`,
      dedupeKey: `mutual:${pair}`,
    });
  }
  revalidatePath(`/post/${reply.postId}`);
  redirect(`/post/${reply.postId}#reply-${reply.id}`);
}
