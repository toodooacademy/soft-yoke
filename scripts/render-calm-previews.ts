import { mkdirSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { calmTracks, renderTrack } from "../src/lib/calm-music";

const outDir = process.argv[2] ?? "/opt/cursor/artifacts/calm-previews";
const seconds = 24;
const sampleRate = 22050;
mkdirSync(outDir, { recursive: true });

function wavBytes(samples: Float32Array, rate: number) {
  const pcm = Buffer.alloc(samples.length * 2);
  for (let i = 0; i < samples.length; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    pcm.writeInt16LE(Math.round(clamped * 32767), i * 2);
  }
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(rate, 24);
  header.writeUInt32LE(rate * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write("data", 36);
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}

for (const track of calmTracks) {
  const samples = renderTrack(track.id, seconds, sampleRate);
  const wav = path.join(outDir, `${track.id}.wav`);
  const ogg = path.join(outDir, `${track.id}.ogg`);
  writeFileSync(wav, wavBytes(samples, sampleRate));
  const encoded = spawnSync("ffmpeg", ["-y", "-i", wav, "-c:a", "libvorbis", "-q:a", "2", ogg], { stdio: "inherit" });
  if (encoded.status !== 0) {
    throw new Error(`ffmpeg failed for ${track.id}`);
  }
  console.log(track.name, ogg);
}

console.log(`Rendered ${calmTracks.length} previews to ${outDir}`);
