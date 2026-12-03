"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { cellForPlace } from "@/lib/areas";
import { coarsenGeohash } from "@/lib/geohash";
import { clampRadius } from "@/lib/nearby";

function destination(userId: string, returnTo: FormDataEntryValue | null, extra = "") {
  const path = returnTo === "profile" ? `/profile/${userId}` : "/";
  return extra ? `${path}?${extra}` : path;
}

async function requireAreaUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}

export async function saveCoarseCell(formData: FormData) {
  const user = await requireAreaUser();
  const coarse = coarsenGeohash(String(formData.get("cell") ?? ""));
  if (!coarse) redirect(destination(user.id, formData.get("return"), "error=area"));
  await prisma.user.update({
    where: { id: user.id },
    data: { areaCell: coarse, locationEnabled: true, locationPromptDismissed: true },
  });
  revalidatePath("/");
  revalidatePath(`/profile/${user.id}`);
  redirect(destination(user.id, formData.get("return")));
}

export async function setAreaByPlace(formData: FormData) {
  const user = await requireAreaUser();
  const cell = cellForPlace(String(formData.get("place") ?? ""));
  if (!cell) redirect(destination(user.id, formData.get("return"), "error=place"));
  await prisma.user.update({
    where: { id: user.id },
    data: { areaCell: cell, locationEnabled: true, locationPromptDismissed: true },
  });
  revalidatePath("/");
  revalidatePath(`/profile/${user.id}`);
  redirect(destination(user.id, formData.get("return")));
}

export async function setLocationEnabled(formData: FormData) {
  const user = await requireAreaUser();
  const enabled = formData.get("enabled") === "1";
  const area = await prisma.user.findUnique({ where: { id: user.id }, select: { areaCell: true } });
  if (enabled && !coarsenGeohash(area?.areaCell ?? "")) {
    redirect(destination(user.id, "profile", "error=area"));
  }
  await prisma.user.update({ where: { id: user.id }, data: { locationEnabled: enabled } });
  revalidatePath("/");
  revalidatePath(`/profile/${user.id}`);
  redirect(`/profile/${user.id}`);
}

export async function setNearbyRadius(formData: FormData) {
  const user = await requireAreaUser();
  const nearbyRadiusMiles = clampRadius(Number(formData.get("radius")));
  await prisma.user.update({ where: { id: user.id }, data: { nearbyRadiusMiles } });
  revalidatePath("/");
  revalidatePath(`/profile/${user.id}`);
  redirect(`/profile/${user.id}`);
}

export async function clearArea() {
  const user = await requireAreaUser();
  await prisma.$transaction([
    prisma.user.update({
      where: { id: user.id },
      data: { areaCell: null, locationEnabled: false, locationPromptDismissed: false },
    }),
    prisma.post.updateMany({
      where: { authorId: user.id },
      data: { areaCell: null, shareNearby: false },
    }),
  ]);
  revalidatePath("/");
  revalidatePath(`/profile/${user.id}`);
  redirect(`/profile/${user.id}`);
}

export async function dismissLocationPrompt() {
  const user = await requireAreaUser();
  await prisma.user.update({
    where: { id: user.id },
    data: { locationPromptDismissed: true },
  });
  revalidatePath("/");
  redirect("/");
}
