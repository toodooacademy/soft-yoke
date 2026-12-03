import type { ReactNode } from "react";
import type { Identity } from "@/lib/identity";

const named: Record<string, [string, string]> = {
  "still water": ["#7BA3C9", "#4E6F8F"],
  "quiet harbor": ["#E0B56A", "#C0843A"],
  "soft lantern": ["#C9A0B4", "#8E5E74"],
  "patient cedar": ["#8FBF9A", "#4F7A5C"],
  "warm hearth": ["#D9B48A", "#A0724A"],
  "clear morning": ["#8FB8C9", "#4A7384"],
  "kept light": ["#A9B87A", "#6A7548"],
};

const fallback: Array<[string, string]> = [
  ["#7BA3C9", "#4E6F8F"],
  ["#E0B56A", "#C0843A"],
  ["#C9A0B4", "#8E5E74"],
  ["#8FBF9A", "#4F7A5C"],
  ["#D9B48A", "#A0724A"],
  ["#8FB8C9", "#4A7384"],
  ["#A9B87A", "#6A7548"],
];

function hash(seed: string) {
  let value = 0;
  for (const char of seed) value = (value * 33 + char.charCodeAt(0)) >>> 0;
  return value;
}

export function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function GentleAvatar({
  seed,
  name,
  size = 36,
  ring = false,
}: {
  seed: string;
  name?: string;
  size?: number;
  ring?: boolean;
}) {
  const label = name || seed;
  const pair = named[label.toLowerCase()] ?? fallback[hash(label) % fallback.length];
  return (
    <span
      aria-hidden
      className="inline-grid shrink-0 place-items-center rounded-full font-semibold text-white"
      style={{
        width: size,
        height: size,
        fontSize: Math.max(10, Math.round(size * 0.34)),
        backgroundImage: `linear-gradient(160deg, ${pair[0]}, ${pair[1]})`,
        boxShadow: ring ? "0 0 0 2px #F2F2F7" : undefined,
      }}
    >
      {initials(label)}
    </span>
  );
}

export function ExampleBadge() {
  return (
    <span className="rounded-[5px] bg-[#F2F2F7] px-1.5 py-[1px] text-[10px] font-semibold tracking-[0.04em] text-[#8E8E93]">
      EXAMPLE
    </span>
  );
}

export function PlaceLine({ identity, compact = false }: { identity: Identity; compact?: boolean }) {
  return (
    <p className="text-[12px] leading-4 text-[#8E8E93]">
      {identity.flag ? <span className="mr-1">{identity.flag}</span> : null}
      {identity.region}
      {identity.far ? <span className="text-[#007AFF]"> from far away</span> : null}
      {!compact && identity.far && identity.there ? <span> · {identity.there} there</span> : null}
    </p>
  );
}

export function IdentityRow({
  identity,
  href,
  trailing,
}: {
  identity: Identity;
  href?: string;
  trailing?: ReactNode;
}) {
  const body = (
    <span className="flex min-w-0 items-center gap-3">
      <GentleAvatar seed={identity.avatarSeed} name={identity.name} />
      <span className="min-w-0">
        <span className="flex items-center gap-1.5">
          <span className="truncate text-[15px] font-semibold">{identity.name}</span>
          {identity.example ? <ExampleBadge /> : null}
        </span>
        <PlaceLine identity={identity} compact />
      </span>
    </span>
  );
  return (
    <div className="flex items-center justify-between gap-3">
      {href ? <a href={href} className="min-w-0">{body}</a> : body}
      {trailing}
    </div>
  );
}
