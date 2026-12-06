import { CUE_SPANS } from "./cues";
import wordsData from "./words.json";

export const ACT4_START_SEC = 396.56;
export const ACT4_END_SEC = 491.97;
export const ACT4_DUR_SEC = ACT4_END_SEC - ACT4_START_SEC; // 95.41s
export const ACT4_DURATION = Math.round(ACT4_DUR_SEC * 30); // story frames @ 30fps

export const T4 = (absSec: number) => Math.round((absSec - ACT4_START_SEC) * 30);

const WORDS = (wordsData as { words: { word: string; start: number; end: number }[] }).words;

export const isSpeakerActive4 = (f: number, speaker: "narrator" | "maya" | "troy" | "specialist") => {
  const absSec = ACT4_START_SEC + f / 30;
  const inCue = CUE_SPANS.some((c) => c.speaker === speaker && absSec >= c.startSec && absSec <= c.endSec);
  if (!inCue) return false;
  return WORDS.some((w) => absSec >= w.start - 0.03 && absSec <= w.end + 0.04);
};

export const S4 = {
  oceansFilledA: [T4(396.56), T4(398.70)],
  oceansFilledB: [T4(398.70), T4(400.87)],
  cardStayed: [T4(400.87), T4(402.49)],
  budgetA: [T4(402.49), T4(405.10)],
  budgetB: [T4(405.10), T4(407.75)],
  troyEvapA: [T4(407.75), T4(409.75)],
  troyEvapB: [T4(409.75), T4(411.77)],
  terrariumA: [T4(411.77), T4(414.10)],
  terrariumB: [T4(414.10), T4(416.43)],
  gravityA: [T4(416.43), T4(419.00)],
  gravityB: [T4(419.00), T4(421.54)],
  ironCoreA: [T4(421.54), T4(424.10)],
  ironCoreB: [T4(424.10), T4(426.65)],
  solarDeflectA: [T4(426.65), T4(429.40)],
  solarDeflectB: [T4(429.40), T4(432.11)],
  marsIntro: [T4(432.11), T4(434.36)],
  marsBrokeA: [T4(434.36), T4(436.50)],
  marsBrokeB: [T4(436.50), T4(438.62)],
  troyBeaches: [T4(438.62), T4(441.12)],
  mayaBlew: [T4(441.12), T4(444.68)],
  marsWetA: [T4(444.68), T4(447.20)],
  marsWetB: [T4(447.20), T4(449.74)],
  marsStripA: [T4(449.74), T4(452.45)],
  marsStripB: [T4(452.45), T4(455.17)],
  marsDesert: [T4(455.17), T4(458.71)],
  earthVsMarsSplit: [T4(458.71), T4(462.51)],
  sealedBottleA: [T4(462.51), T4(464.75)],
  sealedBottleB: [T4(464.75), T4(466.94)],
  boilFreezeA: [T4(466.94), T4(470.68)],
  fallsBackA: [T4(470.68), T4(474.47)],
  mathProbA: [T4(474.47), T4(476.35)],
  mathProbB: [T4(476.35), T4(478.27)],
  sameSupplyA: [T4(478.27), T4(481.82)],
  sharedHistoryA: [T4(481.82), T4(486.54)],
  troyHoldOn: [T4(486.54), T4(488.95)],
  mayaHateThis: [T4(488.95), T4(491.97)],
} as const;
