"use client";

import { useEffect, useRef, useState } from "react";
import { PlainReading } from "@/components/plain-words";
import { plainForVerse } from "@/lib/plain-span";
import { CalmPicker, useCalmBed } from "@/components/calm-picker";
import { chosenVoice, loadVoiceRate, loadVoiceUri, rankedVoices, saveVoiceRate, saveVoiceUri, stopSpeaking, voiceRates } from "@/lib/reading-voice";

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
  verses: { verse: number; text: string; plain?: string }[];
}) {
  const calm = useCalmBed();
  const stopMusic = useRef(calm.stop);
  stopMusic.current = calm.stop;
  const [voiceOn, setVoiceOn] = useState(false);
  const [index, setIndex] = useState(0);
  const [sleepMin, setSleepMin] = useState<number | null>(null);
  const [resting, setResting] = useState(false);
  const [rate, setRate] = useState(0.9);
  const [voiceUri, setVoiceUri] = useState<string | null>(null);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const lines = verses.length ? verses : [{ verse: 1, text, plain }];
  const line = lines[index]?.text ?? text;
  const current = lines[index];
  const currentPlain = plainForVerse(lines, plain ?? "", current?.verse ?? 1);
  const verseCite = lines.length > 1 && current
    ? `${reference.replace(/:\d.*$/, "")}:${current.verse} · KJV`
    : `${reference} · KJV`;

  useEffect(() => {
    setRate(loadVoiceRate());
    setVoiceUri(loadVoiceUri());
    const refresh = () => setVoices(rankedVoices());
    refresh();
    window.speechSynthesis?.addEventListener("voiceschanged", refresh);
    return () => window.speechSynthesis?.removeEventListener("voiceschanged", refresh);
  }, []);

  useEffect(() => {
    if (!voiceOn || resting || typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(line);
    utterance.rate = rate;
    const voice = chosenVoice(voiceUri);
    if (voice) utterance.voice = voice;
    utterance.onend = () => setIndex((current) => (current + 1) % lines.length);
    window.speechSynthesis.speak(utterance);
    return () => window.speechSynthesis.cancel();
  }, [voiceOn, resting, line, lines.length, rate, voiceUri]);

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

  const voiceName = chosenVoice(voiceUri)?.name;

  return (
    <div>
      <p className="text-[13px] font-semibold text-[#2C4A7A]">{verseCite}</p>
      <p className="mt-3 text-[20px] leading-[1.45]">{lines[index]?.text}</p>
      {currentPlain ? <PlainReading key={current?.verse ?? index} plain={currentPlain} note={plainNote} reference={verseCite} tone="ios" takeaway={lines.length > 1 ? "passage" : "verse"} /> : null}
      <p className="mt-2 text-[13px] text-[#8E8E93]">
        Line {index + 1} of {lines.length}.
        {voiceName ? ` Voice: ${voiceName}.` : " The reading uses this device’s voice."}
      </p>
      {resting ? <p className="mt-3 text-[15px] text-[#6E6E73]">The reading has rested. You can begin again whenever you like.</p> : null}
      {lines.length > 1 ? (
        <div className="mt-4 flex gap-2">
          <button type="button" onClick={() => setIndex((currentIndex) => (currentIndex - 1 + lines.length) % lines.length)} className="h-9 rounded-full bg-white px-4 text-[15px] shadow-[0_1px_0_rgba(0,0,0,.04)]">
            Earlier
          </button>
          <button type="button" onClick={() => setIndex((currentIndex) => (currentIndex + 1) % lines.length)} className="h-9 rounded-full bg-white px-4 text-[15px] shadow-[0_1px_0_rgba(0,0,0,.04)]">
            Next line
          </button>
        </div>
      ) : null}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => { setResting(false); setVoiceOn((value) => !value); if (voiceOn) stopSpeaking(); }} className={`h-9 rounded-full px-4 text-[15px] ${voiceOn ? "bg-[#2C4A7A] text-white" : "bg-white shadow-[0_1px_0_rgba(0,0,0,.04)]"}`}>
          {voiceOn ? "Voice on" : "Voice off"}
        </button>
        <button
          type="button"
          onClick={() => {
            setResting(false);
            if (calm.musicOn) calm.stop();
            else calm.play();
          }}
          className={`h-9 rounded-full px-4 text-[15px] ${calm.musicOn ? "bg-[#2C4A7A] text-white" : "bg-white shadow-[0_1px_0_rgba(0,0,0,.04)]"}`}
        >
          {calm.musicOn ? "Music on" : "Music off"}
        </button>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {voiceRates.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => { setRate(item.rate); saveVoiceRate(item.rate); }}
            className={`h-9 rounded-full px-3 text-[15px] ${rate === item.rate ? "bg-[#2C4A7A] text-white" : "bg-white shadow-[0_1px_0_rgba(0,0,0,.04)]"}`}
          >
            {item.label}
          </button>
        ))}
      </div>
      {voices.length > 1 ? (
        <label className="mt-3 block text-[13px] text-[#6C6C70]">
          Reading voice
          <select
            className="mt-1 h-10 w-full rounded-[12px] bg-[#F2F2F7] px-2 text-[15px] text-[#1C1C1E]"
            value={voiceUri ?? voices[0]?.voiceURI ?? ""}
            onChange={(event) => { setVoiceUri(event.target.value); saveVoiceUri(event.target.value); }}
          >
            {voices.slice(0, 12).map((voice) => (
              <option key={voice.voiceURI} value={voice.voiceURI}>{voice.name}</option>
            ))}
          </select>
        </label>
      ) : null}
      <CalmPicker
        trackId={calm.trackId}
        musicOn={calm.musicOn}
        volume={calm.volume}
        onPlay={(id) => { setResting(false); calm.play(id); }}
        onVolume={calm.changeVolume}
      />
      <div className="mt-4">
        <p className="text-[13px] text-[#6C6C70]">Sleep timer</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {timers.map((minutes) => (
            <button key={minutes} type="button" onClick={() => { setResting(false); setSleepMin(minutes); }} className={`h-9 rounded-full px-3 text-[15px] ${sleepMin === minutes ? "bg-[#2C4A7A] text-white" : "bg-white shadow-[0_1px_0_rgba(0,0,0,.04)]"}`}>
              {minutes} min
            </button>
          ))}
          <button type="button" onClick={() => setSleepMin(null)} className="h-9 rounded-full bg-white px-3 text-[15px] shadow-[0_1px_0_rgba(0,0,0,.04)]">
            Off
          </button>
        </div>
        {sleepMin ? <p className="mt-2 text-[13px] text-[#8E8E93]">Voice and music will rest in {sleepMin} minutes.</p> : null}
      </div>
    </div>
  );
}
