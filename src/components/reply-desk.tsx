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
      setMessage("Your words are with them.");
      router.refresh();
    });
  }

  const suggestions = (
    <aside className="paper h-fit rounded-3xl p-4 lg:sticky lg:top-24">
      <h2 className="font-heading text-xl">Passages that may sit with this</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Matched to the note’s tags and words. {appConfig.translationNote} Insert one if it feels right. None is required.
      </p>
      <div className="mt-4 grid gap-3">
        {passages.map((passage) => (
          <article key={passage.id} className="rounded-2xl bg-secondary/70 p-3">
            <p className="text-xs tracking-wide text-primary uppercase">{passage.reference}</p>
            <p className="mt-1 text-sm leading-relaxed">{passage.text}</p>
            <button type="button" onClick={() => insert(passage)} className="mt-2 text-sm text-primary underline-offset-4 hover:underline">
              Insert into my reply
            </button>
          </article>
        ))}
      </div>
    </aside>
  );

  return (
    <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <section className="paper rounded-3xl p-4 sm:p-5">
        <h2 className="font-heading text-2xl">Offer a reply</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          One tap chooses the kind of care. You will appear as {anonymous ? alias : "your private name"}.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {replyKinds.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setKind(item.id)}
              className={`rounded-full px-3 py-2 text-sm ${kind === item.id ? "bg-primary text-primary-foreground" : "bg-secondary"}`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{replyKinds.find((item) => item.id === kind)?.hint}</p>
        <Textarea value={body} onChange={(event) => setBody(event.target.value)} maxLength={appConfig.replyMaxChars} className="mt-3 min-h-32 bg-card" placeholder="Write slowly. Short is welcome." />
        <label className="mt-3 flex items-start gap-2 text-sm">
          <input type="checkbox" checked={anonymous} onChange={(event) => setAnonymous(event.target.checked)} className="mt-1" />
          <span>Keep my private name hidden. People see {alias}, a region, and not a city.</span>
        </label>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Button type="button" className="h-11 rounded-full px-5" disabled={pending} onClick={() => submit(body, kind, passageId)}>
            {pending ? "Sending…" : "Send reply"}
          </Button>
          {message ? <p className="text-sm text-primary">{message}</p> : null}
        </div>
        <div className="mt-5">
          <p className="text-sm text-muted-foreground">Or a quiet word, in one tap</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {quickReplies.map((phrase) => (
              <button
                key={phrase}
                type="button"
                disabled={pending}
                onClick={() => submit(phrase, "quick", null)}
                className="rounded-full border border-border bg-card px-3 py-2 text-sm hover:border-primary"
              >
                {phrase}
              </button>
            ))}
          </div>
        </div>
      </section>
      {suggestions}
    </div>
  );
}
