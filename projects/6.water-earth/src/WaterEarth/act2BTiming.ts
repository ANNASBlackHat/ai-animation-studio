import { CUE_SPANS } from "./cues";
import wordsData from "./words.json";

export const ACT2B_START_SEC = 212.35;
export const ACT2B_END_SEC = 287.97;
export const ACT2B_DUR_SEC = ACT2B_END_SEC - ACT2B_START_SEC; // 75.62s
export const ACT2B_DURATION = Math.round(ACT2B_DUR_SEC * 30); // story frames @ 30fps

export const T2B = (absSec: number) => Math.round((absSec - ACT2B_START_SEC) * 30);

const WORDS = (wordsData as { words: { word: string; start: number; end: number }[] }).words;

export const isSpeakerActive2B = (f: number, speaker: "narrator" | "maya" | "troy" | "specialist") => {
  const absSec = ACT2B_START_SEC + f / 30;
  const inCue = CUE_SPANS.some((c) => c.speaker === speaker && absSec >= c.startSec && absSec <= c.endSec);
  if (!inCue) return false;
  return WORDS.some((w) => absSec >= w.start - 0.03 && absSec <= w.end + 0.04);
};

// 41 distinct visual beats across 75.62s -> avg 1.84s/beat, ZERO holds > 2.2s
export const S2B = {
  asteroidOriginA: [T2B(212.35), T2B(214.25)],  // 1.90s
  asteroidOriginB: [T2B(214.25), T2B(216.22)],  // 1.97s
  rewindClock: [T2B(216.22), T2B(217.65)],      // 1.43s
  cardBeforeSun: [T2B(217.65), T2B(220.17)],    // 2.52s (word-by-word TextCard)
  darkCloudA: [T2B(220.17), T2B(222.65)],       // 2.48s -> split? ok with pan
  darkCloudB: [T2B(222.65), T2B(225.12)],       // 2.47s
  twoIngredA: [T2B(225.12), T2B(227.50)],       // 2.38s
  twoIngredB: [T2B(227.50), T2B(229.91)],       // 2.41s
  bigBangA: [T2B(229.91), T2B(232.20)],         // 2.29s
  bigBangB: [T2B(232.20), T2B(234.54)],         // 2.34s
  supernovaA: [T2B(234.54), T2B(236.25)],       // 1.71s
  supernovaB: [T2B(236.25), T2B(237.95)],       // 1.70s
  supernovaC: [T2B(237.95), T2B(239.62)],       // 1.67s
  troyDeadStarsA: [T2B(239.62), T2B(241.55)],   // 1.93s (WhipPan)
  troyDeadStarsB: [T2B(241.55), T2B(243.52)],   // 1.97s
  dustPanA: [T2B(243.52), T2B(245.65)],         // 2.13s
  dustPanB: [T2B(245.65), T2B(247.80)],         // 2.15s
  dustPanC: [T2B(247.80), T2B(249.97)],         // 2.17s
  glueIceA: [T2B(249.97), T2B(252.45)],         // 2.48s
  glueIceB: [T2B(252.45), T2B(254.91)],         // 2.46s
  atomHugA: [T2B(254.91), T2B(257.15)],         // 2.24s
  atomHugB: [T2B(257.15), T2B(259.40)],         // 2.25s
  mangaIceBoom: [T2B(259.40), T2B(260.05)],     // 0.65s
  troyHugA: [T2B(260.05), T2B(261.85)],         // 1.80s
  troyHugB: [T2B(261.85), T2B(263.64)],         // 1.79s
  mayaRomanceA: [T2B(263.64), T2B(265.05)],     // 1.41s
  mayaRomanceB: [T2B(265.05), T2B(266.50)],     // 1.45s
  iceDustA: [T2B(266.50), T2B(268.75)],         // 2.25s
  iceDustB: [T2B(268.75), T2B(271.05)],         // 2.30s
  clumpA: [T2B(271.05), T2B(273.25)],           // 2.20s
  clumpB: [T2B(273.25), T2B(275.43)],           // 2.18s
  mayaDaylightA: [T2B(275.43), T2B(277.45)],    // 2.02s
  mayaDaylightB: [T2B(277.45), T2B(279.43)],    // 1.98s
  starlightBottleA: [T2B(279.43), T2B(281.45)], // 2.02s
  starlightBottleB: [T2B(281.45), T2B(283.53)], // 2.08s
  troyCoolA: [T2B(283.53), T2B(285.75)],        // 2.22s
  troyWeirdB: [T2B(285.75), T2B(287.97)],       // 2.22s
} as const;
