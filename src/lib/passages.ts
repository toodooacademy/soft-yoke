export type PassageLite = {
  id: string;
  reference: string;
  text: string;
  plain: string;
  plainNote: string;
  tags: string[];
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

export function suggestPassages(passages: PassageLite[], tagSlugs: string[], text: string, limit = 6) {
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
      return { passage, score };
    })
    .sort((a, b) => b.score - a.score || a.passage.reference.localeCompare(b.passage.reference));
  const useful = ranked.filter((item) => item.score > 0);
  const chosen = (useful.length ? useful : ranked).slice(0, limit);
  return chosen.map((item) => item.passage);
}
