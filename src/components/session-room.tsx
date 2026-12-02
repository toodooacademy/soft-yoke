"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { verseAt, verseSchedule, type VerseLine } from "@/lib/reading";
import { GentleAvatar } from "@/components/identity";
import type { Identity } from "@/lib/identity";
import { beginReading } from "@/actions/sessions";
import { Button } from "@/components/ui/button";

type ChatMessage = { id: string; body: string; createdAt: string; identity: Identity };
type Person = { userId: string; lastSeen: string; identity: Identity };

export function SessionRoom({
  sessionId,
  title,
  description,
  reference,
  verses,
  liveStartedAt,
  canBegin,
  initialMessages,
  initialPeople,
  viewerId,
}: {
  sessionId: string;
  title: string;
  description: string | null;
  reference: string;
  verses: VerseLine[];
  liveStartedAt: string | null;
  canBegin: boolean;
  initialMessages: ChatMessage[];
  initialPeople: Person[];
  viewerId: string | null;
}) {
  const schedule = useMemo(() => verseSchedule(verses), [verses]);
  const [started, setStarted] = useState(liveStartedAt);
  const [now, setNow] = useState(Date.now());
  const [skew, setSkew] = useState(0);
  const [messages, setMessages] = useState(initialMessages);
  const [people, setPeople] = useState(initialPeople);
  const [draft, setDraft] = useState("");
  const [voiceOn, setVoiceOn] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [volume, setVolume] = useState(0.35);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const spoken = useRef("");

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    let stop = false;
    async function poll() {
      const response = await fetch(`/api/sessions/${sessionId}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ presence: true }),
      });
      if (!response.ok || stop) return;
      const data = await response.json();
      setSkew(data.serverNow - Date.now());
      setStarted(data.liveStartedAt);
      setMessages(data.messages);
      setPeople(data.people);
    }
    void poll();
    const timer = window.setInterval(() => void poll(), 3000);
    return () => {
      stop = true;
      window.clearInterval(timer);
    };
  }, [sessionId]);

  const reading = useMemo(() => {
    if (!started) return null;
    const elapsed = now + skew - new Date(started).getTime();
    if (elapsed < 0) return null;
    return verseAt(schedule.items, schedule.total, elapsed);
  }, [started, now, skew, schedule]);

  useEffect(() => {
    if (!voiceOn || !reading?.current || typeof window === "undefined" || !window.speechSynthesis) return;
    const key = `${reading.loop}:${reading.current.verse}`;
    if (spoken.current === key) return;
    spoken.current = key;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(reading.current.text);
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
    return () => window.speechSynthesis.cancel();
  }, [voiceOn, reading]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    if (musicOn) void audio.play().catch(() => setMusicOn(false));
    else audio.pause();
  }, [musicOn, volume]);

  const hereNow = people.filter((person) => Date.now() + skew - new Date(person.lastSeen).getTime() < 25000);
  const others = people.filter((person) => !hereNow.some((item) => item.userId === person.userId));

  async function send() {
    const text = draft.trim();
    if (!text) return;
    setDraft("");
    await fetch(`/api/sessions/${sessionId}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ message: text }),
    });
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <section className="paper rounded-3xl p-5 sm:p-8">
        <p className="text-xs tracking-[0.16em] text-primary uppercase">{reference} · KJV</p>
        <h1 className="mt-2 font-heading text-4xl">{title}</h1>
        {description ? <p className="mt-2 max-w-xl text-muted-foreground">{description}</p> : null}
        {reading?.current ? (
          <div className="mt-8">
            <p className="font-heading text-2xl leading-snug sm:text-3xl">{reading.current.text}</p>
            <p className="mt-3 text-sm text-muted-foreground">Verse {reading.current.verse}</p>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-secondary">
              <div className="h-full bg-primary/80" style={{ width: `${Math.round(reading.progress * 100)}%` }} />
            </div>
            <p className="mt-3 text-sm text-muted-foreground">Everyone in the room is on this same line. When it ends, the reading begins again, softly.</p>
          </div>
        ) : (
          <div className="mt-8 rounded-2xl bg-secondary/70 p-4">
            <p>The reading has not begun. When it does, every device follows the same line.</p>
            {canBegin ? (
              <Button className="mt-3 h-11 rounded-full" onClick={() => beginReading(sessionId).then(() => setStarted(new Date().toISOString()))}>
                Begin the reading for everyone here
              </Button>
            ) : (
              <p className="mt-2 text-sm text-muted-foreground">It will open at the appointed time. You can sit here until then.</p>
            )}
          </div>
        )}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button
            type="button"
            variant={voiceOn ? "default" : "secondary"}
            className="h-11 rounded-full"
            onClick={() => {
              const next = !voiceOn;
              setVoiceOn(next);
              if (!window.speechSynthesis) return;
              window.speechSynthesis.cancel();
              if (next && reading?.current) {
                const utterance = new SpeechSynthesisUtterance(reading.current.text);
                utterance.rate = 0.9;
                window.speechSynthesis.speak(utterance);
                spoken.current = `${reading.loop}:${reading.current.verse}`;
              }
            }}
          >
            {voiceOn ? "Voice on" : "Turn on the reading voice"}
          </Button>
          <Button type="button" variant={musicOn ? "default" : "secondary"} className="h-11 rounded-full" onClick={() => setMusicOn((value) => !value)}>
            {musicOn ? "Music on" : "Soft music"}
          </Button>
          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            Volume
            <input type="range" min={0} max={1} step={0.01} value={volume} onChange={(event) => setVolume(Number(event.target.value))} aria-label="Music volume" />
          </label>
          {musicOn ? (
            <button type="button" className="text-sm underline-offset-4 hover:underline" onClick={() => setMusicOn(false)}>
              Mute
            </button>
          ) : null}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">The voice is your device’s, so the words can stay with the room. The tone was made for this place and stays on your device.</p>
        <audio ref={audioRef} src="/audio/still.wav" loop preload="none" />
        {started && canBegin ? (
          <button type="button" className="mt-4 text-sm text-muted-foreground underline-offset-4 hover:underline" onClick={() => beginReading(sessionId)}>
            Listen through it again, together
          </button>
        ) : null}
      </section>
      <aside className="grid gap-4">
        <section className="paper rounded-3xl p-4">
          <h2 className="font-heading text-xl">In the room</h2>
          <ul className="mt-3 grid gap-3">
            {hereNow.map((person) => (
              <li key={person.userId}>
                <span className="flex items-center gap-2 text-sm">
                  <GentleAvatar seed={person.identity.avatarSeed} size={32} />
                  <span>
                    <span className="block">{person.identity.name}{person.userId === viewerId ? " · you" : ""}</span>
                    <span className="text-muted-foreground">{person.identity.flag} {person.identity.region}{person.identity.far ? " · from far away" : ""}</span>
                  </span>
                </span>
              </li>
            ))}
            {hereNow.length === 0 ? <li className="text-sm text-muted-foreground">The room is quiet just now.</li> : null}
          </ul>
          {others.length > 0 ? (
            <>
              <h3 className="mt-4 text-sm text-muted-foreground">Also sitting with this reading</h3>
              <ul className="mt-2 grid gap-2">
                {others.map((person) => (
                  <li key={person.userId} className="text-sm">
                    {person.identity.name} · {person.identity.flag} {person.identity.region}
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </section>
        <section className="paper rounded-3xl p-4">
          <h2 className="font-heading text-xl">A quiet chat</h2>
          <ul className="mt-3 grid max-h-80 gap-3 overflow-y-auto">
            {messages.map((message) => (
              <li key={message.id}>
                <p className="text-sm font-medium">{message.identity.name}</p>
                <p className="text-sm leading-relaxed">{message.body}</p>
              </li>
            ))}
            {messages.length === 0 ? <li className="text-sm text-muted-foreground">No one has spoken. Silence is welcome.</li> : null}
          </ul>
          {viewerId ? (
            <form
              className="mt-3 flex gap-2"
              onSubmit={(event) => {
                event.preventDefault();
                void send();
              }}
            >
              <input value={draft} onChange={(event) => setDraft(event.target.value)} maxLength={500} placeholder="A short word, if you want one" className="h-11 min-w-0 flex-1 rounded-full border border-input bg-card px-3 text-sm" />
              <Button type="submit" className="h-11 rounded-full">Send</Button>
            </form>
          ) : (
            <p className="mt-3 text-sm text-muted-foreground">Enter to sit in the chat. You can still follow the reading.</p>
          )}
        </section>
      </aside>
    </div>
  );
}
