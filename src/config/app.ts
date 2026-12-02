/**
 * Rename the product here. The rest of the app reads this object.
 */
export const appConfig = {
  name: "Carry Together",
  shortName: "Carry",
  tagline: "A quiet place to set down what you are carrying, and to help carry someone else.",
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
  supportEmail: "hello@carrytogether.app",
  groupMin: 5,
  groupMax: 12,
} as const;
