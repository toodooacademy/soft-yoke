const verseKeys = [
  "Psalm 23:1-4",
  "Psalm 46:1",
  "Isaiah 41:10",
  "Matthew 11:28-30",
  "Philippians 4:6-7",
  "Psalm 34:18",
  "Psalm 107:1",
  "Psalm 46:10",
  "John 14:27",
  "Psalm 103:1-3",
  "Psalm 23:4",
  "Matthew 6:34",
  "Psalm 23:1",
  "Mark 9:24",
];

export function dayNumber(now = new Date()) {
  const start = Date.UTC(now.getUTCFullYear(), 0, 0);
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  return Math.floor((today - start) / 86400000);
}

export function dailyVerseKey(now = new Date()) {
  const day = dayNumber(now);
  return verseKeys[((day % verseKeys.length) + verseKeys.length) % verseKeys.length];
}
