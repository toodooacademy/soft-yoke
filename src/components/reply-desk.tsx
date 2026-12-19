"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { quickReplies, replyKinds } from "@/config/tags";
import { appConfig } from "@/config/app";
import { createReply } from "@/actions/replies";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import type { PassageLite } from "@/lib/passages";
import { excerptForReply, formatPassageQuote } from "@/lib/format";
import { quietToast } from "@/components/quiet-toast";
import { PlainWords } from "@/components/plain-words";

export function ReplyComposer({
  postId,
  alias,
  passages,
  embedded = false,
  sentQuick = [],
}: {
  postId: string;
  alias: string;
  passages: PassageLite[];
  embedded?: boolean;
  sentQuick?: string[];
}) {
  const router = useRouter();
  const [open, setOpen] = useState(!embedded);
  const [kind, setKind] = useState<(typeof replyKinds)[number]["id"]>("support");
  const [body, setBody] = useState("");
  const [passageId, setPassageId] = useState<string | null>(null);
  const [anonymous, setAnonymous] = useState(true);
  const [message, setMessage] = useState<string | null>(null);
  const [usedQuick, setUsedQuick] = useState<string[]>(sentQuick);
  const [pending, start] = useTransition();

  function insert(passage: PassageLite) {
    setKind("scripture");
    setPassageId(passage.id);
    setBody((current) => {
      const excerpt = excerptForReply(passage);
      const quote = formatPassageQuote(excerpt.reference, excerpt.text);
      if (current.includes(excerpt.reference) || current.includes(passage.reference)) return current;
      return current.trim() ? `${current.trim()}\n\n${quote}` : quote;
    });
  }

  function submit(nextBody: string, nextKind: string, nextPassage: string | null) {
    setMessage(null);
    start(async () => {
      const result = await createReply({
        postId,
        kind: nextKind,
        body: nextBody,
        passageId: nextPassage,
        anonymous,
      });
      if (!result.ok) {
        setMessage(result.error);
        return;
      }
      if (nextKind === "quick") setUsedQuick((current) => [...current, nextBody]);
      setBody("");
      setPassageId(null);
      quietToast("Your words are with them.");
      if (embedded) setMessage("Sent.");
      router.refresh();
    });
  }

  const desk = (
    <div className={embedded ? "mt-2 grid gap-2" : "mt-3 grid gap-3"}>
      <section className={embedded ? "" : "ios-card p-4"}>
        {embedded ? null : <h2 className="text-[17px] font-semibold">Reply as {anonymous ? alias : "yourself"}</h2>}
        <div className="flex flex-wrap gap-1.5">
          {replyKinds.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setKind(item.id)}
              className={`rounded-full px-3 py-1.5 text-left text-[13px] ${kind === item.id ? "bg-[#2C4A7A] text-white" : "bg-[#F2F2F7] text-[#1C1C1E]"}`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <p className="mt-2 text-[12px] leading-snug text-[#6C6C70]">{replyKinds.find((item) => item.id === kind)?.hint}</p>
        <Textarea
          value={body}
          onChange={(event) => setBody(event.target.value)}
          maxLength={appConfig.replyMaxChars}
          className="mt-3 min-h-24 rounded-[12px] border-0 bg-[#F2F2F7]"
          placeholder="A few words"
        />
        <label className="mt-3 flex items-center gap-2 text-[13px] text-[#6C6C70]">
          <input type="checkbox" checked={anonymous} onChange={(event) => setAnonymous(event.target.checked)} />
          Quiet name{alias ? ` · ${alias}` : ""}
        </label>
        <div className="mt-3 flex items-center gap-3">
          <Button type="button" className="h-11 rounded-[12px] bg-[#2C4A7A] px-5" disabled={pending || body.trim().length < 2} onClick={() => submit(body, kind, passageId)}>
            {pending ? "Sending" : "Send"}
          </Button>
          {message ? <p className="text-[15px] text-[#6E6E73]">{message}</p> : null}
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {quickReplies.map((phrase) => {
            const used = usedQuick.includes(phrase);
            return (
              <button
                key={phrase}
                type="button"
                disabled={pending || used}
                onClick={() => submit(phrase, "quick", null)}
                className={`rounded-full px-3 py-1.5 text-[13px] ${used ? "bg-[#E5E5EA] text-[#8E8E93]" : "bg-[#F2F2F7]"}`}
              >
                {used ? `${phrase} · sent` : phrase}
              </button>
            );
          })}
        </div>
      </section>
      <section className={embedded ? "rounded-[14px] bg-[#F7F4EE] p-3" : "ios-card p-4"}>
        <h2 className="text-[15px] font-semibold">Suggested passages</h2>
        <p className="text-[12px] text-[#8E8E93]">{appConfig.translationNote}</p>
        <div className="mt-3 grid gap-3">
          {passages.map((passage) => (
            <article key={passage.id}>
              <p className="text-[12px] font-semibold text-[#2C4A7A]">{passage.reference}</p>
              <p className={`mt-1 text-[15px] leading-[1.35] ${embedded ? "line-clamp-3" : ""}`}>{passage.text}</p>
              <PlainWords plain={passage.plain} note={passage.plainNote} reference={passage.reference} tone="ios" />
              <button type="button" onClick={() => insert(passage)} className="mt-1 text-[13px] text-[#2C4A7A]">
                Insert
              </button>
            </article>
          ))}
          {passages.length === 0 ? <p className="text-[13px] text-[#8E8E93]">Passages will appear when the library is open.</p> : null}
        </div>
      </section>
    </div>
  );

  if (!embedded) return desk;
  return (
    <div>
      <button type="button" onClick={() => setOpen((value) => !value)} className="h-9 rounded-full bg-[#F4EFE4] px-3 text-[13px] text-[#1C1C1E]" aria-expanded={open}>
        Reply
      </button>
      {open ? desk : null}
    </div>
  );
}

export function ReplyDesk({
  postId,
  alias,
  passages,
  sentQuick = [],
}: {
  postId: string;
  alias: string;
  passages: PassageLite[];
  sentQuick?: string[];
}) {
  return <ReplyComposer postId={postId} alias={alias} passages={passages} sentQuick={sentQuick} />;
}
