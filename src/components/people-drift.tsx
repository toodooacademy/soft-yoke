import type { CSSProperties } from "react";
import styles from "./people-drift.module.css";

type HairStyle = "none" | "cap" | "bob" | "bun" | "curls" | "long" | "wrap";
type Mark = "cross" | "heart";

type DriftPerson = {
  bg: string;
  skin: string;
  hairColor: string;
  hairStyle: HairStyle;
  mark?: Mark;
  size: number;
  lift?: number;
  bob?: boolean;
  bobDelay?: string;
};

const bodyPath =
  "M3.9 20.7c.5-4.35 3.55-6.55 8.1-6.55s7.6 2.2 8.1 6.55c.12.78-.5 1.4-1.22 1.4H5.12c-.72 0-1.34-.62-1.22-1.4z";

const rows: Array<{ dir: "left" | "right"; duration: string; delay: string; people: DriftPerson[] }> = [
  {
    dir: "left",
    duration: "68s",
    delay: "-12s",
    people: [
      { bg: "#E3EEF8", skin: "#E8B48C", hairColor: "#6B4328", hairStyle: "cap", size: 44 },
      { bg: "#F8EBD4", skin: "#8D5534", hairColor: "#2A1A12", hairStyle: "bob", size: 48, bob: true, bobDelay: "-1.2s" },
      { bg: "#E3F3E8", skin: "#F0C4A4", hairColor: "#7A5340", hairStyle: "none", size: 40, lift: 3 },
      { bg: "#F6E4EE", skin: "#5C3828", hairColor: "#1C120E", hairStyle: "curls", size: 46, mark: "heart" },
      { bg: "#F6E6D4", skin: "#C48458", hairColor: "#4A2E1C", hairStyle: "bun", size: 42 },
      { bg: "#EEF3DC", skin: "#E2B08A", hairColor: "#5C3A24", hairStyle: "long", size: 46 },
      { bg: "#F4EFE4", skin: "#3E291E", hairColor: "#140E0A", hairStyle: "wrap", size: 44, lift: 2 },
      { bg: "#E2F2F6", skin: "#F2C8AA", hairColor: "#8A5A3C", hairStyle: "cap", size: 40 },
      { bg: "#F8E8DC", skin: "#A86842", hairColor: "#3A2416", hairStyle: "bob", size: 48, mark: "cross" },
      { bg: "#E8F0EA", skin: "#D49A6C", hairColor: "#5A341C", hairStyle: "none", size: 42, bob: true, bobDelay: "-3.4s" },
      { bg: "#F7E4D4", skin: "#6E4030", hairColor: "#24140E", hairStyle: "bun", size: 46 },
      { bg: "#F8EBD4", skin: "#C47A4A", hairColor: "#4E3018", hairStyle: "curls", size: 40, lift: 4 },
    ],
  },
  {
    dir: "right",
    duration: "84s",
    delay: "-36s",
    people: [
      { bg: "#F6E4EE", skin: "#C47A4A", hairColor: "#4A2C18", hairStyle: "long", size: 42 },
      { bg: "#E3EEF8", skin: "#5A3424", hairColor: "#1A100C", hairStyle: "wrap", size: 46, mark: "cross", lift: 3 },
      { bg: "#F8EBD4", skin: "#E8B892", hairColor: "#6B4428", hairStyle: "bun", size: 40, bob: true, bobDelay: "-2s" },
      { bg: "#E3F3E8", skin: "#8D5534", hairColor: "#2C1810", hairStyle: "cap", size: 48 },
      { bg: "#F4EFE4", skin: "#D0956A", hairColor: "#5C341C", hairStyle: "none", size: 42 },
      { bg: "#F6E6D4", skin: "#3F291C", hairColor: "#140C08", hairStyle: "curls", size: 46, lift: 2 },
      { bg: "#EEF3DC", skin: "#F0C2A0", hairColor: "#7A4E32", hairStyle: "bob", size: 40, mark: "heart" },
      { bg: "#F8E8DC", skin: "#A06744", hairColor: "#3D2414", hairStyle: "long", size: 44 },
      { bg: "#E2F2F6", skin: "#6E4030", hairColor: "#24140E", hairStyle: "bun", size: 48, bob: true, bobDelay: "-4.5s" },
      { bg: "#E8F0EA", skin: "#E4B08A", hairColor: "#684028", hairStyle: "cap", size: 42, lift: 4 },
      { bg: "#F7E4D4", skin: "#5C3828", hairColor: "#1E120C", hairStyle: "wrap", size: 46 },
      { bg: "#F6E4EE", skin: "#C9845A", hairColor: "#4E301C", hairStyle: "none", size: 40 },
    ],
  },
  {
    dir: "left",
    duration: "58s",
    delay: "-8s",
    people: [
      { bg: "#F8E8DC", skin: "#3E291E", hairColor: "#120C08", hairStyle: "bob", size: 46 },
      { bg: "#E2F2F6", skin: "#E8B48C", hairColor: "#6A4228", hairStyle: "curls", size: 40, lift: 3, mark: "heart" },
      { bg: "#F6E6D4", skin: "#A86842", hairColor: "#3A2214", hairStyle: "wrap", size: 44, bob: true, bobDelay: "-0.8s" },
      { bg: "#EEF3DC", skin: "#F2C8AA", hairColor: "#81553A", hairStyle: "long", size: 48 },
      { bg: "#F8EBD4", skin: "#6E4030", hairColor: "#24140C", hairStyle: "cap", size: 42 },
      { bg: "#E3F3E8", skin: "#C48458", hairColor: "#4A2E1A", hairStyle: "bun", size: 40, lift: 2 },
      { bg: "#F4EFE4", skin: "#8D5534", hairColor: "#2A1A12", hairStyle: "none", size: 46, mark: "cross" },
      { bg: "#E3EEF8", skin: "#D49A6C", hairColor: "#5A341C", hairStyle: "bob", size: 42 },
      { bg: "#F6E4EE", skin: "#5C3828", hairColor: "#1C120E", hairStyle: "long", size: 48, bob: true, bobDelay: "-3s" },
      { bg: "#E8F0EA", skin: "#F0C4A4", hairColor: "#7A5340", hairStyle: "cap", size: 40, lift: 4 },
      { bg: "#F7E4D4", skin: "#3F291C", hairColor: "#140E0A", hairStyle: "curls", size: 46 },
      { bg: "#F8EBD4", skin: "#E2B08A", hairColor: "#68422A", hairStyle: "wrap", size: 42 },
    ],
  },
  {
    dir: "right",
    duration: "92s",
    delay: "-54s",
    people: [
      { bg: "#EEF3DC", skin: "#A06744", hairColor: "#3A2416", hairStyle: "bun", size: 42, lift: 2 },
      { bg: "#F8EBD4", skin: "#F0C4A4", hairColor: "#7A5340", hairStyle: "none", size: 46 },
      { bg: "#E3EEF8", skin: "#5A3424", hairColor: "#1A100C", hairStyle: "long", size: 40, mark: "cross", bob: true, bobDelay: "-2.6s" },
      { bg: "#F6E4EE", skin: "#C9845A", hairColor: "#4E301C", hairStyle: "cap", size: 48 },
      { bg: "#E8F0EA", skin: "#3E291E", hairColor: "#120C08", hairStyle: "curls", size: 42, lift: 3 },
      { bg: "#F6E6D4", skin: "#E4B08A", hairColor: "#684028", hairStyle: "bob", size: 44 },
      { bg: "#E2F2F6", skin: "#8D5534", hairColor: "#2C1810", hairStyle: "wrap", size: 40, mark: "heart" },
      { bg: "#F4EFE4", skin: "#D0956A", hairColor: "#5C341C", hairStyle: "bun", size: 46, bob: true, bobDelay: "-4s" },
      { bg: "#F8E8DC", skin: "#6E4030", hairColor: "#24140E", hairStyle: "none", size: 42 },
      { bg: "#E3F3E8", skin: "#F2C8AA", hairColor: "#8A5A3C", hairStyle: "long", size: 48, lift: 2 },
      { bg: "#F7E4D4", skin: "#C47A4A", hairColor: "#4A2C18", hairStyle: "cap", size: 40 },
      { bg: "#F6E4EE", skin: "#5C3828", hairColor: "#1E120C", hairStyle: "bob", size: 44 },
    ],
  },
];

