import { Prisma } from "@prisma/client";
import { tags as tagList, reactions } from "@/config/tags";
import { prisma } from "@/lib/db";
import { identitySelect, presentUser } from "@/lib/identity";
import { coarsenGeohash } from "@/lib/geohash";
import type { FeedPage, FeedPost } from "@/lib/feed-types";
import { candidateCells, clampRadius, nearbySectionVisible, withinRadius } from "@/lib/nearby";

export const FEED_PAGE_SIZE = 8;

type ViewerRef = { id: string; region: string | null } | null;

type FeedQuery = {
  viewer: ViewerRef;
  tag?: string;
  wall: boolean;
  needs: boolean;
  cursor?: string | null;
};

const postInclude = {
  author: { select: identitySelect },
  _count: { select: { replies: true } },
} as const;

type PostRow = Prisma.PostGetPayload<{ include: typeof postInclude }>;

function encodeCursor(id: string) {
  return Buffer.from(JSON.stringify({ id }), "utf8").toString("base64url");
}

function decodeCursor(value: string | null | undefined) {
  if (!value) return null;
  try {
    const json = JSON.parse(Buffer.from(value, "base64url").toString("utf8")) as { id?: unknown };
    if (typeof json.id !== "string" || !/^[a-z0-9]{8,40}$/i.test(json.id)) return null;
    return json.id;
  } catch {
    return null;
  }
}

export function cleanTag(tag: string | undefined) {
  if (!tag) return undefined;
  return tagList.some((item) => item.slug === tag) ? tag : undefined;
}

async function pageIds(options: {
  needs: boolean;
  wall: boolean;
  tag?: string;
  excludeIds: string[];
  cursorId: string | null;
  take: number;
}) {
  const tag = options.tag ?? "";
  const wall = options.wall ? 1 : 0;
  const cursorId = options.cursorId ?? "";
  const excludeSql = options.excludeIds.length
    ? Prisma.sql`AND p.id NOT IN (${Prisma.join(options.excludeIds)})`
    : Prisma.empty;
  const order = options.needs
    ? Prisma.sql`(SELECT COUNT(*) FROM Reply r WHERE r.postId = p.id) ASC, p.createdAt DESC, p.id DESC`
    : Prisma.sql`p.createdAt DESC, p.id DESC`;
  const rows = await prisma.$queryRaw<Array<{ id: string }>>`
    WITH ranked AS (
      SELECT p.id AS id,
             ROW_NUMBER() OVER (ORDER BY ${order}) AS rn
      FROM Post p
      WHERE p.hidden = 0
        AND (${wall} = 0 OR p.prayerRequest = 1)
        AND (${tag} = '' OR EXISTS (
          SELECT 1 FROM PostTag pt WHERE pt.postId = p.id AND pt.tagSlug = ${tag}
        ))
        ${excludeSql}
    )
    SELECT id FROM ranked
    WHERE rn > COALESCE((SELECT rn FROM ranked AS older WHERE older.id = ${cursorId}), 0)
    ORDER BY rn
    LIMIT ${options.take}
  `;
  return rows.map((row) => row.id);
}

async function decorate(rows: PostRow[], viewer: ViewerRef, nearby: boolean): Promise<FeedPost[]> {
  if (!rows.length) return [];
  const ids = rows.map((row) => row.id);
  const [reactionRows, prayerRows] = await Promise.all([
    prisma.reaction.findMany({ where: { targetType: "post", targetId: { in: ids } } }),
    prisma.prayer.groupBy({
      by: ["postId"],
      where: { postId: { in: ids } },
      _count: true,
    }),
  ]);
  const prayerCounts = new Map(prayerRows.map((row) => [row.postId, row._count]));
  return rows.map((post) => {
    const mineReactions = reactionRows.filter((reaction) => reaction.targetId === post.id);
    const counts = Object.fromEntries(
      reactions.map((emoji) => [emoji, mineReactions.filter((reaction) => reaction.emoji === emoji).length]),
    );
    const identity = presentUser(post.author, { forceAlias: post.anonymous, viewerRegion: viewer?.region });
    if (nearby) identity.far = false;
    return {
      id: post.id,
      summary: post.summary,
      anonymous: post.anonymous,
      authorId: post.authorId,
      prayerRequest: post.prayerRequest,
      answered: post.answered,
      replyCount: post._count.replies,
      prayerCount: prayerCounts.get(post.id) ?? 0,
      nearby,
      identity,
      counts,
      mine: mineReactions.find((reaction) => reaction.userId === viewer?.id)?.emoji ?? null,
    };
  });
}

