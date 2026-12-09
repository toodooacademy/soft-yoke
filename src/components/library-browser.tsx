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
  Shield,
  Flame,
  Cloud,
  Hourglass,
  Feather,
  HandHeart,
  Gem,
  Baby,
  Bed,
  Sun,
  Compass,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { tags } from "@/config/tags";
import { appConfig } from "@/config/app";
import { toggleSavedPassage } from "@/actions/features";
import { Hero, HScroll, InfoButton, PictureCard, SectionTitle } from "@/components/magazine";
import { PlainWords, PlainWordsSetting } from "@/components/plain-words";
import { readingPlans } from "@/config/plans";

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
  fear: Shield,
  anger: Flame,
  shame: Cloud,
  waiting: Hourglass,
  temptation: Feather,
  caregiving: HandHeart,
  marriage: Gem,
  parenting: Baby,
  sleepless: Bed,
  peace: Sun,
  joy: Sun,
  purpose: Compass,
};

const whenYouFeel = [
  { label: "Anxious", tag: "anxiety" },
  { label: "Lonely", tag: "loneliness" },
  { label: "Grieving", tag: "grief" },
  { label: "Tired", tag: "sleepless" },
  { label: "Afraid", tag: "fear" },
  { label: "Grateful", tag: "gratitude" },
];

type Passage = {
  id: string;
  reference: string;
  text: string;
  plain: string;
  plainNote: string;
  tags: string[];
  whole?: boolean;
  slug?: string | null;
};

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

export function LibraryBrowser({ passages, savedIds = [], dayId }: { passages: Passage[]; savedIds?: string[]; dayId?: string }) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState<string | null>(null);
  const shelf = passages.filter((passage) => !passage.whole);
  const chapters = passages.filter((passage) => passage.whole);
  const featured = passages.find((passage) => passage.id === dayId) ?? (shelf.length ? shelf[dayIndex(shelf.length)] : null);
  const shown = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return passages.filter((passage) => {
      if (passage.whole && !needle) return false;
      if (tag && !passage.tags.includes(tag)) return false;
      if (!needle) return true;
      return passage.reference.toLowerCase().includes(needle) || passage.text.toLowerCase().includes(needle) || passage.plain.toLowerCase().includes(needle);
    });
  }, [passages, query, tag]);
  const browsing = query.trim() === "" && tag === null;
  const list = browsing && featured ? shown.filter((passage) => passage.id !== featured.id) : shown;

  const planArt = ["/art/5-library-header.png", "/art/3-listening-morning.png", "/art/2-listening-evening.png", "/art/1-feed-header.png", "/art/4-circles-header.png"];
  return (
    <div className="grid gap-6">
      <div className="flex justify-end"><InfoButton text={`${appConfig.translationNote} Search, topics, feelings, whole chapters, and plans stay here. In plain words is a simple reading beside the King James text. It is not scripture.`} /></div>
      {browsing && featured ? (
        <Hero src="/art/5-library-header.png" kicker="PASSAGE OF THE DAY" verse={featured.text.split(/(?<=\.)\s/)[0]} href={featured.whole && featured.slug ? `/library/chapter/${featured.slug}` : `/library/passage/${featured.id}`} />
      ) : (
        <Hero src="/art/5-library-header.png" kicker="KING JAMES" title="Library" />
      )}
      {browsing && featured ? (
        <article className="rounded-[18px] border border-[#EADCC4] bg-[#FFFBF5] p-4 shadow-[0_1px_0_rgba(90,60,20,0.05)]">
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[#7A4E12]">PASSAGE OF THE DAY</p>
          <p className="mt-1 text-[13px] font-semibold text-[#7A4E12]">{featured.reference}</p>
          <p className="library-quote mt-2 text-[18px] leading-[1.5] text-[#1C1C1E]">{featured.text}</p>
          <PlainWords plain={featured.plain} note={featured.plainNote} reference={featured.reference} />
          <div className="mt-2">
            <Link href={`/library/passage/${featured.id}`} className="text-[13px] text-[#7A4E12]">Open</Link>
          </div>
        </article>
      ) : null}
      <section className="grid gap-3">
        <SectionTitle>When you feel…</SectionTitle>
        <div className="flex flex-wrap gap-2">
          {whenYouFeel.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => { setQuery(""); setTag(item.tag); }}
              className={`h-9 rounded-full px-3 text-[14px] ${tag === item.tag ? "bg-[#2C4A7A] text-white" : "bg-[#FFFBF5] text-[#1C1C1E]"}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>
      <section className="grid gap-3">
        <SectionTitle>Read a chapter</SectionTitle>
        <HScroll>
          {chapters.filter((chapter) => !tag || chapter.tags.includes(tag)).map((chapter, index) => (
            <PictureCard
              key={chapter.id}
              href={chapter.slug ? `/library/chapter/${chapter.slug}` : `/library/passage/${chapter.id}`}
              src={planArt[index % planArt.length]}
              title={chapter.reference}
              line="Whole chapter"
            />
          ))}
        </HScroll>
      </section>
      <section className="grid gap-3">
        <SectionTitle>Plans</SectionTitle>
        <HScroll>
          {readingPlans.map((plan, index) => (
            <PictureCard key={plan.slug} href={`/library/plans/${plan.slug}`} src={planArt[index % planArt.length]} title={plan.title} line={`${plan.days.length} days`} />
          ))}
          <PictureCard href="/library/saved" src="/art/8-signin-hero-no-text.png" title="Saved" line="Yours" />
        </HScroll>
      </section>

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

      <PlainWordsSetting />
      <SectionTitle>Passages</SectionTitle>
      <div className="grid gap-4">
        {list.map((passage) => (
          <article key={passage.id} className="rounded-[18px] border border-[#EADCC4] bg-[#FFFBF5] p-4 shadow-[0_1px_0_rgba(90,60,20,0.05)]">
            <p className="text-[13px] font-semibold text-[#7A4E12]">{passage.reference}</p>
            <p className="library-quote mt-2 text-[18px] leading-[1.5] text-[#1C1C1E]">{passage.text}</p>
            <PlainWords plain={passage.plain} note={passage.plainNote} reference={passage.reference} />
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
