import { CUE_SPANS, VOICE_DUR } from "./cues";
import wordsData from "./words.json";

export const FPS = 30; // story clock (rendered at 60 fps)
export const VO = 0.45; // voice starts at 0.45s
export const VOICE_LEN = VOICE_DUR; // 74.82s
export const OUTRO_PAD = 1.25;
export const DURATION = Math.round((VO + VOICE_LEN + OUTRO_PAD) * FPS); // ~2296 story frames (~76.5s)

export const T = (sec: number) => Math.round((VO + sec) * FPS);
export const W = (sec: number, lead = 1) => T(sec) - lead;

export type Win = readonly [number, number];
const w = (a: number, b: number): Win => [T(a), T(b)];

export const SC = {
  cupCollect: [0, T(2.15)] as Win,
  cupTicker: w(2.15, 3.85),
  zeroStamp: w(3.85, 5.45),
  cardA: w(5.45, 6.45),

  gagOts: w(6.45, 8.45),
  gagBoss: w(8.45, 10.15),
  gagCustomerWait: w(10.15, 11.15),
  mangaMinjemin: w(11.15, 11.45),
  gagShock: w(11.45, 12.30),

  flatTopup: w(12.30, 13.85),
  flatLoan: w(13.85, 15.68),
  askHowBig: w(15.68, 17.10),
  vaultStage: w(17.10, 20.10),
  splitShock: w(20.10, 21.55),
  splitZoom: w(21.55, 23.02),
  boardTriliun: w(23.02, 24.80),
  boardZero: w(24.80, 26.80),

  unusedCards: w(26.80, 29.80),
  burnProfit: w(29.80, 32.85),
  coffeeBait: w(32.85, 35.02),
  cupTransform: w(35.02, 36.70),
  phoneBank: w(36.70, 38.65),

  streetWalk: w(38.65, 40.45),
  streetTurn: w(40.45, 42.22),
  returnCounter: w(42.22, 44.90),
  cardB: w(44.90, 47.95),

  splitCafes: w(47.95, 50.40),
  localCafe: w(50.40, 53.40),
  posCards: w(53.40, 55.30),
  posMerge: w(55.30, 56.75),
  posReceipt: w(56.75, 58.10),
  uniqReveal: w(58.10, 62.38),

  rackCustomer: w(62.38, 64.40),
  rackBoss: w(64.40, 65.75),
  rackBossZoom: w(65.75, 67.05),
  bonusTablet: w(67.05, 68.35),
  bonusPhone: w(68.35, 69.58),
  silenceDrop: w(69.58, 70.10),

  promoCard: w(70.10, 72.25),
  cafeCrowd: w(72.25, 73.95),
  outroCard: [T(73.95), DURATION] as Win,
};

type WordEntry = { text: string; startMs: number; endMs: number };
const WORDS: WordEntry[] = wordsData as WordEntry[];

/** Returns true when `speaker` is actively articulating a word (pauses close mouths cleanly!). */
export const isSpeaking = (f: number, speaker: "narrator" | "customer" | "boss"): boolean => {
  const voiceSec = f / FPS - VO;
  if (voiceSec < 0 || voiceSec > VOICE_LEN + 0.1) return false;
  const activeCue = CUE_SPANS.find((c) => c.speaker === speaker && voiceSec >= c.startSec - 0.03 && voiceSec <= c.endSec + 0.04);
  if (!activeCue) return false;

  const ms = voiceSec * 1000;
  const cueWords = WORDS.filter((wd) => wd.endMs >= activeCue.startSec * 1000 - 80 && wd.startMs <= activeCue.endSec * 1000 + 80);
  if (cueWords.length === 0) return true;
  return cueWords.some((wd) => ms >= wd.startMs - 30 && ms <= wd.endMs + 40);
};

/** Exact word timestamps for TextCard A ("Kok bisa?") */
export const CARD_A_WORDS: { w: string; at: number; accent?: boolean }[] = [
  { w: "Kok", at: W(5.55) },
  { w: "bisa?", at: W(5.86), accent: true },
];

/** Exact word timestamps for TextCard B ("Itu bukan kebetulan." / "Itu desain.") */
export const CARD_B_LINE1: { w: string; at: number; accent?: boolean }[] = [
  { w: "Itu", at: W(44.96) },
  { w: "bukan", at: W(45.15) },
  { w: "kebetulan.", at: W(45.60), accent: true },
];
export const CARD_B_LINE2: { w: string; at: number; accent?: boolean }[] = [
  { w: "Itu", at: W(46.73) },
  { w: "desain.", at: W(47.00), accent: true },
];
