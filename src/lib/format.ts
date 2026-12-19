export function ago(date: Date | string) {
  const then = typeof date === "string" ? new Date(date) : date;
  const seconds = Math.max(0, Math.round((Date.now() - then.getTime()) / 1000));
  if (seconds < 45) return "just now";
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? "" : "s"} ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  const days = Math.round(hours / 24);
  if (days < 14) return `${days} day${days === 1 ? "" : "s"} ago`;
  return then.toLocaleDateString("en", { month: "short", day: "numeric" });
}

export function wordCount(value: string) {
  const trimmed = value.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

export function countLabel(count: number, singular: string, plural = `${singular}s`) {
  return `${count} ${count === 1 ? singular : plural}`;
}

export function formatPassageQuote(reference: string, text: string) {
  return `${reference} (KJV)\n${text}`;
}

export type VerseBit = { verse: number; text: string };

const EXCERPT_CHAR_LIMIT = 420;

function verseReference(reference: string, start: number, end: number) {
  const base = reference.includes(":") ? reference.replace(/:\d+(?:-\d+)?$/, "") : reference;
  return start === end ? `${base}:${start}` : `${base}:${start}-${end}`;
}

/** A short KJV excerpt that fits a reply box: one to three verses, with a clear reference. */
export function excerptForReply(passage: {
  reference: string;
  text: string;
  verses?: VerseBit[];
  verseStart?: number;
  verseEnd?: number;
}) {
  const verses = (passage.verses ?? []).filter((verse) => verse.text.trim());
  if (passage.text.trim().length <= EXCERPT_CHAR_LIMIT) {
    return { reference: passage.reference, text: passage.text.trim() };
  }

  if (verses.length) {
    const take: VerseBit[] = [];
    let length = 0;
    for (const verse of verses) {
      if (take.length >= 3) break;
      const next = length + verse.text.trim().length + (take.length ? 1 : 0);
      if (take.length > 0 && next > EXCERPT_CHAR_LIMIT) break;
      take.push(verse);
      length = next;
    }
    const chosen = take.length ? take : verses.slice(0, 1);
    const start = chosen[0].verse;
    const end = chosen[chosen.length - 1].verse;
    return {
      reference: verseReference(passage.reference, start, end),
      text: chosen.map((verse) => verse.text.trim()).join(" "),
    };
  }

  const sentences = passage.text.match(/[^.!?]+[.!?]+(?:["”']*)|[^.!?]+$/g) ?? [passage.text];
  let excerpt = "";
  for (const sentence of sentences) {
    const next = excerpt ? `${excerpt} ${sentence.trim()}` : sentence.trim();
    if (excerpt && next.length > EXCERPT_CHAR_LIMIT) break;
    excerpt = next;
    if (excerpt.length >= 80 && sentences.indexOf(sentence) >= 0 && excerpt.split(/(?<=[.!?])\s+/).length >= 2) {
      if (excerpt.length > 160) break;
    }
  }
  return {
    reference: passage.reference,
    text: (excerpt || passage.text).trim().slice(0, EXCERPT_CHAR_LIMIT),
  };
}
