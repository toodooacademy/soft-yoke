import { tags } from "@/config/tags";
import { getCurrentUser } from "@/lib/auth";
import { loadWorldwidePage } from "@/lib/feed";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const tagParam = url.searchParams.get("tag") ?? undefined;
  const tag = tagParam && tags.some((item) => item.slug === tagParam) ? tagParam : undefined;
  const viewer = await getCurrentUser();
  const page = await loadWorldwidePage({
    viewer: viewer ? { id: viewer.id, region: viewer.region } : null,
    tag,
    wall: url.searchParams.get("wall") === "1",
    needs: url.searchParams.get("sort") === "needs",
    cursor: url.searchParams.get("cursor"),
  });
  return Response.json(page, {
    headers: { "Cache-Control": "private, no-store" },
  });
}
