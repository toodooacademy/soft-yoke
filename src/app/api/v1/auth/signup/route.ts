import { signSessionToken } from "@/lib/auth";
import { json, options, readJson, text } from "@/lib/http";
import { registerAccount } from "@/lib/register";

export const dynamic = "force-dynamic";

const messages: Record<string, string> = {
  terms: "Please agree to the Community Guidelines and the Privacy Policy.",
  email: "Please use a real email shape.",
  password: "Please choose a password of at least 8 characters.",
  name: "Please add the private name you want caretakers to know.",
  alias: "Please keep a quiet name.",
  taken: "That email is already here.",
  "alias-taken": "That quiet name was just taken. Try another.",
  recovery: "Please choose a recovery question and an answer that is not your password.",
};

export function OPTIONS() {
  return options();
}

export async function POST(request: Request) {
  const body = await readJson(request);
  const result = await registerAccount({
    email: text(body.email, 120),
    password: String(body.password ?? ""),
    displayName: text(body.displayName, 40),
    alias: text(body.alias, 40),
    country: text(body.country, 60),
    shareRealName: body.shareRealName === true,
    securityQuestion: text(body.securityQuestion, 40),
    securityAnswer: String(body.securityAnswer ?? ""),
    agreed: body.agree === true,
  });
  if (!result.ok) return json({ error: messages[result.error] ?? "Something needs another look.", code: result.error }, 400);
  const token = await signSessionToken(result.user.id);
  return json({
    token,
    user: { id: result.user.id, alias: result.user.alias, email: result.user.email, region: result.user.region },
  });
}
