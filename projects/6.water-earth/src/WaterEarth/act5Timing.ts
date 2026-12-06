import { CUE_SPANS } from "./cues";
import wordsData from "./words.json";

export const ACT5_START_SEC = 491.97;
export const ACT5_END_SEC = 589.29;
export const ACT5_DUR_SEC = ACT5_END_SEC - ACT5_START_SEC; // 97.32s
export const ACT5_DURATION = Math.round(ACT5_DUR_SEC * 30); // story frames @ 30fps

export const T5 = (absSec: number) => Math.round((absSec - ACT5_START_SEC) * 30);

const WORDS = (wordsData as { words: { word: string; start: number; end: number }[] }).words;

export const isSpeakerActive5 = (f: number, speaker: "narrator" | "maya" | "troy" | "specialist") => {
  const absSec = ACT5_START_SEC + f / 30;
  const inCue = CUE_SPANS.some((c) => c.speaker === speaker && absSec >= c.startSec && absSec <= c.endSec);
  if (!inCue) return false;
  return WORDS.some((w) => absSec >= w.start - 0.03 && absSec <= w.end + 0.04);
};

export const S5 = {
  followMolA: [T5(491.97), T5(494.20)],
  followMolB: [T5(494.20), T5(496.48)],
  molNameA: [T5(496.48), T5(500.51)],
  swampRainA: [T5(500.51), T5(505.27)],
  trexGulpA: [T5(505.27), T5(507.70)],
  trexGulpB: [T5(507.70), T5(510.18)],
  trexExcuse: [T5(510.18), T5(513.49)],
  troyOhNo: [T5(513.49), T5(516.93)],
  mayaSayingIt: [T5(516.93), T5(519.35)],
  dinoEvapA: [T5(519.35), T5(525.14)],
  iceAgeClock: [T5(525.14), T5(529.06)],
  iceRiver: [T5(529.06), T5(532.25)],
  neanderthalA: [T5(532.25), T5(534.35)],
  neanderthalB: [T5(534.35), T5(536.42)],
  ancientSea: [T5(536.42), T5(541.68)],
  medievalWell: [T5(541.68), T5(546.51)],
  treatmentPlant: [T5(546.51), T5(551.30)],
  loopForever: [T5(551.30), T5(555.75)],
  mayaRecycled: [T5(555.75), T5(560.02)],
  troyWaitSo: [T5(560.02), T5(562.86)],
  mayaPee: [T5(562.86), T5(565.66)],
  mangaEw: [T5(565.66), T5(566.30)],
  troyEw: [T5(566.30), T5(568.82)],
  mayaCheers: [T5(568.82), T5(572.14)],
  troyStop: [T5(572.14), T5(574.09)],
  billionsGlass: [T5(574.09), T5(579.72)],
  sipHistory: [T5(579.72), T5(585.57)],
  troyRuined: [T5(585.57), T5(589.29)],
} as const;
