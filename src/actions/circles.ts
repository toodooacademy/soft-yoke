"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { appConfig } from "@/config/app";
import { tags as tagList, moods, doings, encouragements } from "@/config/tags";
import { presentUser } from "@/lib/identity";
import { createNotification } from "@/lib/community";
import { currentPeriod, previousPeriod, type Cadence } from "@/lib/periods";
import { excerptForReply, formatPassageQuote } from "@/lib/format";

async function requireMember(groupId: string, userId: string) {
  const member = await prisma.groupMember.findUnique({
    where: { groupId_userId: { groupId, userId } },
  });
  if (!member) redirect(`/circles/${groupId}`);
  return member;
}

async function pairIfPossible(groupId: string, userId: string) {
  const [members, pairs] = await Promise.all([
    prisma.groupMember.findMany({ where: { groupId } }),
    prisma.accountabilityPair.findMany({ where: { groupId } }),
  ]);
  const paired = new Set(pairs.flatMap((pair) => [pair.userAId, pair.userBId]));
  if (paired.has(userId)) return;
  const other = members.find((member) => member.userId !== userId && !paired.has(member.userId));
  if (!other) return;
  await prisma.accountabilityPair.create({
    data: { groupId, userAId: userId, userBId: other.userId },
  });
}

export async function createCircle(formData: FormData) {
  const user = await requireUser();
  const name = String(formData.get("name") ?? "").trim().slice(0, 60);
  const intention = String(formData.get("intention") ?? "").trim().slice(0, 280);
  const tagSlug = String(formData.get("tagSlug") ?? "");
  const cadence = String(formData.get("cadence") ?? "daily");
  if (name.length < 3 || intention.length < 8) redirect("/circles/new?error=fields");
  if (!tagList.some((tag) => tag.slug === tagSlug)) redirect("/circles/new?error=tag");
  if (cadence !== "daily" && cadence !== "weekly") redirect("/circles/new?error=cadence");
  const group = await prisma.supportGroup.create({
    data: {
      name,
      intention,
      tagSlug,
      cadence,
      createdById: user.id,
      members: { create: { userId: user.id } },
    },
  });
  revalidatePath("/circles");
  redirect(`/circles/${group.id}`);
}

export async function joinCircle(formData: FormData) {
  const user = await requireUser();
  const groupId = String(formData.get("groupId") ?? "");
  const group = await prisma.supportGroup.findUnique({
    where: { id: groupId },
    include: { _count: { select: { members: true } } },
  });
  if (!group) redirect("/circles");
  const existing = await prisma.groupMember.findUnique({
    where: { groupId_userId: { groupId, userId: user.id } },
  });
  if (existing) redirect(`/circles/${groupId}`);
  if (group._count.members >= appConfig.groupMax) redirect(`/circles/${groupId}?error=full`);
  await prisma.groupMember.create({ data: { groupId, userId: user.id } });
  await pairIfPossible(groupId, user.id);
  const identity = presentUser(user, { forceAlias: true });
  const members = await prisma.groupMember.findMany({ where: { groupId, NOT: { userId: user.id } } });
  await Promise.all(
    members.map((member) =>
      createNotification({
        userId: member.userId,
        kind: "join",
        title: `${identity.name} joined ${group.name}`,
        body: identity.region
          ? `They come from ${identity.region}. The circle stays anonymous.`
          : "The circle stays anonymous.",
        href: `/circles/${groupId}`,
      }),
    ),
  );
  redirect(`/circles/${groupId}`);
}

export async function leaveCircle(formData: FormData) {
  const user = await requireUser();
  const groupId = String(formData.get("groupId") ?? "");
  await prisma.accountabilityPair.deleteMany({
    where: { groupId, OR: [{ userAId: user.id }, { userBId: user.id }] },
  });
  await prisma.goal.deleteMany({ where: { groupId, userId: user.id } });
  await prisma.groupMember.deleteMany({ where: { groupId, userId: user.id } });
  redirect("/circles");
}

export async function createGoal(formData: FormData) {
  const user = await requireUser();
  const groupId = String(formData.get("groupId") ?? "");
  await requireMember(groupId, user.id);
  const title = String(formData.get("title") ?? "").trim().slice(0, appConfig.goalMaxChars);
  const group = await prisma.supportGroup.findUnique({ where: { id: groupId } });
  const cadence = (String(formData.get("cadence") ?? group?.cadence ?? "daily") === "weekly" ? "weekly" : "daily") as Cadence;
  if (title.length < 3 || !group) redirect(`/circles/${groupId}?error=goal`);
  const count = await prisma.goal.count({ where: { groupId, userId: user.id, active: true } });
  if (count >= 4) redirect(`/circles/${groupId}?error=goals`);
  await prisma.goal.create({ data: { groupId, userId: user.id, title, cadence } });
  revalidatePath(`/circles/${groupId}`);
  redirect(`/circles/${groupId}`);
}

