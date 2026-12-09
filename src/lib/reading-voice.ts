/**
 * Browser speech, preferring the most natural voice the device offers.
 * LibriVox has public-domain KJV readings, but a single book is tens of
 * megabytes and a hotlink is not reliable for this demo, so the reading
 * stays on the device.
 */

export const voiceRates = [
  { id: "slower", rate: 0.8, label: "Slower" },
  { id: "easy", rate: 0.9, label: "Easy" },
  { id: "steady", rate: 1, label: "Steady" },
] as const;

const RATE_KEY = "easy-yoke-voice-rate";
const VOICE_KEY = "easy-yoke-voice-uri";

export function loadVoiceRate() {
  try {
    const stored = Number(window.localStorage.getItem(RATE_KEY));
    if (voiceRates.some((item) => item.rate === stored)) return stored;
  } catch {
    /* private mode */
  }
  return 0.9;
}

export function saveVoiceRate(rate: number) {
  try {
    window.localStorage.setItem(RATE_KEY, String(rate));
  } catch {
    /* ignore */
  }
}

export function loadVoiceUri() {
  try {
    return window.localStorage.getItem(VOICE_KEY);
  } catch {
    return null;
  }
}

export function saveVoiceUri(uri: string) {
  try {
    window.localStorage.setItem(VOICE_KEY, uri);
  } catch {
    /* ignore */
  }
}

export function voiceScore(voice: SpeechSynthesisVoice) {
  const name = voice.name.toLowerCase();
  const lang = voice.lang.toLowerCase();
  let score = 0;
  if (voice.localService) score += 2;
  if (lang.startsWith("en")) score += 4;
  if (/natural|premium|enhanced|neural|samantha|daniel|karen|moira|serena|aria|jenny|guy|libby/.test(name)) score += 10;
  if (/google/.test(name) && lang.startsWith("en")) score += 6;
  if (/compact|espeak|zarvox|albert|bad news|bells|boing|whisper|trinoids|superstar|pipe/.test(name)) score -= 8;
  return score;
}

export function rankedVoices() {
  if (typeof window === "undefined" || !window.speechSynthesis) return [];
  return [...window.speechSynthesis.getVoices()].sort((a, b) => voiceScore(b) - voiceScore(a) || a.name.localeCompare(b.name));
}

export function chosenVoice(uri: string | null) {
  const voices = rankedVoices();
  if (!voices.length) return null;
  return voices.find((voice) => voice.voiceURI === uri) ?? voices[0];
}

export function speakLine(text: string, rate: number, uri: string | null) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = rate;
  const voice = chosenVoice(uri);
  if (voice) utterance.voice = voice;
  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking() {
  if (typeof window === "undefined") return;
  window.speechSynthesis?.cancel();
}
