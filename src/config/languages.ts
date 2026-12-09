export const languages = [
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
  { code: "pt", label: "Português" },
  { code: "fr", label: "Français" },
  { code: "de", label: "Deutsch" },
  { code: "hi", label: "हिन्दी" },
  { code: "ar", label: "العربية" },
  { code: "sw", label: "Kiswahili" },
  { code: "tl", label: "Tagalog" },
  { code: "ko", label: "한국어" },
  { code: "zh-CN", label: "中文" },
  { code: "vi", label: "Tiếng Việt" },
] as const;

export type LanguageCode = (typeof languages)[number]["code"];

export function languageByCode(code: string | null | undefined) {
  return languages.find((language) => language.code === code) ?? languages[0];
}
