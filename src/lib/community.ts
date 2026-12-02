import { prisma } from "@/lib/db";
import { tagBySlug } from "@/config/tags";
import { presentUser, type IdentityUser } from "@/lib/identity";
import { badgesFor, levelFor, pointsFor, type StandingStats } from "@/lib/ranking";

export async function bumpInteraction(fromUserId: string, toUserId: string, tagSlugs: string[], amount: number) {
  if (!fromUserId || !toUserId || fromUserId === toUserId || amount === 0) return;
  for (const tagSlug of tagSlugs) {
    await prisma.interaction.upsert({
      where: { fromUserId_toUserId_tagSlug: { fromUserId, toUserId, tagSlug } },
      create: { fromUserId, toUserId, tagSlug, weight: amount },
      update: { weight: { increment: amount } },
    });
  }
}

export async function bumpSkill(userId: string, tagSlugs: string[], amount: number) {
  if (!userId || amount === 0) return;
  for (const tagSlug of tagSlugs) {
    await prisma.supportSkill.upsert({
      where: { userId_tagSlug: { userId, tagSlug } },
      create: { userId, tagSlug, score: amount },
      update: { score: { increment: amount } },
    });
  }
}

export async function getStats(userId: string): Promise<StandingStats> {
  const [replies, scriptureReplies, quickReplies, thanks, walkingWith, sessions, checkIns, encouragements, replyRows] =
    await Promise.all([
      prisma.reply.count({ where: { authorId: userId, hidden: false } }),
      prisma.reply.count({ where: { authorId: userId, kind: "scripture", hidden: false } }),
      prisma.reply.count({ where: { authorId: userId, kind: "quick", hidden: false } }),
      prisma.appreciation.count({ where: { toUserId: userId } }),
      prisma.follow.count({ where: { followerId: userId } }),
      prisma.sessionParticipant.count({ where: { userId } }),
      prisma.checkIn.count({ where: { userId } }),
      prisma.groupMessage.count({ where: { userId, kind: { in: ["encouragement", "passage", "nudge"] } } }),
      prisma.reply.findMany({ where: { authorId: userId }, select: { id: true } }),
    ]);
  const reactionsReceived = replyRows.length
    ? await prisma.reaction.count({
        where: { targetType: "reply", targetId: { in: replyRows.map((reply) => reply.id) } },
      })
    : 0;
  return {
    replies,
    scriptureReplies,
    quickReplies,
    reactionsReceived,
    thanks,
    walkingWith,
    sessions,
    checkIns,
    encouragements,
  };
}

export async function standingFor(userId: string) {
  const stats = await getStats(userId);
  const points = pointsFor(stats);
  return { stats, points, level: levelFor(points), badges: badgesFor(stats) };
}

export async function refreshPoints(userId: string) {
  const { points } = await standingFor(userId);
  await prisma.user.update({ where: { id: userId }, data: { supportPoints: points } });
  return points;
}

export async function createNotification(input: {
  userId: string;
  kind: string;
  title: string;
  body: string;
  href?: string;
  dedupeKey?: string;
}) {
  if (input.dedupeKey) {
    await prisma.notification.upsert({
      where: { userId_dedupeKey: { userId: input.userId, dedupeKey: input.dedupeKey } },
      create: input,
      update: {},
    });
    return;
  }
  await prisma.notification.create({ data: input });
}

export async function tagsForPost(postId: string) {
  const rows = await prisma.postTag.findMany({ where: { postId } });
  return rows.map((row) => row.tagSlug);
}

