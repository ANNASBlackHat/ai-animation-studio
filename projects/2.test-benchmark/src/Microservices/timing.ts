// Voice-relative seconds matched to public/microservices/cues.json (56.40s voice).
// Story clock runs at 30 story-frames/sec; composition renders smoothly at 60 fps.
export const FPS = 30;
export const VO = 0.5;
export const VOICE_LEN = 56.4;
export const TAIL = 1.6;
export const DURATION = Math.round((VO + VOICE_LEN + TAIL) * FPS); // 58.5s = 1755 story frames
export const T = (sec: number) => Math.round((VO + sec) * FPS);

export type Win = readonly [number, number];
const w = (a: number, b: number): Win => [T(a), T(b)];

export const SC = {
  s1_explode: [0, T(4.15)] as Win,
  s2_hook_ceo: w(4.15, 6.0),
  s3_hook_maya: w(6.0, 9.15),
  s4_card: w(9.15, 11.0),
  s5_netflix: w(11.0, 14.2),
  s6_five_devs: w(14.2, 16.9),
  s7_pizza_founder: w(16.9, 18.68),
  s8_pizza_maya: w(18.68, 21.1),
  s9_codebase_split: w(21.1, 27.45),
  s10_packet_run: w(27.45, 31.95),
  s11_flatlay_bill: w(31.95, 33.92),
  s12_prime_video: w(33.92, 39.92),
  s13_illegal: w(39.92, 41.78),
  s14_boring_fast: w(41.78, 45.1),
  s15_scale_modular: w(45.1, 51.52),
  s16_callback_ceo: w(51.52, 53.3),
  s17_callback_maya: [T(53.3), DURATION] as Win,
};

/** Word cue (voice-relative s) -> global story frame */
export const W = (sec: number, lead = 1) => T(sec) - lead;

// Kinetic Breather Card words (Cue 04: 9.28s -> 10.80s)
export const CARD_WORDS: [string, number][] = [
  ["Now?", 9.28],
  ["They're", 9.55],
  ["jamming", 9.8],
  ["them", 10.02],
  ["back", 10.2],
  ["together.", 10.38],
];

// Hard silence drop window (right before Maya's callback punchline at 53.60s)
export const SILENCE_DROP: Win = [T(53.18), T(53.58)];
