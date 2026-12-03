"use client";

import { useMemo, useState } from "react";
import {
  Briefcase,
  CloudRain,
  Coins,
  Heart,
  HeartHandshake,
  HeartPulse,
  Lamp,
  Leaf,
  Moon,
  Sparkles,
  Users,
  Wind,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { tags } from "@/config/tags";
import { appConfig } from "@/config/app";
import { toggleSavedPassage } from "@/actions/features";

const topicIcons: Record<string, LucideIcon> = {
  grief: CloudRain,
  anxiety: Wind,
  family: Users,
  health: HeartPulse,
  loneliness: Moon,
  finances: Coins,
  "faith-doubts": Sparkles,
  addiction: Leaf,
  relationships: HeartHandshake,
  work: Briefcase,
  despair: Lamp,
  gratitude: Heart,
};

type Passage = { id: string; reference: string; text: string; tags: string[] };

function dayIndex(length: number) {
  const now = new Date();
  const start = Date.UTC(now.getUTCFullYear(), 0, 0);
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const day = Math.floor((today - start) / 86400000);
  return ((day % length) + length) % length;
}

function tagLabel(slug: string) {
  return tags.find((item) => item.slug === slug)?.label ?? slug;
}

export function LibraryBrowser({ passages, savedIds = [] }: { passages: Passage[]; savedIds?: string[] }) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState<string | null>(null);
  const featured = passages.length ? passages[dayIndex(passages.length)] : null;
  const shown = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return passages.filter((passage) => {
      if (tag && !passage.tags.includes(tag)) return false;
      if (!needle) return true;
      return passage.reference.toLowerCase().includes(needle) || passage.text.toLowerCase().includes(needle);
    });
  }, [passages, query, tag]);
  const browsing = query.trim() === "" && tag === null;
  const list = browsing && featured ? shown.filter((passage) => passage.id !== featured.id) : shown;

  return (
    <div>
      <img src="/art/5-library-header.png" alt="" width={1600} height={900} className="mb-4 h-auto w-full rounded-[18px]" loading="lazy" />
      <p className="text-[11px] font-semibold tracking-[0.08em] text-[#7A4E12]">KING JAMES</p>
      <h1 className="font-display mt-1 text-[32px] leading-none font-bold tracking-[-0.04em] text-[#1C1C1E]">Library</h1>
      <p className="mt-2 text-[13px] text-[#3F362C]">{appConfig.translationNote}</p>
      <div className="mt-3 flex gap-4 text-[15px]">
        <Link href="/library/plans" className="text-[#7A4E12]">Reading plans</Link>
        <Link href="/library/saved" className="text-[#7A4E12]">Saved</Link>
      </div>

      {browsing && featured ? (
        <article className="mt-5 rounded-[22px] bg-[linear-gradient(165deg,#fffaf1_0%,#f3e2c4_100%)] p-5 shadow-[0_1px_0_rgba(90,60,20,0.06)]">
          <p className="text-[12px] font-semibold tracking-[0.04em] text-[#7A4E12]">A passage for today</p>
          <p className="mt-3 text-[13px] font-semibold text-[#7A4E12]">{featured.reference}</p>
          <p className="library-quote mt-2 text-[20px] leading-[1.45] text-[#1C1C1E]">
            <span aria-hidden className="mr-1 text-[28px] leading-none text-[#C4A15A]">“</span>
            {featured.text}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {featured.tags.map((slug) => (
              <span key={slug} className="rounded-full bg-white/80 px-2 py-0.5 text-[12px] text-[#3F362C]">
                {tagLabel(slug)}
              </span>
            ))}
          </div>
        </article>
      ) : null}

      <label className="mt-5 block">
        <span className="sr-only">Search passages</span>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search a word or reference"
          className="h-11 w-full rounded-[14px] border border-[#E4D3B4] bg-[#FFFBF5] px-3 text-[16px] text-[#1C1C1E] outline-none placeholder:text-[#6B5E4E] focus-visible:ring-2 focus-visible:ring-[#7A4E12]"
        />
      </label>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setTag(null)}
          className={`flex h-11 items-center gap-2 rounded-[14px] px-3 text-left text-[14px] font-medium focus-visible:ring-2 focus-visible:ring-[#7A4E12] ${tag === null ? "bg-[#7A4E12] text-white" : "bg-[#FFFBF5] text-[#1C1C1E]"}`}
          aria-pressed={tag === null}
        >
          All topics
        </button>
        {tags.map((item) => {
          const Icon = topicIcons[item.slug] ?? Heart;
          const on = tag === item.slug;
          return (
            <button
              key={item.slug}
              type="button"
              onClick={() => setTag(on ? null : item.slug)}
              className={`flex h-11 items-center gap-2 rounded-[14px] px-3 text-left text-[14px] font-medium focus-visible:ring-2 focus-visible:ring-[#7A4E12] ${on ? "bg-[#7A4E12] text-white" : "bg-[#FFFBF5] text-[#1C1C1E]"}`}
              aria-pressed={on}
            >
              <Icon size={16} strokeWidth={1.75} color={on ? "#FFFFFF" : "#7A4E12"} aria-hidden />
              {item.label}
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-[13px] text-[#3F362C]">{shown.length} passages</p>
      <div className="mt-3 grid gap-3">
        {list.map((passage) => (
          <article key={passage.id} className="rounded-[18px] border border-[#EADCC4] bg-[#FFFBF5] p-4 shadow-[0_1px_0_rgba(90,60,20,0.05)]">
            <p className="text-[13px] font-semibold text-[#7A4E12]">{passage.reference}</p>
            <p className="library-quote mt-2 text-[18px] leading-[1.5] text-[#1C1C1E]">{passage.text}</p>
            <p className="mt-3 text-[13px] text-[#3F362C]">
              {passage.tags.map((slug) => tagLabel(slug)).join(" · ")}
            </p>
            <div className="mt-2 flex gap-3 text-[13px]">
              <Link href={`/library/passage/${passage.id}`} className="text-[#7A4E12]">Open</Link>
              <form action={toggleSavedPassage}>
                <input type="hidden" name="passageId" value={passage.id} />
                <button type="submit" className="text-[#7A4E12]">{savedIds.includes(passage.id) ? "Saved" : "Save"}</button>
              </form>
            </div>
          </article>
        ))}
        {shown.length === 0 ? <p className="text-[15px] text-[#3D3428]">No passage matches. Clear the search when you want the full shelf.</p> : null}
      </div>
    </div>
  );
}
