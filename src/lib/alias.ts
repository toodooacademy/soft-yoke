import { prisma } from "@/lib/db";

const adjectives = [
  "Quiet", "Soft", "Kind", "Steady", "Open", "Little", "Warm", "Gentle", "Clear", "Patient",
  "Bright", "Calm", "Tender", "Hidden", "Golden", "Still", "Honest", "Slow", "Humble", "True",
  "Mild", "Hopeful", "Faithful", "Plain", "Near", "Green", "Amber", "Silver", "Low", "Wide",
];

const nouns = [
  "Harbor", "Lantern", "Willow", "Ember", "Window", "River", "Hearth", "Hill", "Cedar", "Morning",
  "Shore", "Path", "Garden", "Candle", "Olive", "Brook", "Field", "Porch", "Meadow", "Star",
  "Cup", "Bread", "Door", "Nest", "Stone", "Rain", "Grove", "Lamp", "Bridge", "Song",
];

function hash(input: string) {
  let value = 0;
  for (const char of input) value = (value * 33 + char.charCodeAt(0)) >>> 0;
  return value;
}

export function aliasFromSeed(seed: string) {
  const index = hash(seed);
  return `${adjectives[index % adjectives.length]} ${nouns[Math.floor(index / adjectives.length) % nouns.length]}`;
}

export async function suggestAliases(count = 6) {
  const taken = new Set((await prisma.user.findMany({ select: { alias: true } })).map((user) => user.alias));
  const suggestions: string[] = [];
  let salt = Date.now();
  while (suggestions.length < count && salt < Date.now() + 5000) {
    const alias = aliasFromSeed(`${salt}-${suggestions.length}`);
    salt += 17;
    if (taken.has(alias) || suggestions.includes(alias)) continue;
    suggestions.push(alias);
  }
  return suggestions;
}
