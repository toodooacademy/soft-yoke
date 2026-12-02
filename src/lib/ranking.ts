export type StandingStats = {
  replies: number;
  scriptureReplies: number;
  quickReplies: number;
  reactionsReceived: number;
  thanks: number;
  walkingWith: number;
  sessions: number;
  checkIns: number;
  encouragements: number;
};

export function pointsFor(stats: StandingStats) {
  return (
    stats.replies * 2 +
    stats.reactionsReceived +
    stats.thanks * 5 +
    stats.sessions * 3 +
    stats.checkIns +
    stats.encouragements * 2
  );
}

export function levelFor(points: number) {
  const levels = [
    { min: 200, name: "Quiet anchor", blurb: "A steady place other people can lean on." },
    { min: 100, name: "Shelter", blurb: "Your presence has held some real weight." },
    { min: 50, name: "Steady presence", blurb: "You keep showing up." },
    { min: 20, name: "Encourager", blurb: "Kind words are already landing." },
    { min: 5, name: "Companion", blurb: "You have begun to walk with people." },
    { min: 0, name: "Newcomer", blurb: "You are welcome just as you are." },
  ];
  return levels.find((level) => points >= level.min) ?? levels[levels.length - 1];
}

export function badgesFor(stats: StandingStats) {
  const badges: { id: string; name: string; detail: string }[] = [];
  if (stats.replies >= 1) badges.push({ id: "first", name: "A first kind word", detail: "You offered a reply." });
  if (stats.replies >= 8) badges.push({ id: "steady", name: "Keeps showing up", detail: "Eight or more replies, given without hurry." });
  if (stats.scriptureReplies >= 3) badges.push({ id: "scripture", name: "Scripture companion", detail: "You shared passages with care." });
  if (stats.reactionsReceived >= 6) badges.push({ id: "warmth", name: "Warm presence", detail: "People responded to your words." });
  if (stats.thanks >= 2) badges.push({ id: "helped", name: "This helped", detail: "Someone said your reply helped." });
  if (stats.walkingWith >= 3) badges.push({ id: "walk", name: "Walking together", detail: "Three or more people you walk with." });
  if (stats.sessions >= 1) badges.push({ id: "listen", name: "Sat and listened", detail: "You joined a listening room." });
  if (stats.quickReplies >= 3) badges.push({ id: "quick", name: "A gentle tap", detail: "You sent quiet consolations." });
  if (stats.checkIns >= 3) badges.push({ id: "checkin", name: "Honest check-ins", detail: "You told the truth about how you are doing." });
  if (stats.encouragements >= 2) badges.push({ id: "circle", name: "Circle care", detail: "You encouraged someone inside a circle." });
  return badges;
}
