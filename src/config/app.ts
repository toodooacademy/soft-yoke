/**
 * Rename the product here. The rest of the app reads this object.
 */
export const appConfig = {
  name: "Soft Yoke",
  shortName: "Soft Yoke",
  tagline: "For my yoke is easy, and my burden is light.",
  description:
    "A global, faith-based peer support community. Passages, shared listening, and small anonymous circles.",
  summaryMaxChars: 400,
  detailsMaxChars: 5000,
  replyMaxChars: 2000,
  noteMaxChars: 400,
  goalMaxChars: 80,
  translation: "KJV",
  translationNote: "King James Version, public domain.",
  crisisUrl: "https://findahelpline.com",
  supportEmail: "hello@softyoke.app",
  emailDomain: "softyoke.app",
  groupMin: 5,
  groupMax: 12,
} as const;
