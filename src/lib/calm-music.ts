/**
 * Thirty original calm beds for Easy Yoke.
 * Synthesized in code (no downloaded recordings). The old single tone,
 * public/audio/still.wav, is folded in as "Still room".
 * License: original to this app. Use, copy, and adapt freely.
 */

export type CalmGroup = "Nature" | "Instruments" | "Night" | "Ambient";

export type CalmTrack = {
  id: string;
  name: string;
  group: CalmGroup;
  blurb: string;
};

export const calmGroups: CalmGroup[] = ["Nature", "Instruments", "Night", "Ambient"];

export const calmTracks: CalmTrack[] = [
  { id: "soft-rain", name: "Soft rain", group: "Nature", blurb: "A light rain on a roof, with a few quiet drops." },
  { id: "ocean-waves", name: "Ocean waves", group: "Nature", blurb: "Slow swells arriving and leaving the shore." },
  { id: "forest-birds", name: "Forest and birds", group: "Nature", blurb: "A green hush with distant, unhurried bird calls." },
  { id: "flowing-stream", name: "Flowing stream", group: "Nature", blurb: "Water moving over stones, steady and soft." },
  { id: "distant-thunder", name: "Distant thunder", group: "Nature", blurb: "Rain with a far-off roll of thunder, never close." },
  { id: "wind-leaves", name: "Wind in the leaves", group: "Nature", blurb: "Air moving through trees, rising and falling." },
  { id: "gentle-shore", name: "Gentle shore", group: "Nature", blurb: "Small waves and a thin line of foam." },
  { id: "soft-piano", name: "Soft piano", group: "Instruments", blurb: "Slow piano notes in a quiet room." },
  { id: "warm-pads", name: "Warm pads", group: "Instruments", blurb: "Held chords that glow and hardly move." },
  { id: "gentle-guitar", name: "Gentle guitar", group: "Instruments", blurb: "A nylon-string feel, plucked slowly." },
  { id: "soft-strings", name: "Soft strings", group: "Instruments", blurb: "A small string section breathing together." },
  { id: "harp", name: "Harp", group: "Instruments", blurb: "Sparse high notes, like a harp in a still hall." },
  { id: "music-box", name: "Music box", group: "Instruments", blurb: "A tiny metal melody, unhurried and simple." },
  { id: "calm-bells", name: "Calm bells", group: "Instruments", blurb: "Soft bells with long, fading rings." },
  { id: "wind-chimes", name: "Wind chimes", group: "Instruments", blurb: "Chimes stirred now and then by a breeze." },
  { id: "humming-bowls", name: "Humming bowls", group: "Instruments", blurb: "Two singing tones beating very slowly." },
  { id: "soft-choir", name: "Soft choir hum", group: "Instruments", blurb: "A wordless hum, low and warm. No lyrics." },
  { id: "night-crickets", name: "Night crickets", group: "Night", blurb: "Crickets in the dark, rhythmic and gentle." },
  { id: "fireplace", name: "Fireplace", group: "Night", blurb: "A low fire with a few soft crackles." },
  { id: "evening-calm", name: "Evening calm", group: "Night", blurb: "Dusk: a warm chord and faraway insects." },
  { id: "night-window", name: "Night window", group: "Night", blurb: "Rain on glass and one piano note at a time." },
  { id: "lantern-glow", name: "Lantern glow", group: "Night", blurb: "A small warm drone, like light in a lantern." },
  { id: "midnight-garden", name: "Midnight garden", group: "Night", blurb: "A bowl tone in a garden that is almost asleep." },
  { id: "quiet-loft", name: "Quiet loft", group: "Ambient", blurb: "A soft room tone with a slow, dusty pulse." },
  { id: "lofi-calm", name: "Lo-fi calm", group: "Ambient", blurb: "A very slow beat, felt more than heard." },
  { id: "slow-worship", name: "Slow worship", group: "Ambient", blurb: "Spacious chords in a worship-like hush. No words." },
  { id: "morning-light", name: "Morning light", group: "Ambient", blurb: "A brighter pad, as if the window just opened." },
  { id: "still-room", name: "Still room", group: "Ambient", blurb: "The original soft tone, held and quiet." },
  { id: "drifting-clouds", name: "Drifting clouds", group: "Ambient", blurb: "Almost still. Two notes drifting apart and back." },
  { id: "golden-hour", name: "Golden hour", group: "Ambient", blurb: "Late light: warm strings and a gentle major chord." },
];

