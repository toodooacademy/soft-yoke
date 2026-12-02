"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { appConfig } from "@/config/app";
import { tags as tagList } from "@/config/tags";
import { notifySupporters } from "@/lib/community";

export async function createPost(formData: FormData) {
  const user = await requireUser();
  const summary = String(formData.get("summary") ?? "").trim();
  const details = String(formData.get("details") ?? "").trim();
  const anonymous = formData.get("anonymous") !== "0";
  const chosen = formData.getAll("tags").map(String);
  const allowed = new Set(tagList.map((tag) => tag.slug));
  const tagSlugs = [...new Set(chosen.filter((slug) => allowed.has(slug as (typeof tagList)[number]["slug"])))];
  if (summary.length < 2 || summary.length > appConfig.summaryMaxChars) {
    redirect("/compose?error=summary");
  }
  if (details.length > appConfig.detailsMaxChars) redirect("/compose?error=details");
  const post = await prisma.post.create({
    data: {
      authorId: user.id,
      summary,
      details: details || null,
      anonymous,
      tags: { create: tagSlugs.map((tagSlug) => ({ tagSlug })) },
    },
  });
  await notifySupporters(post.id);
  revalidatePath("/");
  redirect(`/post/${post.id}`);
}
