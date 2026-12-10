export const identitySelect = {
  id: true,
  displayName: true,
  alias: true,
  avatarSeed: true,
  country: true,
  countryCode: true,
  region: true,
  timezone: true,
  shareRealName: true,
  isAdmin: true,
  isModerator: true,
  preferredLanguage: true,
  remindVerse: true,
  remindCircle: true,
  remindHour: true,
  supportPoints: true,
  email: true,
  isSeed: true,
} as const;

export type IdentityUser = {
  id: string;
  displayName: string;
  alias: string;
  avatarSeed: string;
  country: string | null;
  countryCode: string | null;
  region: string | null;
  timezone: string | null;
  shareRealName: boolean;
  email?: string | null;
  isSeed?: boolean;
};

export type Identity = {
  userId: string;
  name: string;
  aliasMode: boolean;
  region: string;
  flag: string;
  far: boolean;
  there: string | null;
  avatarSeed: string;
  example: boolean;
};

export function flagEmoji(code: string | null | undefined) {
  if (!code || !/^[a-z]{2}$/i.test(code)) return "";
  return code.toUpperCase().replace(/./g, (char) => String.fromCodePoint(127397 + char.charCodeAt(0)));
}

export function partOfDay(timeZone?: string | null, now = new Date()) {
  if (!timeZone) return null;
  try {
    const hour = Number(
      new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", hourCycle: "h23" }).format(now),
    );
    if (Number.isNaN(hour)) return null;
    if (hour < 5) return "night";
    if (hour < 12) return "morning";
    if (hour < 17) return "afternoon";
    if (hour < 21) return "evening";
    return "night";
  } catch {
    return null;
  }
}

export function greeting(timeZone?: string | null) {
  const part = partOfDay(timeZone);
  if (part === "morning") return "Good morning";
  if (part === "afternoon") return "Good afternoon";
  if (part === "evening") return "Good evening";
  if (part === "night") return "Good night";
  return "Hello";
}

export function presentUser(
  user: IdentityUser,
  options?: { forceAlias?: boolean; viewerRegion?: string | null },
): Identity {
  const aliasMode = options?.forceAlias || !user.shareRealName;
  const region = user.region?.trim() || "Somewhere in the world";
  const far = Boolean(options?.viewerRegion && user.region && options.viewerRegion !== user.region);
  return {
    userId: user.id,
    name: aliasMode ? user.alias : user.displayName,
    aliasMode,
    region,
    flag: flagEmoji(user.countryCode),
    far,
    there: partOfDay(user.timezone),
    avatarSeed: user.avatarSeed || user.alias,
    example: Boolean(user.isSeed),
  };
}