export const defaultCalmTrack = "still-room";

export function calmTrackById(id: string | null | undefined) {
  return calmTracks.find((track) => track.id === id) ?? calmTracks.find((track) => track.id === defaultCalmTrack)!;
}

const LOOP_SECONDS = 12;
const FADE_SECONDS = 0.45;

function noise(n: number) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function addSine(buf: Float32Array, sr: number, freq: number, gain: number, lfoHz = 0, depth = 0) {
  const step = (Math.PI * 2 * freq) / sr;
  let phase = 0;
  for (let i = 0; i < buf.length; i++) {
    const wobble = depth ? 1 - depth + depth * (0.5 + 0.5 * Math.sin((Math.PI * 2 * lfoHz * i) / sr)) : 1;
    buf[i] += Math.sin(phase) * gain * wobble;
    phase += step;
    if (phase > Math.PI * 2) phase -= Math.PI * 2;
  }
}

function addTri(buf: Float32Array, sr: number, freq: number, gain: number) {
  const step = freq / sr;
  let phase = 0;
  for (let i = 0; i < buf.length; i++) {
    const tri = 2 * Math.abs(2 * (phase - Math.floor(phase + 0.5))) - 1;
    buf[i] += tri * gain;
    phase += step;
    if (phase > 1) phase -= 1;
  }
}

function addNoise(buf: Float32Array, sr: number, gain: number, color: "air" | "water" | "hiss", swellHz: number, seed: number) {
  let brown = 0;
  let low = 0;
  const lp = color === "hiss" ? 0.35 : color === "water" ? 0.08 : 0.18;
  for (let i = 0; i < buf.length; i++) {
    const white = noise(i * 0.17 + seed) * 2 - 1;
    brown = brown * (1 - lp) + white * lp;
    low = low * 0.995 + brown * 0.005;
    const body = color === "water" ? brown - low : brown;
    const swell = 0.65 + 0.35 * Math.sin((Math.PI * 2 * swellHz * i) / sr);
    buf[i] += body * gain * swell;
  }
}

function addDrips(buf: Float32Array, sr: number, every: number, gain: number, seed: number) {
  const count = Math.floor(buf.length / sr / every);
  for (let n = 0; n < count; n++) {
    const jitter = (noise(n * 3.1 + seed) - 0.5) * every * 0.6;
    const start = Math.floor((n * every + every * 0.2 + jitter) * sr);
    const freq = 900 + noise(n + seed) * 1400;
    const step = (Math.PI * 2 * freq) / sr;
    let phase = 0;
    const life = Math.floor(0.09 * sr);
    for (let i = 0; i < life && start + i < buf.length; i++) {
      buf[start + i] += Math.sin(phase) * gain * Math.exp(-i / (0.02 * sr));
      phase += step;
    }
  }
}

function addChirps(buf: Float32Array, sr: number, every: number, gain: number, seed: number) {
  const count = Math.floor(buf.length / sr / every);
  for (let n = 0; n < count; n++) {
    if (noise(n + seed) < 0.35) continue;
    const start = Math.floor((n * every + noise(n * 9 + seed) * every * 0.5) * sr);
    const base = 1400 + noise(n * 2 + seed) * 1200;
    const life = Math.floor(0.18 * sr);
    for (let i = 0; i < life && start + i < buf.length; i++) {
      const freq = base + Math.sin((i / life) * Math.PI * 4) * 180;
      const phase = (Math.PI * 2 * freq * i) / sr;
      const env = Math.sin((i / life) * Math.PI) * Math.exp(-i / (0.12 * sr));
      buf[start + i] += Math.sin(phase) * gain * env;
    }
  }
}

