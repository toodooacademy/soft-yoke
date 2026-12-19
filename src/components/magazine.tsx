"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";

export function InfoButton({ text, light = false }: { text: string; light?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        aria-label="About this screen"
        onClick={() => setOpen(true)}
        className={`grid size-7 place-items-center rounded-full text-[15px] font-semibold ${light ? "bg-white/25 text-white" : "bg-white text-[#6E6E73] shadow-[0_1px_0_rgba(0,0,0,.04)]"}`}
      >
        i
      </button>
      {open ? (
        <div className="fixed inset-0 z-50 bg-black/20" onClick={() => setOpen(false)}>
          <div
            role="dialog"
            aria-label="About this screen"
            className="absolute inset-x-3 bottom-24 rounded-[18px] bg-white p-4 text-[15px] leading-snug text-[#1C1C1E] shadow-lg"
            onClick={(event) => event.stopPropagation()}
          >
            {text}
            <button type="button" onClick={() => setOpen(false)} className="mt-3 block text-[15px] text-[#2C4A7A]">
              Close
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}

export function PageKicker({ info }: { title?: string; info: string }) {
  return (
    <div className="flex justify-end">
      <InfoButton text={info} />
    </div>
  );
}

export function Hero({
  src,
  kicker,
  title,
  verse,
  href,
  compact = false,
}: {
  src: string;
  kicker?: string;
  title?: string;
  verse?: string;
  href?: string;
  compact?: boolean;
}) {
  const inner = (
    <article className={`relative overflow-hidden rounded-[28px] ${compact ? "h-[148px]" : "h-[280px]"}`}>
      <img src={src} alt="" className="h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
      <div className="absolute inset-x-5 bottom-5">
        {kicker ? <p className="text-[11px] font-semibold tracking-[0.12em] text-white/80">{kicker}</p> : null}
        {title ? <h1 className={`font-display mt-1 leading-none font-bold tracking-[-0.04em] text-white ${compact ? "text-[28px]" : "text-[36px]"}`}>{title}</h1> : null}
        {verse ? <p className={`library-quote mt-2 text-white ${compact ? "line-clamp-2 text-[16px] leading-snug" : "line-clamp-4 text-[22px] leading-snug"}`}>{verse}</p> : null}
      </div>
    </article>
  );
  return href ? <Link href={href}>{inner}</Link> : inner;
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="font-display text-[28px] leading-none font-bold tracking-[-0.04em]">{children}</h2>;
}

export function HScroll({ children, bleed = true }: { children: ReactNode; bleed?: boolean }) {
  return (
    <div className={`flex max-w-full min-w-0 gap-3 overflow-x-auto pb-1 ${bleed ? "-mx-5 px-5" : ""}`}>
      {children}
    </div>
  );
}

export function PictureCard({
  href,
  src,
  title,
  line,
}: {
  href: string;
  src: string;
  title: string;
  line?: string;
}) {
  return (
    <Link href={href} className="w-[148px] shrink-0">
      <img src={src} alt="" className="h-[108px] w-full rounded-[18px] object-cover object-[center_62%]" />
      <p className="mt-2 text-[15px] font-semibold">{title}</p>
      {line ? <p className="text-[13px] text-[#6E6E73]">{line}</p> : null}
    </Link>
  );
}

export { artStrip } from "@/components/magazine-art";
