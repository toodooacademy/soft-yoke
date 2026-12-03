"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";

async function requireAdmin() {
  const user = await requireUser();
  if (!user.isAdmin && !user.isModerator) redirect("/");
  return user;
}

export async function reviewReport(formData: FormData) {
  await requireAdmin();
  const reportId = String(formData.get("reportId") ?? "");
  const action = String(formData.get("action") ?? "reviewed");
  const report = await prisma.report.findUnique({ where: { id: reportId } });
  if (!report) redirect("/admin");
  if (action === "hide") {
    if (report.targetType === "post") {
      await prisma.post.update({ where: { id: report.targetId }, data: { hidden: true } }).catch(() => null);
    }
    if (report.targetType === "reply") {
      await prisma.reply.update({ where: { id: report.targetId }, data: { hidden: true } }).catch(() => null);
    }
    await prisma.report.update({ where: { id: reportId }, data: { status: "hidden" } });
  } else {
    await prisma.report.update({ where: { id: reportId }, data: { status: "reviewed" } });
  }
  revalidatePath("/admin");
  redirect("/admin");
}
