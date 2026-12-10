export type VerseLine = { verse: number; text: string; plain?: string };

export function verseSchedule(verses: VerseLine[]) {
  let cursor = 0;
  const items = verses.map((verse) => {
    const words = verse.text.split(/\s+/).filter(Boolean).length;
    const duration = Math.max(7500, words * 560);
    const item = { ...verse, start: cursor, duration };
    cursor += duration;
    return item;
  });
  return { items, total: Math.max(cursor, 1) };
}

export function verseAt(items: { verse: number; text: string; start: number; duration: number }[], total: number, elapsedMs: number) {
  const safe = Math.max(0, elapsedMs);
  const loop = Math.floor(safe / total);
  const local = safe % total;
  const current = items.find((item) => local >= item.start && local < item.start + item.duration) ?? items[0];
  const progress = current ? Math.min(1, Math.max(0, (local - current.start) / current.duration)) : 0;
  return { loop, current, progress };
}
