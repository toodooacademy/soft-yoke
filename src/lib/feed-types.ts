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
  care: boolean;
  passages: {
    id: string;
    key?: string;
    reference: string;
    text: string;
    plain: string;
    plainNote: string;
    verseStart?: number;
    verseEnd?: number;
    verses?: { verse: number; text: string }[];
  }[];
  identity: Identity;
  counts: Record<string, number>;
  mine: string[];
};

export type FeedPage = {
  posts: FeedPost[];
  nextCursor: string | null;
};
