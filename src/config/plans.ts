export type ReadingPlan = {
  slug: string;
  title: string;
  intention: string;
  days: { reference: string; passageKey: string }[];
};

export const readingPlans: ReadingPlan[] = [
  {
    slug: "grief",
    title: "Grief",
    intention: "Five quiet days beside loss. Read one, or none. Missing a day changes nothing.",
    days: [
      { reference: "Psalm 34:18", passageKey: "Psalm 34:18" },
      { reference: "Psalm 23:1-4", passageKey: "Psalm 23:1-4" },
      { reference: "Psalm 30:5", passageKey: "Psalm 30:5" },
      { reference: "Psalm 42:11", passageKey: "Psalm 42:11" },
      { reference: "Psalm 30:11-12", passageKey: "Psalm 30:11-12" },
    ],
  },
  {
    slug: "anxiety",
    title: "Anxiety",
    intention: "Short readings for a tight chest. Stop whenever you need to.",
    days: [
      { reference: "Philippians 4:6-7", passageKey: "Philippians 4:6-7" },
      { reference: "Isaiah 41:10", passageKey: "Isaiah 41:10" },
      { reference: "Psalm 46:1", passageKey: "Psalm 46:1" },
      { reference: "Psalm 46:10", passageKey: "Psalm 46:10" },
      { reference: "Matthew 6:34", passageKey: "Matthew 6:34" },
    ],
  },
  {
    slug: "forgiveness",
    title: "Forgiveness",
    intention: "A week of soft words about mercy, including mercy for yourself.",
    days: [
      { reference: "Colossians 3:13", passageKey: "Colossians 3:13" },
      { reference: "Ephesians 4:32", passageKey: "Ephesians 4:32" },
      { reference: "Colossians 3:12-14", passageKey: "Colossians 3:12-14" },
      { reference: "Proverbs 15:1", passageKey: "Proverbs 15:1" },
      { reference: "Ephesians 4:31-32", passageKey: "Ephesians 4:31-32" },
    ],
  },
  {
    slug: "hope",
    title: "Hope",
    intention: "Passages that sit with a downcast soul and do not rush it.",
    days: [
      { reference: "Psalm 40:1-3", passageKey: "Psalm 40:1-3" },
      { reference: "Psalm 42:5", passageKey: "Psalm 42:5" },
      { reference: "Mark 9:24", passageKey: "Mark 9:24" },
      { reference: "Psalm 23:1", passageKey: "Psalm 23:1" },
      { reference: "Psalm 107:1", passageKey: "Psalm 107:1" },
    ],
  },
  {
    slug: "rest",
    title: "Rest",
    intention: "Readings about being still. There is no schedule to keep.",
    days: [
      { reference: "Psalm 23:1-4", passageKey: "Psalm 23:1-4" },
      { reference: "Matthew 6:25-26", passageKey: "Matthew 6:25-26" },
      { reference: "Psalm 46:10", passageKey: "Psalm 46:10" },
      { reference: "Philippians 4:6-7", passageKey: "Philippians 4:6-7" },
      { reference: "Matthew 6:34", passageKey: "Matthew 6:34" },
    ],
  },
];

const psalms: ReadingPlan = {
  slug: "psalms-30",
  title: "Thirty psalms",
  intention: "Thirty days of short psalms. Read one, skip one, or rest. A missed day changes nothing.",
  days: [
    "Psalm 23:1",
    "Psalm 23:4",
    "Psalm 4:8",
    "Psalm 27:10",
    "Psalm 34:18",
    "Psalm 34:1-3",
    "Psalm 42:5",
    "Psalm 42:11",
    "Psalm 46:1",
    "Psalm 46:10",
    "Psalm 55:22",
    "Psalm 56:8",
    "Psalm 73:26",
    "Psalm 77:10-12",
    "Psalm 90:17",
    "Psalm 94:19",
    "Psalm 103:1-3",
    "Psalm 107:1",
    "Psalm 116:1-2",
    "Psalm 118:1",
    "Psalm 13:5-6",
    "Psalm 18:6",
    "Psalm 25:16-17",
    "Psalm 30:5",
    "Psalm 31:24",
    "Psalm 37:25",
    "Psalm 40:1-3",
    "Psalm 139:14",
    "Psalm 147:3",
    "Psalm 9:1-2",
  ].map((passageKey) => ({ reference: passageKey, passageKey })),
};

readingPlans.push(
  {
    slug: "sleep",
    title: "Sleep",
    intention: "Seven nights of short readings. If sleep does not come, the words can still sit with you.",
    days: [
      { reference: "Psalm 4:8", passageKey: "Psalm 4:8" },
      { reference: "Psalm 3:5", passageKey: "Psalm 3:5" },
      { reference: "Psalm 127:2", passageKey: "Psalm 127:2" },
      { reference: "Proverbs 3:24", passageKey: "Proverbs 3:24" },
      { reference: "Psalm 121:4", passageKey: "Psalm 121:4" },
      { reference: "Isaiah 26:3", passageKey: "Isaiah 26:3" },
      { reference: "Psalm 62:1", passageKey: "Psalm 62:1" },
    ],
  },
  {
    slug: "new-believers",
    title: "New believers",
    intention: "Seven gentle days for someone just beginning. Nothing here is a test.",
    days: [
      { reference: "John 3:16", passageKey: "John 3:16" },
      { reference: "Psalm 23:1", passageKey: "Psalm 23:1" },
      { reference: "John 14:27", passageKey: "John 14:27" },
      { reference: "Romans 8:38-39", passageKey: "Romans 8:38-39" },
      { reference: "Ephesians 2:10", passageKey: "Ephesians 2:10" },
      { reference: "Micah 6:8", passageKey: "Micah 6:8" },
      { reference: "Philippians 4:6-7", passageKey: "Philippians 4:6-7" },
    ],
  },
  {
    slug: "fear",
    title: "Fear",
    intention: "Seven days beside fear. You can stop whenever you need to.",
    days: [
      { reference: "Psalm 27:1", passageKey: "Psalm 27:1" },
      { reference: "Psalm 56:3", passageKey: "Psalm 56:3" },
      { reference: "Isaiah 41:13", passageKey: "Isaiah 41:13" },
      { reference: "Deuteronomy 31:6", passageKey: "Deuteronomy 31:6" },
      { reference: "Joshua 1:9", passageKey: "Joshua 1:9" },
      { reference: "Psalm 34:4", passageKey: "Psalm 34:4" },
      { reference: "Isaiah 43:1", passageKey: "Isaiah 43:1" },
    ],
  },
  {
    slug: "marriage",
    title: "Marriage",
    intention: "Seven days of kindness for a shared life. Read together, or alone.",
    days: [
      { reference: "Ephesians 5:25", passageKey: "Ephesians 5:25" },
      { reference: "Genesis 2:24", passageKey: "Genesis 2:24" },
      { reference: "Ecclesiastes 4:9", passageKey: "Ecclesiastes 4:9" },
      { reference: "Ecclesiastes 4:12", passageKey: "Ecclesiastes 4:12" },
      { reference: "Mark 10:9", passageKey: "Mark 10:9" },
      { reference: "Proverbs 5:18", passageKey: "Proverbs 5:18" },
      { reference: "Song of Solomon 8:7", passageKey: "Song of Solomon 8:7" },
    ],
  },
  psalms,
);

export function planBySlug(slug: string) {
  return readingPlans.find((plan) => plan.slug === slug);
}
