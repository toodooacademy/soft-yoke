import { signSessionToken, verifyPassword } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { json, options, readJson, text } from "@/lib/http";

export const dynamic = "force-dynamic";

export function OPTIONS() {
  return options();
}

export async function POST(request: Request) {
  const body = await readJson(request);
  const email = text(body.email, 120).toLowerCase();
  const password = String(body.password ?? "");
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    return json({ error: "That email and password did not match." }, 401);
  }
  const token = await signSessionToken(user.id);
  return json({
    token,
    user: { id: user.id, alias: user.alias, email: user.email, region: user.region },
  });
}
