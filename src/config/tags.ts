export const tags = [
  { slug: "grief", label: "Grief", description: "Loss, mourning, and the long quiet after.", sensitive: false },
  { slug: "anxiety", label: "Anxiety", description: "A tight chest, a busy mind, ordinary things that feel large.", sensitive: false },
  { slug: "family", label: "Family", description: "Parents, children, siblings, and the houses we come from.", sensitive: false },
  { slug: "health", label: "Health", description: "Bodies that hurt, news we are waiting on, caring for someone ill.", sensitive: false },
  { slug: "loneliness", label: "Loneliness", description: "Feeling far from people, even in a full room.", sensitive: false },
  { slug: "finances", label: "Finances", description: "Money worry, provision, and the shame that sometimes rides along.", sensitive: false },
  { slug: "faith-doubts", label: "Faith doubts", description: "When prayer feels quiet, or God feels far.", sensitive: false },
  { slug: "addiction", label: "Addiction", description: "Recovery, cravings, and the courage of another day.", sensitive: false },
  { slug: "gratitude", label: "Gratitude", description: "Answered prayer, small mercies, and thanks said out loud.", sensitive: false },
  { slug: "relationships", label: "Relationships", description: "Friendship, marriage, endings, and the people we love.", sensitive: false },
  { slug: "work", label: "Work", description: "Labor, rest, calling, and the weight of the week.", sensitive: false },
  { slug: "despair", label: "Despair", description: "When hope feels thin. Extra care is offered here.", sensitive: true },
] as const;

export type TagSlug = (typeof tags)[number]["slug"];

export function tagBySlug(slug: string) {
  return tags.find((tag) => tag.slug === slug);
}

export const reactions = ["🙏", "❤️", "🤗", "💪", "😢"] as const;

export const quickReplies = [
  "Praying for you",
  "You're not alone",
  "I'm here with you",
  "Take the time you need",
  "Thank you for trusting us with this",
] as const;

export const replyKinds = [
  { id: "relatable", label: "I'm going through this too", hint: "A little of your own story, if you want to share it." },
  { id: "support", label: "Words of support", hint: "Kind, unhurried words. No fixing required." },
  { id: "scripture", label: "Share a scripture passage", hint: "Offer a passage, and a sentence of why it sits with you." },
] as const;

export const moods = ["Heavy", "Tender", "Steady", "Lighter", "Grateful"] as const;

export const doings = [
  { id: "showed-up", label: "I showed up" },
  { id: "pause", label: "I needed a pause" },
  { id: "tried", label: "I tried a little" },
] as const;

export const reportReasons = [
  "This worried me",
  "Unkind or shaming",
  "Spam or promotion",
  "I think someone may be unsafe",
  "Something else",
] as const;

export const encouragements = [
  "I am glad you are here.",
  "Today counts, even if it is small.",
  "No hurry. I am with you.",
  "A pause is still part of the path.",
] as const;
