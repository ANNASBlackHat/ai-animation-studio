// Voice-relative seconds (word timestamps of public/berita/voice.mp3).
// Frames here are 30-per-second "story frames" (see kit.tsx BASE); the video itself renders at 60 fps.
export const FPS = 30;
export const VO = 1.5;
export const VOICE_LEN = 64.13;
export const DURATION = Math.round((VO + VOICE_LEN + 1.8) * FPS);
export const T = (sec: number) => Math.round((VO + sec) * FPS);

export type Win = readonly [number, number];
const w = (a: number, b: number): Win => [T(a), T(b)];

export const SC = {
  tv: [0, T(0.9)] as Win,
  diner: w(0.9, 3.35),
  stage: w(3.35, 5.75),
  exit: w(5.75, 6.9),
  cardA: w(6.9, 11.6),
  press: w(11.6, 16.3),
  board: w(16.3, 19.5),
  wave: w(19.5, 20.95),
  papers: w(20.95, 24.2),
  cork: w(24.2, 28.0),
  alley: w(28.0, 31.9),
  nocomment: w(31.9, 35.05),
  buzz: w(35.05, 37.35),
  petition: w(37.35, 40.85),
  warehouse: w(40.85, 44.2),
  handshake: w(44.2, 47.75),
  capitol: w(47.75, 48.85),
  senate: w(48.85, 51.0),
  port: w(51.0, 53.9),
  calendar: w(53.9, 55.8),
  cardB: w(55.8, 58.95),
  outro: [T(58.95), DURATION] as Win,
};

/** word cue (voice-relative s) -> global frame */
export const W = (sec: number, lead = 1) => T(sec) - lead;

export const CARD_A = {
  l1: [
    ["cuma", 6.96],
    ["4", 7.25],
    ["hari", 7.48],
    ["setelah", 7.82],
    ["dewan", 8.29],
    ["bilang", 8.61],
    ["masih", 9.01],
    ["percaya", 9.37],
    ["sama", 9.8],
    ["dia.", 10.07],
  ] as [string, number][],
  l2: [
    ["Kok", 10.6],
    ["bisa?", 10.86],
  ] as [string, number][],
  l2From: 10.5,
};

export const CARD_B = [
  ["Menurut", 56.02],
  ["kamu,", 56.32],
  ["Jensen", 56.78],
  ["bakal", 57.13],
  ["balik", 57.5],
  ["ke", 57.87],
  ["Nvidia", 57.97],
  ["nggak?", 58.38],
] as [string, number][];
