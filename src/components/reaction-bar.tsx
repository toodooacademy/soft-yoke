"use client";

import { useRef, useState, useTransition } from "react";
import { reactions } from "@/config/tags";
import { setReaction } from "@/actions/reactions";

export function ReactionBar({
  targetType,
  targetId,
  counts,
  mine,
  compact = false,
}: {
  targetType: "post" | "reply";
  targetId: string;
  counts: Record<string, number>;
  mine: string[];
  compact?: boolean;
}) {
  const [pending, start] = useTransition();
  const [localMine, setLocalMine] = useState(mine);
  const [localCounts, setLocalCounts] = useState(counts);
  const mineRef = useRef(mine);

  function choose(emoji: string) {
    const had = mineRef.current.includes(emoji);
    const nextMine = had ? mineRef.current.filter((item) => item !== emoji) : [...mineRef.current, emoji];
    mineRef.current = nextMine;
    setLocalMine(nextMine);
    setLocalCounts((current) => ({
      ...current,
      [emoji]: Math.max(0, (current[emoji] ?? 0) + (had ? -1 : 1)),
    }));
    start(async () => {
      const result = await setReaction(targetType, targetId, emoji);
      if (!result.ok) {
        const rolled = had
          ? mineRef.current.includes(emoji)
            ? mineRef.current
            : [...mineRef.current, emoji]
          : mineRef.current.filter((item) => item !== emoji);
        mineRef.current = rolled;
        setLocalMine(rolled);
        setLocalCounts((current) => ({
          ...current,
          [emoji]: Math.max(0, (current[emoji] ?? 0) + (had ? 1 : -1)),
        }));
      }
    });
  }

  return (
    <div className={`flex flex-wrap items-center gap-1 ${pending ? "opacity-70" : ""}`}>
      {reactions.map((emoji) => {
        const selected = localMine.includes(emoji);
        const count = localCounts[emoji] ?? 0;
        return (
          <button
            key={emoji}
            type="button"
            onClick={() => choose(emoji)}
            className={`inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 ${selected ? "bg-[#F8E8C8] ring-1 ring-[#2C4A7A]" : ""} ${compact ? "text-[14px]" : "text-[16px]"}`}
            aria-pressed={selected}
            aria-label={selected ? `Remove ${emoji}` : `React with ${emoji}`}
          >
            <span>{emoji}</span>
            {count > 0 ? <span className={`text-[10px] ${selected ? "font-semibold text-[#2C4A7A]" : "text-[#8E8E93]"}`}>{count}</span> : null}
          </button>
        );
      })}
    </div>
  );
}
