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

export function planBySlug(slug: string) {
  return readingPlans.find((plan) => plan.slug === slug);
}
