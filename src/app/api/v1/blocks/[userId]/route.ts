import { getCurrentUser } from "@/lib/auth";
import { unblockQuietName } from "@/lib/blocks";
import { json, options } from "@/lib/http";

export const dynamic = "force-dynamic";

export function OPTIONS() {
  return options();
}

export async function DELETE(_request: Request, context: { params: Promise<{ userId: string }> }) {
  const user = await getCurrentUser();
  if (!user) return json({ error: "Sign in first." }, 401);
  const { userId } = await context.params;
  await unblockQuietName(user.id, userId);
  return json({ ok: true });
}
