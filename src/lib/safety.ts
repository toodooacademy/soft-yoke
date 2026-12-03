const blocked = [
  /\bkill yourself\b/i,
  /\bkys\b/i,
  /\bn[i1]gg(?:er|a)\b/i,
  /\bf[a@]ggot\b/i,
  /\bretard(?:ed)?\b/i,
];

export function blockedLanguage(text: string) {
  return blocked.some((pattern) => pattern.test(text));
}
