"use client";

import { useState, useTransition } from "react";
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
  mine: string | null;
  compact?: boolean;
}) {
  const [pending, start] = useTransition();
  const [localMine, setLocalMine] = useState(mine);
  const [localCounts, setLocalCounts] = useState(counts);

  function choose(emoji: string) {
    const previous = localMine;
    setLocalCounts((current) => {
      const next = { ...current };
      if (previous) next[previous] = Math.max(0, (next[previous] ?? 0) - 1);
      if (previous !== emoji) next[emoji] = (next[emoji] ?? 0) + 1;
      return next;
    });
    setLocalMine(previous === emoji ? null : emoji);
    start(async () => {
      const result = await setReaction(targetType, targetId, emoji);
      if (!result.ok) {
        setLocalMine(previous);
        setLocalCounts(counts);
      }
    });
  }

  return (
    <div className={`flex flex-wrap gap-1.5 ${pending ? "opacity-80" : ""}`}>
      {reactions.map((emoji) => {
        const selected = localMine === emoji;
        const count = localCounts[emoji] ?? 0;
        return (
          <button
            key={emoji}
            type="button"
            onClick={() => choose(emoji)}
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-sm transition ${
              selected ? "border-primary bg-primary/10" : "border-transparent bg-secondary hover:border-border"
            } ${compact ? "text-xs" : ""}`}
            aria-pressed={selected}
            aria-label={`React with ${emoji}`}
          >
            <span>{emoji}</span>
            {count > 0 ? <span className="text-muted-foreground">{count}</span> : null}
          </button>
        );
      })}
    </div>
  );
}
