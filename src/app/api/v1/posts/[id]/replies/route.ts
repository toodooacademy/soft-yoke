import { createReply } from "@/actions/replies";
import { getCurrentUser } from "@/lib/auth";
import { json, options, readJson, text } from "@/lib/http";

export const dynamic = "force-dynamic";

export function OPTIONS() {
  return options();
}

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return json({ error: "Sign in first." }, 401);
  const { id } = await context.params;
  const body = await readJson(request);
  const result = await createReply({
    postId: id,
    kind: text(body.kind, 20) || "support",
    body: text(body.body, 2000),
    anonymous: body.anonymous !== false,
    passageId: body.passageId ? text(body.passageId, 40) : null,
  });
  if (!result.ok) return json({ error: result.error }, 400);
  return json({ ok: true });
}
