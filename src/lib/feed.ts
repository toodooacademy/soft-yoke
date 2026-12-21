import { Prisma } from "@prisma/client";
import { tags as tagList, reactions } from "@/config/tags";
import { prisma } from "@/lib/db";
import { identitySelect, presentUser } from "@/lib/identity";
import { coarsenGeohash } from "@/lib/geohash";
import type { FeedPost } from "@/lib/feed-types";
import { candidateCells, clampRadius, nearbySectionVisible, withinRadius } from "@/lib/nearby";
import { intentById } from "@/config/intents";
import { suggestPassages, toPassageLite } from "@/lib/passages";
import { needsCare } from "@/lib/crisis";
import { blockedAuthorIds } from "@/lib/blocks";

export const FEED_PAGE_SIZE = 8;

type ViewerRef = { id: string; region: string | null } | null;

type FeedQuery = {
  viewer: ViewerRef;
  tag?: string;
  intent?: string;
  wall: boolean;
  needs: boolean;
  cursor?: string | null;
};

const postInclude = {
  author: { select: identitySelect },
  tags: { select: { tagSlug: true } },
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

export function cleanIntent(intent: string | undefined) {
  if (!intent) return undefined;
  return intentById(intent)?.id;
}

async function pageIds(options: {
  needs: boolean;
  wall: boolean;
  tag?: string;
  intent?: string;
  excludeIds: string[];
  onlyIds?: string[];
  blockedAuthorIds: string[];
  cursorId: string | null;
  take: number;
}) {
  const tag = options.tag ?? "";
  const intent = options.intent ?? "";
  const wall = options.wall ? 1 : 0;
  const cursorId = options.cursorId ?? "";
  const excludeSql = options.excludeIds.length
    ? Prisma.sql`AND p.id NOT IN (${Prisma.join(options.excludeIds)})`
    : Prisma.empty;
  const onlySql = options.onlyIds?.length
    ? Prisma.sql`AND p.id IN (${Prisma.join(options.onlyIds)})`
    : Prisma.empty;
  const blockedSql = options.blockedAuthorIds.length
    ? Prisma.sql`AND p."authorId" NOT IN (${Prisma.join(options.blockedAuthorIds)})`
    : Prisma.empty;
  const replyBlocked = options.blockedAuthorIds.length
    ? Prisma.sql`AND r."authorId" NOT IN (${Prisma.join(options.blockedAuthorIds)})`
    : Prisma.empty;
  const order = options.needs
    ? Prisma.sql`(SELECT COUNT(*) FROM "Reply" r WHERE r."postId" = p.id ${replyBlocked}) ASC, p."createdAt" DESC, p.id DESC`
    : Prisma.sql`p."createdAt" DESC, p.id DESC`;
  const rows = await prisma.$queryRaw<Array<{ id: string }>>`
    WITH ranked AS (
      SELECT p.id AS id,
             ROW_NUMBER() OVER (ORDER BY ${order}) AS rn
      FROM "Post" p
      WHERE p.hidden = false
        AND (${wall} = 0 OR p."prayerRequest" = true)
        AND (${tag} = '' OR EXISTS (
          SELECT 1 FROM "PostTag" pt WHERE pt."postId" = p.id AND pt."tagSlug" = ${tag}
        ))
        AND (${intent} = '' OR p.intent = ${intent})
        ${excludeSql}
        ${onlySql}
        ${blockedSql}
    )
    SELECT id FROM ranked
    WHERE rn > COALESCE((SELECT rn FROM ranked AS older WHERE older.id = ${cursorId}), 0)
    ORDER BY rn
    LIMIT ${options.take}
  `;
  return rows.map((row) => row.id);
}

async function decorate(rows: PostRow[], viewer: ViewerRef, nearbyIds: Set<string>): Promise<FeedPost[]> {
  if (!rows.length) return [];
  const ids = rows.map((row) => row.id);
  const [reactionRows, prayerRows, minePrayers, library] = await Promise.all([
    prisma.reaction.findMany({ where: { targetType: "post", targetId: { in: ids } } }),
    prisma.prayer.groupBy({
      by: ["postId"],
      where: { postId: { in: ids } },
      _count: true,
    }),
    viewer
      ? prisma.prayer.findMany({ where: { userId: viewer.id, postId: { in: ids } }, select: { postId: true } })
      : Promise.resolve([]),
    prisma.passage.findMany({ include: { tags: true } }),
  ]);
  const prayerCounts = new Map(prayerRows.map((row) => [row.postId, row._count]));
  const prayedIds = new Set(minePrayers.map((row) => row.postId));
  const passages = library.map((passage) => toPassageLite(passage));
  return rows.map((post) => {
    const mineReactions = reactionRows.filter((reaction) => reaction.targetId === post.id);
    const counts = Object.fromEntries(
      reactions.map((emoji) => [emoji, mineReactions.filter((reaction) => reaction.emoji === emoji).length]),
    );
    const nearby = nearbyIds.has(post.id);
    const identity = presentUser(post.author, { forceAlias: post.anonymous, viewerRegion: viewer?.region });
    if (nearby) {
      identity.far = false;
      identity.flag = "";
      identity.region = "";
    }
    const tagSlugs = post.tags.map((tag) => tag.tagSlug);
    const care = needsCare(tagSlugs, `${post.summary}\n${post.details ?? ""}`);
    const suggested = suggestPassages(
      passages,
      tagSlugs,
      `${post.summary}\n${post.details ?? ""}`,
      4,
    );
    return {
      id: post.id,
      summary: post.summary,
      anonymous: post.anonymous,
      authorId: post.authorId,
      prayerRequest: post.prayerRequest,
      answered: post.answered,
      replyCount: post._count.replies,
      prayerCount: prayerCounts.get(post.id) ?? 0,
      prayed: prayedIds.has(post.id),
      intent: post.intent,
      nearby,
      care,
      passages: suggested.map((passage) => ({
        id: passage.id,
        key: passage.key,
        reference: passage.reference,
        text: passage.text,
        plain: passage.plain,
        plainNote: passage.plainNote,
        verseStart: passage.verseStart,
        verseEnd: passage.verseEnd,
        verses: passage.verses,
      })),
      identity,
      counts,
      mine: reactions.filter((emoji) =>
        mineReactions.some((reaction) => reaction.userId === viewer?.id && reaction.emoji === emoji),
      ),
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

export async function nearbyPostsFor(query: FeedQuery, blockedIds: string[] = []) {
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
      ...(blockedIds.length ? { authorId: { notIn: blockedIds } } : {}),
      ...(query.wall ? { prayerRequest: true } : {}),
      ...(query.intent ? { intent: query.intent } : {}),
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
  return decorate(near, query.viewer, new Set(near.map((post) => post.id)));
}

async function feedToggles(viewerId: string | undefined) {
  if (!viewerId) return { nearOn: true, worldOn: true };
  const prefs = await prisma.user.findUnique({
    where: { id: viewerId },
    select: { feedNear: true, feedWorld: true },
  });
  let nearOn = prefs?.feedNear ?? true;
  let worldOn = prefs?.feedWorld ?? true;
  if (!nearOn && !worldOn) {
    nearOn = true;
    worldOn = true;
  }
  return { nearOn, worldOn };
}

export async function loadFeedPage(query: FeedQuery) {
  const { nearOn, worldOn } = await feedToggles(query.viewer?.id);
  const blocked = await blockedAuthorIds(query.viewer?.id);
  const nearby = await nearbyPostsFor(query, blocked);
  const nearbyIds = nearby.map((post) => post.id);
  const nearQuiet = nearOn && !worldOn && nearbyIds.length === 0;
  if (nearQuiet) {
    return { posts: [], nextCursor: null, nearQuiet, nearOn, worldOn };
  }
  const ids = await pageIds({
    needs: query.needs,
    wall: query.wall,
    tag: query.tag,
    intent: query.intent,
    excludeIds: worldOn && !nearOn ? nearbyIds : [],
    onlyIds: nearOn && !worldOn ? nearbyIds : undefined,
    blockedAuthorIds: blocked,
    cursorId: decodeCursor(query.cursor),
    take: FEED_PAGE_SIZE + 1,
  });
  const more = ids.length > FEED_PAGE_SIZE;
  const page = ids.slice(0, FEED_PAGE_SIZE);
  const posts = await decorate(await rowsInOrder(page), query.viewer, new Set(nearbyIds));
  const last = page[page.length - 1];
  return {
    posts,
    nextCursor: more && last ? encodeCursor(last) : null,
    nearQuiet: false,
    nearOn,
    worldOn,
  };
}

export async function loadHomeFeed(query: FeedQuery) {
  const area = query.viewer ? await viewerArea(query.viewer.id) : null;
  const page = await loadFeedPage(query);
  return {
    ...page,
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
