"use client";

import { useEffect, useRef, useState } from "react";
import { CalmPlayer, calmGroups, calmTrackById, calmTracks, defaultCalmTrack } from "@/lib/calm-music";

const TRACK_KEY = "easy-yoke-calm-track";
const VOL_KEY = "easy-yoke-calm-volume";

export function useCalmBed() {
  const player = useRef<CalmPlayer | null>(null);
  const [trackId, setTrackId] = useState(defaultCalmTrack);
  const [volume, setVolume] = useState(0.45);
  const [musicOn, setMusicOn] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(TRACK_KEY);
      if (stored && calmTracks.some((track) => track.id === stored)) setTrackId(stored);
      const storedVolume = Number(window.localStorage.getItem(VOL_KEY));
      if (storedVolume >= 0 && storedVolume <= 1) setVolume(storedVolume);
    } catch {
      /* private mode */
    }
    setReady(true);
  }, []);

  function bed() {
    if (!player.current) player.current = new CalmPlayer();
    return player.current;
  }

  function remember(nextId: string, nextVolume: number) {
    try {
      window.localStorage.setItem(TRACK_KEY, nextId);
      window.localStorage.setItem(VOL_KEY, String(nextVolume));
    } catch {
      /* ignore */
    }
  }

  function play(nextId = trackId, nextVolume = volume) {
    setTrackId(nextId);
    setVolume(nextVolume);
    setMusicOn(true);
    remember(nextId, nextVolume);
    const audio = bed();
    audio.start(nextId, nextVolume);
  }

  function stop() {
    player.current?.stop();
    setMusicOn(false);
  }

  function changeVolume(next: number) {
    setVolume(next);
    remember(trackId, next);
    player.current?.setVolume(next);
  }

  return { trackId, volume, musicOn, ready, play, stop, changeVolume, track: calmTrackById(trackId) };
}

export function CalmPicker({
  trackId,
  musicOn,
  volume,
  onPlay,
  onVolume,
  tone = "paper",
}: {
  trackId: string;
  musicOn: boolean;
  volume: number;
  onPlay: (id: string) => void;
  onVolume: (value: number) => void;
  tone?: "paper" | "ink";
}) {
  const [open, setOpen] = useState(false);
  const current = calmTrackById(trackId);
  const ink = tone === "ink";
  return (
    <div className="mt-3">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className={`text-[13px] font-semibold ${ink ? "text-white" : "text-[#2C4A7A]"}`}
      >
        {open ? "Hide music" : "Choose music"}
      </button>
      <p className={`mt-1 text-[13px] ${ink ? "text-white/75" : "text-[#6C6C70]"}`}>
        {musicOn ? current.name : "Music is resting."} {current.blurb}
      </p>
      {musicOn ? (
        <label className={`mt-2 flex items-center gap-2 text-[13px] ${ink ? "text-white/75" : "text-[#6C6C70]"}`}>
          Volume
          <input aria-label="Music volume" type="range" min={0} max={1} step={0.01} value={volume} onChange={(event) => onVolume(Number(event.target.value))} className="w-28" />
        </label>
      ) : null}
      {open ? (
        <div className="mt-3 grid gap-3">
          {calmGroups.map((group) => (
            <div key={group}>
              <p className={`text-[11px] font-semibold tracking-[0.14em] ${ink ? "text-white/70" : "text-[#8A7358]"}`}>{group.toUpperCase()}</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {calmTracks.filter((track) => track.group === group).map((track) => {
                  const on = track.id === trackId && musicOn;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => onPlay(track.id)}
                      className={`rounded-full px-3 py-1.5 text-left text-[13px] ${on ? "bg-[#2C4A7A] text-white" : "bg-white text-[#1C1C1E] shadow-[0_1px_0_rgba(0,0,0,.04)]"}`}
                    >
                      {track.name}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
          <p className={`text-[12px] leading-snug ${ink ? "text-white/65" : "text-[#8E8E93]"}`}>Original tones made for Easy Yoke. They stay soft so a reading voice can sit above them.</p>
        </div>
      ) : null}
    </div>
  );
}
