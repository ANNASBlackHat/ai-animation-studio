import cuesData from "./cues.json";
import wordsData from "./words.json";

export const FPS = 30; // story clock (rendered at 60 fps)
export const VO = 0.6; // voice starts at 0.60s
export const VOICE_LEN = cuesData.totalVoiceSec; // 53.755s
export const OUTRO_PAD = 1.65;
export const DURATION = Math.round((VO + VOICE_LEN + OUTRO_PAD) * FPS); // ~1680 story frames (56.0s)

export const T = (sec: number) => Math.round((VO + sec) * FPS);
export const W = (sec: number, lead = 1) => T(sec) - lead;

export type Win = readonly [number, number];
const w = (a: number, b: number): Win => [T(a), T(b)];

export const SC = {
  introBox: [0, T(1.85)] as Win,
  fortyNodes: w(1.85, 3.05),
  rocket: w(3.05, 4.55),
  flatBill: w(4.55, 6.55),
  cardA: w(6.55, 7.88),
  hookMaya: w(7.88, 10.88),
  hookFounder: w(10.88, 13.62),
  oneKitchen: w(13.62, 16.02),
  twelveKitchens: w(16.02, 19.35),
  burgerBun: w(19.35, 20.78),
  trafficHop: w(20.78, 22.48),
  botCalling: w(22.48, 25.85),
  mayaCheckout: w(25.85, 28.08),
  botRetry: w(28.08, 29.18),
  mangaTimeout: w(29.18, 29.43),
  crackedScreen: w(29.43, 30.30),
  cardB: w(30.30, 33.15),
  primeStage: w(33.15, 36.12),
  splitFounder: w(36.12, 38.52),
  splitMaya: w(38.52, 41.72),
  primeSnap: w(41.72, 43.15),
  closeKitchens: w(43.15, 45.82),
  oneBox: w(45.82, 47.82),
  otsDoor: w(47.82, 50.18),
  silenceDrop: w(50.18, 50.74),
  finalePayoff: w(50.74, 53.75),
  outro: [T(53.75), DURATION] as Win,
};

type CueEntry = (typeof cuesData.cues)[number];
type WordEntry = { text: string; startMs: number; endMs: number };

const CUES: CueEntry[] = cuesData.cues;
const WORDS: WordEntry[] = wordsData as WordEntry[];

/** Returns true when `speaker` is actively articulating a word (pauses close mouths cleanly!). */
export const isSpeaking = (f: number, speaker: "narrator" | "founder" | "maya" | "bot"): boolean => {
  const voiceSec = f / FPS - VO;
  if (voiceSec < 0 || voiceSec > VOICE_LEN + 0.1) return false;
  const activeCue = CUES.find((c) => c.speaker === speaker && voiceSec >= c.startSec - 0.03 && voiceSec <= c.endSec + 0.04);
  if (!activeCue) return false;

  // Check word-level interval inside this cue so mid-cue pauses close the mouth
  const ms = voiceSec * 1000;
  const cueWords = WORDS.filter((wd) => wd.endMs >= activeCue.startSec * 1000 - 80 && wd.startMs <= activeCue.endSec * 1000 + 80);
  if (cueWords.length === 0) return true;
  return cueWords.some((wd) => ms >= wd.startMs - 30 && ms <= wd.endMs + 40);
};

/** Exact word timestamps for TextCard A ("How did this happen?") */
export const CARD_A_WORDS: { w: string; at: number; accent?: boolean }[] = [
  { w: "How", at: W(6.76) },
  { w: "did", at: W(6.95) },
  { w: "this", at: W(7.13) },
  { w: "happen?", at: W(7.35), accent: true },
];

/** Exact word timestamps for TextCard B ("Every hop adds latency, and another bill.") */
export const CARD_B_WORDS: { w: string; at: number; accent?: boolean }[] = [
  { w: "Every", at: W(30.52) },
  { w: "hop", at: W(30.91) },
  { w: "adds", at: W(31.14) },
  { w: "latency,", at: W(31.45) },
  { w: "and", at: W(32.12) },
  { w: "another", at: W(32.23) },
  { w: "bill.", at: W(32.77), accent: true },
];
