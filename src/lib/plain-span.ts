export type VersePlain = { verse: number; text: string; plain?: string };

function wordCount(value: string) {
  return value.trim().split(/\s+/).filter(Boolean).length;
}

function sentencesOf(value: string) {
  return (value.match(/[^.!?]+[.!?]+(?:["”']*)|[^.!?]+$/g) ?? [])
    .map((part) => part.trim())
    .filter(Boolean);
}

function sliceWords(plain: string, verses: VersePlain[], index: number) {
  const words = plain.trim().split(/\s+/).filter(Boolean);
  if (!words.length) return "";
  const weights = verses.map((verse) => Math.max(1, wordCount(verse.text)));
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  let cursor = 0;
  const spans: string[] = [];
  for (let i = 0; i < verses.length; i++) {
    const share = weights[i] / total;
    const take = i === verses.length - 1 ? words.length - cursor : Math.max(1, Math.round(share * words.length));
    const end = Math.min(words.length, cursor + take);
    spans.push(words.slice(cursor, Math.max(end, cursor + (i === verses.length - 1 ? 0 : 1))).join(" "));
    cursor = Math.max(end, cursor + 1);
  }
  return spans[index]?.trim() ?? plain;
}

/**
 * Share a passage-level plain-words paragraph across verses.
 * Each verse keeps the sentences closest to its share of the King James length,
 * and later verses are left at least one sentence when there are enough.
 */
function alignSentences(parts: string[], verses: VersePlain[]) {
  const verseWords = verses.map((verse) => Math.max(1, wordCount(verse.text)));
  const totalVerse = verseWords.reduce((sum, weight) => sum + weight, 0);
  const partWords = parts.map((part) => Math.max(1, wordCount(part)));
  const totalPlain = partWords.reduce((sum, weight) => sum + weight, 0);
  const groups: string[][] = verses.map(() => []);
  let partIndex = 0;
  let plainSoFar = 0;
  let verseSoFar = 0;

  for (let i = 0; i < verses.length; i++) {
    verseSoFar += verseWords[i];
    const remainingVerses = verses.length - i - 1;
    const target = i === verses.length - 1 ? totalPlain : (verseSoFar / totalVerse) * totalPlain;
    while (partIndex < parts.length) {
      const leftAfterTake = parts.length - (partIndex + 1);
      if (groups[i].length > 0 && leftAfterTake < remainingVerses) break;
      if (groups[i].length > 0 && i < verses.length - 1) {
        const nextWords = partWords[partIndex];
        const over = plainSoFar + nextWords - target;
        const under = target - plainSoFar;
        if (over > under && leftAfterTake >= remainingVerses) break;
      }
      groups[i].push(parts[partIndex]);
      plainSoFar += partWords[partIndex];
      partIndex += 1;
      if (plainSoFar >= target && groups[i].length > 0 && parts.length - partIndex >= remainingVerses) break;
    }
  }

  while (partIndex < parts.length) {
    groups[groups.length - 1].push(parts[partIndex]);
    partIndex += 1;
  }
  return groups;
}

export function plainForVerse(verses: VersePlain[], passagePlain: string, verseNumber: number) {
  const index = verses.findIndex((verse) => verse.verse === verseNumber);
  const verse = index >= 0 ? verses[index] : undefined;
  if (verse?.plain?.trim()) return verse.plain.trim();
  const plain = passagePlain.trim();
  if (!plain || verses.length <= 1 || index < 0) return plain;
  const parts = sentencesOf(plain);
  if (parts.length < verses.length) return sliceWords(plain, verses, index);
  const chosen = alignSentences(parts, verses)[index]?.join(" ").trim();
  return chosen || sliceWords(plain, verses, index);
}
