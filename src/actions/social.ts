"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { reportReasons } from "@/config/tags";
import { blockQuietName, unblockQuietName } from "@/lib/blocks";

export async function toggleFollow(formData: FormData) {
  const user = await requireUser();
  const userId = String(formData.get("userId") ?? "");
  if (!userId || userId === user.id) redirect(`/profile/${user.id}`);
  const existing = await prisma.follow.findUnique({
    where: { followerId_followingId: { followerId: user.id, followingId: userId } },
  });
  if (existing) {
    await prisma.follow.delete({
      where: { followerId_followingId: { followerId: user.id, followingId: userId } },
    });
  } else {
    await prisma.follow.create({ data: { followerId: user.id, followingId: userId } });
  }
  revalidatePath(`/profile/${userId}`);
  redirect(`/profile/${userId}`);
}

export async function markNotificationsRead() {
  const user = await requireUser();
  await prisma.notification.updateMany({ where: { userId: user.id, read: false }, data: { read: true } });
  revalidatePath("/notifications");
  redirect("/notifications");
}

function safeReturn(value: string) {
  if (!value.startsWith("/") || value.startsWith("//")) return "/";
  return value.slice(0, 200);
}

export async function blockUser(formData: FormData) {
  const user = await requireUser();
  const userId = String(formData.get("userId") ?? "");
  const returnTo = safeReturn(String(formData.get("returnTo") ?? "/"));
  const result = await blockQuietName(user.id, userId);
  if (!result.ok) redirect(returnTo);
  revalidatePath("/");
  revalidatePath(`/post`);
  revalidatePath(`/profile/${user.id}`);
  const join = returnTo.includes("?") ? "&" : "?";
  redirect(`${returnTo}${join}blocked=1`);
}

export async function unblockUser(formData: FormData) {
  const user = await requireUser();
  const userId = String(formData.get("userId") ?? "");
  await unblockQuietName(user.id, userId);
  revalidatePath("/");
  revalidatePath(`/profile/${user.id}`);
  redirect(`/profile/${user.id}`);
}

export async function reportContent(formData: FormData) {
  const user = await requireUser();
  const targetType = String(formData.get("targetType") ?? "");
  const targetId = String(formData.get("targetId") ?? "");
  const reason = String(formData.get("reason") ?? "");
  const note = String(formData.get("note") ?? "").trim().slice(0, 500);
  if ((targetType !== "post" && targetType !== "reply") || !targetId) redirect("/");
  if (!reportReasons.includes(reason as (typeof reportReasons)[number])) redirect("/");
  await prisma.report.create({
    data: { reporterId: user.id, targetType, targetId, reason, note: note || null },
  });
  const caretakers = await prisma.user.findMany({ where: { isAdmin: true }, select: { id: true } });
  await Promise.all(
    caretakers.map((caretaker) =>
      prisma.notification.create({
        data: {
          userId: caretaker.id,
          kind: "report",
          title: "A note was set aside for a caretaker",
          body: reason,
          href: "/admin",
        },
      }),
    ),
  );
  const back = targetType === "post" ? `/post/${targetId}` : "/";
  redirect(`${back}?reported=1`);
}