function addPlucks(buf: Float32Array, sr: number, freqs: number[], every: number, decay: number, gain: number, bright = false) {
  const count = Math.ceil(buf.length / sr / every) + 1;
  for (let n = 0; n < count; n++) {
    const start = Math.floor(n * every * sr);
    const freq = freqs[n % freqs.length];
    const step = (Math.PI * 2 * freq) / sr;
    let phase = 0;
    const life = Math.min(buf.length - start, Math.floor((decay + 0.2) * sr));
    for (let i = 0; i < life; i++) {
      const env = Math.exp(-i / (decay * sr));
      const tone = Math.sin(phase) + (bright ? Math.sin(phase * 2.01) * 0.35 : Math.sin(phase * 2) * 0.12);
      buf[start + i] += tone * gain * env;
      phase += step;
    }
  }
}

function addCrackle(buf: Float32Array, sr: number, gain: number, seed: number) {
  for (let i = 0; i < buf.length; i++) {
    const gate = noise(i * 0.05 + seed);
    if (gate > 0.985) {
      buf[i] += (noise(i + seed * 5) * 2 - 1) * gain;
    }
  }
}

function addCrickets(buf: Float32Array, sr: number, gain: number) {
  const rate = 4.2;
  for (let i = 0; i < buf.length; i++) {
    const t = i / sr;
    const pulse = Math.pow(0.5 + 0.5 * Math.sin(Math.PI * 2 * rate * t), 10);
    buf[i] += Math.sin(Math.PI * 2 * 4200 * t) * gain * pulse;
  }
}

function addThunder(buf: Float32Array, sr: number, gain: number) {
  const hits = [2.2, 7.4];
  for (const at of hits) {
    const start = Math.floor(at * sr);
    let brown = 0;
    const life = Math.floor(1.6 * sr);
    for (let i = 0; i < life && start + i < buf.length; i++) {
      brown = brown * 0.96 + (noise(start + i) * 2 - 1) * 0.04;
      const env = Math.sin((i / life) * Math.PI) * Math.exp(-i / (0.7 * sr));
      buf[start + i] += brown * gain * env;
    }
  }
}

function addBeat(buf: Float32Array, sr: number, bpm: number, gain: number) {
  const step = (60 / bpm) * sr;
  for (let n = 0; n < buf.length / step; n++) {
    const kickAt = Math.floor(n * step);
    let phase = 0;
    for (let i = 0; i < sr * 0.18 && kickAt + i < buf.length; i++) {
      const freq = 90 * Math.exp(-i / (0.05 * sr)) + 42;
      phase += (Math.PI * 2 * freq) / sr;
      buf[kickAt + i] += Math.sin(phase) * gain * Math.exp(-i / (0.08 * sr));
    }
    const hatAt = Math.floor(kickAt + step * 0.5);
    for (let i = 0; i < sr * 0.03 && hatAt + i < buf.length; i++) {
      buf[hatAt + i] += (noise(hatAt + i) * 2 - 1) * gain * 0.25 * Math.exp(-i / (0.008 * sr));
    }
  }
}

function mix(recipe: (buf: Float32Array, sr: number) => void, seconds: number, sampleRate: number) {
  const fade = Math.floor(FADE_SECONDS * sampleRate);
  const body = Math.floor(seconds * sampleRate);
  const raw = new Float32Array(body + fade);
  recipe(raw, sampleRate);
  const out = new Float32Array(body);
  for (let i = 0; i < fade; i++) {
    const g = i / fade;
    out[i] = raw[i] * g + raw[body + i] * (1 - g);
  }
  for (let i = fade; i < body; i++) out[i] = raw[i];
  let peak = 0;
  for (let i = 0; i < out.length; i++) peak = Math.max(peak, Math.abs(out[i]));
  const target = 0.22;
  const scale = peak > 0.0001 ? target / peak : 1;
  for (let i = 0; i < out.length; i++) out[i] *= scale;
  return out;
}

