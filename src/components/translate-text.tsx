"use client";

import { useState } from "react";
import { languages } from "@/config/languages";

export function TranslateText({
  text,
  preferred,
}: {
  text: string;
  preferred: string;
}) {
  const [open, setOpen] = useState(false);
  const [language, setLanguage] = useState(preferred === "en" ? "es" : preferred);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);

  async function translate(code: string) {
    setLanguage(code);
    setBusy(true);
    setError(false);
    setResult(null);
    try {
      const response = await fetch(`/api/translate?to=${encodeURIComponent(code)}&q=${encodeURIComponent(text.slice(0, 450))}`);
      const data = await response.json();
      if (!data.ok || !data.text) setError(true);
      else setResult(data.text);
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-2">
      <button type="button" onClick={() => setOpen((value) => !value)} className="text-[13px] text-[#007AFF]">
        Translate
      </button>
      {open ? (
        <div className="mt-2 rounded-[12px] bg-[#F2F2F7] p-3">
          <label className="block text-[12px] text-[#6C6C70]">
            Language
            <select
              value={language}
              onChange={(event) => void translate(event.target.value)}
              className="mt-1 h-10 w-full rounded-[10px] bg-white px-2 text-[15px]"
            >
              {languages.filter((item) => item.code !== "en").map((item) => (
                <option key={item.code} value={item.code}>{item.label}</option>
              ))}
            </select>
          </label>
          <button type="button" onClick={() => void translate(language)} className="mt-2 text-[13px] text-[#007AFF]" disabled={busy}>
            {busy ? "Translating…" : "Show translation"}
          </button>
          {result ? <p className="mt-2 text-[15px] leading-[1.35] whitespace-pre-wrap">{result}</p> : null}
          {error ? (
            <p className="mt-2 text-[13px] text-[#6C6C70]">
              Translation isn’t available right now. The original is still here.
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
