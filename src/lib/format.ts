export function ago(date: Date | string) {
  const then = typeof date === "string" ? new Date(date) : date;
  const seconds = Math.max(0, Math.round((Date.now() - then.getTime()) / 1000));
  if (seconds < 45) return "just now";
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? "" : "s"} ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  const days = Math.round(hours / 24);
  if (days < 14) return `${days} day${days === 1 ? "" : "s"} ago`;
  return then.toLocaleDateString("en", { month: "short", day: "numeric" });
}

export function formatPassageQuote(reference: string, text: string) {
  return `${reference} (KJV)\n${text}`;
}