const recipes: Record<string, (buf: Float32Array, sr: number) => void> = {
  "soft-rain": (buf, sr) => {
    addNoise(buf, sr, 0.35, "hiss", 0.07, 11);
    addDrips(buf, sr, 0.55, 0.08, 4);
  },
  "ocean-waves": (buf, sr) => addNoise(buf, sr, 0.7, "water", 0.09, 21),
  "forest-birds": (buf, sr) => {
    addNoise(buf, sr, 0.18, "air", 0.05, 31);
    addChirps(buf, sr, 1.4, 0.07, 8);
  },
  "flowing-stream": (buf, sr) => {
    addNoise(buf, sr, 0.45, "water", 0.23, 41);
    addDrips(buf, sr, 0.35, 0.04, 9);
  },
  "distant-thunder": (buf, sr) => {
    addNoise(buf, sr, 0.28, "hiss", 0.08, 51);
    addThunder(buf, sr, 0.9);
  },
  "wind-leaves": (buf, sr) => addNoise(buf, sr, 0.4, "air", 0.12, 61),
  "gentle-shore": (buf, sr) => {
    addNoise(buf, sr, 0.4, "water", 0.16, 71);
    addDrips(buf, sr, 1.3, 0.03, 12);
  },
  "soft-piano": (buf, sr) => addPlucks(buf, sr, [261.63, 329.63, 392, 329.63, 293.66, 349.23], 1.6, 1.5, 0.2),
  "warm-pads": (buf, sr) => {
    addSine(buf, sr, 196, 0.08, 0.05, 0.4);
    addSine(buf, sr, 246.94, 0.06, 0.07, 0.5);
    addSine(buf, sr, 293.66, 0.05, 0.04, 0.3);
  },
  "gentle-guitar": (buf, sr) => addPlucks(buf, sr, [196, 246.94, 293.66, 220, 261.63], 1.25, 0.9, 0.16, true),
  "soft-strings": (buf, sr) => {
    addTri(buf, sr, 220, 0.05);
    addTri(buf, sr, 277.18, 0.04);
    addSine(buf, sr, 329.63, 0.04, 0.08, 0.6);
  },
  harp: (buf, sr) => addPlucks(buf, sr, [523.25, 659.25, 783.99, 587.33, 698.46], 1.35, 1.2, 0.12, true),
  "music-box": (buf, sr) => addPlucks(buf, sr, [1046.5, 1174.7, 1318.5, 1568, 1174.7, 987.77], 0.7, 0.45, 0.07, true),
  "calm-bells": (buf, sr) => addPlucks(buf, sr, [523.25, 659.25, 784, 1046], 2.4, 2.2, 0.1, true),
  "wind-chimes": (buf, sr) => addPlucks(buf, sr, [1568, 1760, 2093, 1318, 1975], 0.9, 1.1, 0.06, true),
  "humming-bowls": (buf, sr) => {
    addSine(buf, sr, 220, 0.1, 0.03, 0.15);
    addSine(buf, sr, 223.5, 0.08, 0.02, 0.1);
    addSine(buf, sr, 329.6, 0.04, 0.04, 0.2);
  },
  "soft-choir": (buf, sr) => {
    addSine(buf, sr, 196, 0.07, 0.08, 0.35);
    addSine(buf, sr, 246.9, 0.05, 0.06, 0.4);
    addSine(buf, sr, 294, 0.04, 0.07, 0.45);
    addTri(buf, sr, 392, 0.015);
  },
  "night-crickets": (buf, sr) => {
    addNoise(buf, sr, 0.08, "air", 0.04, 81);
    addCrickets(buf, sr, 0.05);
  },
  fireplace: (buf, sr) => {
    addNoise(buf, sr, 0.16, "air", 0.2, 91);
    addCrackle(buf, sr, 0.35, 3);
    addSine(buf, sr, 90, 0.03, 0.1, 0.5);
  },
  "evening-calm": (buf, sr) => {
    addSine(buf, sr, 174.6, 0.06, 0.05, 0.4);
    addSine(buf, sr, 220, 0.04, 0.04, 0.3);
    addCrickets(buf, sr, 0.02);
  },
  "night-window": (buf, sr) => {
    addNoise(buf, sr, 0.22, "hiss", 0.06, 101);
    addPlucks(buf, sr, [349.2, 440, 261.6], 3.2, 2, 0.1);
  },
  "lantern-glow": (buf, sr) => {
    addSine(buf, sr, 146.8, 0.08, 0.06, 0.5);
    addSine(buf, sr, 220, 0.04, 0.05, 0.4);
    addCrackle(buf, sr, 0.08, 6);
  },
  "midnight-garden": (buf, sr) => {
    addSine(buf, sr, 174.6, 0.07, 0.02, 0.2);
    addSine(buf, sr, 261.6, 0.03, 0.03, 0.25);
    addCrickets(buf, sr, 0.018);
  },
  "quiet-loft": (buf, sr) => {
    addNoise(buf, sr, 0.1, "air", 0.05, 111);
    addSine(buf, sr, 110, 0.04, 0.04, 0.3);
    addBeat(buf, sr, 56, 0.08);
  },
  "lofi-calm": (buf, sr) => {
    addSine(buf, sr, 174.6, 0.04, 0.08, 0.3);
    addSine(buf, sr, 220, 0.03, 0.07, 0.35);
    addBeat(buf, sr, 64, 0.12);
    addNoise(buf, sr, 0.05, "hiss", 0.03, 121);
  },
  "slow-worship": (buf, sr) => {
    addSine(buf, sr, 130.8, 0.07, 0.04, 0.45);
    addSine(buf, sr, 164.8, 0.05, 0.05, 0.4);
    addSine(buf, sr, 196, 0.05, 0.03, 0.35);
    addPlucks(buf, sr, [523.25, 659.25], 4, 2.4, 0.05, true);
  },
  "morning-light": (buf, sr) => {
    addSine(buf, sr, 261.6, 0.05, 0.06, 0.4);
    addSine(buf, sr, 329.6, 0.04, 0.05, 0.35);
    addSine(buf, sr, 392, 0.035, 0.07, 0.3);
    addChirps(buf, sr, 2.8, 0.03, 15);
  },
  "still-room": (buf, sr) => {
    addSine(buf, sr, 220, 0.08, 0.05, 0.25);
    addSine(buf, sr, 329.63, 0.03, 0.04, 0.2);
  },
  "drifting-clouds": (buf, sr) => {
    addSine(buf, sr, 174.61, 0.07, 0.03, 0.55);
    addSine(buf, sr, 185, 0.05, 0.025, 0.4);
  },
  "golden-hour": (buf, sr) => {
    addSine(buf, sr, 196, 0.06, 0.05, 0.4);
    addSine(buf, sr, 246.94, 0.045, 0.04, 0.35);
    addSine(buf, sr, 293.66, 0.04, 0.06, 0.3);
    addTri(buf, sr, 392, 0.02);
  },
};

