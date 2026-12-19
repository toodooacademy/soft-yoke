"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { appConfig } from "@/config/app";
import { tags as tagList } from "@/config/tags";
import { notifySupporters } from "@/lib/community";
import { blockedLanguage } from "@/lib/safety";
import { coarsenGeohash } from "@/lib/geohash";
import { intentById } from "@/config/intents";
import { wordCount } from "@/lib/format";
import { needsCare } from "@/lib/crisis";

export async function createPost(formData: FormData) {
  const user = await requireUser();
  const summary = String(formData.get("summary") ?? "").trim();
  const details = String(formData.get("details") ?? "").trim();
  const anonymous = formData.get("anonymous") !== "0";
  const chosen = formData.getAll("tags").map(String);
  const allowed = new Set(tagList.map((tag) => tag.slug));
  const tagSlugs = [...new Set(chosen.filter((slug) => allowed.has(slug as (typeof tagList)[number]["slug"])))];
  if (wordCount(summary) < 1) {
    return { ok: false as const, error: "A short note is enough. Write a few words when you are ready." };
  }
  if (wordCount(summary) > appConfig.summaryMaxWords || summary.length > appConfig.summaryMaxChars) {
    return { ok: false as const, error: `Please keep the short note to ${appConfig.summaryMaxWords} words. The longer part can go below.` };
  }
  if (wordCount(details) > appConfig.detailsMaxWords || details.length > appConfig.detailsMaxChars) {
    return { ok: false as const, error: `Please keep the longer part to ${appConfig.detailsMaxWords} words.` };
  }
  if (blockedLanguage(`${summary}\n${details}`)) {
    return { ok: false as const, error: "That note wasn’t posted. Unkind words aren’t part of this room." };
  }
  const intent = intentById(String(formData.get("intent") ?? ""));
  if (!intent) return { ok: false as const, error: "Choose what this note is for." };
  const area = await prisma.user.findUnique({
    where: { id: user.id },
    select: { locationEnabled: true, areaCell: true },
  });
  const coarse = area?.locationEnabled ? coarsenGeohash(area.areaCell ?? "") : null;
  const shareNearby = formData.get("nearby") === "1" && Boolean(coarse);
  const post = await prisma.post.create({
    data: {
      authorId: user.id,
      summary,
      details: details || null,
      anonymous,
      intent: intent.id,
      prayerRequest: intent.id === "prayer",
      shareNearby,
      areaCell: shareNearby ? coarse : null,
      tags: { create: tagSlugs.map((tagSlug) => ({ tagSlug })) },
    },
  });
  await notifySupporters(post.id);
  revalidatePath("/");
  return { ok: true as const, id: post.id, care: needsCare(tagSlugs, `${summary}\n${details}`) };
}
