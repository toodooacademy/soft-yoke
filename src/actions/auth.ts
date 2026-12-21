"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { clearSession, getCurrentUser, hashPassword, setSession, verifyPassword } from "@/lib/auth";
import { suggestAliases } from "@/lib/alias";
import { normalizeAnswer } from "@/config/recovery";
import { cookies } from "next/headers";
import { deleteUserData } from "@/lib/account";
import { registerAccount } from "@/lib/register";

function clean(value: FormDataEntryValue | null, max = 80) {
  return String(value ?? "").trim().slice(0, max);
}

export async function signup(formData: FormData) {
  const result = await registerAccount({
    email: clean(formData.get("email"), 120),
    password: String(formData.get("password") ?? ""),
    displayName: clean(formData.get("displayName"), 40),
    alias: clean(formData.get("alias"), 40),
    country: clean(formData.get("country"), 60),
    shareRealName: formData.get("shareRealName") === "1",
    securityQuestion: clean(formData.get("securityQuestion"), 40),
    securityAnswer: String(formData.get("securityAnswer") ?? ""),
    agreed: formData.get("agree") === "1",
  });
  if (!result.ok) redirect(`/signup?error=${result.error}`);
  await setSession(result.user.id);
  redirect("/profile/me?welcome=1");
}

export async function deleteAccount(formData: FormData) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (String(formData.get("confirm") ?? "") !== "delete") redirect(`/profile/${user.id}?error=delete`);
  await deleteUserData(user.id);
  await clearSession();
  redirect("/login?deleted=1");
}

export async function login(formData: FormData) {
  const email = clean(formData.get("email"), 120).toLowerCase();
  const password = String(formData.get("password") ?? "");
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    redirect("/login?error=credentials");
  }
  await setSession(user.id);
  redirect("/");
}

export async function loginDemo(formData: FormData) {
  if (process.env.DEMO_LOGIN !== "true") redirect("/login?error=demo");
  const email = clean(formData.get("email"), 120).toLowerCase();
  if (!email.endsWith("@softyoke.app")) redirect("/login?error=demo");
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user?.isSeed) redirect("/login?error=demo");
  await setSession(user.id);
  redirect("/");
}

export async function logout() {
  await clearSession();
  redirect("/");
}

export async function updatePrivacy(formData: FormData) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const shareRealName = formData.get("shareRealName") === "1";
  const alias = clean(formData.get("alias"), 40);
  if (alias.length >= 3 && alias !== user.alias) {
    const taken = await prisma.user.findUnique({ where: { alias } });
    if (taken) redirect(`/profile/${user.id}?error=alias`);
  }
  await prisma.user.update({
    where: { id: user.id },
    data: {
      shareRealName,
      ...(alias.length >= 3 ? { alias, avatarSeed: alias } : {}),
    },
  });
  redirect(`/profile/${user.id}`);
}

export async function freshAliases() {
  return suggestAliases(6);
}

const LOCK_MS = 15 * 60 * 1000;

function sameFailure(): never {
  redirect("/forgot?error=match");
  throw new Error("redirect");
}

export async function resetWithQuestion(formData: FormData) {
  const email = clean(formData.get("email"), 120).toLowerCase();
  const answer = normalizeAnswer(String(formData.get("answer") ?? ""));
  const password = String(formData.get("password") ?? "");
  if (password.length < 8) redirect(`/forgot?email=${encodeURIComponent(email)}&error=password`);
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user?.securityAnswerHash || !user.securityQuestion) sameFailure();
  if (user.resetLockedUntil && user.resetLockedUntil.getTime() > Date.now()) {
    redirect(`/forgot?email=${encodeURIComponent(email)}&error=wait`);
  }
  const ok = await verifyPassword(answer, user.securityAnswerHash);
  if (!ok) {
    const failures = user.resetFailures + 1;
    await prisma.user.update({
      where: { id: user.id },
      data: failures >= 5
        ? { resetFailures: 0, resetLockedUntil: new Date(Date.now() + LOCK_MS) }
        : { resetFailures: failures },
    });
    sameFailure();
  }
  await prisma.user.update({
    where: { id: user.id },
    data: {
      passwordHash: await hashPassword(password),
      resetFailures: 0,
      resetLockedUntil: null,
    },
  });
  await setSession(user.id);
  redirect("/");
}

export async function resetWithCode(formData: FormData) {
  const email = clean(formData.get("email"), 120).toLowerCase();
  const code = clean(formData.get("code"), 40);
  const password = String(formData.get("password") ?? "");
  if (password.length < 8 || code.length < 6) redirect("/forgot?error=match");
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) sameFailure();
  if (user.resetLockedUntil && user.resetLockedUntil.getTime() > Date.now()) redirect("/forgot?error=wait");
  const codes = await prisma.resetCode.findMany({
    where: { userId: user.id, usedAt: null, expiresAt: { gt: new Date() } },
    orderBy: { expiresAt: "desc" },
    take: 5,
  });
  let matched: string | null = null;
  for (const row of codes) {
    if (await verifyPassword(code, row.codeHash)) {
      matched = row.id;
      break;
    }
  }
  if (!matched) {
    const failures = user.resetFailures + 1;
    await prisma.user.update({
      where: { id: user.id },
      data: failures >= 5
        ? { resetFailures: 0, resetLockedUntil: new Date(Date.now() + LOCK_MS) }
        : { resetFailures: failures },
    });
    sameFailure();
  }
  await prisma.resetCode.update({ where: { id: matched }, data: { usedAt: new Date() } });
  await prisma.user.update({
    where: { id: user.id },
    data: { passwordHash: await hashPassword(password), resetFailures: 0, resetLockedUntil: null },
  });
  await setSession(user.id);
  redirect("/");
}

export async function issueResetCode(formData: FormData) {
  const admin = await getCurrentUser();
  if (!admin?.isAdmin) redirect("/");
  const email = clean(formData.get("email"), 120).toLowerCase();
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) redirect("/admin?reset=missing");
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 8; i++) code += alphabet[Math.floor(Math.random() * alphabet.length)];
  await prisma.resetCode.updateMany({
    where: { userId: user.id, usedAt: null },
    data: { usedAt: new Date() },
  });
  await prisma.resetCode.create({
    data: {
      userId: user.id,
      codeHash: await hashPassword(code),
      expiresAt: new Date(Date.now() + 30 * 60 * 1000),
    },
  });
  const jar = await cookies();
  jar.set("ct_reset_reveal", JSON.stringify({ alias: user.alias, code }), {
    httpOnly: true,
    sameSite: "lax",
    path: "/admin",
    maxAge: 300,
  });
  redirect("/admin?reset=ready");
}
