export type Helpline = {
  country: string;
  name: string;
  contact: string;
  note: string;
};

export type CareLine = {
  label: string;
  detail: string;
};

/** Short list shown on a crisis note, with real numbers a person can use now. */
export const careLines: CareLine[] = [
  { label: "US & Canada", detail: "Call or text 988" },
  { label: "Crisis Text Line", detail: "Text HOME to 741741" },
  { label: "United Kingdom", detail: "NHS 111, or Samaritans 116 123" },
  { label: "Australia", detail: "Lifeline 13 11 14" },
];

/** Public crisis lines. Every country also points at findahelpline.com. */
export const helplines: Helpline[] = [
  { country: "United States", name: "988 Suicide & Crisis Lifeline", contact: "Call or text 988", note: "24 hours" },
  { country: "Canada", name: "988 Suicide Crisis Helpline", contact: "Call or text 988", note: "24 hours" },
  { country: "United States, Canada, UK, Ireland", name: "Crisis Text Line", contact: "Text HOME to 741741", note: "24 hours" },
  { country: "United Kingdom", name: "Samaritans", contact: "116 123", note: "24 hours" },
  { country: "United Kingdom", name: "NHS 111", contact: "111", note: "Urgent help" },
  { country: "Australia", name: "Lifeline", contact: "13 11 14", note: "24 hours" },
  { country: "New Zealand", name: "Need to Talk?", contact: "1737", note: "Call or text" },
  { country: "Ireland", name: "Samaritans", contact: "116 123", note: "24 hours" },
  { country: "Germany", name: "Telefonseelsorge", contact: "0800 111 0 111", note: "24 hours" },
  { country: "Spain", name: "Línea 024", contact: "024", note: "24 hours" },
  { country: "Brazil", name: "CVV", contact: "188", note: "24 hours" },
  { country: "India", name: "iCall", contact: "9152987821", note: "Mon–Sat" },
  { country: "South Africa", name: "SADAG", contact: "0800 567 567", note: "24 hours" },
  { country: "Singapore", name: "Samaritans of Singapore", contact: "1767", note: "24 hours" },
  { country: "Japan", name: "TELL Lifeline", contact: "0800-300-8355", note: "English" },
  { country: "Philippines", name: "Hopeline", contact: "2919", note: "24 hours" },
];

export function helplineFor(country: string | null | undefined) {
  if (!country) return null;
  return helplines.find((line) => line.country.toLowerCase() === country.toLowerCase()) ?? null;
}
