"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { verseAt, verseSchedule, type VerseLine } from "@/lib/reading";
import { plainForVerse } from "@/lib/plain-span";
import { ExampleBadge, GentleAvatar } from "@/components/identity";
import type { Identity } from "@/lib/identity";
import { beginReading } from "@/actions/sessions";
import { Button } from "@/components/ui/button";
import { PlainReading } from "@/components/plain-words";
import { CalmPicker, useCalmBed } from "@/components/calm-picker";
import { loadVoiceRate, loadVoiceUri, saveVoiceRate, speakLine, stopSpeaking, voiceRates } from "@/lib/reading-voice";

type ChatMessage = { id: string; body: string; createdAt: string; identity: Identity };
type Person = { userId: string; lastSeen: string; identity: Identity };

export function SessionRoom({
  sessionId,
  title,
  reference,
  plain,
  plainNote,
  verses,
  liveStartedAt,
  canBegin,
  initialMessages,
  initialPeople,
  viewerId,
  backdrop,
}: {
  sessionId: string;
  title: string;
  description: string | null;
  reference: string;
  plain: string;
  plainNote?: string | null;
  verses: VerseLine[];
  liveStartedAt: string | null;
  canBegin: boolean;
  initialMessages: ChatMessage[];
  initialPeople: Person[];
  viewerId: string | null;
  backdrop: string | null;
}) {
  const schedule = useMemo(() => verseSchedule(verses), [verses]);
  const [started, setStarted] = useState(liveStartedAt);
  const [now, setNow] = useState<number | null>(null);
  const [skew, setSkew] = useState(0);
  const [messages, setMessages] = useState(initialMessages);
  const [people, setPeople] = useState(initialPeople);
  const [draft, setDraft] = useState("");
  const [voiceOn, setVoiceOn] = useState(false);
  const [sleepMin, setSleepMin] = useState<number | null>(null);
  const [resting, setResting] = useState(false);
  const [rate, setRate] = useState(0.9);
  const [voiceUri, setVoiceUri] = useState<string | null>(null);
  const calm = useCalmBed();
  const stopMusic = useRef(calm.stop);
  stopMusic.current = calm.stop;
  const spoken = useRef("");

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    setRate(loadVoiceRate());
    setVoiceUri(loadVoiceUri());
  }, []);

  useEffect(() => {
    if (!sleepMin) return;
    const id = window.setTimeout(() => {
      stopSpeaking();
      stopMusic.current();
      setVoiceOn(false);
      setResting(true);
      setSleepMin(null);
    }, sleepMin * 60 * 1000);
    return () => window.clearTimeout(id);
  }, [sleepMin]);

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
    if (!started || now == null) return null;
    const elapsed = now + skew - new Date(started).getTime();
    if (elapsed < 0) return null;
    return verseAt(schedule.items, schedule.total, elapsed);
  }, [started, now, skew, schedule]);

  useEffect(() => {
    if (!voiceOn || !reading?.current || typeof window === "undefined" || !window.speechSynthesis) return;
    const key = `${reading.loop}:${reading.current.verse}:${rate}:${voiceUri ?? ""}`;
    if (spoken.current === key) return;
    spoken.current = key;
    speakLine(reading.current.text, rate, voiceUri);
  }, [voiceOn, reading, rate, voiceUri]);

  useEffect(() => {
    if (!voiceOn) stopSpeaking();
  }, [voiceOn]);

  const hereNow = now == null ? [] : people.filter((person) => now + skew - new Date(person.lastSeen).getTime() < 25000);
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

  const verseIndex = reading?.current ? schedule.items.findIndex((item) => item.verse === reading.current?.verse) : -1;
  const verseLabel = reading?.current ? `${reference.replace(/:\d.*$/, "")}:${reading.current.verse} · KJV` : `${reference} · KJV`;
  const currentPlain = reading?.current ? plainForVerse(verses, plain, reading.current.verse) : "";
  const room = [...hereNow, ...others];

  return (
    <div>
      <div className="frost sticky top-0 z-30 -mx-5 mb-4 flex h-12 items-center justify-between border-b border-[rgba(60,60,67,0.12)] px-5">
        <Link href="/sessions" className="text-[17px] text-[#2C4A7A]">‹ Listen</Link>
        <span className="text-[15px] text-[#8E8E93]">{started ? "Live" : "Soon"}</span>
      </div>
      <div className="relative min-h-[280px] overflow-hidden rounded-[28px] bg-[#1C2C44]">
        {backdrop ? (
          <img
            src={backdrop}
            alt=""
            className="pointer-events-none absolute right-4 top-4 z-0 h-[72px] w-[72px] rounded-full object-cover object-[70%_20%] ring-1 ring-white/20"
          />
        ) : null}
        <div className="relative z-10 px-5 py-5 text-white">
      <div className="min-h-[72px] pr-[88px]">
      <p className="text-[11px] font-semibold tracking-[0.12em] text-white/80">SHARED</p>
      <h1 className="font-display mt-1 text-[32px] leading-none font-bold">{title}</h1>
      </div>
      {reading?.current ? (
        <>
          <p className="library-quote mt-4 text-[22px] leading-snug">{reading.current.text}</p>
          <PlainReading key={`${reading.loop}:${reading.current.verse}`} plain={currentPlain} note={plainNote} reference={verseLabel} tone="ink" takeaway={schedule.items.length > 1 ? "passage" : "verse"} />
          <p className="mt-2 text-[13px] text-white/80">{verseLabel}</p>
          <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/20">
            <div className="h-full bg-[#D9A441]" style={{ width: `${Math.round(reading.progress * 100)}%` }} />
          </div>
          <p className="mt-1.5 text-[12px] text-white/70">Verse {verseIndex + 1} of {schedule.items.length}</p>
        </>
      ) : (
        <div className="mt-4">
          <p className="text-[15px] text-white/85">Waiting to begin.</p>
          {canBegin ? (
            <Button className="mt-3 h-11 rounded-[12px] bg-[#2C4A7A]" onClick={() => beginReading(sessionId).then(() => setStarted(new Date().toISOString()))}>
              Begin
            </Button>
          ) : null}
        </div>
      )}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => {
            const next = !voiceOn;
            setVoiceOn(next);
            if (!next) stopSpeaking();
            else if (reading?.current) {
              spoken.current = "";
              speakLine(reading.current.text, rate, voiceUri);
              spoken.current = `${reading.loop}:${reading.current.verse}:${rate}:${voiceUri ?? ""}`;
            }
          }}
          className={`h-9 rounded-full px-4 text-[15px] font-medium ${voiceOn ? "bg-[#2C4A7A] text-white" : "bg-white text-[#1C1C1E] shadow-[0_1px_0_rgba(0,0,0,.04)]"}`}
        >
          {voiceOn ? "Voice on" : "Voice off"}
        </button>
        <button
          type="button"
          onClick={() => {
            if (calm.musicOn) calm.stop();
            else calm.play();
          }}
          className={`h-9 rounded-full px-4 text-[15px] font-medium ${calm.musicOn ? "bg-[#2C4A7A] text-white" : "bg-white text-[#1C1C1E] shadow-[0_1px_0_rgba(0,0,0,.04)]"}`}
        >
          {calm.musicOn ? "Music on" : "Music off"}
        </button>
        {voiceRates.map((item) => (
          <button key={item.id} type="button" onClick={() => { setRate(item.rate); saveVoiceRate(item.rate); spoken.current = ""; }} className={`h-9 rounded-full px-3 text-[15px] ${rate === item.rate ? "bg-[#2C4A7A] text-white" : "bg-white text-[#1C1C1E]"}`}>
            {item.label}
          </button>
        ))}
        {[15, 30, 45, 60].map((minutes) => (
          <button key={minutes} type="button" onClick={() => { setResting(false); setSleepMin(minutes); }} className={`h-9 rounded-full px-3 text-[15px] ${sleepMin === minutes ? "bg-[#2C4A7A] text-white" : "bg-white text-[#1C1C1E] shadow-[0_1px_0_rgba(0,0,0,.04)]"}`}>
            Sleep {minutes}m
          </button>
        ))}
        <button type="button" onClick={() => setSleepMin(null)} className="h-9 rounded-full bg-white px-3 text-[15px] text-[#1C1C1E] shadow-[0_1px_0_rgba(0,0,0,.04)]">
          Off
        </button>
      </div>
      <CalmPicker
        trackId={calm.trackId}
        musicOn={calm.musicOn}
        volume={calm.volume}
        onPlay={(id) => calm.play(id)}
        onVolume={calm.changeVolume}
        tone="ink"
      />
      {resting ? <p className="mt-2 text-[15px] text-white/80">The reading has rested.</p> : null}
      {sleepMin ? <p className="mt-2 text-[13px] text-white/70">Voice and music rest in {sleepMin} minutes. Nothing is lost if you leave sooner.</p> : null}
        </div>
      </div>
      {started && canBegin ? (
        <button type="button" className="mt-3 text-[13px] text-[#2C4A7A]" onClick={() => beginReading(sessionId)}>
          Listen again
        </button>
      ) : null}
      <section className="ios-card mt-5 p-3">
        <h2 className="px-1 text-[15px] font-semibold">In this room</h2>
        <ul className="mt-1">
          {room.map((person) => (
            <li key={person.userId} className="flex items-center gap-2 border-t border-[rgba(60,60,67,0.12)] py-2 first:border-t-0">
              <GentleAvatar seed={person.identity.avatarSeed} name={person.identity.name} size={28} />
              <span className="flex min-w-0 items-center gap-1.5">
                <span className="truncate text-[15px] font-medium">{person.identity.name}</span>
                {person.identity.example ? <ExampleBadge /> : null}
              </span>
              <span className="ml-auto shrink-0 text-[12px] text-[#8E8E93]">
                {person.userId === viewerId ? "you" : person.identity.far ? `${person.identity.flag} far away` : person.identity.flag}
              </span>
            </li>
          ))}
          {room.length === 0 ? <li className="py-2 text-[13px] text-[#8E8E93]">No one else yet. You can still listen.</li> : null}
        </ul>
      </section>
      <section className="ios-card mt-3 p-3">
        <h2 className="px-1 text-[15px] font-semibold">Chat</h2>
        <ul className="mt-2 grid max-h-64 gap-2 overflow-y-auto">
          {messages.length === 0 ? <li className="text-[13px] text-[#8E8E93]">The room can stay quiet.</li> : null}
          {messages.map((message) => (
            <li key={message.id}>
              <p className="text-[13px] font-semibold">{message.identity.name}</p>
              <p className="text-[15px] leading-[1.35]">{message.body}</p>
            </li>
          ))}
        </ul>
        {viewerId ? (
          <form
            className="mt-3 flex gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              void send();
            }}
          >
            <input value={draft} onChange={(event) => setDraft(event.target.value)} maxLength={500} placeholder="A short word" className="h-10 min-w-0 flex-1 rounded-[12px] bg-[#F2F2F7] px-3 text-[15px]" />
            <Button type="submit" className="h-10 rounded-[12px] bg-[#2C4A7A]">Send</Button>
          </form>
        ) : (
          <p className="mt-2 text-[13px] text-[#8E8E93]">Sign in to chat.</p>
        )}
      </section>
    </div>
  );
}