function Hair({ style, color, part }: { style: HairStyle; color: string; part: "back" | "front" }) {
  if (style === "none") return null;
  if (part === "back") {
    if (style === "bob") {
      return <path fill={color} d="M7.15 8.7C7.25 4.5 9.15 2.35 12 2.35s4.75 2.15 4.85 6.35c.18 1.45-.2 2.85-.95 3.2-.32-1.65-1.65-2.65-3.9-2.65s-3.58.95-3.9 2.65c-.75-.35-1.12-1.75-.95-3.2z" />;
    }
    if (style === "wrap") {
      return <path fill={color} d="M6.55 8.55C6.95 4.15 9 2.15 12 2.15s5.05 2 5.45 6.4c.32 1.15.2 3.2-.2 4.4-.9-2.2-2.6-3.3-5.25-3.3s-4.35 1.1-5.25 3.3c-.4-1.2-.52-3.25-.2-4.4z" />;
    }
    if (style === "long") {
      return <path fill={color} d="M7.85 6.9C8.05 3.85 9.7 2.45 12 2.45s3.95 1.4 4.15 4.45c-.65-.75-2.05-1.25-4.15-1.25S8.5 6.15 7.85 6.9z" />;
    }
    if (style === "bun") {
      return (
        <g fill={color}>
          <path d="M7.9 7.15C8.1 4.15 9.7 2.7 12 2.7s3.9 1.45 4.1 4.45c-.7-.85-2.15-1.35-4.1-1.35s-3.4.5-4.1 1.35z" />
          <circle cx="12" cy="2.05" r="1.5" />
        </g>
      );
    }
    return <path fill={color} d="M7.7 7.35C8 4.15 9.65 2.55 12 2.55s4 1.6 4.3 4.8c-.7-.95-2.2-1.55-4.3-1.55s-3.6.6-4.3 1.55z" />;
  }
  if (style === "curls") {
    return (
      <g fill={color}>
        <circle cx="7.25" cy="8.35" r="1.42" />
        <circle cx="16.75" cy="8.35" r="1.42" />
        <circle cx="8.05" cy="10.55" r="1.15" />
        <circle cx="15.95" cy="10.55" r="1.15" />
      </g>
    );
  }
  if (style === "long") {
    return (
      <g fill={color}>
        <path d="M7.35 7.55c-.2 0-.5.35-.5 1.05 0 3.7.1 6.5.45 7.7.4.2.85-.45.85-1.7V8.45c0-.5-.35-.9-.8-.9z" />
        <path d="M16.65 7.55c-.45 0-.8.4-.8.9v6.15c0 1.25.45 1.9.85 1.7.35-1.2.45-4 .45-7.7 0-.7-.3-1.05-.5-1.05z" />
      </g>
    );
  }
  return null;
}

