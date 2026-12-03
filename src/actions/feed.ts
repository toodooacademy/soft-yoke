"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function setFeedScope(formData: FormData) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const feedNear = formData.get("near") === "1";
  const feedWorld = formData.get("world") === "1";
  if (feedNear || feedWorld) {
    await prisma.user.update({
      where: { id: user.id },
      data: { feedNear, feedWorld },
    });
    revalidatePath("/");
  }
  redirect("/");
}
