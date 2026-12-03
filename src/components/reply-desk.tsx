"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { quickReplies, replyKinds } from "@/config/tags";
import { appConfig } from "@/config/app";
import { createReply } from "@/actions/replies";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import type { PassageLite } from "@/lib/passages";
import { formatPassageQuote } from "@/lib/format";
import { quietToast } from "@/components/quiet-toast";
import { PlainWords } from "@/components/plain-words";

export function ReplyDesk({
  postId,
  alias,
  passages,
}: {
  postId: string;
  alias: string;
  passages: PassageLite[];
}) {
  const router = useRouter();
  const [kind, setKind] = useState<(typeof replyKinds)[number]["id"]>("support");
  const [body, setBody] = useState("");
  const [passageId, setPassageId] = useState<string | null>(null);
  const [anonymous, setAnonymous] = useState(true);
  const [message, setMessage] = useState<string | null>(null);
  const [pending, start] = useTransition();

  function insert(passage: PassageLite) {
    setKind("scripture");
    setPassageId(passage.id);
    setBody((current) => {
      const quote = formatPassageQuote(passage.reference, passage.text);
      if (current.includes(passage.reference)) return current;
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
      setBody("");
      setPassageId(null);
      quietToast("Your words are with them.");
      router.refresh();
    });
  }

  return (
    <div className="mt-3 grid gap-3">
      <section className="ios-card p-4">
        <h2 className="text-[17px] font-semibold">Reply as {anonymous ? alias : "yourself"}</h2>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {replyKinds.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setKind(item.id)}
              className={`rounded-full px-3 py-1.5 text-[13px] ${kind === item.id ? "bg-[#007AFF] text-white" : "bg-[#F2F2F7] text-[#1C1C1E]"}`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <Textarea value={body} onChange={(event) => setBody(event.target.value)} maxLength={appConfig.replyMaxChars} className="mt-3 min-h-24 rounded-[12px] border-0 bg-[#F2F2F7]" placeholder="A few words" />
        <label className="mt-3 flex items-center gap-2 text-[13px] text-[#6C6C70]">
          <input type="checkbox" checked={anonymous} onChange={(event) => setAnonymous(event.target.checked)} />
          Quiet name
        </label>
        <div className="mt-3 flex items-center gap-3">
          <Button type="button" className="h-11 rounded-[12px] bg-[#007AFF] px-5" disabled={pending} onClick={() => submit(body, kind, passageId)}>
            {pending ? "Sending" : "Send"}
          </Button>
          {message ? <p className="text-[15px] text-[#6E6E73]">{message}</p> : null}
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {quickReplies.map((phrase) => (
            <button key={phrase} type="button" disabled={pending} onClick={() => submit(phrase, "quick", null)} className="rounded-full bg-[#F2F2F7] px-3 py-1.5 text-[13px]">
              {phrase}
            </button>
          ))}
        </div>
      </section>
      <section className="ios-card p-4">
        <h2 className="text-[15px] font-semibold">Suggested passages</h2>
        <p className="text-[12px] text-[#8E8E93]">{appConfig.translationNote}</p>
        <div className="mt-3 grid gap-3">
          {passages.map((passage) => (
            <article key={passage.id}>
              <p className="text-[12px] font-semibold text-[#007AFF]">{passage.reference}</p>
              <p className="mt-1 text-[15px] leading-[1.35]">{passage.text}</p>
              <PlainWords plain={passage.plain} note={passage.plainNote} reference={passage.reference} tone="ios" />
              <button type="button" onClick={() => insert(passage)} className="mt-1 text-[13px] text-[#007AFF]">
                Insert
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