async function rowsInOrder(ids: string[]) {
  if (!ids.length) return [];
  const rows = await prisma.post.findMany({ where: { id: { in: ids } }, include: postInclude });
  const byId = new Map(rows.map((row) => [row.id, row]));
  return ids.flatMap((id) => {
    const row = byId.get(id);
    return row ? [row] : [];
  });
}

async function viewerArea(viewerId: string) {
  return prisma.user.findUnique({
    where: { id: viewerId },
    select: {
      locationEnabled: true,
      areaCell: true,
      nearbyRadiusMiles: true,
      locationPromptDismissed: true,
    },
  });
}

export async function nearbyPostsFor(query: FeedQuery) {
  if (!query.viewer) return [];
  const area = await viewerArea(query.viewer.id);
  if (!area?.locationEnabled || !area.areaCell) return [];
  const origin = coarsenGeohash(area.areaCell);
  if (!origin) return [];
  const radius = clampRadius(area.nearbyRadiusMiles);
  const cells = candidateCells(origin, radius);
  if (!cells.length) return [];
  const rows = await prisma.post.findMany({
    where: {
      hidden: false,
      shareNearby: true,
      areaCell: { in: cells },
      author: { locationEnabled: true },
      ...(query.wall ? { prayerRequest: true } : {}),
      ...(query.tag ? { tags: { some: { tagSlug: query.tag } } } : {}),
    },
    include: postInclude,
  });
  const near = rows.filter((post) => withinRadius(origin, post, radius));
  if (!nearbySectionVisible(near.map((post) => post.authorId), near.length)) return [];
  near.sort((a, b) => {
    if (query.needs && a._count.replies !== b._count.replies) return a._count.replies - b._count.replies;
    const time = b.createdAt.getTime() - a.createdAt.getTime();
    if (time !== 0) return time;
    return a.id < b.id ? 1 : -1;
  });
  return decorate(near, query.viewer, true);
}

export async function loadWorldwidePage(query: FeedQuery): Promise<FeedPage> {
  const nearby = await nearbyPostsFor(query);
  const excludeIds = nearby.map((post) => post.id);
  const ids = await pageIds({
    needs: query.needs,
    wall: query.wall,
    tag: query.tag,
    excludeIds,
    cursorId: decodeCursor(query.cursor),
    take: FEED_PAGE_SIZE + 1,
  });
  const more = ids.length > FEED_PAGE_SIZE;
  const page = ids.slice(0, FEED_PAGE_SIZE);
  const posts = await decorate(await rowsInOrder(page), query.viewer, false);
  const last = page[page.length - 1];
  return { posts, nextCursor: more && last ? encodeCursor(last) : null };
}

export async function loadHomeFeed(query: FeedQuery) {
  const area = query.viewer ? await viewerArea(query.viewer.id) : null;
  const nearby = await nearbyPostsFor(query);
  const page = await loadWorldwidePage(query);
  return {
    nearby,
    posts: page.posts,
    nextCursor: page.nextCursor,
    showPrompt: Boolean(query.viewer && area && !area.areaCell && !area.locationPromptDismissed),
  };
}

export async function viewerSeesNearby(
  viewer: ViewerRef,
  post: { shareNearby: boolean; areaCell: string | null; authorId: string },
) {
  if (!viewer || !post.shareNearby || !post.areaCell) return false;
  const [area, author] = await Promise.all([
    viewerArea(viewer.id),
    prisma.user.findUnique({ where: { id: post.authorId }, select: { locationEnabled: true } }),
  ]);
  if (!area?.locationEnabled || !area.areaCell || !author?.locationEnabled) return false;
  const origin = coarsenGeohash(area.areaCell);
  if (!origin) return false;
  return withinRadius(origin, post, clampRadius(area.nearbyRadiusMiles));
}
