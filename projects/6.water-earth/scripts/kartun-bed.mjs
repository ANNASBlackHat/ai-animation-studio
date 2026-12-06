// Light, curious explainer bed: marimba plucks + pizzicato bass + soft shaker. 96 BPM, Dm-Bb-F-C.
// usage: node scripts/kartun-bed.mjs <out.wav> <seconds>
import fs from "fs";

const out = process.argv[2];
const SECS = Number(process.argv[3] || 68);
const SR = 44100;
const N = Math.floor(SECS * SR);
const L = new Float32Array(N);
const R = new Float32Array(N);
const BEAT = 60 / 96;
const BAR = BEAT * 4;
const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
// chord tones (midi)
const chords = [
  [50, 57, 62, 65, 69], // Dm
  [46, 53, 58, 62, 65], // Bb
  [41, 53, 57, 60, 65], // F
  [48, 55, 60, 64, 67], // C
];
const chordAt = (t) => chords[Math.floor(t / BAR) % 4];
let seed = 99;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;
const add = (i, l, r) => {
  if (i >= 0 && i < N) {
    L[i] += l;
    R[i] += r;
  }
};
const marimba = (t0, f, vol, pan) => {
  const s0 = Math.floor(t0 * SR);
  for (let j = 0; j < SR * 0.6; j++) {
    const t = j / SR;
    const env = Math.exp(-t / 0.18) * (1 - Math.exp(-t / 0.002));
    const v = (Math.sin(2 * Math.PI * f * t) + 0.35 * Math.sin(2 * Math.PI * f * 4 * t) * Math.exp(-t / 0.03)) * env * vol;
    add(s0 + j, v * (1 - pan), v * pan);
  }
};
// melody pattern over 8th notes (index into chord tones, -1 = rest)
const pat = [2, -1, 3, 4, -1, 3, 2, -1, 3, -1, 4, 3, 2, -1, 1, -1];
for (let n = 0; n * (BEAT / 2) < SECS; n++) {
  const t0 = n * (BEAT / 2);
  const ch = chordAt(t0);
  const k = pat[n % pat.length];
  if (k >= 0) marimba(t0, hz(ch[k] + 12), n % 4 === 0 ? 0.16 : 0.11, n % 2 ? 0.65 : 0.35);
}
// pizzicato bass on beats 1 and 3 (+ pickup)
for (let b = 0; b * BEAT < SECS; b++) {
  const t0 = b * BEAT;
  const beatInBar = b % 4;
  if (beatInBar === 1 || beatInBar === 3) continue;
  const ch = chordAt(t0);
  const f = hz(ch[0] - 12 + (beatInBar === 2 ? 7 : 0));
  const s0 = Math.floor(t0 * SR);
  for (let j = 0; j < SR * 0.45; j++) {
    const t = j / SR;
    const env = Math.exp(-t / 0.16) * (1 - Math.exp(-t / 0.004));
    const w = 2 * Math.PI * f * t;
    const v = (Math.sin(w) + 0.3 * Math.sin(2 * w) + 0.12 * Math.sin(3 * w)) * env * 0.22;
    add(s0 + j, v, v);
  }
}
// soft shaker on 8ths
for (let n = 0; n * (BEAT / 2) < SECS; n++) {
  const s0 = Math.floor(n * (BEAT / 2) * SR);
  const vol = n % 2 ? 0.05 : 0.025;
  let last = 0;
  for (let j = 0; j < SR * 0.07; j++) {
    const x = rnd();
    const hp = x - last;
    last = x;
    const t = j / SR;
    const env = (1 - Math.exp(-t / 0.008)) * Math.exp(-t / 0.03);
    add(s0 + j, hp * env * vol, hp * env * vol * 0.8);
  }
}
// warm pad
for (let i = 0; i < N; i++) {
  const t = i / SR;
  const ch = chordAt(t);
  const pos = (t % BAR) / BAR;
  const env = Math.min(1, pos * 6) * (1 - Math.max(0, pos - 0.9) * 5);
  let v = 0;
  for (const m of ch.slice(1, 4)) v += Math.sin(2 * Math.PI * hz(m) * t) * 0.018 + Math.sin(2 * Math.PI * hz(m) * 1.003 * t) * 0.012;
  add(i, v * env, v * env);
}
let peak = 0;
for (let i = 0; i < N; i++) {
  L[i] = Math.tanh(L[i]);
  R[i] = Math.tanh(R[i]);
  peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
}
const g = 0.89 / peak;
const buf = Buffer.alloc(44 + N * 4);
buf.write("RIFF", 0);
buf.writeUInt32LE(36 + N * 4, 4);
buf.write("WAVEfmt ", 8);
buf.writeUInt32LE(16, 16);
buf.writeUInt16LE(1, 20);
buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24);
buf.writeUInt32LE(SR * 4, 28);
buf.writeUInt16LE(4, 32);
buf.writeUInt16LE(16, 34);
buf.write("data", 36);
buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) {
  const fo = Math.min(1, (N - i) / (SR * 1.5));
  buf.writeInt16LE(Math.round(L[i] * g * fo * 32767), 44 + i * 4);
  buf.writeInt16LE(Math.round(R[i] * g * fo * 32767), 46 + i * 4);
}
fs.writeFileSync(out, buf);
console.log("wrote", out);
