"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { getCurrentUser, requireUser } from "@/lib/auth";
import { presentUser } from "@/lib/identity";
import { createNotification } from "@/lib/community";
import { appConfig } from "@/config/app";
import { languages } from "@/config/languages";
import { feelings } from "@/config/feelings";
import { planBySlug } from "@/config/plans";
import { dayKey } from "@/lib/periods";
import { blockedLanguage } from "@/lib/safety";

export async function prayForPost(formData: FormData) {
  const user = await requireUser();
  const postId = String(formData.get("postId") ?? "");
  const post = await prisma.post.findUnique({ where: { id: postId }, include: { author: true } });
  if (!post || post.hidden) redirect("/");
  const existing = await prisma.prayer.findUnique({ where: { postId_userId: { postId, userId: user.id } } });
  if (existing) {
    await prisma.prayer.delete({ where: { id: existing.id } });
  } else {
    await prisma.prayer.create({ data: { postId, userId: user.id } });
    if (user.id !== post.authorId) {
      const who = presentUser(user, { forceAlias: true, viewerRegion: post.author.region });
      await createNotification({
        userId: post.authorId,
        kind: "prayer",
        title: `${who.name} prayed for you`,
        body: who.far ? "The prayer came from far away. Nothing else is asked of you." : "A quiet prayer was left on your note.",
        href: `/post/${post.id}`,
        dedupeKey: `prayer:${post.id}:${user.id}`,
      });
    }
  }
  revalidatePath("/");
  revalidatePath(`/post/${post.id}`);
}

export async function togglePrayer(postId: string) {
  const user = await getCurrentUser();
  if (!user) return { ok: false as const };
  const post = await prisma.post.findUnique({ where: { id: postId }, include: { author: true } });
  if (!post || post.hidden) return { ok: false as const };
  const existing = await prisma.prayer.findUnique({ where: { postId_userId: { postId, userId: user.id } } });
  if (existing) {
    await prisma.prayer.delete({ where: { id: existing.id } });
  } else {
    await prisma.prayer.create({ data: { postId, userId: user.id } });
    if (user.id !== post.authorId) {
      const who = presentUser(user, { forceAlias: true, viewerRegion: post.author.region });
      await createNotification({
        userId: post.authorId,
        kind: "prayer",
        title: `${who.name} prayed for you`,
        body: who.far ? "The prayer came from far away. Nothing else is asked of you." : "A quiet prayer was left on your note.",
        href: `/post/${post.id}`,
        dedupeKey: `prayer:${post.id}:${user.id}`,
      });
    }
  }
  const count = await prisma.prayer.count({ where: { postId } });
  revalidatePath("/");
  revalidatePath(`/post/${post.id}`);
  return { ok: true as const, count, mine: !existing };
}

export async function markAnswered(formData: FormData) {
  const user = await requireUser();
  const postId = String(formData.get("postId") ?? "");
  const note = String(formData.get("note") ?? "").trim().slice(0, 280);
  const post = await prisma.post.findUnique({ where: { id: postId } });
  if (!post || post.authorId !== user.id || !post.prayerRequest) redirect("/");
  if (note.length < 2) redirect(`/post/${postId}?error=answered`);
  await prisma.post.update({
    where: { id: postId },
    data: { answered: true, answeredNote: note, answeredAt: new Date() },
  });
  revalidatePath("/");
  revalidatePath(`/post/${postId}`);
  redirect(`/post/${postId}`);
}

export async function saveMood(formData: FormData) {
  const user = await requireUser();
  const mood = String(formData.get("mood") ?? "");
  if (!feelings.some((feeling) => feeling.id === mood)) redirect("/");
  const key = dayKey(0);
  await prisma.moodCheck.upsert({
    where: { userId_dayKey: { userId: user.id, dayKey: key } },
    update: { mood },
    create: { userId: user.id, dayKey: key, mood },
  });
  revalidatePath("/");
  redirect(`/?mood=${mood}`);
}

export async function completePlanDay(formData: FormData) {
  const user = await requireUser();
  const slug = String(formData.get("plan") ?? "");
  const dayNumber = Number(formData.get("day") ?? 0);
  const plan = planBySlug(slug);
  if (!plan || dayNumber < 1 || dayNumber > plan.days.length) redirect("/library/plans");
  const existing = await prisma.readingProgress.findUnique({
    where: { userId_planSlug_dayNumber: { userId: user.id, planSlug: slug, dayNumber } },
  });
  if (existing) {
    await prisma.readingProgress.delete({ where: { id: existing.id } });
  } else {
    await prisma.readingProgress.create({ data: { userId: user.id, planSlug: slug, dayNumber } });
  }
  revalidatePath(`/library/plans/${slug}`);
  revalidatePath("/library/plans");
}

export async function joinGroupPlan(formData: FormData) {
  const user = await requireUser();
  const groupId = String(formData.get("groupId") ?? "");
  const slug = String(formData.get("plan") ?? "");
  if (!planBySlug(slug)) redirect(`/circles/${groupId}`);
  const member = await prisma.groupMember.findUnique({ where: { groupId_userId: { groupId, userId: user.id } } });
  if (!member) redirect(`/circles/${groupId}`);
  await prisma.groupPlan.upsert({
    where: { groupId },
    update: { planSlug: slug },
    create: { groupId, planSlug: slug },
  });
  revalidatePath(`/circles/${groupId}`);
  redirect(`/circles/${groupId}`);
}

