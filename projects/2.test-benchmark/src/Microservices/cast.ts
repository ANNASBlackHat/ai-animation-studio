import { SKIN, type GuyProProps } from "./guyPro";

export const CEO: Partial<GuyProProps> = {
  id: "ceo",
  hair: "slick",
  hairColor: "#8b8b93",
  outfit: "jacket",
  color: "#1e1f24",
  skin: SKIN.tan,
};

export const FOUNDER: Partial<GuyProProps> = {
  id: "founder",
  hair: "messy",
  hairColor: "#463125",
  outfit: "hoodie",
  color: "#3f6e5a",
  skin: SKIN.light,
};

export const MAYA: Partial<GuyProProps> = {
  id: "maya",
  hair: "bob",
  hairColor: "#2a1e18",
  outfit: "sweater",
  color: "#3b5875",
  skin: SKIN.light,
  eyes: "glasses",
};

export const EXTRA_DEV = (i: number): Partial<GuyProProps> => {
  const hairs = ["short", "messy", "slick", "bob", "short"] as const;
  const cols = ["#4b5563", "#5b4a78", "#2d6a4f", "#8c4a3e", "#3a5a7a"];
  const skins = [SKIN.light, SKIN.tan, SKIN.brown, SKIN.light, SKIN.tan];
  return {
    id: `dev${i}`,
    hair: hairs[i % hairs.length],
    hairColor: "#2c221c",
    outfit: i % 2 === 0 ? "hoodie" : "tee",
    color: cols[i % cols.length],
    skin: skins[i % skins.length],
  };
};