export async function checkIn(formData: FormData) {
  const user = await requireUser();
  const goalId = String(formData.get("goalId") ?? "");
  const mood = String(formData.get("mood") ?? "");
  const doing = String(formData.get("doing") ?? "");
  const note = String(formData.get("note") ?? "").trim().slice(0, appConfig.noteMaxChars);
  if (!moods.includes(mood as (typeof moods)[number])) redirect("/circles");
  if (!doings.some((item) => item.id === doing)) redirect("/circles");
  const goal = await prisma.goal.findUnique({ where: { id: goalId } });
  if (!goal || goal.userId !== user.id) redirect("/circles");
  await requireMember(goal.groupId, user.id);
  const cadence = (goal.cadence === "weekly" ? "weekly" : "daily") as Cadence;
  const periodKey = currentPeriod(cadence);
  const existing = await prisma.checkIn.findUnique({ where: { goalId_periodKey: { goalId, periodKey } } });
  if (existing) redirect(`/circles/${goal.groupId}?noted=1`);
  const previous = await prisma.checkIn.findUnique({
    where: { goalId_periodKey: { goalId, periodKey: previousPeriod(cadence, periodKey) } },
  });
  const older = await prisma.checkIn.count({ where: { goalId, periodKey: { lt: periodKey } } });
  const welcomed = !previous && older > 0;
  await prisma.checkIn.create({
    data: { goalId, groupId: goal.groupId, userId: user.id, mood, doing, note: note || null, periodKey, welcomed },
  });
  revalidatePath(`/circles/${goal.groupId}`);
  redirect(`/circles/${goal.groupId}${welcomed ? "?welcome=1" : ""}`);
}

export async function sendCircleMessage(input: {
  groupId: string;
  kind: string;
  body: string;
  passageId?: string | null;
  aboutUserId?: string | null;
}) {
  const user = await requireUser();
  await requireMember(input.groupId, user.id);
  const kind = ["chat", "nudge", "encouragement", "passage"].includes(input.kind) ? input.kind : "chat";
  let body = input.body.trim().slice(0, 500);
  if (kind === "encouragement" && !body) {
    body = encouragements[0];
  }
  if (body.length < 2) return { ok: false as const, error: "A few words are enough." };
  const passage = input.passageId ? await prisma.passage.findUnique({ where: { id: input.passageId } }) : null;
  if (kind === "passage" && passage && !body.includes(passage.reference)) {
    let verses: { verse: number; text: string }[] = [];
    try {
      verses = JSON.parse(passage.versesJson) as { verse: number; text: string }[];
    } catch {
      verses = [];
    }
    const excerpt = excerptForReply({
      reference: passage.reference,
      text: passage.text,
      verses,
      verseStart: passage.verseStart,
      verseEnd: passage.verseEnd,
    });
    body = `${body}\n\n${formatPassageQuote(excerpt.reference, excerpt.text)}`.slice(0, 800);
  }
  await prisma.groupMessage.create({
    data: {
      groupId: input.groupId,
      userId: user.id,
      kind,
      body,
      passageId: passage?.id,
      aboutUserId: input.aboutUserId || null,
    },
  });
  if (input.aboutUserId && input.aboutUserId !== user.id && (kind === "nudge" || kind === "encouragement" || kind === "passage")) {
    const identity = presentUser(user, { forceAlias: true });
    await createNotification({
      userId: input.aboutUserId,
      kind: "nudge",
      title: `${identity.name} is thinking of you`,
      body: "A kind word is in your circle. Nothing is required of you.",
      href: `/circles/${input.groupId}`,
    });
  }
  revalidatePath(`/circles/${input.groupId}`);
  return { ok: true as const };
}

export async function thinkOfPartner(formData: FormData) {
  const user = await requireUser();
  const groupId = String(formData.get("groupId") ?? "");
  await requireMember(groupId, user.id);
  const pair = await prisma.accountabilityPair.findFirst({
    where: { groupId, OR: [{ userAId: user.id }, { userBId: user.id }] },
  });
  if (!pair) redirect(`/circles/${groupId}`);
  const partnerId = pair.userAId === user.id ? pair.userBId : pair.userAId;
  const identity = presentUser(user, { forceAlias: true });
  const day = currentPeriod("daily");
  const already = await prisma.notification.findUnique({
    where: { userId_dedupeKey: { userId: partnerId, dedupeKey: `thinking:${groupId}:${user.id}:${day}` } },
  });
  if (already) redirect(`/circles/${groupId}?thought=1`);
  await createNotification({
    userId: partnerId,
    kind: "thinking",
    title: `${identity.name} is thinking of you`,
    body: "A quiet tap from your partner. Nothing is asked of you.",
    href: `/circles/${groupId}`,
    dedupeKey: `thinking:${groupId}:${user.id}:${day}`,
  });
  await prisma.groupMessage.create({
    data: {
      groupId,
      userId: user.id,
      kind: "thinking",
      body: "Thinking of you",
      aboutUserId: partnerId,
    },
  });
  revalidatePath(`/circles/${groupId}`);
  redirect(`/circles/${groupId}?thought=1`);
}
