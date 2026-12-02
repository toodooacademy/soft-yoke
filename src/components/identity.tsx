import type { ReactNode } from "react";
import type { Identity } from "@/lib/identity";

const palette = ["#5f7d6a", "#c47b5a", "#b08968", "#6e8b74", "#8d6a7a", "#4f6d7a", "#a98467", "#7d6b4f"];

function hash(seed: string) {
  let value = 0;
  for (const char of seed) value = (value * 33 + char.charCodeAt(0)) >>> 0;
  return value;
}

export function GentleAvatar({ seed, size = 40 }: { seed: string; size?: number }) {
  const value = hash(seed || "quiet");
  const c1 = palette[value % palette.length];
  const c2 = palette[(value >> 3) % palette.length];
  const c3 = palette[(value >> 6) % palette.length];
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden className="shrink-0 rounded-full">
      <circle cx="32" cy="32" r="32" fill={c1} />
      <circle cx="26" cy="28" r="12" fill={c2} opacity="0.92" />
      <circle cx="40" cy="36" r="14" fill={c3} opacity="0.88" />
      <circle cx="32" cy="18" r="4" fill="#fff8ee" opacity="0.85" />
    </svg>
  );
}

export function PlaceLine({ identity, className = "" }: { identity: Identity; className?: string }) {
  return (
    <p className={`text-sm text-muted-foreground ${className}`}>
      {identity.flag ? <span className="mr-1">{identity.flag}</span> : null}
      {identity.region}
      {identity.far ? " · from far away" : ""}
      {identity.far && identity.there ? ` · ${identity.there} there` : ""}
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
      <GentleAvatar seed={identity.avatarSeed} />
      <span className="min-w-0">
        <span className="block truncate font-medium">{identity.name}</span>
        <PlaceLine identity={identity} className="truncate" />
      </span>
    </span>
  );
  return (
    <div className="flex items-center justify-between gap-3">
      {href ? (
        <a href={href} className="min-w-0 hover:text-primary">
          {body}
        </a>
      ) : (
        body
      )}
      {identity.aliasMode ? (
        <span className="hidden text-xs text-muted-foreground sm:inline">Quiet name</span>
      ) : null}
      {trailing}
    </div>
  );
}
