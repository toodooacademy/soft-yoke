const patterns = [
  /self[-\s]?harm/i,
  /suicid/i,
  /kill myself/i,
  /end my life/i,
  /ending my life/i,
  /hurt myself/i,
  /want to die/i,
  /do not want to (?:be here|live)/i,
  /don't want to (?:be here|live)/i,
  /dont want to (?:be here|live)/i,
  /no reason to (?:live|go on)/i,
  /better off dead/i,
];

/** Comforting KJV passages about God's nearness and carrying heavy burdens. */
export const carePassageKeys = [
  "Psalm 34:18",
  "Matthew 11:28-30",
  "Isaiah 41:10",
  "Psalm 23:4",
  "Psalm 23:1-4",
  "John 14:27",
] as const;

export function needsCare(tagSlugs: string[], text: string) {
  if (tagSlugs.includes("despair")) return true;
  return patterns.some((pattern) => pattern.test(text));
}
