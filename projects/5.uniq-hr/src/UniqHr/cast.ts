import { GuyProps, SKIN } from "./guy";

export const STAFF_STYLE: Partial<GuyProps> = {
  skin: SKIN.tan,
  hair: "messy",
  hairColor: "#292524",
  outfit: "hoodie",
  color: "#2563eb",
  accent: "#facc15",
  eyes: "dot",
};

export const BOSS_STYLE: Partial<GuyProps> = {
  skin: SKIN.light,
  hair: "slick",
  hairColor: "#334155",
  outfit: "suit",
  color: "#1e293b",
  accent: "#dc2626",
  eyes: "glasses",
};

export const LOCAL_BOSS_STYLE: Partial<GuyProps> = {
  ...BOSS_STYLE,
  color: "#0284c7",
  accent: "#fde047",
};