export async function addJournalEntry(formData: FormData) {
  const user = await requireUser();
  const kind = formData.get("kind") === "prayer" ? "prayer" : "note";
  const body = String(formData.get("body") ?? "").trim().slice(0, 2000);
  if (body.length < 2) redirect("/journal?error=short");
  if (blockedLanguage(body)) redirect("/journal?error=blocked");
  await prisma.journalEntry.create({ data: { userId: user.id, kind, body } });
  revalidatePath("/journal");
  redirect("/journal");
}

export async function shareJournalLine(formData: FormData) {
  const user = await requireUser();
  const entryId = String(formData.get("entryId") ?? "");
  const entry = await prisma.journalEntry.findUnique({ where: { id: entryId } });
  if (!entry || entry.userId !== user.id || entry.sharedPostId) redirect("/journal");
  const line = entry.body.split("\n").map((part) => part.trim()).find(Boolean) ?? "";
  const clipped = line.split(/\s+/).slice(0, appConfig.summaryMaxWords).join(" ");
  if (!clipped || clipped.length < 2) redirect("/journal");
  if (blockedLanguage(clipped)) redirect("/journal?error=blocked");
  const post = await prisma.post.create({
    data: {
      authorId: user.id,
      summary: clipped,
      anonymous: true,
      intent: entry.kind === "prayer" ? "prayer" : "journal",
      prayerRequest: entry.kind === "prayer",
      tags: { create: [{ tagSlug: entry.kind === "prayer" ? "faith-doubts" : "loneliness" }] },
    },
  });
  await prisma.journalEntry.update({ where: { id: entry.id }, data: { sharedPostId: post.id } });
  revalidatePath("/");
  revalidatePath("/journal");
  redirect(`/post/${post.id}`);
}

export async function toggleSavedPassage(formData: FormData) {
  const user = await requireUser();
  const passageId = String(formData.get("passageId") ?? "");
  const passage = await prisma.passage.findUnique({ where: { id: passageId } });
  if (!passage) redirect("/library");
  const existing = await prisma.savedPassage.findUnique({
    where: { userId_passageId: { userId: user.id, passageId } },
  });
  if (existing) await prisma.savedPassage.delete({ where: { id: existing.id } });
  else await prisma.savedPassage.create({ data: { userId: user.id, passageId } });
  revalidatePath("/library");
  revalidatePath("/library/saved");
  revalidatePath(`/library/passage/${passageId}`);
}

export async function updateLanguage(formData: FormData) {
  const user = await requireUser();
  const code = String(formData.get("language") ?? "en");
  const allowed = new Set(languages.map((language) => language.code));
  await prisma.user.update({
    where: { id: user.id },
    data: { preferredLanguage: allowed.has(code as (typeof languages)[number]["code"]) ? code : "en" },
  });
  revalidatePath(`/profile/${user.id}`);
  redirect(`/profile/${user.id}`);
}

export async function updateReminders(formData: FormData) {
  const user = await requireUser();
  const hour = Number(formData.get("hour") ?? 8);
  await prisma.user.update({
    where: { id: user.id },
    data: {
      remindVerse: formData.get("verse") === "1",
      remindCircle: formData.get("circle") === "1",
      remindHour: Number.isFinite(hour) ? Math.min(21, Math.max(6, Math.round(hour))) : 8,
    },
  });
  revalidatePath("/reminders");
  redirect("/reminders?saved=1");
}

export async function sendThanks(formData: FormData) {
  const user = await requireUser();
  const replyId = String(formData.get("replyId") ?? "");
  const note = String(formData.get("note") ?? "").trim().slice(0, 280);
  const reply = await prisma.reply.findUnique({
    where: { id: replyId },
    include: { post: true, author: true },
  });
  if (!reply || reply.hidden || reply.post.hidden) redirect("/");
  if (reply.post.authorId !== user.id || reply.authorId === user.id) redirect(`/post/${reply.postId}`);
  if (blockedLanguage(note)) redirect(`/post/${reply.postId}?error=blocked`);
  const existing = await prisma.appreciation.findUnique({
    where: { fromUserId_replyId: { fromUserId: user.id, replyId } },
  });
  if (existing) redirect(`/post/${reply.postId}`);
  await prisma.appreciation.create({
    data: { fromUserId: user.id, toUserId: reply.authorId, replyId, note: note || null },
  });
  const who = presentUser(user, { forceAlias: true, viewerRegion: reply.author.region });
  await createNotification({
    userId: reply.authorId,
    kind: "thanks",
    title: `${who.name} sent a quiet thanks`,
    body: note || "They wanted you to know the reply helped. It is not shown on the note.",
    href: "/thanks",
  });
  revalidatePath(`/post/${reply.postId}`);
  revalidatePath("/thanks");
  redirect(`/post/${reply.postId}`);
}
