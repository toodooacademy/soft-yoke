import path from "node:path";
import bcrypt from "bcryptjs";
import { prisma } from "../src/lib/db";
import { aliasFromSeed } from "../src/lib/alias";

async function freeAlias(preferred: string) {
  const base = preferred.trim().slice(0, 40) || "Quiet Watch";
  for (let extra = 0; extra < 20; extra++) {
    const alias = (extra === 0 ? base : `${base} ${extra + 1}`).slice(0, 40);
    const taken = await prisma.user.findUnique({ where: { alias } });
    if (!taken) return alias;
  }
  throw new Error("Could not find an unused quiet name for the caretaker.");
}

/**
 * Promotes an existing account, or creates the first caretaker from
 * CARETAKER_EMAIL, CARETAKER_PASSWORD, and CARETAKER_NAME.
 * A missing email is not an error: the app can run with no Care desk yet.
 */
export async function ensureCaretaker(emailArg?: string) {
  const email = (emailArg ?? process.env.CARETAKER_EMAIL ?? "").trim().toLowerCase();
  if (!email) return { status: "skipped" as const };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("CARETAKER_EMAIL needs to look like an email address.");
  }
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    if (!existing.isAdmin || existing.isSeed) {
      await prisma.user.update({ where: { id: existing.id }, data: { isAdmin: true, isSeed: false } });
      console.log(`Caretaker ready: ${existing.alias} (${existing.email}). Care is at /admin.`);
    }
    return { status: "promoted" as const, alias: existing.alias };
  }
  const password = process.env.CARETAKER_PASSWORD ?? "";
  const displayName = (process.env.CARETAKER_NAME ?? "").trim();
  if (password.length < 8 || displayName.length < 2) {
    console.log("That email has no account yet. Sign up first, then promote it, or set CARETAKER_PASSWORD (8+ characters) and CARETAKER_NAME to create the caretaker.");
    return { status: "missing" as const };
  }
  const alias = await freeAlias(process.env.CARETAKER_ALIAS?.trim() || aliasFromSeed(email));
  const user = await prisma.user.create({
    data: {
      email,
      passwordHash: await bcrypt.hash(password, 10),
      displayName,
      alias,
      avatarSeed: alias,
      isAdmin: true,
      isSeed: false,
      shareRealName: false,
    },
  });
  console.log(`Created caretaker ${user.alias}. Sign in at /login and open Care. Keep the password: an account created this way has no recovery question.`);
  return { status: "created" as const, alias: user.alias };
}

const entry = process.argv[1] ? path.resolve(process.argv[1]) : "";
if (entry.endsWith(`${path.sep}make-caretaker.ts`) || entry.endsWith(`${path.sep}make-caretaker.js`)) {
  const arg = process.argv[2];
  if (!arg && !process.env.CARETAKER_EMAIL) {
    console.error("Usage: npx tsx scripts/make-caretaker.ts you@example.com");
    console.error("Or set CARETAKER_EMAIL. Add CARETAKER_PASSWORD and CARETAKER_NAME only when that email is not signed up yet.");
    process.exit(1);
  }
  ensureCaretaker(arg)
    .then(async (result) => {
      if (result.status === "missing") process.exitCode = 1;
      await prisma.$disconnect();
    })
    .catch(async (error) => {
      console.error(error);
      await prisma.$disconnect();
      process.exit(1);
    });
}
