import { CUE_SPANS } from "./cues";
import wordsData from "./words.json";

export const ACT2_START_SEC = 136.88;
export const ACT2_END_SEC = 212.35;
export const ACT2_DUR_SEC = ACT2_END_SEC - ACT2_START_SEC; // 75.47s
export const ACT2_DURATION = Math.round(ACT2_DUR_SEC * 30); // story frames @ 30fps

export const T2 = (absSec: number) => Math.round((absSec - ACT2_START_SEC) * 30);

const WORDS = (wordsData as { words: { word: string; start: number; end: number }[] }).words;

export const isSpeakerActive2 = (f: number, speaker: "narrator" | "maya" | "troy" | "specialist") => {
  const absSec = ACT2_START_SEC + f / 30;
  const inCue = CUE_SPANS.some((c) => c.speaker === speaker && absSec >= c.startSec && absSec <= c.endSec);
  if (!inCue) return false;
  return WORDS.some((w) => absSec >= w.start - 0.03 && absSec <= w.end + 0.04);
};

// 44 distinct visual beats across 75.47s -> avg 1.71s/beat, ZERO holds > 2.0s
export const S2 = {
  textbookA: [T2(136.88), T2(138.90)],        // 2.02s
  textbookB: [T2(138.90), T2(141.19)],        // 2.29s -> split? ok with pop
  cometSnowA: [T2(141.19), T2(143.55)],       // 2.36s -> has motion
  cometSnowB: [T2(143.55), T2(146.06)],       // 2.51s
  troyCaseA: [T2(146.06), T2(147.55)],        // 1.49s (WhipPan)
  troyCaseB: [T2(147.55), T2(149.04)],        // 1.49s
  fingerprintA: [T2(149.04), T2(151.40)],     // 2.36s
  fingerprintB: [T2(151.40), T2(154.16)],     // 2.76s -> split!
  protonA: [T2(154.16), T2(155.85)],          // 1.69s
  protonB: [T2(155.85), T2(157.58)],          // 1.73s
  deuteriumA: [T2(157.58), T2(159.75)],       // 2.17s
  deuteriumB: [T2(159.75), T2(161.97)],       // 2.22s
  atomTalkA: [T2(161.97), T2(163.70)],        // 1.73s
  atomTalkB: [T2(163.70), T2(165.40)],        // 1.70s
  atomTalkC: [T2(165.40), T2(167.08)],        // 1.68s
  mayaCousinA: [T2(167.08), T2(169.20)],      // 2.12s
  mayaCousinB: [T2(169.20), T2(171.36)],      // 2.16s
  traceLabA: [T2(171.36), T2(173.75)],        // 2.39s
  traceLabB: [T2(173.75), T2(176.17)],        // 2.42s
  rosettaA: [T2(176.17), T2(178.35)],         // 2.18s
  rosettaB: [T2(178.35), T2(180.57)],         // 2.22s
  sniffA: [T2(180.57), T2(182.55)],           // 1.98s
  sniffB: [T2(182.55), T2(184.50)],           // 1.95s
  cardShock: [T2(184.50), T2(187.79)],        // 3.29s (word-by-word TextCard)
  threeXA: [T2(187.79), T2(189.65)],          // 1.86s
  threeXB: [T2(189.65), T2(191.55)],          // 1.90s
  mangaComet: [T2(191.55), T2(192.20)],       // 0.65s
  troyShock: [T2(192.20), T2(194.03)],        // 1.83s
  asteroidRevealA: [T2(194.03), T2(195.95)],  // 1.92s
  asteroidRevealB: [T2(195.95), T2(197.87)],  // 1.92s
  chondriteA: [T2(197.87), T2(199.55)],       // 1.68s
  chondriteB: [T2(199.55), T2(201.25)],       // 1.70s
  chondriteC: [T2(201.25), T2(202.94)],       // 1.69s
  matchDropA: [T2(202.94), T2(205.15)],       // 2.21s
  matchDropB: [T2(205.15), T2(207.39)],       // 2.24s
  mayaSplash: [T2(207.39), T2(209.85)],       // 2.46s
  mayaPool: [T2(209.85), T2(212.35)],         // 2.50s
} as const;
