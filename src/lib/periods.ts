export type Cadence = "daily" | "weekly";

export function currentPeriod(cadence: Cadence, now = new Date()) {
  if (cadence === "weekly") {
    const date = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
    const day = date.getUTCDay() || 7;
    date.setUTCDate(date.getUTCDate() + 4 - day);
    const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
    const week = Math.ceil(((date.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
    return `${date.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
  }
  return now.toISOString().slice(0, 10);
}

export function previousPeriod(cadence: Cadence, key: string) {
  if (cadence === "weekly") {
    const [yearText, weekText] = key.split("-W");
    const year = Number(yearText);
    const week = Number(weekText);
    const date = new Date(Date.UTC(year, 0, 1 + (week - 1) * 7));
    const day = date.getUTCDay() || 7;
    date.setUTCDate(date.getUTCDate() - day + 1);
    date.setUTCDate(date.getUTCDate() - 7);
    return currentPeriod("weekly", date);
  }
  const date = new Date(`${key}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() - 1);
  return date.toISOString().slice(0, 10);
}

export function dayKey(offset: number, now = new Date()) {
  const date = new Date(now);
  date.setUTCDate(date.getUTCDate() + offset);
  return date.toISOString().slice(0, 10);
}

function consecutiveEndingAt(keys: Set<string>, cadence: Cadence, start: string) {
  let count = 0;
  let cursor = start;
  while (keys.has(cursor) && count < 400) {
    count += 1;
    cursor = previousPeriod(cadence, cursor);
  }
  return count;
}

export function describeStreak(
  periodKeys: string[],
  cadence: Cadence,
  welcomedLatest = false,
) {
  const keys = new Set(periodKeys);
  const current = currentPeriod(cadence);
  const previous = previousPeriod(cadence, current);
  const unit = cadence === "weekly" ? "week" : "day";
  if (keys.has(current)) {
    const count = consecutiveEndingAt(keys, cadence, current);
    if (welcomedLatest) {
      return { label: "Welcome back. We are glad you are here.", tone: "welcome" as const };
    }
    if (count <= 1) return { label: `A ${unit} of showing up`, tone: "steady" as const };
    return { label: `${count} ${unit}${count === 1 ? "" : "s"} in a row`, tone: "steady" as const };
  }
  if (keys.has(previous)) {
    const count = consecutiveEndingAt(keys, cadence, previous);
    return {
      label: `${count} ${unit}${count === 1 ? "" : "s"} in a row. This one is still open.`,
      tone: "open" as const,
    };
  }
  if (keys.size > 0) return { label: "Welcome back. A missed day is not a scolding.", tone: "welcome" as const };
  return { label: "Whenever you are ready", tone: "open" as const };
}