export function renderTrack(id: string, seconds = LOOP_SECONDS, sampleRate = 22050) {
  const recipe = recipes[id] ?? recipes[defaultCalmTrack];
  return mix(recipe, seconds, sampleRate);
}

export class CalmPlayer {
  private ctx: AudioContext | null = null;
  private gain: GainNode | null = null;
  private source: AudioBufferSourceNode | null = null;
  private current: string | null = null;
  private buffers = new Map<string, AudioBuffer>();
  private volume = 0.45;

  start(trackId: string, volume = this.volume) {
    if (typeof window === "undefined") return;
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return;
    if (!this.ctx) this.ctx = new Ctor();
    void this.ctx.resume();
    this.volume = volume;
    if (!this.gain) {
      this.gain = this.ctx.createGain();
      this.gain.connect(this.ctx.destination);
    }
    this.gain.gain.setValueAtTime(Math.max(0.0001, volume) * 0.9, this.ctx.currentTime);
    if (this.current === trackId && this.source) return;
    this.stopSource(true);
    let buffer = this.buffers.get(trackId);
    if (!buffer) {
      const samples = renderTrack(trackId, LOOP_SECONDS, 22050);
      buffer = this.ctx.createBuffer(1, samples.length, 22050);
      buffer.getChannelData(0).set(samples);
      this.buffers.set(trackId, buffer);
    }
    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    source.connect(this.gain);
    source.start();
    this.source = source;
    this.current = trackId;
  }

  setVolume(volume: number) {
    this.volume = volume;
    if (!this.gain || !this.ctx) return;
    this.gain.gain.setTargetAtTime(Math.max(0.0001, volume) * 0.9, this.ctx.currentTime, 0.04);
  }

  stop() {
    this.stopSource(false);
    this.current = null;
  }

  private stopSource(immediate: boolean) {
    if (!this.source) return;
    try {
      if (immediate || !this.ctx) this.source.stop();
      else this.source.stop(this.ctx.currentTime + 0.08);
    } catch {
      /* already stopped */
    }
    this.source.disconnect();
    this.source = null;
  }
}
