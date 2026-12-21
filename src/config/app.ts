/**
 * Rename the product here. The rest of the app reads this object.
 */
export const appConfig = {
  name: "Easy Yoke",
  shortName: "Easy Yoke",
  tagline: "For my yoke is easy, and my burden is light.",
  description:
    "A global, faith-based peer support community. Passages, shared listening, and small anonymous circles.",
  summaryMaxChars: 800,
  summaryMaxWords: 80,
  detailsMaxChars: 5000,
  detailsMaxWords: 400,
  replyMaxChars: 2000,
  noteMaxChars: 400,
  goalMaxChars: 80,
  translation: "KJV",
  translationNote: "King James Version, public domain.",
  crisisUrl: "https://findahelpline.com",
  supportEmail: "support@toodooacademy.com",
  emailDomain: "softyoke.app",
  groupMin: 5,
  groupMax: 12,
} as const;
