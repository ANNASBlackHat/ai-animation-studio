import { CUE_SPANS, VOICE_DUR } from "./cues";
import wordsData from "./words.json";

export const FPS = 30; // story clock (rendered at 60 fps)
export const VO = 0.45; // voice starts at 0.45s
export const VOICE_LEN = VOICE_DUR; // 79.92s
export const OUTRO_PAD = 1.25;
export const DURATION = Math.round((VO + VOICE_LEN + OUTRO_PAD) * FPS); // ~2449 story frames (~81.6s)

export const T = (sec: number) => Math.round((VO + sec) * FPS);
export const W = (sec: number, lead = 1) => T(sec) - lead;

export type Win = readonly [number, number];
const w = (a: number, b: number): Win => [T(a), T(b)];

export const SC = {
  // Hook
  hookOffice: [0, T(3.15)] as Win,
  dataChart: w(3.15, 4.45),
  dataStamp: w(4.45, 5.65),
  cardA: w(5.65, 6.58),

  // Gag
  gagOts: w(6.58, 9.48),
  gagBoss: w(9.48, 11.40),
  gagStaffWait: w(11.40, 12.55),
  mangaSenior: w(12.55, 12.88),
  gagShock: w(12.88, 13.92),

  // Bukti (Project Oxygen)
  dataLab: w(13.92, 17.35),
  askRank: w(17.35, 20.05),
  rankBoard: w(20.05, 22.75),
  rankEight: w(22.75, 24.75),
  rankBuncit: w(24.75, 26.68),
  splitShock: w(26.68, 29.05),

  // Kenapa Ini Pintar
  rankTop: w(29.05, 31.72),
  goodCoach: w(31.72, 35.35),
  selfGradeX: w(35.35, 39.15),
  mirror360: w(39.15, 41.05),
  mirrorTeam: w(41.05, 42.55),

  // Twist
  bossSelfTalk: w(42.55, 44.05),
  tabletLow: w(44.05, 45.35),
  bossImprove: w(45.35, 48.78),
  cardB: w(48.78, 52.18),

  // Reveal + Callback + CTA
  splitOffices: w(52.18, 54.28),
  localOffice: w(54.28, 57.45),
  posCards: w(57.45, 60.20),
  posMerge: w(60.20, 62.55),
  uniqReveal: w(62.55, 65.78),

  rackStaff: w(65.78, 68.78),
  rackBoss: w(68.78, 70.30),
  rackBossZoom: w(70.30, 71.70),
  feedbackFlow: w(71.70, 74.18),
  silenceDrop: w(74.18, 74.70),

  promoCard: w(74.70, 77.20),
  officeCrowd: w(77.20, 79.10),
  outroCard: [T(79.10), DURATION] as Win,
};

type WordEntry = { text: string; startMs: number; endMs: number };
const WORDS: WordEntry[] = wordsData as WordEntry[];

export const isSpeaking = (f: number, speaker: "narrator" | "staff" | "boss"): boolean => {
  const voiceSec = f / FPS - VO;
  if (voiceSec < 0 || voiceSec > VOICE_LEN + 0.1) return false;
  const activeCue = CUE_SPANS.find((c) => c.speaker === speaker && voiceSec >= c.startSec - 0.03 && voiceSec <= c.endSec + 0.04);
  if (!activeCue) return false;

  const ms = voiceSec * 1000;
  const cueWords = WORDS.filter((wd) => wd.endMs >= activeCue.startSec * 1000 - 80 && wd.startMs <= activeCue.endSec * 1000 + 80);
  if (cueWords.length === 0) return true;
  return cueWords.some((wd) => ms >= wd.startMs - 30 && ms <= wd.endMs + 40);
};

export const CARD_A_WORDS: { w: string; at: number; accent?: boolean }[] = [
  { w: "Kok", at: W(5.71) },
  { w: "bisa?", at: W(5.86), accent: true },
];

export const CARD_B_LINE1: { w: string; at: number; accent?: boolean }[] = [
  { w: "Bukan", at: W(48.84) },
  { w: "bosnya", at: W(49.24) },
  { w: "yang", at: W(49.72) },
  { w: "salah.", at: W(50.04), accent: true },
];
export const CARD_B_LINE2: { w: string; at: number; accent?: boolean }[] = [
  { w: "Sistem", at: W(50.78) },
  { w: "feedback-nya.", at: W(51.08), accent: true },
];
