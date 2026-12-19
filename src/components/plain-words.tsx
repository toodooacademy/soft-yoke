"use client";

import { useEffect, useId, useState } from "react";
import { ChevronDown } from "lucide-react";

const STORAGE_KEY = "easy-yoke-plain-words";
const CHANGE_EVENT = "easy-yoke-plain-words";

function readAlways() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "always";
  } catch {
    return false;
  }
}

function usePlainPreference() {
  const [always, setAlwaysState] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const apply = () => setAlwaysState(readAlways());
    apply();
    setReady(true);
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) apply();
    };
    window.addEventListener(CHANGE_EVENT, apply);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(CHANGE_EVENT, apply);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  function setAlways(next: boolean) {
    try {
      window.localStorage.setItem(STORAGE_KEY, next ? "always" : "off");
    } catch {
      /* private mode can block storage; the choice still applies for this view */
    }
    setAlwaysState(next);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }

  return { always, setAlways, ready };
}

const tones = {
  paper: {
    button: "border border-[#E4D3B4] bg-[#FBF6EE] text-[#7A4E12] focus-visible:ring-[#7A4E12]",
    label: "text-[#8A7358]",
    body: "text-[#1C1C1E]",
    note: "text-[#3F362C]",
    card: "border border-[#EADCC4] bg-[#FFFBF5]",
    trackOff: "bg-[#E4D3B4]",
    trackOn: "bg-[#7A4E12]",
  },
  ios: {
    button: "bg-[#F2F2F7] text-[#2C4A7A] focus-visible:ring-[#2C4A7A]",
    label: "text-[#8E8E93]",
    body: "text-[#1C1C1E]",
    note: "text-[#3C3C43]",
    card: "bg-white shadow-[0_1px_0_rgba(0,0,0,0.04)]",
    trackOff: "bg-[#E5E5EA]",
    trackOn: "bg-[#2C4A7A]",
  },
  ink: {
    button: "border border-white/30 bg-white/15 text-white focus-visible:ring-white",
    label: "text-white/70",
    body: "text-white",
    note: "text-white/85",
    card: "border border-white/20 bg-white/10",
    trackOff: "bg-white/30",
    trackOn: "bg-white",
  },
} as const;

export function PlainWords({
  plain,
  note,
  reference,
  tone = "paper",
}: {
  plain: string;
  note?: string | null;
  reference?: string;
  tone?: keyof typeof tones;
}) {
  const { always } = usePlainPreference();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const look = tones[tone];

  useEffect(() => {
    setOpen(always);
  }, [always]);

  if (!plain.trim()) return null;
  const gentle = note?.trim() ?? "";

  return (
    <div className="mt-3">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={reference ? `In plain words for ${reference}` : "In plain words"}
        onClick={() => setOpen((value) => !value)}
        className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium focus-visible:outline-none focus-visible:ring-2 ${look.button}`}
      >
        <ChevronDown
          size={14}
          strokeWidth={2}
          aria-hidden
          className={`motion-safe:transition-transform motion-safe:duration-300 ${open ? "rotate-180" : ""}`}
        />
        In plain words
      </button>
      <div className="plain-fold" data-open={open ? "true" : "false"}>
        <div id={panelId} className="plain-fold-inner" inert={!open} aria-hidden={!open}>
          <div className="pt-3">
            <p className={`text-[11px] leading-snug tracking-[0.01em] ${look.label}`}>
              In plain words, a simple explanation, not scripture.
            </p>
            <p className={`mt-2 text-[16px] leading-[1.55] ${look.body}`}>{plain}</p>
            {gentle ? (
              <p className={`mt-2 text-[14px] leading-snug ${look.note}`}>
                <span className="font-semibold">What it means for you. </span>
                {gentle}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

export function PlainReading({
  plain,
  note,
  tone = "ios",
  takeaway = "verse",
}: {
  plain: string;
  note?: string | null;
  reference?: string;
  tone?: keyof typeof tones;
  takeaway?: "verse" | "passage";
}) {
  if (!plain.trim()) return null;
  const look = tones[tone];
  const gentle = note?.trim() ?? "";
  const takeawayLabel = takeaway === "passage" ? "The passage’s overall takeaway. " : "What it means for you. ";
  return (
    <div className="mt-3">
      <p className={`text-[11px] leading-snug ${look.label}`}>In plain words, a simple explanation, not scripture.</p>
      <p className={`mt-2 max-h-40 overflow-y-auto text-[16px] leading-[1.55] ${look.body}`}>{plain}</p>
      {gentle ? (
        <p className={`mt-2 text-[14px] leading-snug ${look.note}`}>
          <span className="font-semibold">{takeawayLabel}</span>
          {gentle}
        </p>
      ) : null}
    </div>
  );
}

export function PlainWordsSetting({ tone = "paper" }: { tone?: "paper" | "ios" }) {
  const { always, setAlways, ready } = usePlainPreference();
  const look = tones[tone];
  const labelId = useId();
  const helpId = useId();

  return (
    <section id="plain-words-setting" className={`rounded-[18px] p-4 ${look.card}`}>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p id={labelId} className="text-[15px] font-semibold text-[#1C1C1E]">
            Always show plain words
          </p>
          <p id={helpId} className="mt-1 text-[13px] leading-snug text-[#6B5E4E]">
            When this is on, the simple wording opens under each passage. The King James text stays above it.
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={always}
          aria-labelledby={labelId}
          aria-describedby={helpId}
          disabled={!ready}
          onClick={() => setAlways(!always)}
          className={`relative h-11 w-16 shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A4E12] ${always ? look.trackOn : look.trackOff}`}
        >
          <span
            aria-hidden
            className={`absolute top-1.5 left-1.5 size-8 rounded-full bg-white shadow-[0_1px_2px_rgba(0,0,0,0.16)] motion-safe:transition-transform motion-safe:duration-200 ${always ? "translate-x-5" : ""}`}
          />
        </button>
      </div>
    </section>
  );
}
