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
        <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a word or a reference" className="h-11 bg-card sm:max-w-sm" />
        <p className="text-sm text-muted-foreground">{shown.length} passages</p>
      </div>
      <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
        <button type="button" onClick={() => setTag(null)} className={`shrink-0 rounded-full px-3 py-1.5 text-sm ${tag === null ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>
          All
        </button>
        {tags.map((item) => (
          <button key={item.slug} type="button" onClick={() => setTag(item.slug)} className={`shrink-0 rounded-full px-3 py-1.5 text-sm ${tag === item.slug ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>
            {item.label}
          </button>
        ))}
      </div>
      <div className="mt-5 grid gap-3">
        {shown.map((passage) => (
          <article key={passage.id} className="paper rounded-3xl p-4">
            <p className="text-xs tracking-wide text-primary uppercase">{passage.reference}</p>
            <p className="mt-2 leading-relaxed">{passage.text}</p>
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
