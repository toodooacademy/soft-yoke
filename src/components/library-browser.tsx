"use client";

import { useMemo, useState } from "react";
import { tags } from "@/config/tags";
import { Input } from "@/components/ui/input";

export function LibraryBrowser({
  passages,
}: {
  passages: { id: string; reference: string; text: string; tags: string[] }[];
}) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState<string | null>(null);
  const shown = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return passages.filter((passage) => {
      if (tag && !passage.tags.includes(tag)) return false;
      if (!needle) return true;
      return passage.reference.toLowerCase().includes(needle) || passage.text.toLowerCase().includes(needle);
    });
  }, [passages, query, tag]);

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search" className="h-10 rounded-[12px] border-0 bg-white" />
        <p className="text-[13px] text-[#8E8E93]">{shown.length}</p>
      </div>
      <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
        <button type="button" onClick={() => setTag(null)} className={`shrink-0 rounded-full px-3 py-1 text-[13px] ${tag === null ? "bg-[#007AFF] text-white" : "bg-white text-[#1C1C1E]"}`}>
          All
        </button>
        {tags.map((item) => (
          <button key={item.slug} type="button" onClick={() => setTag(item.slug)} className={`shrink-0 rounded-full px-3 py-1 text-[13px] ${tag === item.slug ? "bg-[#007AFF] text-white" : "bg-white text-[#1C1C1E]"}`}>
            {item.label}
          </button>
        ))}
      </div>
      <div className="mt-5 grid gap-3">
        {shown.map((passage) => (
          <article key={passage.id} className="ios-card p-4">
            <p className="text-[12px] font-semibold text-[#007AFF]">{passage.reference}</p>
            <p className="mt-1 text-[15px] leading-[1.35]">{passage.text}</p>
            <p className="mt-2 text-xs text-muted-foreground">
              {passage.tags.map((slug) => tags.find((item) => item.slug === slug)?.label ?? slug).join(" · ")}
            </p>
          </article>
        ))}
        {shown.length === 0 ? <p className="text-muted-foreground">Nothing matches. You can clear the search and rest here anyway.</p> : null}
      </div>
    </div>
  );
}
