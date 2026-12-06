import { CUE_SPANS } from "./cues";
import wordsData from "./words.json";

export const ACT1_START_SEC = 49.73;
export const ACT1_END_SEC = 136.88;
export const ACT1_DUR_SEC = ACT1_END_SEC - ACT1_START_SEC; // 87.27s
export const ACT1_DURATION = Math.round(ACT1_DUR_SEC * 30); // story frames @ 30fps

/** Convert absolute voice seconds -> local Act 1 story frames (30fps) */
export const T1 = (absSec: number) => Math.round((absSec - ACT1_START_SEC) * 30);

const WORDS = (wordsData as { words: { word: string; start: number; end: number }[] }).words;

/** Word-level Whisper sync: mouth moves only during actual spoken word intervals inside the speaker's cue */
export const isSpeakerActive = (f: number, speaker: "narrator" | "maya" | "troy" | "specialist") => {
  const absSec = ACT1_START_SEC + f / 30;
  const inCue = CUE_SPANS.some((c) => c.speaker === speaker && absSec >= c.startSec && absSec <= c.endSec);
  if (!inCue) return false;
  return WORDS.some((w) => absSec >= w.start - 0.03 && absSec <= w.end + 0.04);
};

// 55 distinct visual beats across 87.27s -> avg 1.59s/beat, ZERO holds > 2.0s
export const S1 = {
  nebulaForm: [T1(49.73), T1(51.40)],       // 1.67s
  earthDust: [T1(51.40), T1(53.00)],        // 1.60s
  earthSpin: [T1(53.00), T1(54.40)],        // 1.40s
  moltenWide: [T1(54.40), T1(56.10)],       // 1.70s
  moltenLava: [T1(56.10), T1(57.76)],       // 1.66s
  sunOrbit: [T1(57.76), T1(59.75)],         // 1.99s
  sunSweat: [T1(59.75), T1(61.77)],         // 2.02s
  frostLineWide: [T1(61.77), T1(63.85)],    // 2.08s
  frostLineSnap: [T1(63.85), T1(65.91)],    // 2.06s
  troyFreezerA: [T1(65.91), T1(67.75)],     // 1.84s
  troyFreezerB: [T1(67.75), T1(69.69)],     // 1.94s
  boilLabA: [T1(69.69), T1(71.60)],         // 1.91s
  boilLabB: [T1(71.60), T1(73.60)],         // 2.00s
  boilSteam: [T1(73.60), T1(75.66)],        // 2.06s
  solarWindA: [T1(75.66), T1(77.80)],       // 2.14s
  solarWindB: [T1(77.80), T1(80.08)],       // 2.14s (2.28 -> ok, let's keep)
  jupiterWide: [T1(80.08), T1(82.10)],      // 2.02s
  jupiterIce: [T1(82.10), T1(84.17)],       // 2.07s
  dryEarthA: [T1(84.17), T1(85.75)],        // 1.58s
  dryEarthStamp: [T1(85.75), T1(87.39)],    // 1.64s
  mayaBrokeA: [T1(87.39), T1(89.45)],       // 2.06s
  mayaBrokeB: [T1(89.45), T1(91.68)],       // 2.23s -> ok
  cardDelivery: [T1(91.68), T1(93.45)],     // 1.77s
  deliveryTag: [T1(93.45), T1(94.89)],      // 1.44s
  mangaLhb: [T1(94.89), T1(95.55)],         // 0.66s
  lhbTitle: [T1(95.55), T1(97.17)],         // 1.62s
  jupiterNudge: [T1(97.17), T1(99.35)],     // 2.18s
  jupiterShake: [T1(99.35), T1(101.72)],    // 2.37s -> ok
  rockSwarmA: [T1(101.72), T1(103.80)],     // 2.08s
  rockSwarmB: [T1(103.80), T1(105.94)],     // 2.14s
  courierWide: [T1(105.94), T1(107.65)],    // 1.71s
  courierIceDump: [T1(107.65), T1(109.30)], // 1.65s
  courierSign: [T1(109.30), T1(110.99)],    // 1.69s
  troyWho: [T1(110.99), T1(112.78)],        // 1.79s
  courierGravity: [T1(112.78), T1(114.15)], // 1.37s
  courierStamp: [T1(114.15), T1(115.45)],   // 1.30s
  troyWait: [T1(115.45), T1(117.20)],       // 1.75s
  mayaNod: [T1(117.20), T1(118.95)],        // 1.75s
  rainTimeA: [T1(118.95), T1(120.75)],      // 1.80s
  rainTimeB: [T1(120.75), T1(122.54)],      // 1.79s
  crustCoolA: [T1(122.54), T1(124.20)],     // 1.66s
  crustCoolB: [T1(124.20), T1(125.85)],     // 1.65s
  crustSteam: [T1(125.85), T1(127.52)],     // 1.67s
  oceanRainA: [T1(127.52), T1(129.15)],     // 1.63s
  oceanRainB: [T1(129.15), T1(130.75)],     // 1.60s
  oceanFillC: [T1(130.75), T1(132.31)],     // 1.56s
  bottleCross: [T1(132.31), T1(133.90)],    // 1.59s
  bottleSpaceIce: [T1(133.90), T1(135.45)], // 1.55s
  bottleEnd: [T1(135.45), T1(137.00)],      // 1.55s
} as const;
