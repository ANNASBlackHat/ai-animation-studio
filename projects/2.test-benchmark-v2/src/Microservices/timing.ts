// Measured cue timings from public/microservices/cues.json
// All story animation runs on a 30-per-second story clock (rendered at 60 fps).
export const FPS = 30;
export const VO = 0.8;
export const VOICE_LEN = 56.14;
export const DURATION = Math.round((VO + VOICE_LEN + 1.4) * FPS); // ~58.34s = 1750 story frames
export const T = (sec: number) => Math.round((VO + sec) * FPS);
export const W = (sec: number, lead = 1) => T(sec) - lead;

export type Win = readonly [number, number];
const w = (a: number, b: number): Win => [T(a), T(b)];

export type Speaker = "NARRATOR" | "FOUNDER" | "MAYA" | "BOT";

export const CUE_INTERVALS: { id: string; speaker: Speaker; start: number; end: number }[] = [
  { id: "c01", speaker: "NARRATOR", start: 0.0, end: 3.309 },
  { id: "c02", speaker: "NARRATOR", start: 3.669, end: 5.399 },
  { id: "c03", speaker: "FOUNDER", start: 5.959, end: 7.71 },
  { id: "c04", speaker: "MAYA", start: 8.07, end: 11.533 },
  { id: "c05", speaker: "FOUNDER", start: 11.893, end: 13.645 },
  { id: "c06", speaker: "NARRATOR", start: 14.335, end: 17.297 },
  { id: "c07", speaker: "NARRATOR", start: 17.637, end: 19.575 },
  { id: "c08", speaker: "NARRATOR", start: 19.935, end: 22.462 },
  { id: "c09", speaker: "MAYA", start: 23.052, end: 25.17 },
  { id: "c10", speaker: "BOT", start: 25.53, end: 29.166 },
  { id: "c11", speaker: "MAYA", start: 29.586, end: 31.235 },
  { id: "c12", speaker: "NARRATOR", start: 31.925, end: 34.619 },
  { id: "c13", speaker: "NARRATOR", start: 34.979, end: 36.512 },
  { id: "c14", speaker: "NARRATOR", start: 37.002, end: 38.744 },
  { id: "c15", speaker: "FOUNDER", start: 39.084, end: 40.365 },
  { id: "c16", speaker: "NARRATOR", start: 40.825, end: 43.462 },
  { id: "c17", speaker: "NARRATOR", start: 44.082, end: 46.689 },
  { id: "c18", speaker: "NARRATOR", start: 47.029, end: 48.412 },
  { id: "c19", speaker: "FOUNDER", start: 49.002, end: 50.111 },
  { id: "c20", speaker: "MAYA", start: 50.471, end: 53.477 },
  { id: "c21", speaker: "FOUNDER", start: 54.167, end: 56.001 },
];

/** Speech-gated lip-sync: strictly true only while this speaker's measured cue is speaking */
export const isCueSpeaking = (f: number, speaker: Speaker): boolean =>
  CUE_INTERVALS.some((c) => c.speaker === speaker && f >= T(c.start) && f <= T(c.end));

export const SC = {
  blueprint: [0, T(3.52)] as Win,
  mirage: w(3.52, 5.82),
  officeHook: w(5.82, 7.98),
  officeMaya: w(7.98, 11.75),
  officeFounder: w(11.75, 14.15),
  kitchenRelay: w(13.92, 17.48),
  cheeseCourier: w(17.48, 19.78),
  latencyStack: w(19.78, 22.92),
  botPrompt: w(22.68, 25.38),
  botCascade: w(25.38, 27.32),
  impactTimeout: w(27.32, 27.55), // 7-frame B&W manga impact frame
  botMacro: w(27.55, 29.42),
  mayaRow: w(29.42, 31.75),
  primeCase: w(31.52, 34.82),
  cardMonolith: w(34.82, 36.82),
  billDrop: w(36.82, 38.95),
  founderShock: w(38.95, 40.68),
  inMemory: w(40.68, 43.88),
  scaleStage: w(43.88, 48.85),
  officeCallback: w(48.62, 53.85),
  officeFinale: [T(53.85), DURATION] as Win,
};

/** 7-frame (0.23s) dual-scene horizontal whip-pan windows */
export const WHIPS = [
  { at: T(13.92), dur: 7 }, // officeFounder -> kitchenRelay
  { at: T(22.68), dur: 7 }, // latencyStack -> botPrompt
  { at: T(31.52), dur: 7 }, // mayaRow -> primeCase
  { at: T(48.62), dur: 7 }, // scaleStage -> officeCallback
];

/** Default kinetic word timings for c13 (refined after whisper words.json completes) */
export const CARD_MONOLITH: [string, number][] = [
  ["Back", 35.02],
  ["into", 35.24],
  ["a", 35.44],
  ["single", 35.62],
  ["monolith.", 35.92],
];
