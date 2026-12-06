// Dark filtered synthwave bed for "The Saturday Museum" — A-minor, low-passed, quiet, no bright timbres.
// MAIN: 100 BPM, Am-F-C-G; driving sub-pulse + dark pads + sparse minor arp + filtered noise pulse. No hard kick.
// CALM: ~80 BPM feel, Am-F; warm sparse pads + slow sub + a distant lone note. No pulse.
// All layers pass through a 1-pole low-pass (~1.9 kHz main / 1.3 kHz calm) + tanh soft-clip.
// usage: node scripts/museum-bed.mjs <mainSecs> <calmSecs>
//        writes public/museum/music/bed_main.wav and bed_calm.wav
import fs from "node:fs";

const MAIN_SECS = Number(process.argv[2] || 488);
const CALM_SECS = Number(process.argv[3] || 98);
const SR = 44100;
const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);

// A-minor-anchored progressions (midi). Roots one octave down for the sub.
const MAIN_CHORDS = [
  [57, 60, 64, 67, 71], // Am
  [53, 57, 60, 65, 69], // F
  [48, 52, 55, 60, 64], // C
  [55, 59, 62, 67, 71], // G
];
const CALM_CHORDS = [
  [57, 60, 64, 67, 71], // Am
  [53, 57, 60, 65, 69], // F
];
const MAIN_BPM = 100, CALM_BPM = 80;
const MAIN_BEAT = 60 / MAIN_BPM, CALM_BEAT = 60 / CALM_BPM;

let seed = 1234;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;

function makeBed(outPath, SECS, BPM, chords, opts) {
  const N = Math.floor(SECS * SR);
  const L = new Float32Array(N);
  const R = new Float32Array(N);
  const BEAT = 60 / BPM, BAR = BEAT * 4;
  const chordAt = (t) => chords[Math.floor(t / (BAR * 2)) % chords.length];
  const add = (i, l, r) => { if (i >= 0 && i < N) { L[i] += l; R[i] += r; } };

  // dark pad: detuned chord tones, slow attack, through the mix
  if (opts.pad) {
    for (let i = 0; i < N; i++) {
      const t = i / SR;
      const ch = chordAt(t);
      const pos = (t % (BAR * 2)) / (BAR * 2);
      const env = Math.min(1, pos * 4) * (1 - Math.max(0, pos - 0.88) * 6) * 0.5 + 0.5;
      let v = 0;
      for (const m of ch) {
        v += Math.sin(2 * Math.PI * hz(m - 12) * t) * 0.05;
        v += Math.sin(2 * Math.PI * hz(m - 12) * 1.004 * t) * 0.04; // detune
        v += Math.sin(2 * Math.PI * hz(m) * t) * 0.03;
      }
      add(i, v * env * opts.pad, v * env * opts.pad);
    }
  }
  // sub-bass pulse on each beat (sine, root - 2 oct), soft
  if (opts.sub !== false) {
    for (let b = 0; b * BEAT < SECS; b++) {
      const t0 = b * BEAT; const s0 = Math.floor(t0 * SR);
      const f = hz(chordAt(t0)[0] - 24); // root two octaves down
      for (let j = 0; j < SR * 0.5; j++) {
        const t = j / SR;
        const env = Math.exp(-t / 0.18) * (1 - Math.exp(-t / 0.003)) * (opts.sub ?? 0.22);
        add(s0 + j, Math.sin(2 * Math.PI * f * t) * env, Math.sin(2 * Math.PI * f * t) * env);
      }
    }
  }
  // sparse minor arp on off-beats (quiet, plucked), only main
  if (opts.arp) {
    const pat = [3, -1, 2, -1, 4, -1, 3, -1, 5, -1, 2, -1, 3, -1, 4, -1]; // chord-tone indices
    for (let n = 0; n * (BEAT / 2) < SECS; n++) {
      const t0 = n * (BEAT / 2); const k = pat[n % pat.length];
      if (k < 0) continue;
      const f = hz(chordAt(t0)[k] + 12);
      const s0 = Math.floor(t0 * SR);
      for (let j = 0; j < SR * 0.4; j++) {
        const t = j / SR;
        const env = Math.exp(-t / 0.14) * (1 - Math.exp(-t / 0.002));
        add(s0 + j, Math.sin(2 * Math.PI * f * t) * env * opts.arp, Math.sin(2 * Math.PI * f * t) * env * opts.arp * 0.7);
      }
    }
  }
  // filtered noise pulse (a "beat" without a hard kick) — main only, very soft
  if (opts.pulse !== false) {
    for (let n = 0; n * (BEAT / 2) < SECS; n++) {
      const s0 = Math.floor(n * (BEAT / 2) * SR);
      const vol = n % 2 ? (opts.pulse ?? 0.05) : 0.0;
      if (!vol) continue;
      let last = 0;
      for (let j = 0; j < SR * 0.05; j++) {
        const x = rnd(); const hp = x - last; last = x;
        const t = j / SR; const env = (1 - Math.exp(-t / 0.006)) * Math.exp(-t / 0.04);
        add(s0 + j, hp * env * vol, hp * env * vol * 0.8);
      }
    }
  }
  // 1-pole low-pass
  const LP = opts.lp ?? 0.14; // ~1.9k at 44.1k
  let lpL = 0, lpR = 0;
  for (let i = 0; i < N; i++) { lpL += LP * (L[i] - lpL); lpR += LP * (R[i] - lpR); L[i] = Math.tanh(lpL); R[i] = Math.tanh(lpR); }
  // normalize to 0.89 peak, fade in/out
  let peak = 0; for (let i = 0; i < N; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
  const g = 0.89 / (peak || 1);
  const buf = Buffer.alloc(44 + N * 4);
  buf.write("RIFF", 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write("WAVEfmt ", 8);
  buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34);
  buf.write("data", 36); buf.writeUInt32LE(N * 4, 40);
  for (let i = 0; i < N; i++) {
    const fo = Math.min(1, i / (SR * 1.5)) * Math.min(1, (N - i) / (SR * 2.0));
    buf.writeInt16LE(Math.round(L[i] * g * fo * 32767), 44 + i * 4);
    buf.writeInt16LE(Math.round(R[i] * g * fo * 32767), 46 + i * 4);
  }
  fs.writeFileSync(outPath, buf);
  console.log("wrote", outPath, `${SECS}s`);
}

const dir = "public/museum/music";
fs.mkdirSync(dir, { recursive: true });
makeBed(dir + "/bed_main.wav", MAIN_SECS, MAIN_BPM, MAIN_CHORDS, { pad: 0.5, sub: 0.2, arp: 0.06, pulse: 0.04, lp: 0.14 });
makeBed(dir + "/bed_calm.wav", CALM_SECS, CALM_BPM, CALM_CHORDS, { pad: 0.55, sub: 0.14, arp: 0.03, pulse: false, lp: 0.09 });
