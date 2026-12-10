"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { clearSession, getCurrentUser, hashPassword, setSession, verifyPassword } from "@/lib/auth";
import { placeByCountry } from "@/config/places";
import { suggestAliases } from "@/lib/alias";
import { normalizeAnswer, questionPrompt, validAnswer } from "@/config/recovery";
import { cookies } from "next/headers";

function clean(value: FormDataEntryValue | null, max = 80) {
  return String(value ?? "").trim().slice(0, max);
}

export async function signup(formData: FormData) {
  const email = clean(formData.get("email"), 120).toLowerCase();
  const password = String(formData.get("password") ?? "");
  const displayName = clean(formData.get("displayName"), 40);
  const alias = clean(formData.get("alias"), 40);
  const country = clean(formData.get("country"), 60);
  const shareRealName = formData.get("shareRealName") === "1";
  const securityQuestion = clean(formData.get("securityQuestion"), 40);
  const securityAnswer = normalizeAnswer(String(formData.get("securityAnswer") ?? ""));
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) redirect("/signup?error=email");
  if (password.length < 8) redirect("/signup?error=password");
  if (displayName.length < 2) redirect("/signup?error=name");
  if (alias.length < 3) redirect("/signup?error=alias");
  if (!questionPrompt(securityQuestion) || !validAnswer(securityAnswer)) redirect("/signup?error=recovery");
  if (securityAnswer === password.toLowerCase() || securityAnswer === email) redirect("/signup?error=recovery");
  const existing = await prisma.user.findFirst({ where: { OR: [{ email }, { alias }] } });
  if (existing?.email === email) redirect("/signup?error=taken");
  if (existing?.alias === alias) redirect("/signup?error=alias-taken");
  const place = placeByCountry(country);
  const user = await prisma.user.create({
    data: {
      email,
      passwordHash: await hashPassword(password),
      displayName,
      alias,
      avatarSeed: alias,
      country: place?.country ?? (country || null),
      countryCode: place?.countryCode ?? null,
      region: place?.region ?? (country ? "Somewhere in the world" : null),
      timezone: place?.timezone ?? null,
      shareRealName,
      securityQuestion,
      securityAnswerHash: await hashPassword(securityAnswer),
    },
  });
  await setSession(user.id);
  redirect("/profile/me?welcome=1");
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
