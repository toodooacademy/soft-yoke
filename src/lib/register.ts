import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { placeByCountry } from "@/config/places";
import { normalizeAnswer, questionPrompt, validAnswer } from "@/config/recovery";

export type RegisterInput = {
  email: string;
  password: string;
  displayName: string;
  alias: string;
  country: string;
  shareRealName: boolean;
  securityQuestion: string;
  securityAnswer: string;
  agreed: boolean;
};

export async function registerAccount(input: RegisterInput) {
  const email = input.email.trim().toLowerCase().slice(0, 120);
  const password = input.password;
  const displayName = input.displayName.trim().slice(0, 40);
  const alias = input.alias.trim().slice(0, 40);
  const country = input.country.trim().slice(0, 60);
  const securityQuestion = input.securityQuestion.trim().slice(0, 40);
  const securityAnswer = normalizeAnswer(input.securityAnswer);
  if (!input.agreed) return { ok: false as const, error: "terms" as const };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false as const, error: "email" as const };
  if (password.length < 8) return { ok: false as const, error: "password" as const };
  if (displayName.length < 2) return { ok: false as const, error: "name" as const };
  if (alias.length < 3) return { ok: false as const, error: "alias" as const };
  if (!questionPrompt(securityQuestion) || !validAnswer(securityAnswer)) return { ok: false as const, error: "recovery" as const };
  if (securityAnswer === password.toLowerCase() || securityAnswer === email) return { ok: false as const, error: "recovery" as const };
  const existing = await prisma.user.findFirst({ where: { OR: [{ email }, { alias }] } });
  if (existing?.email === email) return { ok: false as const, error: "taken" as const };
  if (existing?.alias === alias) return { ok: false as const, error: "alias-taken" as const };
  const place = placeByCountry(country);
  const user = await prisma.user.create({
    data: {
      email,
      passwordHash: await bcrypt.hash(password, 10),
      displayName,
      alias,
      avatarSeed: alias,
      country: place?.country ?? (country || null),
      countryCode: place?.countryCode ?? null,
      region: place?.region ?? (country ? "Somewhere in the world" : null),
      timezone: place?.timezone ?? null,
      shareRealName: input.shareRealName,
      securityQuestion,
      securityAnswerHash: await bcrypt.hash(securityAnswer, 10),
    },
  });
  return { ok: true as const, user };
}
