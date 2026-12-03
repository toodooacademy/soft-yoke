import { cellCenter, cellsWithinRadius, coarsenGeohash, haversineMiles } from "@/lib/geohash";

export const MIN_NEARBY_POSTS = 5;
export const MIN_NEARBY_AUTHORS = 3;
export const DEFAULT_RADIUS_MILES = 10;
export const RADIUS_OPTIONS = [5, 10, 25] as const;

export function clampRadius(value: number | null | undefined) {
  if (value === 5 || value === 10 || value === 25) return value;
  return DEFAULT_RADIUS_MILES;
}

export function nearbySectionVisible(authorIds: string[], postCount: number) {
  return postCount >= MIN_NEARBY_POSTS && new Set(authorIds).size >= MIN_NEARBY_AUTHORS;
}

type NearbyCandidate = {
  areaCell: string | null;
  shareNearby: boolean;
};

export function withinRadius(originCell: string, post: NearbyCandidate, radiusMiles: number) {
  if (!post.shareNearby || !post.areaCell) return false;
  const origin = cellCenter(originCell);
  const center = cellCenter(post.areaCell);
  if (!origin || !center) return false;
  return haversineMiles(origin, center) <= radiusMiles;
}

export function candidateCells(originCell: string, radiusMiles: number) {
  const coarse = coarsenGeohash(originCell);
  if (!coarse) return [];
  return cellsWithinRadius(coarse, radiusMiles);
}
