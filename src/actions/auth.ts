"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { clearSession, getCurrentUser, hashPassword, setSession, verifyPassword } from "@/lib/auth";
import { placeByCountry } from "@/config/places";
import { suggestAliases } from "@/lib/alias";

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
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) redirect("/signup?error=email");
  if (password.length < 8) redirect("/signup?error=password");
  if (displayName.length < 2) redirect("/signup?error=name");
  if (alias.length < 3) redirect("/signup?error=alias");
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
  if (!email.endsWith("@carrytogether.app")) redirect("/login?error=demo");
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) redirect("/login?error=demo");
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
