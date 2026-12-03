import type { Identity } from "@/lib/identity";

export type FeedPost = {
  id: string;
  summary: string;
  anonymous: boolean;
  authorId: string;
  prayerRequest: boolean;
  answered: boolean;
  intent: string;
  replyCount: number;
  prayerCount: number;
  prayed: boolean;
  nearby: boolean;
  passages: { id: string; reference: string }[];
  identity: Identity;
  counts: Record<string, number>;
  mine: string | null;
};

export type FeedPage = {
  posts: FeedPost[];
  nextCursor: string | null;
};
