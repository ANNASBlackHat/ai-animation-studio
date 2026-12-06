import wordsData from "./words.json";

/**
 * Story-clock timing for The Saturday Museum.
 * All animation works in "story frames" at 30/s (BASE); the composition renders at 60 fps.
 * VO-relative seconds: 0.00 == first spoken word (after the 1.0s black FICTION pre-roll).
 */
export const BASE = 30;
export const RENDER_FPS = 60;

export const FICTION_SEC = 1.0; // black "FICTION" card before the VO
export const VO_START = FICTION_SEC; // VO begins at 1.0s on the story clock
export const VOICE_LEN = 585.01; // measured duration of voice.wav
export const OUTRO_PAD = 2.0;
export const TOTAL_SEC = VO_START + VOICE_LEN + OUTRO_PAD; // 588.01s

/** VO-relative seconds -> story frames (adds the FICTION pre-roll). */
export const T = (sec: number) => Math.round((VO_START + sec) * BASE);
/** absolute seconds -> story frames */
export const TA = (sec: number) => Math.round(sec * BASE);
/** VO-relative window */
export const w = (a: number, b: number) => [T(a), T(b)] as const;
export const DURATION = Math.round(TOTAL_SEC * BASE); // total story frames

export type Win = readonly [number, number];
export const inWin = (f: number, win: Win) => f >= win[0] && f < win[1];

export type ChapterId = "coldOpen" | "rule1" | "rule2" | "rule3" | "rule4" | "rule5" | "reveal";
export type Chapter = {
  id: ChapterId;
  label: string;
  /** VO-relative start/end (seconds). */
  start: number;
  end: number;
  /** primary set from sets.tsx */
  set: string;
  setB?: string;
};

/** Chapter boundaries snapped to the VO (Rule N intros at 107.1 / 176.2 / 253.6 / 324.0 / 406.8). */
export const CHAPTERS: Chapter[] = [
  { id: "coldOpen", label: "Cold Open, Scene & Rules Promise", start: 0.0, end: 107.1, set: "LobbySet" },
  { id: "rule1", label: "Rule 1 — Don't stop to film", start: 107.1, end: 176.2, set: "LobbySet", setB: "PortraitGallerySet" },
  { id: "rule2", label: "Rule 2 — Never slow at the glass cases", start: 176.2, end: 253.6, set: "PortraitGallerySet" },
  { id: "rule3", label: "Rule 3 — Keep the lanyard / never unlit wings", start: 253.6, end: 324.0, set: "AntiquitiesWingSet" },
  { id: "rule4", label: "Rule 4 — Never reach down for a dropped item", start: 324.0, end: 406.8, set: "StaffCorridorSet" },
  { id: "rule5", label: "Rule 5 — Don't push the locked front doors", start: 406.8, end: 487.9, set: "GiftShopSet" },
  { id: "reveal", label: "Reveal, Sting & Title Line", start: 487.9, end: 585.01, set: "GiftShopSet" },
];

export const chapterWin = (id: ChapterId): Win => {
  const c = CHAPTERS.find((x) => x.id === id)!;
  return [T(c.start), T(c.end)];
};

const chap = (id: ChapterId) => CHAPTERS.find((x) => x.id === id)!;
/** absolute story frame at the chapter's start */
export const chStartAbs = (id: ChapterId) => T(chap(id).start);
export const chEndAbs = (id: ChapterId) => T(chap(id).end);
/** chapter length in story frames (use as the composition duration) */
export const chDur = (id: ChapterId) => chEndAbs(id) - chStartAbs(id);
/** VO-relative seconds a..b -> CHAPTER-LOCAL story-frame window (local 0 = chapter start) */
export const chWin = (id: ChapterId, a: number, b: number): Win => {
  const s = chStartAbs(id);
  return [T(a) - s, T(b) - s];
};
/** true when chapter-local story-frame f sits inside a VO-relative window */
export const chIn = (id: ChapterId, f: number, a: number, b: number) => {
  const win = chWin(id, a, b);
  return f >= win[0] && f < win[1];
};

/* ------------------------------------------------------------------ word sync */
export type WordEntry = { text: string; startMs: number; endMs: number };
const WORDS: WordEntry[] = wordsData as WordEntry[];
export const WORDS_LEN = WORDS.length;

const norm = (s: string) => s.toLowerCase().replace(/[.,?!;:"“”'’]/g, "");

/** find [startMs,endMs] of a phrase inside the transcript (tokens matched in order). */
const findPhrase = (phrase: string): [number, number] | null => {
  const toks = phrase.split(/\s+/).map(norm);
  for (let i = 0; i <= WORDS.length - toks.length; i++) {
    let ok = true;
    for (let j = 0; j < toks.length; j++) if (norm(WORDS[i + j].text) !== toks[j]) { ok = false; break; }
    if (ok) return [WORDS[i].startMs, WORDS[i + toks.length - 1].endMs];
  }
  return null;
};

const spans = (phrases: string[]) => phrases.map(findPhrase).filter((x): x is [number, number] => x !== null);

/** Quoted lines spoken by characters (still read by the narrator voice, but mouths move). */
export const GUARD = spans(["Keep walking", "Act like you're browsing", "Count your steps", "Eyes forward", "Don't look back"]);
export const TOURIST = spans(["Nice stunt"]);

const inSpans = (ms: number, list: [number, number][]) => list.some(([a, b]) => ms >= a - 40 && ms <= b + 60);

/** true when `speaker` is articulating at story frame f (pauses close mouths cleanly). */
export const isSpeaking = (f: number, speaker: "narrator" | "guard" | "tourist"): boolean => {
  const sec = f / BASE - VO_START;
  if (sec < 0 || sec > VOICE_LEN + 0.1) return false;
  const ms = sec * 1000;
  const active = WORDS.some((wd) => ms >= wd.startMs - 30 && ms <= wd.endMs + 40);
  if (!active) return false;
  if (speaker === "guard") return inSpans(ms, GUARD);
  if (speaker === "tourist") return inSpans(ms, TOURIST);
  return !inSpans(ms, GUARD) && !inSpans(ms, TOURIST);
};
