export const feelings = [
  { id: "heavy", label: "Heavy", tag: "grief" },
  { id: "anxious", label: "Anxious", tag: "anxiety" },
  { id: "grateful", label: "Grateful", tag: "gratitude" },
  { id: "tired", label: "Tired", tag: "work" },
  { id: "hopeful", label: "Hopeful", tag: "faith-doubts" },
  { id: "lonely", label: "Lonely", tag: "loneliness" },
] as const;

export function feelingById(id: string | undefined) {
  return feelings.find((feeling) => feeling.id === id);
}
