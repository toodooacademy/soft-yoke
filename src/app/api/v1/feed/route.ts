import { tags } from "@/config/tags";
import { intentById } from "@/config/intents";
import { getCurrentUser } from "@/lib/auth";
import { loadFeedPage } from "@/lib/feed";
import { json, options } from "@/lib/http";

export const dynamic = "force-dynamic";

export function OPTIONS() {
  return options();
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const tagParam = url.searchParams.get("tag") ?? undefined;
  const tag = tagParam && tags.some((item) => item.slug === tagParam) ? tagParam : undefined;
  const intent = intentById(url.searchParams.get("intent"))?.id;
  const viewer = await getCurrentUser();
  const page = await loadFeedPage({
    viewer: viewer ? { id: viewer.id, region: viewer.region } : null,
    tag,
    intent,
    wall: url.searchParams.get("wall") === "1",
    needs: url.searchParams.get("sort") === "needs",
    cursor: url.searchParams.get("cursor"),
  });
  return json(page);
}
