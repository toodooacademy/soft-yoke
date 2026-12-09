export const recoveryQuestions = [
  { id: "rest", prompt: "What place feels like rest to you?" },
  { id: "meal", prompt: "What meal comforts you?" },
  { id: "word", prompt: "What kind word would a friend use for you?" },
  { id: "almost", prompt: "What quiet name almost became yours?" },
] as const;

export type RecoveryQuestionId = (typeof recoveryQuestions)[number]["id"];

export function questionPrompt(id: string | null | undefined) {
  return recoveryQuestions.find((item) => item.id === id)?.prompt ?? null;
}

export function normalizeAnswer(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

export function validAnswer(value: string) {
  const answer = normalizeAnswer(value);
  return answer.length >= 4 && answer.length <= 80;
}
