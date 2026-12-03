"use client";

import { useEffect, useState } from "react";

export function ReminderPreview({
  reference,
  text,
  circle,
}: {
  reference: string;
  text: string;
  circle: string | null;
}) {
  const [note, setNote] = useState<string | null>(null);

  useEffect(() => {
    const hour = new Date().getHours();
    const key = `soft-yoke-reminded-${new Date().toDateString()}`;
    if (sessionStorage.getItem(key)) return;
    if (hour < 6 || hour > 21) return;
    sessionStorage.setItem(key, "1");
    setNote("A quiet reminder is here if you want it. Nothing is waiting on you.");
  }, []);

  return (
    <div>
      <p className="mt-4 text-[12px] font-semibold tracking-[0.06em] text-[#8E8E93]">WIDGET PREVIEW</p>
      <article className="mt-2 rounded-[22px] bg-white p-4 shadow-[0_8px_24px_rgba(0,0,0,.06)]">
        <div className="flex items-center gap-2">
          <img src="/brand/icon-1024-rounded.svg" alt="" width={22} height={22} className="size-[22px]" />
          <p className="text-[13px] font-semibold">Soft Yoke</p>
        </div>
        <p className="mt-3 text-[12px] font-semibold text-[#007AFF]">{reference}</p>
        <p className="mt-1 text-[15px] leading-[1.35]">{text}</p>
        <p className="mt-3 text-[13px] text-[#6C6C70]">
          {circle ? `${circle}: a check-in is open if you want it.` : "No circle check-in is waiting."}
        </p>
      </article>
      {note ? <p className="mt-3 text-[15px] text-[#34C759]">{note}</p> : null}
    </div>
  );
}
