import { GuyProps, SKIN } from "./guy";

export const CUSTOMER_STYLE: Partial<GuyProps> = {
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
  hairColor: "#44403c",
  outfit: "apron",
  color: "#15803d",
  accent: "#f5f4f0",
  eyes: "glasses",
};

export const LOCAL_BOSS_STYLE: Partial<GuyProps> = {
  ...BOSS_STYLE,
  color: "#0284c7",
};