function Pin({ kind, size }: { kind: Mark; size: number }) {
  const pin = Math.max(10, Math.round(size * 0.26));
  return (
    <span className={styles.pin} style={{ width: pin, height: pin }}>
      {kind === "cross" ? (
        <svg width={pin - 3} height={pin - 2} viewBox="0 0 8 10" aria-hidden>
          <path d="M4 0.8v8.2M1.7 3.15h4.6" stroke="#9A7344" strokeWidth="1.25" strokeLinecap="round" />
        </svg>
      ) : (
        <svg width={pin - 3} height={pin - 3} viewBox="0 0 8 8" aria-hidden>
          <path fill="#B56E7C" d="M4 6.75C2.5 5.55 1.35 4.55 1.35 3.25 1.35 2.3 2.08 1.65 2.9 1.65c.48 0 .9.24 1.1.62.2-.38.62-.62 1.1-.62.82 0 1.55.65 1.55 1.6 0 1.3-1.15 2.3-2.65 3.5z" />
        </svg>
      )}
    </span>
  );
}

function DriftIcon({ person, scale }: { person: DriftPerson; scale: number }) {
  const size = Math.round(person.size * scale);
  const glyph = Math.round(size * 0.78);
  const face = (
    <span className={styles.face} style={{ width: size, height: size, background: person.bg }}>
      <svg width={glyph} height={glyph} viewBox="0 0 24 24" aria-hidden>
        <Hair style={person.hairStyle} color={person.hairColor} part="back" />
        <circle cx="12" cy="7.15" r="4.05" fill={person.skin} />
        <path fill={person.skin} d={bodyPath} />
        <Hair style={person.hairStyle} color={person.hairColor} part="front" />
      </svg>
      {person.mark ? <Pin kind={person.mark} size={size} /> : null}
    </span>
  );
  return (
    <span className={styles.slot} style={{ marginTop: Math.round((person.lift ?? 0) * scale) }}>
      {person.bob ? (
        <span className={styles.bob} style={{ animationDelay: person.bobDelay }}>
          {face}
        </span>
      ) : (
        face
      )}
    </span>
  );
}

export function PeopleDrift({ compact = false }: { compact?: boolean }) {
  const scale = compact ? 0.82 : 1;
  const visible = compact ? rows.slice(0, 3) : rows;
  return (
    <section>
      <div className={`${styles.band} -mx-5`} aria-hidden="true">
        {visible.map((row) => {
          const loop = [...row.people, ...row.people];
          return (
            <div className={styles.row} key={`${row.dir}-${row.duration}`}>
              <div
                className={styles.track}
                data-dir={row.dir}
                style={{ "--drift-duration": row.duration, "--drift-delay": row.delay } as CSSProperties}
              >
                {loop.map((person, index) => (
                  <DriftIcon key={`${row.duration}-${index}`} person={person} scale={scale} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <p className={`library-quote text-center text-[#6E6E73] ${compact ? "mt-2 px-4 text-[15px] leading-snug" : "mt-3 px-5 text-[18px] leading-snug"}`}>
        You are not carrying this alone.
      </p>
    </section>
  );
}