export async function notifySupporters(postId: string) {
  const post = await prisma.post.findUnique({
    where: { id: postId },
    include: { author: true, tags: true, _count: { select: { replies: true } } },
  });
  if (!post || post.hidden) return;
  const tagSlugs = post.tags.map((tag) => tag.tagSlug);
  const authorPosts = await prisma.post.count({ where: { authorId: post.authorId, hidden: false } });
  const needsMoreCare = post._count.replies < 2 || authorPosts >= 3;
  const limit = needsMoreCare ? 6 : 3;
  const [skills, prior, followers] = await Promise.all([
    tagSlugs.length
      ? prisma.supportSkill.findMany({ where: { tagSlug: { in: tagSlugs }, NOT: { userId: post.authorId } } })
      : Promise.resolve([]),
    tagSlugs.length
      ? prisma.interaction.findMany({ where: { toUserId: post.authorId, tagSlug: { in: tagSlugs } } })
      : Promise.resolve([]),
    prisma.follow.findMany({ where: { followingId: post.authorId } }),
  ]);
  const scores = new Map<string, number>();
  const add = (id: string, amount: number) => {
    if (id === post.authorId) return;
    scores.set(id, (scores.get(id) ?? 0) + amount);
  };
  for (const skill of skills) add(skill.userId, skill.score);
  for (const item of prior) add(item.fromUserId, item.weight * 2);
  for (const follow of followers) add(follow.followerId, 3);

  const ids = [...scores.keys()];
  if (!ids.length) return;
  const people = await prisma.user.findMany({
    where: { id: { in: ids } },
    select: { id: true, region: true },
  });
  for (const person of people) {
    if (person.region && post.author.region && person.region !== post.author.region) {
      scores.set(person.id, (scores.get(person.id) ?? 0) + 2);
    }
  }
  const top = [...scores.entries()].sort((a, b) => b[1] - a[1]).slice(0, limit);
  const identity = presentUser(post.author, { forceAlias: post.anonymous });
  const topic = tagSlugs[0] ? tagBySlug(tagSlugs[0])?.label.toLowerCase() ?? "this" : "this";
  for (const [userId] of top) {
    const person = people.find((item) => item.id === userId);
    const far = Boolean(person?.region && post.author.region && person.region !== post.author.region);
    await createNotification({
      userId,
      kind: "match",
      title: far ? `${identity.name} shared from far away` : `${identity.name} shared something`,
      body: far
        ? `A note about ${topic} came from ${identity.region}. Distance is welcome here. You have been a steady presence around this, if you have room.`
        : `A note about ${topic}. You have walked with people in this before, if you have room.`,
      href: `/post/${post.id}`,
      dedupeKey: `post:${post.id}`,
    });
  }
}

export async function deriveGraph() {
  await prisma.interaction.deleteMany();
  await prisma.supportSkill.deleteMany();
  const posts = await prisma.post.findMany({ include: { tags: true } });
  const postTags = new Map(posts.map((post) => [post.id, post.tags.map((tag) => tag.tagSlug)]));
  const postAuthor = new Map(posts.map((post) => [post.id, post.authorId]));
  const replies = await prisma.reply.findMany();
  for (const reply of replies) {
    const authorId = postAuthor.get(reply.postId);
    if (!authorId) continue;
    await bumpInteraction(reply.authorId, authorId, postTags.get(reply.postId) ?? [], 2);
  }
  const reactions = await prisma.reaction.findMany();
  for (const reaction of reactions) {
    if (reaction.targetType === "post") {
      const authorId = postAuthor.get(reaction.targetId);
      if (!authorId) continue;
      await bumpInteraction(reaction.userId, authorId, postTags.get(reaction.targetId) ?? [], 1);
      continue;
    }
    const reply = replies.find((item) => item.id === reaction.targetId);
    if (!reply || reply.authorId === reaction.userId) continue;
    const tags = postTags.get(reply.postId) ?? [];
    await bumpInteraction(reaction.userId, reply.authorId, tags, 1);
    await bumpSkill(reply.authorId, tags, 1);
  }
  const thanks = await prisma.appreciation.findMany({ include: { reply: true } });
  for (const thank of thanks) {
    const tags = postTags.get(thank.reply.postId) ?? [];
    await bumpInteraction(thank.fromUserId, thank.toUserId, tags, 4);
    await bumpSkill(thank.toUserId, tags, 5);
  }
  const users = await prisma.user.findMany({ select: { id: true } });
  for (const user of users) {
    await refreshPoints(user.id);
  }
}

export async function isMutualAppreciation(a: string, b: string) {
  if (a === b) return false;
  const [forward, back] = await Promise.all([
    prisma.appreciation.findFirst({ where: { fromUserId: a, toUserId: b } }),
    prisma.appreciation.findFirst({ where: { fromUserId: b, toUserId: a } }),
  ]);
  return Boolean(forward && back);
}

export async function suggestedCircles(userId: string) {
  const [skills, posts, memberships] = await Promise.all([
    prisma.supportSkill.findMany({ where: { userId }, orderBy: { score: "desc" }, take: 8 }),
    prisma.post.findMany({ where: { authorId: userId }, include: { tags: true } }),
    prisma.groupMember.findMany({ where: { userId } }),
  ]);
  const tagSet = new Set<string>([
    ...skills.map((skill) => skill.tagSlug),
    ...posts.flatMap((post) => post.tags.map((tag) => tag.tagSlug)),
  ]);
  const joined = new Set(memberships.map((member) => member.groupId));
  const groups = await prisma.supportGroup.findMany({
    where: {
      ...(tagSet.size ? { tagSlug: { in: [...tagSet] } } : {}),
      id: { notIn: [...joined] },
    },
    include: { tag: true, members: { include: { user: true } }, _count: { select: { members: true } } },
    take: 4,
  });
  return groups
    .filter((group) => group._count.members < 12)
    .map((group) => ({
      ...group,
      reason: tagSet.has(group.tagSlug)
        ? `Suggested because you have been around ${group.tag.label.toLowerCase()}. People join from anywhere.`
        : "Open to anyone, including from far away.",
    }));
}

export function asIdentityUser(user: IdentityUser) {
  return user;
}
