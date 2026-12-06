import { GuyProps, SKIN } from "./guy";

/**
 * The Saturday Museum cast. Built from the shared `<Guy>` rig so every appearance keeps the
 * same silhouette/colours. Ids must stay unique per frame (used for clipPath ids).
 */

/** Protagonist — the "you" of the narration: blue jacket, gray audio-guide lanyard (prop). */
export const PROTAGONIST: Partial<GuyProps> = {
  id: "you",
  skin: SKIN.light,
  hair: "short",
  hairColor: "#2f2118",
  outfit: "jacket",
  color: "#26406e",
  accent: "#cbd5e1",
  eyes: "dot",
  brows: "flat",
};

/** Helper — older floor guard: crooked badge, walkie-talkie off, laminated red tour map. */
export const GUARD: Partial<GuyProps> = {
  id: "guard",
  skin: SKIN.tan,
  hair: "bald",
  hairColor: "#8f887c",
  outfit: "uniform",
  color: "#3a4048",
  accent: "#d9b23a",
  eyes: "dot",
  brows: "down",
  stressed: true,
};

/** Failing bystander — loud camera tourist who plants his feet. */
export const TOURIST: Partial<GuyProps> = {
  id: "tourist",
  skin: SKIN.light,
  hair: "messy",
  hairColor: "#3a2b1e",
  outfit: "jacket",
  color: "#23262c",
  accent: "#8a8f96",
  eyes: "wide",
  brows: "up",
};

/** Panicked visitors hammering the locked glass doors (Rule 5). */
export const PANIC_A: Partial<GuyProps> = {
  id: "panicA",
  skin: SKIN.brown,
  hair: "short",
  hairColor: "#241a12",
  outfit: "sweater",
  color: "#8a4b3a",
  eyes: "wide",
  brows: "worried",
};

export const PANIC_B: Partial<GuyProps> = {
  id: "panicB",
  skin: SKIN.tan,
  hair: "bob",
  hairColor: "#1f1712",
  outfit: "tee",
  color: "#6b7a52",
  eyes: "wide",
  brows: "worried",
};

/** Frozen visitor variants for the crowd (rigid pose via `still`). */
export const FROZEN: Partial<GuyProps>[] = [
  { ...PROTAGONIST, id: "fr1", skin: SKIN.light, hair: "bob", hairColor: "#3c261a", outfit: "sweater", color: "#7a5a72" },
  { ...PROTAGONIST, id: "fr2", skin: SKIN.tan, hair: "short", hairColor: "#2a2118", outfit: "tee", color: "#556b52" },
  { ...PROTAGONIST, id: "fr3", skin: SKIN.brown, hair: "curly", hairColor: "#241a12", outfit: "shirt", color: "#4a5a78" },
  { ...PROTAGONIST, id: "fr4", skin: SKIN.light, hair: "slick", hairColor: "#33302b", outfit: "suit", color: "#3d3a44", accent: "#7f1d1d" },
  { ...PROTAGONIST, id: "fr5", skin: SKIN.dark, hair: "short", hairColor: "#160f0a", outfit: "jacket", color: "#5b4632" },
];

/** Store mannequins the frozen visitors end up standing beside. */
export const MANNEQUIN: Partial<GuyProps> = {
  id: "mann",
  skin: "#e9e4da",
  hair: "none",
  outfit: "tee",
  color: "#d8d2c6",
  eyes: "blank",
  mouth: "flat",
  brows: "none",
  still: true,
};
