"use client";

import { useEffect, useState, useTransition } from "react";
import { encouragements } from "@/config/tags";
import { sendCircleMessage } from "@/actions/circles";
import { Button } from "@/components/ui/button";
import type { Identity } from "@/lib/identity";
import type { PassageLite } from "@/lib/passages";
import { PlainWords } from "@/components/plain-words";

type Message = {
  id: string;
  kind: string;
  body: string;
  createdAt: string;
  identity: Identity;
  aboutName?: string | null;
  passage?: { reference: string; text: string; plainText: string; plainNote: string } | null;
};

export function CircleChat({
  groupId,
  initialMessages,
  passages,
  about,
}: {
  groupId: string;
  initialMessages: Message[];
  passages: PassageLite[];
  about?: { userId: string; name: string } | null;
}) {
  const [messages, setMessages] = useState(initialMessages);
  const [body, setBody] = useState("");
  const [aboutUserId, setAboutUserId] = useState(about?.userId ?? "");
  const [note, setNote] = useState<string | null>(null);
  const [pending, start] = useTransition();

  useEffect(() => {
    setAboutUserId(about?.userId ?? "");
  }, [about?.userId]);

  useEffect(() => {
    let stop = false;
    async function poll() {
      const response = await fetch(`/api/circles/${groupId}/chat`);
      if (!response.ok || stop) return;
      const data = await response.json();
      setMessages(data.messages);
    }
    const timer = window.setInterval(() => void poll(), 4000);
    return () => {
      stop = true;
      window.clearInterval(timer);
    };
  }, [groupId]);

  function send(kind: string, text: string, passageId?: string) {
    start(async () => {
      const result = await sendCircleMessage({
        groupId,
        kind,
        body: text,
        passageId,
        aboutUserId: aboutUserId || null,
      });
      setNote(result.ok ? "Sent, gently." : result.error);
      if (result.ok && kind === "chat") setBody("");
      const response = await fetch(`/api/circles/${groupId}/chat`);
      if (response.ok) {
        const data = await response.json();
        setMessages(data.messages);
      }
    });
  }

  return (
    <section className="paper rounded-3xl p-4 sm:p-5">
      <h2 className="font-heading text-2xl">Circle conversation</h2>
      <p className="mt-1 text-sm text-muted-foreground">Names here are quiet names. Real names stay put.</p>
      <ul className="mt-4 grid max-h-[28rem] gap-3 overflow-y-auto">
        {messages.map((message) => (
          <li key={message.id} className="rounded-2xl bg-secondary/60 px-3 py-2">
            <p className="text-xs text-muted-foreground">
              {message.identity.name}
              {message.identity.far ? " · from far away" : ""}
              {message.kind !== "chat" ? ` · ${message.kind}` : ""}
              {message.aboutName ? ` · for ${message.aboutName}` : ""}
            </p>
            <p className="mt-1 text-sm leading-relaxed whitespace-pre-wrap">{message.body}</p>
            {message.passage?.plainText ? (
              <div className="mt-2">
                {message.passage.text && !message.body.includes(message.passage.text) ? (
                  <p className="library-quote text-[15px] leading-relaxed">{message.passage.text}</p>
                ) : null}
                <PlainWords plain={message.passage.plainText} note={message.passage.plainNote} reference={message.passage.reference} tone="ios" />
              </div>
            ) : null}
          </li>
        ))}
      </ul>
      <div className="mt-4 grid gap-2">
        <textarea value={body} onChange={(event) => setBody(event.target.value)} maxLength={500} placeholder="A word for the circle" className="min-h-20 rounded-2xl border border-input bg-card px-3 py-2 text-sm" />
        <div className="flex flex-wrap gap-2">
          <Button type="button" className="h-10 rounded-full" disabled={pending} onClick={() => send("chat", body)}>
            Send
          </Button>
          {encouragements.map((phrase) => (
            <button key={phrase} type="button" disabled={pending} onClick={() => send(aboutUserId ? "encouragement" : "chat", phrase)} className="rounded-full bg-secondary px-3 py-2 text-sm">
              {phrase}
            </button>
          ))}
        </div>
        {about ? <p className="text-sm text-muted-foreground">Kind words can be for {about.name}. They will see a gentle note, not a demand.</p> : null}
        <div className="grid gap-2">
          {passages.slice(0, 3).map((passage) => (
            <div key={passage.id} className="rounded-2xl bg-card px-3 py-2 text-left text-sm">
              <p className="text-primary">{passage.reference}</p>
              <p className="library-quote mt-1 text-[15px] leading-relaxed">{passage.text}</p>
              <PlainWords plain={passage.plain} note={passage.plainNote} reference={passage.reference} tone="ios" />
              <button type="button" disabled={pending} onClick={() => send("passage", "A passage, if it helps.", passage.id)} className="mt-1 text-primary">
                Offer this passage
              </button>
            </div>
          ))}
        </div>
        {note ? <p className="text-sm text-primary">{note}</p> : null}
      </div>
    </section>
  );
}
