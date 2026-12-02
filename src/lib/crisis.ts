const patterns = [
  /self[-\s]?harm/i,
  /suicid/i,
  /kill myself/i,
  /end my life/i,
  /hurt myself/i,
  /do not want to (?:be here|live)/i,
  /don't want to (?:be here|live)/i,
];

export function needsCare(tagSlugs: string[], text: string) {
  if (tagSlugs.includes("despair")) return true;
  return patterns.some((pattern) => pattern.test(text));
}
