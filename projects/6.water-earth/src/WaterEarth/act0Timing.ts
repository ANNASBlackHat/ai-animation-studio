import { CUE_SPANS } from "./cues";
import wordsData from "./words.json";

export const ACT0_START_SEC = 0.0;
export const ACT0_END_SEC = 49.73;
export const ACT0_DUR_SEC = ACT0_END_SEC - ACT0_START_SEC; // 49.73s
export const ACT0_DURATION = Math.round(ACT0_DUR_SEC * 30); // story frames @ 30fps

export const T0 = (sec: number) => Math.round(sec * 30);

const WORDS = (wordsData as { words: { word: string; start: number; end: number }[] }).words;

/** Word-level Whisper sync for Act 0 */
export const isSpeakerActive0 = (f: number, speaker: "narrator" | "maya" | "troy" | "specialist") => {
  const sec = f / 30;
  const inCue = CUE_SPANS.some((c) => c.speaker === speaker && sec >= c.startSec && sec <= c.endSec);
  if (!inCue) return false;
  return WORDS.some((w) => sec >= w.start - 0.03 && sec <= w.end + 0.04);
};

// 34 distinct visual beats across 49.73s -> avg 1.46s/beat, ZERO holds > 1.85s
export const S0 = {
  glassWide: [T0(0.0), T0(1.15)],         // 1.15s
  glassZoom: [T0(1.15), T0(2.25)],        // 1.10s
  kitchenPour: [T0(2.25), T0(4.00)],      // 1.75s
  glassMacro: [T0(4.00), T0(5.77)],       // 1.77s
  dropSpace: [T0(5.77), T0(7.20)],        // 1.43s
  dropCompare: [T0(7.20), T0(8.55)],      // 1.35s
  olderSunCard: [T0(8.55), T0(10.39)],    // 1.84s (TextCard)
  hookWide: [T0(10.39), T0(11.85)],       // 1.46s (WhipPan in)
  hookMaya: [T0(11.85), T0(13.30)],       // 1.45s
  hookTroy: [T0(13.30), T0(15.17)],       // 1.87s
  hookAlienA: [T0(15.17), T0(16.65)],     // 1.48s
  hookAlienB: [T0(16.65), T0(18.08)],     // 1.43s
  mangaWhat: [T0(18.08), T0(18.55)],      // 0.47s (MangaSpeedlines)
  troySpitTake: [T0(18.55), T0(19.62)],   // 1.07s
  dryClock: [T0(19.62), T0(21.15)],       // 1.53s
  dryRock: [T0(21.15), T0(22.65)],        // 1.50s
  dryStamp: [T0(22.65), T0(24.09)],       // 1.44s
  noOceans: [T0(24.09), T0(25.35)],       // 1.26s
  noRivers: [T0(25.35), T0(26.60)],       // 1.25s
  noClouds: [T0(26.60), T0(27.84)],       // 1.24s
  moltenBallA: [T0(27.84), T0(29.25)],    // 1.41s
  moltenBallB: [T0(29.25), T0(30.61)],    // 1.36s
  blueEarthA: [T0(30.61), T0(32.15)],     // 1.54s
  blueEarthB: [T0(32.15), T0(33.70)],     // 1.55s
  blueEarthC: [T0(33.70), T0(35.19)],     // 1.49s
  troy71A: [T0(35.19), T0(37.05)],        // 1.86s
  troy71B: [T0(37.05), T0(38.95)],        // 1.90s
  mayaSpaceA: [T0(38.95), T0(40.15)],     // 1.20s
  mayaSpaceB: [T0(40.15), T0(41.35)],     // 1.20s
  qDrySplit: [T0(41.35), T0(43.65)],      // 2.30s -> has TornPaperDivider + mid-beat pop
  qCard: [T0(43.65), T0(46.22)],          // 2.57s -> word-by-word TextCard
  dinoTease: [T0(46.22), T0(48.00)],      // 1.78s
  bottleTease: [T0(48.00), T0(49.73)],    // 1.73s
} as const;
