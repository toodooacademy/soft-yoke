"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { saveMood } from "@/actions/features";
import { feelings } from "@/config/feelings";
import { noteIntents } from "@/config/intents";
import { HScroll, PictureCard, SectionTitle } from "@/components/magazine";

type Card = { href: string; src: string; title: string; line: string };
type Topic = { slug: string; label: string; src: string };
type Suggestion = { id: string; reference: string; src: string };

function feedQuery(next: { tag?: string; intent?: string; sort?: string; wall?: boolean }) {
  const params = new URLSearchParams();
  if (next.sort) params.set("sort", next.sort);
  if (next.tag) params.set("tag", next.tag);
  if (next.intent) params.set("intent", next.intent);
  if (next.wall) params.set("wall", "1");
  const query = params.toString();
  return query ? `/?${query}` : "/";
}

export function HomeToolbar({
  signedIn,
  feelingId,
  tag,
  intent,
  needs,
  wall,
  suggestions,
  withYou,
  topics,
}: {
  signedIn: boolean;
  feelingId?: string;
  tag?: string;
  intent?: string;
  needs: boolean;
  wall: boolean;
  suggestions: Suggestion[];
  withYou: Card[];
  topics: Topic[];
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [pending, start] = useTransition();
  const feeling = feelings.find((item) => item.id === feelingId);
  const active = [
    feeling?.label,
    tag ? topics.find((item) => item.slug === tag)?.label ?? tag : null,
    intent ? noteIntents.find((item) => item.id === intent)?.label : null,
    needs ? "Needs support" : null,
    wall ? "Prayer" : null,
  ].filter(Boolean);

  function go(href: string) {
    start(() => {
      router.push(href, { scroll: false });
    });
  }

  return (
    <div className="grid min-w-0 max-w-full gap-3">
      <div className="flex items-center justify-between gap-3">
        <SectionTitle>{wall ? "Prayers" : "Notes"}</SectionTitle>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="h-9 rounded-full bg-[#2C4A7A] px-3 text-[13px] text-white"
        >
          {open ? "Hide filter" : active.length ? `Filter · ${active[0]}` : "Filter"}
        </button>
      </div>
      {open ? (
        <div className="grid min-w-0 max-w-full gap-4 overflow-x-hidden rounded-[22px] bg-white p-4">
          <div className="min-w-0">
            <p className="text-[13px] font-semibold text-[#2C4A7A]">How are you</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {feelings.map((item) => (
                signedIn ? (
                  <form key={item.id} action={saveMood}>
                    <input type="hidden" name="mood" value={item.id} />
                    <button type="submit" className={`h-8 rounded-full px-3 text-[13px] ${feeling?.id === item.id ? "bg-[#2C4A7A] text-white" : "bg-[#F4EFE4] text-[#1C1C1E]"}`}>
                      {item.label}
                    </button>
                  </form>
                ) : (
                  <Link key={item.id} href={`/?mood=${item.id}`} className={`inline-flex h-8 items-center rounded-full px-3 text-[13px] ${feeling?.id === item.id ? "bg-[#2C4A7A] text-white" : "bg-[#F4EFE4]"}`}>
                    {item.label}
                  </Link>
                )
              ))}
            </div>
          </div>
          {withYou.length ? (
            <div className="min-w-0">
              <p className="text-[13px] font-semibold">With you</p>
              <HScroll bleed={false}>
                {withYou.map((card) => (
                  <PictureCard key={card.href} href={card.href} src={card.src} title={card.title} line={card.line} />
                ))}
              </HScroll>
            </div>
          ) : null}
          <div className="min-w-0">
            <p className="text-[13px] font-semibold">Topics</p>
            <HScroll bleed={false}>
              {topics.map((item) => {
                const on = tag === item.slug;
                const href = on ? feedQuery({ intent, wall, sort: needs ? "needs" : undefined }) : feedQuery({ tag: item.slug, intent, wall, sort: needs ? "needs" : undefined });
                return (
                  <button key={item.slug} type="button" onClick={() => go(href)} className="w-[112px] shrink-0 text-left">
                    <img src={item.src} alt="" className={`h-16 w-full rounded-[14px] object-cover object-[center_62%] ${on ? "ring-2 ring-[#D9A441]" : ""}`} />
                    <p className="mt-1 text-[13px] font-semibold">{item.label}</p>
                  </button>
                );
              })}
            </HScroll>
          </div>
          <div className="min-w-0">
            <p className="text-[13px] font-semibold">Note kind</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <button type="button" onClick={() => go(feedQuery({ tag, sort: needs ? "needs" : undefined, wall }))} className={`rounded-full px-3 py-1.5 text-[13px] ${!intent ? "bg-[#2C4A7A] text-white" : "bg-[#F4EFE4]"}`}>All</button>
              {noteIntents.map((item) => (
                <button key={item.id} type="button" onClick={() => go(feedQuery({ tag, intent: item.id, sort: needs ? "needs" : undefined, wall }))} className={`rounded-full px-3 py-1.5 text-[13px] ${intent === item.id ? "bg-[#2C4A7A] text-white" : "bg-[#F4EFE4]"}`}>
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-3 text-[13px]">
            <button type="button" onClick={() => go(feedQuery({ tag, intent }))} className={!needs && !wall ? "font-semibold text-[#2C4A7A]" : "text-[#8E8E93]"}>Newest</button>
            <button type="button" onClick={() => go(feedQuery({ tag, intent, sort: "needs" }))} className={needs ? "font-semibold text-[#2C4A7A]" : "text-[#8E8E93]"}>Needs support</button>
            <button type="button" onClick={() => go(feedQuery({ tag, intent, wall: true }))} className={wall ? "font-semibold text-[#2C4A7A]" : "text-[#8E8E93]"}>Prayer</button>
          </div>
          {pending ? <p className="text-[13px] text-[#8E8E93]">Looking through the notes</p> : null}
        </div>
      ) : null}
      {feeling && suggestions.length > 0 ? (
        <div className="min-w-0">
          <p className="mb-2 text-[13px] text-[#6C6C70]">Passages for {feeling.label.toLowerCase()}</p>
          <HScroll>
            {suggestions.map((passage) => (
              <PictureCard key={passage.id} href={`/library/passage/${passage.id}`} src={passage.src} title={passage.reference} line={feeling.label} />
            ))}
          </HScroll>
        </div>
      ) : null}
    </div>
  );
}
