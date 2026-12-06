import { CUE_SPANS } from "./cues";
import wordsData from "./words.json";

export const ACT6_START_SEC = 589.29;
export const ACT6_END_SEC = 683.20;
export const ACT6_DUR_SEC = ACT6_END_SEC - ACT6_START_SEC; // 93.91s
export const ACT6_DURATION = Math.round(ACT6_DUR_SEC * 30); // story frames @ 30fps

export const T6 = (absSec: number) => Math.round((absSec - ACT6_START_SEC) * 30);

const WORDS = (wordsData as { words: { word: string; start: number; end: number }[] }).words;

export const isSpeakerActive6 = (f: number, speaker: "narrator" | "maya" | "troy" | "specialist") => {
  const absSec = ACT6_START_SEC + f / 30;
  const inCue = CUE_SPANS.some((c) => c.speaker === speaker && absSec >= c.startSec && absSec <= c.endSec);
  if (!inCue) return false;
  return WORDS.some((w) => absSec >= w.start - 0.03 && absSec <= w.end + 0.04);
};

export const S6 = {
  goodNews: [T6(589.29), T6(593.71)],
  natureFilter: [T6(593.71), T6(597.21)],
  evapClean: [T6(597.21), T6(601.22)],
  pureClouds: [T6(601.22), T6(606.62)],
  sandFilter: [T6(606.62), T6(612.13)],
  scrubClean: [T6(612.13), T6(616.55)],
  distilled: [T6(616.55), T6(621.06)],
  spotlessBottle: [T6(621.06), T6(624.61)],
  mayaPromise: [T6(624.61), T6(627.75)],
  troyScarred: [T6(627.75), T6(631.35)],
  mayaTeam: [T6(631.35), T6(636.72)],
  troyWorst: [T6(636.72), T6(638.86)],
  lookDiff: [T6(638.86), T6(641.23)],
  timeCapsule: [T6(641.23), T6(645.56)],
  recapH: [T6(645.56), T6(647.90)],
  recapO: [T6(647.90), T6(651.31)],
  recapShield: [T6(651.31), T6(656.13)],
  borrowedSplit: [T6(656.13), T6(659.44)],
  cbWhere: [T6(659.44), T6(662.38)],
  cbHere: [T6(662.38), T6(664.28)],
  cbAlien: [T6(664.28), T6(667.22)],
  cbBadass: [T6(667.22), T6(671.05)],
  yaNovel: [T6(671.05), T6(674.93)],
  troyFilter: [T6(674.93), T6(678.07)],
  outroCard: [T6(678.07), T6(683.20)],
} as const;
