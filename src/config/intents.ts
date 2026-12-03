export const noteIntents = [
  { id: "hope", label: "Seeking hope" },
  { id: "hear", label: "Someone to hear me" },
  { id: "prayer", label: "A prayer" },
  { id: "share", label: "Just putting it out there" },
  { id: "journal", label: "Journaling" },
] as const;

export type NoteIntent = (typeof noteIntents)[number]["id"];

export function intentById(id: string | null | undefined) {
  return noteIntents.find((item) => item.id === id);
}

export function intentLabel(id: string | null | undefined) {
  return intentById(id)?.label ?? "Just putting it out there";
}
