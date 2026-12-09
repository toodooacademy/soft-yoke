import type { ReactNode } from "react";
import type { Identity } from "@/lib/identity";

const named: Record<string, { bg: string; figure: string }> = {
  "still water": { bg: "#E3EEF8", figure: "#2F5578" },
  "quiet harbor": { bg: "#F8EBD4", figure: "#8A5318" },
  "soft lantern": { bg: "#F6E4EE", figure: "#7A3E5C" },
  "patient cedar": { bg: "#E3F3E8", figure: "#2F6A45" },
  "warm hearth": { bg: "#F6E6D4", figure: "#7A4E28" },
  "clear morning": { bg: "#E2F2F6", figure: "#2A6274" },
  "kept light": { bg: "#EEF3DC", figure: "#4E5E32" },
};

const fallback: Array<{ bg: string; figure: string }> = [
  { bg: "#E3EEF8", figure: "#2F5578" },
  { bg: "#F8EBD4", figure: "#8A5318" },
  { bg: "#F6E4EE", figure: "#7A3E5C" },
  { bg: "#E3F3E8", figure: "#2F6A45" },
  { bg: "#F6E6D4", figure: "#7A4E28" },
  { bg: "#E2F2F6", figure: "#2A6274" },
  { bg: "#EEF3DC", figure: "#4E5E32" },
];

function hash(seed: string) {
  let value = 0;
  for (const char of seed) value = (value * 33 + char.charCodeAt(0)) >>> 0;
  return value;
}

export function PersonGlyph({ size = 25, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <circle cx="12" cy="7.15" r="4.05" fill={color} />
      <path
        fill={color}
        d="M3.9 20.7c.5-4.35 3.55-6.55 8.1-6.55s7.6 2.2 8.1 6.55c.12.78-.5 1.4-1.22 1.4H5.12c-.72 0-1.34-.62-1.22-1.4z"
      />
    </svg>
  );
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
  const tone = named[label.toLowerCase()] ?? fallback[hash(label) % fallback.length];
  return (
    <span
      aria-hidden
      className="inline-grid shrink-0 place-items-center overflow-hidden rounded-full"
      style={{
        width: size,
        height: size,
        background: tone.bg,
        boxShadow: ring ? "0 0 0 2px #F2F2F7" : undefined,
      }}
    >
      <PersonGlyph size={Math.round(size * 0.78)} color={tone.figure} />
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
      {identity.far ? <span className="text-[#2C4A7A]"> from far away</span> : null}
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
