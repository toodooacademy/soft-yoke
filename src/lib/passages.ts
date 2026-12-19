import { carePassageKeys, needsCare } from "@/lib/crisis";

export type PassageLite = {
  id: string;
  key?: string;
  reference: string;
  text: string;
  plain: string;
  plainNote: string;
  tags: string[];
  verseStart?: number;
  verseEnd?: number;
  verses?: { verse: number; text: string }[];
};

const stop = new Set([
  "about", "after", "again", "being", "could", "every", "from", "have", "here", "into",
  "just", "like", "more", "some", "that", "their", "them", "then", "there", "they",
  "this", "very", "what", "when", "with", "your", "you", "and", "the", "for",
]);

function words(value: string) {
  return value
    .toLowerCase()
    .split(/[^a-z']+/)
    .filter((word) => word.length > 4 && !stop.has(word));
}

export function isLongPassage(passage: Pick<PassageLite, "text" | "verseStart" | "verseEnd" | "verses" | "key">) {
  if (passage.key?.startsWith("chapter:")) return true;
  if ((passage.verses?.length ?? 0) > 8) return true;
  if (passage.verseStart != null && passage.verseEnd != null && passage.verseEnd - passage.verseStart >= 8) return true;
  return passage.text.length > 700;
}

function matchesCareKey(passage: PassageLite, key: string) {
  if (passage.key === key) return true;
  const normalized = passage.reference.replace(/^Psalms\b/, "Psalm");
  return normalized === key || passage.reference === key;
}

export function toPassageLite(passage: {
  id: string;
  key?: string;
  reference: string;
  text: string;
  plainText: string;
  plainNote: string;
  verseStart?: number;
  verseEnd?: number;
  versesJson?: string;
  tags: { tagSlug: string }[] | string[];
}): PassageLite {
  let verses: { verse: number; text: string }[] | undefined;
  if (passage.versesJson) {
    try {
      const parsed = JSON.parse(passage.versesJson) as { verse: number; text: string }[];
      verses = parsed.map((verse) => ({ verse: verse.verse, text: verse.text }));
    } catch {
      verses = undefined;
    }
  }
  return {
    id: passage.id,
    key: passage.key,
    reference: passage.reference,
    text: passage.text,
    plain: passage.plainText,
    plainNote: passage.plainNote,
    tags: passage.tags.map((tag) => (typeof tag === "string" ? tag : tag.tagSlug)),
    verseStart: passage.verseStart,
    verseEnd: passage.verseEnd,
    verses,
  };
}

export function suggestPassages(passages: PassageLite[], tagSlugs: string[], text: string, limit = 6) {
  const care = needsCare(tagSlugs, text);
  const pool = passages.filter((passage) => !isLongPassage(passage));
  const source = pool.length ? pool : passages;

  if (care) {
    const chosen: PassageLite[] = [];
    const seen = new Set<string>();
    for (const key of carePassageKeys) {
      const match = source.find((passage) => matchesCareKey(passage, key));
      if (match && !seen.has(match.id)) {
        chosen.push(match);
        seen.add(match.id);
      }
      if (chosen.length >= limit) return chosen;
    }
    const rest = rankPassages(source.filter((passage) => !seen.has(passage.id)), tagSlugs.includes("despair") ? tagSlugs : [...tagSlugs, "despair"], text);
    for (const passage of rest) {
      chosen.push(passage);
      if (chosen.length >= limit) break;
    }
    return chosen;
  }

  return rankPassages(source, tagSlugs, text).slice(0, limit);
}

function rankPassages(passages: PassageLite[], tagSlugs: string[], text: string) {
  const postWords = new Set(words(text));
  const ranked = passages
    .map((passage) => {
      let score = 0;
      for (const tag of passage.tags) {
        if (tagSlugs.includes(tag)) score += 5;
      }
      for (const word of words(passage.text)) {
        if (postWords.has(word)) score += 1;
      }
      for (const word of words(passage.plain)) {
        if (postWords.has(word)) score += 1;
      }
      return { passage, score };
    })
    .sort((a, b) => b.score - a.score || a.passage.reference.localeCompare(b.passage.reference));
  const useful = ranked.filter((item) => item.score > 0);
  return (useful.length ? useful : ranked).map((item) => item.passage);
}
