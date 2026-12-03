"use client";

import { useState } from "react";
import { appConfig } from "@/config/app";

function wrap(ctx: CanvasRenderingContext2D, text: string, max: number) {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > max && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export function VerseCard({ reference, text }: { reference: string; text: string }) {
  const [url, setUrl] = useState<string | null>(null);

  async function make() {
    await document.fonts.ready;
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#F4EFE4";
    ctx.fillRect(0, 0, 1080, 1350);
    ctx.fillStyle = "#7A4E12";
    ctx.fillRect(80, 90, 120, 6);
    ctx.font = "600 28px Inter, sans-serif";
    ctx.fillText("KING JAMES", 80, 150);
    ctx.fillStyle = "#1C1C1E";
    ctx.font = "46px Literata, Georgia, serif";
    const lines = wrap(ctx, text, 900).slice(0, 12);
    lines.forEach((line, index) => ctx.fillText(line, 80, 280 + index * 68));
    ctx.fillStyle = "#7A4E12";
    ctx.font = "600 32px Inter, sans-serif";
    ctx.fillText(reference, 80, 1180);
    ctx.fillStyle = "#6C6C70";
    ctx.font = "28px Inter, sans-serif";
    ctx.fillText(appConfig.name, 80, 1240);
    setUrl(canvas.toDataURL("image/png"));
  }

  return (
    <div className="mt-4">
      <button type="button" onClick={() => void make()} className="h-10 rounded-full bg-[#7A4E12] px-4 text-[15px] text-white">
        Make a verse card
      </button>
      {url ? (
        <div className="mt-3">
          <img src={url} alt={`Verse card for ${reference}`} className="w-full rounded-[18px]" />
          <a href={url} download={`${reference.replace(/\s+/g, "-")}.png`} className="mt-2 inline-block text-[15px] text-[#7A4E12]">
            Save image
          </a>
        </div>
      ) : null}
    </div>
  );
}
