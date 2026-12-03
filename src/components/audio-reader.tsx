"use client";

import { useEffect, useRef, useState } from "react";
import { PlainWords } from "@/components/plain-words";

const timers = [15, 30, 45, 60];

export function AudioReader({
  reference,
  text,
  plain,
  plainNote,
  verses,
}: {
  reference: string;
  text: string;
  plain?: string;
  plainNote?: string | null;
  verses: { verse: number; text: string }[];
}) {
  const [voiceOn, setVoiceOn] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [volume, setVolume] = useState(0.35);
  const [index, setIndex] = useState(0);
  const [sleepMin, setSleepMin] = useState<number | null>(null);
  const [resting, setResting] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lines = verses.length ? verses : [{ verse: 1, text }];
  const line = lines[index]?.text ?? text;

  useEffect(() => {
    if (!voiceOn || resting || typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(line);
    utterance.rate = 0.88;
    utterance.onend = () => setIndex((current) => (current + 1) % lines.length);
    window.speechSynthesis.speak(utterance);
    return () => window.speechSynthesis.cancel();
  }, [voiceOn, resting, line, lines.length]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    if (musicOn && !resting) void audio.play().catch(() => setMusicOn(false));
    else audio.pause();
  }, [musicOn, volume, resting]);

  useEffect(() => {
    if (!sleepMin) return;
    const id = window.setTimeout(() => {
      window.speechSynthesis?.cancel();
      audioRef.current?.pause();
      setVoiceOn(false);
      setMusicOn(false);
      setResting(true);
      setSleepMin(null);
    }, sleepMin * 60 * 1000);
    return () => window.clearTimeout(id);
  }, [sleepMin]);

  return (
    <div>
      <p className="text-[13px] font-semibold text-[#007AFF]">{reference}</p>
      <p className="mt-3 text-[20px] leading-[1.45]">{lines[index]?.text}</p>
      {plain ? <PlainWords plain={plain} note={plainNote} reference={reference} tone="ios" /> : null}
      <p className="mt-2 text-[13px] text-[#8E8E93]">Line {index + 1} of {lines.length}. The reading uses your browser’s voice.</p>
      {resting ? <p className="mt-3 text-[15px] text-[#6E6E73]">The reading has rested. You can begin again whenever you like.</p> : null}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => { setResting(false); setVoiceOn((value) => !value); }} className={`h-9 rounded-full px-4 text-[15px] ${voiceOn ? "bg-[#007AFF] text-white" : "bg-white shadow-[0_1px_0_rgba(0,0,0,.04)]"}`}>
          {voiceOn ? "Voice on" : "Voice off"}
        </button>
        <button type="button" onClick={() => { setResting(false); setMusicOn((value) => !value); }} className={`h-9 rounded-full px-4 text-[15px] ${musicOn ? "bg-[#007AFF] text-white" : "bg-white shadow-[0_1px_0_rgba(0,0,0,.04)]"}`}>
          {musicOn ? "Music on" : "Music off"}
        </button>
        {musicOn ? (
          <input aria-label="Music volume" type="range" min={0} max={1} step={0.01} value={volume} onChange={(event) => setVolume(Number(event.target.value))} className="w-24" />
        ) : null}
      </div>
      <div className="mt-4">
        <p className="text-[13px] text-[#6C6C70]">Sleep timer</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {timers.map((minutes) => (
            <button key={minutes} type="button" onClick={() => { setResting(false); setSleepMin(minutes); }} className={`h-9 rounded-full px-3 text-[15px] ${sleepMin === minutes ? "bg-[#007AFF] text-white" : "bg-white shadow-[0_1px_0_rgba(0,0,0,.04)]"}`}>
              {minutes} min
            </button>
          ))}
          <button type="button" onClick={() => setSleepMin(null)} className="h-9 rounded-full bg-white px-3 text-[15px] shadow-[0_1px_0_rgba(0,0,0,.04)]">
            Off
          </button>
        </div>
        {sleepMin ? <p className="mt-2 text-[13px] text-[#8E8E93]">Voice and music will rest in {sleepMin} minutes.</p> : null}
      </div>
      <audio ref={audioRef} src="/audio/still.wav" loop preload="none" />
    </div>
  );
}
