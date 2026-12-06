import { CUE_SPANS } from "./cues";
import wordsData from "./words.json";

export const ACT3_START_SEC = 287.97;
export const ACT3_END_SEC = 396.56;
export const ACT3_DUR_SEC = ACT3_END_SEC - ACT3_START_SEC; // 108.53s
export const ACT3_DURATION = Math.round(ACT3_DUR_SEC * 30); // story frames @ 30fps

export const T3 = (absSec: number) => Math.round((absSec - ACT3_START_SEC) * 30);

const WORDS = (wordsData as { words: { word: string; start: number; end: number }[] }).words;

export const isSpeakerActive3 = (f: number, speaker: "narrator" | "maya" | "troy" | "specialist") => {
  const absSec = ACT3_START_SEC + f / 30;
  const inCue = CUE_SPANS.some((c) => c.speaker === speaker && absSec >= c.startSec && absSec <= c.endSec);
  if (!inCue) return false;
  return WORDS.some((w) => absSec >= w.start - 0.03 && absSec <= w.end + 0.04);
};

export const S3 = {
  twistA: [T3(287.97), T3(290.80)],
  mangaTwist: [T3(290.80), T3(291.50)],
  twistB: [T3(291.50), T3(292.78)],
  hideA: [T3(292.78), T3(295.15)],
  hideB: [T3(295.15), T3(297.58)],
  troyPoolA: [T3(297.58), T3(299.55)],
  troyPoolB: [T3(299.55), T3(301.58)],
  deepA: [T3(301.58), T3(303.90)],
  deepB: [T3(303.90), T3(306.22)],
  brazilA: [T3(306.22), T3(308.75)],
  brazilB: [T3(308.75), T3(311.31)],
  ringwoodA: [T3(311.31), T3(314.50)],
  ringwoodB: [T3(314.50), T3(317.73)],
  spongeA: [T3(317.73), T3(320.20)],
  spongeB: [T3(320.20), T3(322.67)],
  chenThreeA: [T3(322.67), T3(324.75)],
  chenThreeB: [T3(324.75), T3(326.82)],
  troyThreeA: [T3(326.82), T3(328.45)],
  troyThreeB: [T3(328.45), T3(330.13)],
  chenPressA: [T3(330.13), T3(332.15)],
  chenPressB: [T3(332.15), T3(334.13)],
  weldA: [T3(334.13), T3(336.40)],
  weldB: [T3(336.40), T3(338.69)],
  volcanoA: [T3(338.69), T3(340.90)],
  volcanoB: [T3(340.90), T3(343.07)],
  mayaSweatA: [T3(343.07), T3(345.15)],
  mayaSweatB: [T3(345.15), T3(347.27)],
  troyGrossA: [T3(347.27), T3(349.40)],
  troyGrossB: [T3(349.40), T3(351.56)],
  mayaBurpA: [T3(351.56), T3(353.15)],
  mayaBurpB: [T3(353.15), T3(354.71)],
  thirdSourceA: [T3(354.71), T3(356.75)],
  thirdSourceB: [T3(356.75), T3(358.81)],
  gasTrapA: [T3(358.81), T3(361.30)],
  gasTrapB: [T3(361.30), T3(363.82)],
  brewWaterA: [T3(363.82), T3(366.60)],
  brewWaterB: [T3(366.60), T3(369.42)],
  comboMealA: [T3(369.42), T3(372.80)],
  comboMealB: [T3(372.80), T3(377.56)],
  troyZeroA: [T3(377.56), T3(379.40)],
  troyZeroB: [T3(379.40), T3(381.23)],
  lockedInA: [T3(381.23), T3(385.91)],
  trenchCompareA: [T3(385.91), T3(388.60)],
  trenchCompareB: [T3(388.60), T3(391.33)],
  mayaShoesA: [T3(391.33), T3(393.90)],
  mayaShoesB: [T3(393.90), T3(396.50)],
} as const;
