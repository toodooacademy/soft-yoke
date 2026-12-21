import { createPost } from "@/actions/posts";
import { getCurrentUser } from "@/lib/auth";
import { json, options, readJson, text } from "@/lib/http";

export const dynamic = "force-dynamic";

export function OPTIONS() {
  return options();
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return json({ error: "Sign in first." }, 401);
  const body = await readJson(request);
  const form = new FormData();
  form.set("summary", text(body.summary, 800));
  form.set("details", text(body.details, 5000));
  form.set("intent", text(body.intent, 40) || "share");
  form.set("anonymous", body.anonymous === false ? "0" : "1");
  const tags = Array.isArray(body.tags) ? body.tags : [];
  for (const tag of tags) form.append("tags", text(tag, 40));
  const result = await createPost(form);
  if (!result.ok) return json({ error: result.error }, 400);
  return json(result);
}
