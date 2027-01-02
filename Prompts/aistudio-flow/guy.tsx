/**
 * Editorial Cel-Shaded Character Rig (V3+).
 * Reusable starter-kit template for Remotion SVG scenes.
 */
import React from "react";
// Deterministic seeded PRNG (replaces remotion random() for standalone browser/AI Studio use)
function random(seed: string | number): number {
  const s = String(seed);
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 1000000) / 1000000;
}

export const O = "#231f20";
export const SKIN = { light: "#f3cfae", tan: "#e0aa7e", brown: "#b97c52", dark: "#7c4f33" };

export type Hair =
  | "short"
  | "slick"
  | "bob"
  | "curly"
  | "bald"
  | "messy"
  | "long"
  | "ponytail"
  | "bun"
  | "spiky"
  | "afro"
  | "hijab"
  | "none";
export type Outfit =
  | "hoodie"
  | "suit"
  | "jacket"
  | "tee"
  | "shirt"
  | "trench"
  | "sweater"
  | "apron"
  | "labcoat"
  | "vest"
  | "polo";
export type Eyes = "dot" | "glasses" | "shades" | "wide" | "closed";
export type Mouth = "smile" | "grin" | "flat" | "frown" | "open" | "o";
export type Brows = "flat" | "up" | "down" | "worried" | "none";
export type Beard = "none" | "stubble" | "mustache" | "goatee" | "full";
export type Bottom = "pants" | "shorts" | "skirt";
export type Hat = boolean | "fedora" | "cap" | "beanie" | "headset" | "chef";
export type Build = "normal" | "slim" | "broad";
export type Emote = "none" | "angry" | "cry" | "sweat" | "shock" | "blush" | "sparkle" | "question";

export type GuyProps = {
  f: number;
  x: number;
  y: number;
  s?: number;
  flip?: boolean;
  id?: string;
  skin?: string;
  hair?: Hair;
  hairColor?: string;
  outfit?: Outfit;
  color?: string;
  accent?: string;
  pantsColor?: string;
  shoeColor?: string;
  bottom?: Bottom;
  build?: Build;
  eyes?: Eyes;
  mouth?: Mouth;
  brows?: Brows;
  beard?: Beard;
  talk?: boolean;
  look?: number;
  lookY?: number;
  walk?: number | null;
  armL?: number | null;
  armR?: number | null;
  armLenL?: number;
  armLenR?: number;
  seated?: boolean | "chair";
  hat?: Hat;
  bob?: number;
  shadow?: boolean;
  front?: React.ReactNode;
  handR?: React.ReactNode;
  handL?: React.ReactNode;
  tilt?: number;
  headTilt?: number;
  headY?: number;
  squash?: number;
  back?: boolean;
  stressed?: boolean;
  elder?: boolean;
  cane?: boolean;
  emote?: Emote;
};

const shade = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, Math.min(255, Math.round(((n >> 16) & 255) * k)));
  const g = Math.max(0, Math.min(255, Math.round(((n >> 8) & 255) * k)));
  const b = Math.max(0, Math.min(255, Math.round((n & 255) * k)));
  return `rgb(${r},${g},${b})`;
};

const BUILD_X: Record<Build, number> = { slim: 0.88, normal: 1, broad: 1.14 };

export const handPos = (side: "L" | "R", ang: number, len = 76, build: Build = "normal") => {
  const r = (ang * Math.PI) / 180;
  const sx = (side === "L" ? -46 : 46) * BUILD_X[build];
  const sy = -182;
  const dir = side === "L" ? -1 : 1;
  return [sx + Math.sin(r) * len * dir, sy + Math.cos(r) * len] as const;
};

export const Guy: React.FC<GuyProps> = (p) => {
  const {
    f,
    x,
    y,
    s = 1,
    flip = false,
    id = "g",
    skin = SKIN.light,
    hair = "short",
    hairColor = "#3b2a20",
    outfit = "hoodie",
    color = "#2f3f6b",
    accent = "#c23b3b",
    pantsColor,
    shoeColor = "#f8fafc",
    bottom = "pants",
    build = "normal",
    eyes = "dot",
    mouth = "smile",
    brows = "flat",
    beard = "none",
    talk = false,
    look = 0,
    lookY = 0,
    walk = null,
    armL = 12,
    armR = 12,
    armLenL = 76,
    armLenR = 76,
    seated = false,
    hat = false,
    bob = 1,
    shadow = true,
    tilt = 0,
    headTilt = 0,
    headY = 0,
    squash = 0,
    back = false,
    stressed = false,
    elder = false,
    cane = false,
    emote = "none",
  } = p;

  const seed = random(id) * 1000;
  const walking = walk !== null;
  const ph = walking ? (walk as number) * 0.42 : 0;
  const bobY = walking ? -Math.abs(Math.sin(ph)) * 7 : Math.sin((f + seed) / 22) * 1.5 * bob;
  const sw = walking ? Math.sin(ph) * 24 : 0;
  const liftL = walking ? Math.max(0, Math.cos(ph)) * 9 : 0;
  const liftR = walking ? Math.max(0, -Math.cos(ph)) * 9 : 0;
  const bt = (f + Math.floor(seed)) % 97;
  const blink = bt < 4;
  const talkOpen = talk ? 0.35 + 0.65 * Math.abs(Math.sin((f + seed) * 0.9) * Math.sin((f + seed) * 0.37 + 1)) : 0;

  const bx = BUILD_X[build];
  const effTilt = tilt || (elder ? 3.5 : 0);
  const ex = look * 7;
  const ey = lookY * 4.5;
  const bodyCol = outfit === "labcoat" ? "#f8fafc" : color;
  const dark = shade(bodyCol, 0.74);
  const bright = shade(bodyCol, 1.12);
  const skinDark = shade(skin, 0.84);
  const skinLight = shade(skin, 1.06);
  const hc = hairColor;
  const hairDark = shade(hc, 0.72);
  const hairHi = shade(hc, 1.28);
  const pantsCol = pantsColor ?? (outfit === "suit" ? dark : "#283040");
  const pantsDark = shade(pantsCol, 0.75);

  const headPath =
    "M -56 -272 C -58 -310, -34 -330, 0 -330 C 34 -330, 58 -310, 56 -272 C 55 -240, 34 -214, 0 -214 C -34 -214, -55 -240, -56 -272 Z";

  const bodyPath =
    "M -42 -198 C -20 -204, 20 -204, 42 -198 C 52 -176, 54 -134, 48 -92 L -48 -92 C -54 -134, -52 -176, -42 -198 Z";

  const drawLeg = (side: "L" | "R", swing: number, lift: number, legCol: string, skinCol: string) => {
    const hipScale = build === "slim" ? 0.92 : build === "broad" ? 1.08 : 1;
    const hx = (side === "L" ? -18 : 18) * hipScale;
    const sitting = seated === "chair";
    const fx = sitting ? hx + 30 : hx + swing;
    const fy = sitting ? -34 : -10 - lift;
    const kx = sitting ? hx + 28 : (hx + fx) * 0.5 + (side === "L" ? -2 : 2);
    const ky = sitting ? -82 : (-94 + fy) * 0.5;
    const shoeDir = sitting ? 1 : side === "L" ? -1 : 1;
    const bareLower = bottom === "shorts" || bottom === "skirt";
    return (
      <g>
        {bottom === "shorts" ? (
          <>
            <path d={`M ${hx} -94 L ${kx} ${ky} L ${fx} ${fy}`} stroke={O} strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d={`M ${hx} -94 L ${kx} ${ky} L ${fx} ${fy}`} stroke={skinCol} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d={`M ${hx} -94 L ${sitting ? kx - 4 : (hx + kx) * 0.52} ${sitting ? ky : -46}`} stroke={O} strokeWidth={24} fill="none" strokeLinecap="round" />
            <path d={`M ${hx} -94 L ${sitting ? kx - 4 : (hx + kx) * 0.52} ${sitting ? ky : -46}`} stroke={legCol} strokeWidth={17} fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            <path d={`M ${hx} -94 ${sitting ? `L ${kx} ${ky} L` : `Q ${kx} ${ky}`} ${fx} ${fy}`} stroke={O} strokeWidth={bareLower ? 18 : 24} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d={`M ${hx} -94 ${sitting ? `L ${kx} ${ky} L` : `Q ${kx} ${ky}`} ${fx} ${fy}`} stroke={bareLower ? skinCol : legCol} strokeWidth={bareLower ? 12 : 17} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
        <g transform={`translate(${fx} ${fy + 2})`}>
          <path
            d={`M ${-11} 0 C ${-11} -9, ${11} -9, ${11} 0 L ${11 + shoeDir * 10} 6 C ${11 + shoeDir * 10} 10, ${-11} 10, ${-11} 6 Z`}
            fill={shoeColor}
            stroke={O}
            strokeWidth={3.2}
            strokeLinejoin="round"
          />
          <path d={`M ${-10} 6 L ${10 + shoeDir * 9} 6`} stroke="#94a3b8" strokeWidth={2.5} strokeLinecap="round" />
        </g>
      </g>
    );
  };

  const legs = seated !== true && (
    <g>
      {drawLeg("L", sw, liftL, pantsDark, skinDark)}
      {drawLeg("R", -sw, liftR, pantsCol, skin)}
      {bottom === "skirt" ? (
        <path
          d={
            seated === "chair"
              ? `M ${-46 * bx} -98 H ${46 * bx} L ${62 * bx} -62 C 24 -54, -24 -54, ${-46 * bx} -62 Z`
              : `M ${-46 * bx} -98 H ${46 * bx} L ${58 * bx} -40 C 20 -33, -20 -33, ${-58 * bx} -40 Z`
          }
          fill={pantsCol}
          stroke={O}
          strokeWidth={3.4}
          strokeLinejoin="round"
        />
      ) : (
        <path d={`M ${-46 * bx} -98 H ${46 * bx} L ${44 * bx} -82 H ${-44 * bx} Z`} fill={pantsCol} stroke={O} strokeWidth={3.2} strokeLinejoin="round" />
      )}
    </g>
  );

  const outfitDetail = () => {
    switch (outfit) {
      case "hoodie":
        return (
          <g>
            <path d="M -36 -198 C -22 -180, 22 -180, 36 -198" fill={dark} stroke={O} strokeWidth={3} />
            <path d="M -9 -184 L -11 -154 M 9 -184 L 11 -154" stroke="#f8fafc" strokeWidth={2.8} strokeLinecap="round" />
            <path d="M -32 -122 H 32 L 38 -96 H -38 Z" fill={dark} opacity={0.55} stroke={O} strokeWidth={2.5} strokeLinejoin="round" />
          </g>
        );
      case "suit":
        return (
          <g>
            <path d="M -20 -200 L 0 -148 L 20 -200 Z" fill="#f8fafc" stroke={O} strokeWidth={2.8} />
            <path d="M -5 -192 L 5 -192 L 7 -154 L 0 -144 L -7 -154 Z" fill={accent} stroke={O} strokeWidth={2.2} />
            <path d="M -23 -200 L -5 -140 M 23 -200 L 5 -140" stroke={O} strokeWidth={2.8} fill="none" />
            <circle cx={0} cy={-118} r={2.8} fill={O} />
          </g>
        );
      case "jacket":
        return (
          <g>
            <path d="M -18 -200 L 0 -158 L 18 -200 Z" fill="#18181b" />
            <path d="M -24 -200 L -8 -150 L -15 -122 M 24 -200 L 8 -150 L 15 -122" stroke={accent} strokeWidth={3.5} fill="none" strokeLinejoin="round" />
            <path d="M 0 -150 V -94" stroke="#64748b" strokeWidth={2.8} />
          </g>
        );
      case "tee":
        return <path d="M -22 -199 C -14 -184, 14 -184, 22 -199" fill={dark} stroke={O} strokeWidth={3} />;
      case "shirt":
        return (
          <g>
            <path d="M -24 -200 L -4 -182 L -13 -168 Z M 24 -200 L 4 -182 L 13 -168 Z" fill="#f8fafc" stroke={O} strokeWidth={2.8} strokeLinejoin="round" />
            <path d="M 0 -182 V -94" stroke={dark} strokeWidth={2.5} />
            {[-160, -138, -116].map((yy) => (
              <circle key={yy} cx={6} cy={yy} r={2.3} fill={O} />
            ))}
          </g>
        );
      case "trench":
        return (
          <g>
            <path d="M -38 -200 L -18 -158 L -5 -196 Z M 38 -200 L 18 -158 L 5 -196 Z" fill={dark} stroke={O} strokeWidth={3} strokeLinejoin="round" />
            <rect x={-52} y={-124} width={104} height={12} fill={dark} stroke={O} strokeWidth={2.8} />
          </g>
        );
      case "sweater":
        return (
          <g>
            <path d="M -26 -199 C -16 -182, 16 -182, 26 -199" fill={dark} stroke={O} strokeWidth={3} />
            <path d="M -48 -102 H 48" stroke={dark} strokeWidth={5} />
          </g>
        );
      case "apron":
        return (
          <g>
            <path d="M -34 -192 H 34 L 42 -94 H -42 Z" fill="#f7f5ef" stroke={O} strokeWidth={3} strokeLinejoin="round" />
            <path d="M -20 -192 V -202 M 20 -192 V -202" stroke={O} strokeWidth={2.8} />
            <rect x={-20} y={-136} width={40} height={22} rx={4} fill="#e6e1d5" stroke={O} strokeWidth={2.4} />
          </g>
        );
      case "labcoat":
        return (
          <g>
            <path d="M -18 -202 L 0 -144 L 18 -202 Z" fill={color} stroke={O} strokeWidth={2.6} />
            <path d="M -24 -200 L -4 -142 M 24 -200 L 4 -142" stroke={O} strokeWidth={2.8} fill="none" />
            <path d="M 0 -144 V -92" stroke="#94a3b8" strokeWidth={2.6} />
            <rect x={14} y={-146} width={22} height={22} rx={3} fill="#e2e8f0" stroke={O} strokeWidth={2.2} />
            <line x1={20} y1={-152} x2={20} y2={-142} stroke={accent} strokeWidth={3} strokeLinecap="round" />
          </g>
        );
      case "vest":
        return (
          <g>
            <path d="M -20 -202 L 0 -150 L 20 -202 Z" fill="#f8fafc" stroke={O} strokeWidth={2.6} />
            <path d="M 0 -150 V -92" stroke={O} strokeWidth={2.6} />
            {[-138, -118, -100].map((yy) => (
              <circle key={yy} cx={5} cy={yy} r={2.3} fill={O} />
            ))}
          </g>
        );
      case "polo":
        return (
          <g>
            <path d="M -24 -202 L -6 -184 L -16 -174 Z M 24 -202 L 6 -184 L 16 -174 Z" fill={dark} stroke={O} strokeWidth={2.6} strokeLinejoin="round" />
            <rect x={-5} y={-186} width={10} height={26} rx={3} fill={dark} stroke={O} strokeWidth={2.2} />
            <circle cx={0} cy={-178} r={1.8} fill="#f8fafc" />
            <circle cx={0} cy={-168} r={1.8} fill="#f8fafc" />
          </g>
        );
    }
  };

  const arm = (side: "L" | "R", ang: number | null, len: number, node?: React.ReactNode) => {
    if (ang === null) return null;
    const sx = (side === "L" ? -46 : 46) * bx;
    const sy = -182;
    const [hx, hy] = handPos(side, ang, len, build);
    const r = (ang * Math.PI) / 180;
    const dir = side === "L" ? -1 : 1;
    const ex2 = sx + Math.sin(r) * len * 0.5 * dir + (side === "L" ? -6 : 6);
    const ey2 = sy + Math.cos(r) * len * 0.5 + 4;
    const sleeveCol =
      outfit === "tee" || outfit === "polo" ? skin : outfit === "vest" ? "#f8fafc" : side === "L" ? dark : bodyCol;
    return (
      <g>
        <path d={`M ${sx} ${sy} Q ${ex2} ${ey2} ${hx} ${hy}`} stroke={O} strokeWidth={21} fill="none" strokeLinecap="round" />
        <path d={`M ${sx} ${sy} Q ${ex2} ${ey2} ${hx} ${hy}`} stroke={sleeveCol} strokeWidth={14.5} fill="none" strokeLinecap="round" />
        {cane && side === "R" && (
          <g>
            <path d={`M ${hx - 10} ${hy - 2} C ${hx - 10} ${hy - 16}, ${hx + 4} ${hy - 16}, ${hx + 4} ${hy - 2} L ${hx + 6} ${-bobY - 2}`} stroke={O} strokeWidth={8.5} fill="none" strokeLinecap="round" />
            <path d={`M ${hx - 10} ${hy - 2} C ${hx - 10} ${hy - 16}, ${hx + 4} ${hy - 16}, ${hx + 4} ${hy - 2} L ${hx + 6} ${-bobY - 2}`} stroke="#854d0e" strokeWidth={4.2} fill="none" strokeLinecap="round" />
          </g>
        )}
        {node && <g transform={`translate(${hx} ${hy})`}>{node}</g>}
        <circle cx={hx} cy={hy} r={9.5} fill={skin} stroke={O} strokeWidth={3.2} />
      </g>
    );
  };

  const hairBack = () => {
    switch (hair) {
      case "bob":
        return (
          <path
            d="M -64 -268 C -72 -346, 72 -346, 64 -268 L 70 -202 C 58 -192, 44 -196, 40 -212 L -40 -212 C -44 -196, -58 -192, -70 -202 Z"
            fill={hc}
            stroke={O}
            strokeWidth={3.8}
            strokeLinejoin="round"
          />
        );
      case "long":
        return (
          <path
            d="M -66 -268 C -74 -356, 74 -356, 66 -268 L 74 -162 C 58 -152, 42 -158, 38 -174 L -38 -174 C -42 -158, -58 -152, -74 -162 Z"
            fill={hc}
            stroke={O}
            strokeWidth={3.8}
            strokeLinejoin="round"
          />
        );
      case "ponytail":
        return (
          <path
            d="M 40 -286 C 72 -294, 86 -248, 72 -198 C 60 -212, 54 -236, 48 -260 Z"
            fill={hairDark}
            stroke={O}
            strokeWidth={3.6}
            strokeLinejoin="round"
          />
        );
      case "bun":
        return <circle cx={0} cy={-344} r={22} fill={hairDark} stroke={O} strokeWidth={3.8} />;
      case "afro":
        return <ellipse cx={0} cy={-292} rx={76} ry={66} fill={hc} stroke={O} strokeWidth={4} />;
      case "hijab":
        return (
          <path
            d="M -66 -268 C -74 -354, 74 -354, 66 -268 L 72 -184 C 42 -166, -42 -166, -72 -184 Z"
            fill={hc}
            stroke={O}
            strokeWidth={3.8}
            strokeLinejoin="round"
          />
        );
      default:
        return null;
    }
  };

  const hairFront = () => {
    switch (hair) {
      case "short":
        return (
          <g>
            <path
              d="M -58 -266 C -64 -322, -26 -344, 6 -340 C 44 -336, 66 -308, 58 -264 C 52 -286, 34 -300, 8 -302 C -20 -304, -46 -292, -58 -266 Z"
              fill={hc}
              stroke={O}
              strokeWidth={3.8}
              strokeLinejoin="round"
            />
            <path d="M -24 -325 C -2 -332, 22 -326, 36 -314" stroke={hairHi} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.45} />
          </g>
        );
      case "slick":
        return (
          <g>
            <path
              d="M -57 -272 C -62 -328, -24 -350, 10 -346 C 48 -342, 68 -314, 58 -270 C 48 -296, 26 -308, 0 -308 C -26 -308, -46 -296, -57 -272 Z"
              fill={hc}
              stroke={O}
              strokeWidth={3.8}
              strokeLinejoin="round"
            />
            <path d="M -22 -332 C 4 -338, 28 -330, 42 -316" stroke={hairHi} strokeWidth={3.2} fill="none" strokeLinecap="round" opacity={0.55} />
          </g>
        );
      case "bob":
      case "long":
        return (
          <g>
            <path
              d="M -60 -266 C -66 -362, 66 -362, 60 -266 C 36 -300, -22 -306, -60 -266 Z"
              fill={hc}
              stroke={O}
              strokeWidth={3.8}
              strokeLinejoin="round"
            />
            <path d="M -30 -320 C -8 -330, 16 -330, 32 -318" stroke={hairHi} strokeWidth={2.8} fill="none" strokeLinecap="round" opacity={0.4} />
          </g>
        );
      case "ponytail":
      case "bun":
        return (
          <g>
            <path
              d="M -58 -268 C -64 -356, 64 -356, 58 -268 C 38 -304, -38 -304, -58 -268 Z"
              fill={hc}
              stroke={O}
              strokeWidth={3.8}
              strokeLinejoin="round"
            />
            <path d="M -24 -322 C -4 -330, 18 -330, 32 -318" stroke={hairHi} strokeWidth={2.8} fill="none" strokeLinecap="round" opacity={0.4} />
          </g>
        );
      case "spiky":
        return (
          <path
            d="M -58 -266 L -64 -310 L -42 -302 L -38 -346 L -14 -316 L 2 -356 L 18 -316 L 42 -346 L 44 -302 L 64 -310 L 58 -266 C 36 -294, -36 -294, -58 -266 Z"
            fill={hc}
            stroke={O}
            strokeWidth={3.8}
            strokeLinejoin="round"
          />
        );
      case "afro":
        return (
          <path
            d="M -58 -268 C -46 -302, 46 -302, 58 -268 C 34 -290, -34 -290, -58 -268 Z"
            fill={hc}
            stroke={O}
            strokeWidth={3.4}
            strokeLinejoin="round"
          />
        );
      case "hijab":
        return (
          <g>
            <path
              d="M -60 -266 C -64 -356, 64 -356, 60 -266 C 58 -226, 38 -204, 0 -204 C -38 -204, -58 -226, -60 -266 M -46 -264 C -46 -296, -24 -308, 0 -308 C 24 -308, 46 -296, 46 -264 C 46 -234, 26 -214, 0 -214 C -26 -214, -46 -234, -46 -264 Z"
              fill={hc}
              fillRule="evenodd"
              stroke={O}
              strokeWidth={3.8}
              strokeLinejoin="round"
            />
            <path d="M -46 -212 Q 0 -192 46 -212 L 56 -178 Q 0 -164 -56 -178 Z" fill={hairDark} stroke={O} strokeWidth={3.4} strokeLinejoin="round" />
          </g>
        );
      case "curly":
        return (
          <g fill={hc} stroke={O} strokeWidth={3.8}>
            <path d="M -54 -282 C -58 -338, 58 -338, 54 -282 Z" stroke="none" />
            {[-48, -28, -8, 12, 32, 50].map((cx, i) => (
              <circle key={i} cx={cx} cy={-308 - (i % 2) * 9 + Math.abs(cx) * 0.22} r={21} />
            ))}
            <path d="M -54 -286 C -34 -300, 34 -300, 54 -286 L 50 -308 L -50 -308 Z" stroke="none" />
          </g>
        );
      case "bald":
        return (
          <g fill={hc} stroke={O} strokeWidth={3.4}>
            <path d="M -58 -258 C -62 -280, -54 -294, -44 -298 C -48 -284, -48 -272, -48 -256 Z" />
            <path d="M 58 -258 C 62 -280, 54 -294, 44 -298 C 48 -284, 48 -272, 48 -256 Z" />
          </g>
        );
      case "messy":
        return (
          <path
            d="M -58 -268 C -62 -324, -20 -350, 20 -342 C 54 -334, 68 -304, 58 -264 C 50 -284, 38 -292, 28 -290 L 22 -306 C 4 -296, -30 -296, -58 -268 Z"
            fill={hc}
            stroke={O}
            strokeWidth={3.8}
            strokeLinejoin="round"
          />
        );
      default:
        return null;
    }
  };

  const eyeL = -20 + ex;
  const eyeR = 20 + ex;
  const eyY = -268 + ey;

  const eyesEl = () => {
    if (eyes === "closed" || blink)
      return (
        <g stroke={O} strokeWidth={3.5} fill="none" strokeLinecap="round">
          <path d={`M ${eyeL - 7} ${eyY} Q ${eyeL} ${eyY + (eyes === "closed" ? -5 : 2)} ${eyeL + 7} ${eyY}`} />
          <path d={`M ${eyeR - 7} ${eyY} Q ${eyeR} ${eyY + (eyes === "closed" ? -5 : 2)} ${eyeR + 7} ${eyY}`} />
          {eyes === "glasses" && <GlassFrames l={eyeL} r={eyeR} y={eyY} />}
        </g>
      );
    if (eyes === "wide")
      return (
        <g>
          {[eyeL, eyeR].map((cx, i) => (
            <g key={i}>
              <circle cx={cx} cy={eyY} r={11} fill="#fff" stroke={O} strokeWidth={2.8} />
              <circle cx={cx + look * 2.5} cy={eyY + lookY * 2} r={4.8} fill={O} />
              <circle cx={cx + look * 2.5 - 1.5} cy={eyY + lookY * 2 - 1.8} r={1.6} fill="#fff" />
            </g>
          ))}
        </g>
      );
    if (eyes === "shades")
      return (
        <g>
          <rect x={eyeL - 18} y={eyY - 11} width={34} height={21} rx={6} fill="#18181b" stroke={O} strokeWidth={2.8} />
          <rect x={eyeR - 16} y={eyY - 11} width={34} height={21} rx={6} fill="#18181b" stroke={O} strokeWidth={2.8} />
          <path d={`M ${eyeL - 11} ${eyY - 6} L ${eyeL - 3} ${eyY + 5} M ${eyeR - 9} ${eyY - 6} L ${eyeR - 1} ${eyY + 5}`} stroke="rgba(255,255,255,0.28)" strokeWidth={2.5} strokeLinecap="round" />
          <path d={`M ${eyeL + 16} ${eyY - 4} H ${eyeR - 16}`} stroke={O} strokeWidth={2.8} />
        </g>
      );
    return (
      <g>
        <ellipse cx={eyeL} cy={eyY} rx={5.2} ry={7.2} fill={O} />
        <ellipse cx={eyeR} cy={eyY} rx={5.2} ry={7.2} fill={O} />
        <circle cx={eyeL - 1.6} cy={eyY - 2.4} r={1.7} fill="#fff" />
        <circle cx={eyeR - 1.6} cy={eyY - 2.4} r={1.7} fill="#fff" />
        {eyes === "glasses" && <GlassFrames l={eyeL} r={eyeR} y={eyY} />}
      </g>
    );
  };

  const browsEl = () => {
    if (brows === "none") return null;
    const by = -289 + ey;
    const d =
      brows === "up"
        ? [`M ${eyeL - 10} ${by - 6} Q ${eyeL} ${by - 12} ${eyeL + 10} ${by - 6}`, `M ${eyeR - 10} ${by - 6} Q ${eyeR} ${by - 12} ${eyeR + 10} ${by - 6}`]
        : brows === "down"
          ? [`M ${eyeL - 10} ${by - 5} L ${eyeL + 10} ${by + 2}`, `M ${eyeR - 10} ${by + 2} L ${eyeR + 10} ${by - 5}`]
          : brows === "worried"
            ? [`M ${eyeL - 10} ${by + 2} L ${eyeL + 10} ${by - 5}`, `M ${eyeR - 10} ${by - 5} L ${eyeR + 10} ${by + 2}`]
            : [`M ${eyeL - 10} ${by} Q ${eyeL} ${by - 2} ${eyeL + 10} ${by}`, `M ${eyeR - 10} ${by} Q ${eyeR} ${by - 2} ${eyeR + 10} ${by}`];
    return (
      <g stroke={O} strokeWidth={3.5} strokeLinecap="round" fill="none">
        <path d={d[0]} />
        <path d={d[1]} />
      </g>
    );
  };

  const nx = look * 8;
  const ny = -255 + ey;
  const noseEl = (
    <path
      d={`M ${nx} ${ny - 5} Q ${nx + (look >= 0 ? 5 : -5)} ${ny + 3} ${nx} ${ny + 6}`}
      stroke={skinDark}
      strokeWidth={2.6}
      fill="none"
      strokeLinecap="round"
    />
  );

  const mx = look * 6;
  const my = -233 + ey;

  const beardEl = () => {
    switch (beard) {
      case "stubble":
        return (
          <path
            d="M -52 -256 C -48 -226, -26 -214, 0 -214 C 26 -214, 48 -226, 52 -256 C 42 -236, 22 -228, 0 -228 C -22 -228, -42 -236, -52 -256 Z"
            fill={hc}
            opacity={0.28}
          />
        );
      case "mustache":
        return (
          <path
            d={`M ${mx - 18} ${my - 6} Q ${mx - 8} ${my - 15} ${mx} ${my - 10} Q ${mx + 8} ${my - 15} ${mx + 18} ${my - 6} Q ${mx + 8} ${my - 4} ${mx} ${my - 6} Q ${mx - 8} ${my - 4} ${mx - 18} ${my - 6} Z`}
            fill={hc}
            stroke={O}
            strokeWidth={2.4}
            strokeLinejoin="round"
          />
        );
      case "goatee":
        return (
          <g fill={hc} stroke={O} strokeWidth={2.4} strokeLinejoin="round">
            <path d={`M ${mx - 14} ${my - 7} Q ${mx} ${my - 15} ${mx + 14} ${my - 7} Q ${mx} ${my - 5} ${mx - 14} ${my - 7} Z`} />
            <path d={`M ${mx - 14} ${my + 8} Q ${mx} ${my + 26} ${mx + 14} ${my + 8} Q ${mx} ${my + 12} ${mx - 14} ${my + 8} Z`} />
          </g>
        );
      case "full":
        return (
          <path
            d="M -55 -264 C -54 -232, -32 -208, 0 -208 C 32 -208, 54 -232, 55 -264 C 48 -246, 30 -240, 14 -240 L -14 -240 C -30 -240, -48 -246, -55 -264 Z"
            fill={hc}
            stroke={O}
            strokeWidth={3.2}
            strokeLinejoin="round"
          />
        );
      default:
        return null;
    }
  };

  const mouthEl = () => {
    if (talk) {
      const h = 3 + talkOpen * 13;
      return (
        <g>
          <path d={`M ${mx - 12} ${my - 3} Q ${mx} ${my - 3 + h * 1.5} ${mx + 12} ${my - 3} Z`} fill="#5a2a24" stroke={O} strokeWidth={3} strokeLinejoin="round" />
          {h > 8 && <path d={`M ${mx - 5} ${my + h * 0.8} Q ${mx} ${my + h * 0.5} ${mx + 5} ${my + h * 0.8}`} fill="#e07a6e" stroke="none" />}
        </g>
      );
    }
    switch (mouth) {
      case "smile":
        return <path d={`M ${mx - 12} ${my - 3} Q ${mx} ${my + 7} ${mx + 12} ${my - 3}`} stroke={O} strokeWidth={3.4} fill="none" strokeLinecap="round" />;
      case "grin":
        return (
          <g>
            <path d={`M ${mx - 15} ${my - 5} Q ${mx} ${my + 18} ${mx + 15} ${my - 5} Z`} fill="#5a2a24" stroke={O} strokeWidth={3} strokeLinejoin="round" />
            <path d={`M ${mx - 12} ${my - 3} H ${mx + 12}`} stroke="#fff" strokeWidth={3.5} />
          </g>
        );
      case "flat":
        return <path d={`M ${mx - 9} ${my} H ${mx + 9}`} stroke={O} strokeWidth={3.4} strokeLinecap="round" />;
      case "frown":
        return <path d={`M ${mx - 11} ${my + 4} Q ${mx} ${my - 5} ${mx + 11} ${my + 4}`} stroke={O} strokeWidth={3.4} fill="none" strokeLinecap="round" />;
      case "open":
        return <ellipse cx={mx} cy={my + 2} rx={8.5} ry={11} fill="#5a2a24" stroke={O} strokeWidth={3} />;
      case "o":
        return <circle cx={mx} cy={my + 2} r={6} fill="#5a2a24" stroke={O} strokeWidth={2.8} />;
    }
  };

  const hatEl = () => {
    if (!hat) return null;
    const hType = hat === true ? "fedora" : hat;
    switch (hType) {
      case "fedora":
        return <Fedora />;
      case "cap":
        return (
          <g stroke={O} strokeWidth={3.4} strokeLinejoin="round">
            <path d="M -56 -294 C -56 -344, 56 -344, 56 -294 Z" fill={accent} />
            <path d="M -12 -294 L 78 -288 C 72 -278, 12 -278, -12 -294 Z" fill={shade(accent, 0.78)} />
          </g>
        );
      case "beanie":
        return (
          <g stroke={O} strokeWidth={3.4} strokeLinejoin="round">
            <circle cx={0} cy={-350} r={11} fill={accent} />
            <path d="M -56 -292 C -54 -346, 54 -346, 56 -292 Z" fill={accent} />
            <rect x={-58} y={-304} width={116} height={20} rx={8} fill={shade(accent, 0.8)} />
          </g>
        );
      case "headset":
        return (
          <g stroke={O} strokeWidth={3.2} strokeLinejoin="round">
            <path d="M -60 -268 C -66 -344, 66 -344, 60 -268" fill="none" stroke="#334155" strokeWidth={7} strokeLinecap="round" />
            <rect x={-67} y={-282} width={14} height={32} rx={6} fill="#1e293b" />
            <rect x={53} y={-282} width={14} height={32} rx={6} fill="#1e293b" />
            <path d="M -60 -254 Q -48 -232 -20 -232" fill="none" stroke="#475569" strokeWidth={3.2} strokeLinecap="round" />
            <circle cx={-18} cy={-232} r={4.5} fill={accent} />
          </g>
        );
      case "chef":
        return (
          <g stroke={O} strokeWidth={3.4} strokeLinejoin="round" fill="#f8fafc">
            <path d="M -46 -324 C -68 -342, -52 -376, -24 -368 C -10 -386, 10 -386, 24 -368 C 52 -376, 68 -342, 46 -324 Z" />
            <rect x={-46} y={-328} width={92} height={24} rx={4} />
          </g>
        );
    }
  };

  const emoteFaceEl = () => {
    if (emote === "angry")
      return <rect x={-60} y={-335} width={120} height={64} fill="#dc2626" opacity={0.2} />;
    if (emote === "shock")
      return (
        <g opacity={0.28}>
          <rect x={-60} y={-335} width={120} height={66} fill="#1e293b" />
          {[-38, -24, -10, 4, 18, 32].map((lx) => (
            <line key={lx} x1={lx} y1={-335} x2={lx} y2={-264} stroke="#0f172a" strokeWidth={3} />
          ))}
        </g>
      );
    return null;
  };

  const emoteEl = () => {
    switch (emote) {
      case "angry": {
        const sc = 1 + 0.08 * Math.sin(f * 0.4);
        return (
          <g transform={`translate(38 -304) scale(${sc})`} stroke="#ef4444" strokeWidth={3.4} fill="none" strokeLinecap="round">
            <path d="M -9 -3 Q -3 -3 -3 -9" />
            <path d="M 3 -9 Q 3 -3 9 -3" />
            <path d="M -9 3 Q -3 3 -3 9" />
            <path d="M 3 9 Q 3 3 9 3" />
          </g>
        );
      }
      case "cry":
        return (
          <g>
            {[eyeL - 5, eyeR + 5].map((tx, idx) => {
              const drop = ((f * 0.14 + idx * 0.45) % 1);
              return (
                <g key={idx}>
                  <path
                    d={`M ${tx - 3} ${eyY + 6} Q ${tx - 5} ${eyY + 24} ${tx - 3} ${eyY + 42} L ${tx + 3} ${eyY + 42} Q ${tx + 5} ${eyY + 24} ${tx + 3} ${eyY + 6} Z`}
                    fill="#7dd3fc"
                    opacity={0.78}
                  />
                  <circle cx={tx} cy={eyY + 14 + drop * 26} r={3.6} fill="#38bdf8" stroke="#0284c7" strokeWidth={1.4} />
                </g>
              );
            })}
          </g>
        );
      case "sweat": {
        const sy = -290 + ((f * 0.25) % 9);
        return (
          <g transform={`translate(46 ${sy})`}>
            <path d="M 0 -12 C 6 -2, 8 4, 0 10 C -8 4, -6 -2, 0 -12 Z" fill="#38bdf8" stroke={O} strokeWidth={2.4} strokeLinejoin="round" />
            <circle cx={-2} cy={2} r={1.8} fill="#ffffff" />
          </g>
        );
      }
      case "shock":
        return (
          <g stroke={O} strokeWidth={3.4} strokeLinecap="round">
            <line x1={-66} y1={-314} x2={-82} y2={-328} />
            <line x1={-70} y1={-296} x2={-88} y2={-300} />
            <line x1={66} y1={-314} x2={82} y2={-328} />
            <line x1={70} y1={-296} x2={88} y2={-300} />
          </g>
        );
      case "blush":
        return (
          <g>
            {[eyeL - 6, eyeR + 6].map((cx, i) => (
              <g key={i} transform={`translate(${cx} ${eyY + 17})`}>
                <ellipse cx={0} cy={0} rx={11} ry={6} fill="#fb7185" opacity={0.45} />
                <path d="M -5 3 L -2 -3 M 0 3 L 3 -3 M 5 3 L 8 -3" stroke="#e11d48" strokeWidth={1.8} strokeLinecap="round" />
              </g>
            ))}
          </g>
        );
      case "sparkle":
        return (
          <g>
            {[
              [-68, -310, 1],
              [70, -296, 0.85],
              [48, -342, 0.7],
            ].map(([sx, sy, base], i) => {
              const sc = base * (0.75 + 0.35 * Math.abs(Math.sin(f * 0.22 + i * 1.9)));
              return (
                <path
                  key={i}
                  transform={`translate(${sx} ${sy}) scale(${sc})`}
                  d="M 0 -13 L 3.5 -3.5 L 13 0 L 3.5 3.5 L 0 13 L -3.5 3.5 L -13 0 L -3.5 -3.5 Z"
                  fill="#fde047"
                  stroke={O}
                  strokeWidth={2.2}
                  strokeLinejoin="round"
                />
              );
            })}
          </g>
        );
      case "question": {
        const qy = -332 + Math.sin(f * 0.16) * 3;
        return (
          <g transform={`translate(56 ${qy}) rotate(12)`}>
            <text
              x={0}
              y={0}
              textAnchor="middle"
              fontFamily="sans-serif"
              fontWeight={900}
              fontSize={38}
              fill="#f59e0b"
              stroke={O}
              strokeWidth={2.2}
            >
              ?
            </text>
          </g>
        );
      }
      default:
        return null;
    }
  };

  const headClip = `hc-${id}`;
  const bodyClip = `bc-${id}`;
  const skinGrad = `sg-${id}`;
  const bodyGrad = `bg-${id}`;

  return (
    <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s * (1 - squash)})`}>
      {shadow && !seated && <ellipse cx={0} cy={0} rx={58 * bx} ry={10} fill="rgba(0,0,0,0.2)" />}
      <g transform={`translate(0 ${bobY}) rotate(${effTilt} 0 -80)`}>
        {legs}
        <defs>
          <clipPath id={bodyClip}>
            <path d={bodyPath} />
          </clipPath>
          <clipPath id={headClip}>
            <path d={headPath} />
          </clipPath>
          <radialGradient id={skinGrad} cx="0.34" cy="0.3" r="0.72">
            <stop offset="0%" stopColor={skinLight} />
            <stop offset="70%" stopColor={skin} />
            <stop offset="100%" stopColor={skinDark} />
          </radialGradient>
          <linearGradient id={bodyGrad} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={bright} />
            <stop offset="55%" stopColor={bodyCol} />
            <stop offset="100%" stopColor={dark} />
          </linearGradient>
        </defs>

        <g transform={bx !== 1 ? `scale(${bx} 1)` : undefined}>
          <path d={bodyPath} fill={`url(#${bodyGrad})`} />
          <g clipPath={`url(#${bodyClip})`}>
            <path d="M 28 -204 L 56 -204 L 56 -90 L 18 -90 C 32 -130, 34 -168, 28 -204 Z" fill={dark} opacity={0.35} />
            <path d="M -38 -194 C -46 -166, -48 -134, -44 -96" stroke="rgba(255,255,255,0.25)" strokeWidth={2.8} fill="none" strokeLinecap="round" />
            {back ? <path d="M 0 -198 V -92" stroke="rgba(0,0,0,0.22)" strokeWidth={2.8} /> : outfitDetail()}
          </g>
          <path d={bodyPath} fill="none" stroke={O} strokeWidth={3.6} strokeLinejoin="round" />
        </g>

        {p.front}
        {arm("L", armL, armLenL, p.handL)}
        {arm("R", armR, armLenR, p.handR)}

        <rect x={-11} y={-222} width={22} height={26} rx={6} fill={skinDark} stroke={O} strokeWidth={3.2} />

        <g transform={headTilt || headY ? `translate(0 ${headY}) rotate(${headTilt} 0 -214)` : undefined}>
          {hairBack()}
          {hair !== "hijab" && (
            <>
              <ellipse cx={-55} cy={-266} rx={8} ry={11.5} fill={skin} stroke={O} strokeWidth={3.4} />
              <ellipse cx={55} cy={-266} rx={8} ry={11.5} fill={skinDark} stroke={O} strokeWidth={3.4} />
            </>
          )}
          <path d={headPath} fill={`url(#${skinGrad})`} />
          <g clipPath={`url(#${headClip})`}>
            <path d="M 32 -330 L 64 -330 L 64 -210 L -18 -210 C 20 -224, 42 -260, 32 -330 Z" fill={skinDark} opacity={0.28} />
            {!back && emoteFaceEl()}
          </g>
          <path d={headPath} fill="none" stroke={O} strokeWidth={3.6} strokeLinejoin="round" />
          {back ? (
            hair === "bald" ? (
              hairFront()
            ) : (
              <path
                d={
                  hair === "bob" || hair === "long" || hair === "hijab"
                    ? "M -62 -254 C -70 -364, 70 -364, 62 -254 L 66 -202 C 34 -194, -34 -194, -66 -202 Z"
                    : "M -58 -254 C -66 -356, 66 -356, 58 -254 C 34 -238, -34 -238, -58 -254 Z"
                }
                fill={hc}
                stroke={O}
                strokeWidth={3.8}
                strokeLinejoin="round"
              />
            )
          ) : (
            <>
              {beardEl()}
              {hairFront()}
              {browsEl()}
              {eyesEl()}
              {noseEl}
              {stressed && (
                <g stroke={skinDark} strokeWidth={2.2} fill="none" strokeLinecap="round" opacity={0.85}>
                  <path d={`M ${eyeL - 8} ${eyY + 11} Q ${eyeL} ${eyY + 14} ${eyeL + 8} ${eyY + 11}`} />
                  <path d={`M ${eyeR - 8} ${eyY + 11} Q ${eyeR} ${eyY + 14} ${eyeR + 8} ${eyY + 11}`} />
                </g>
              )}
              {elder && (
                <g stroke={skinDark} strokeWidth={2} fill="none" strokeLinecap="round" opacity={0.8}>
                  <path d={`M ${-14 + ex * 0.5} ${-304 + ey} Q ${ex * 0.5} ${-307 + ey} ${14 + ex * 0.5} ${-304 + ey}`} />
                  <path d={`M ${mx - 19} ${my - 9} Q ${mx - 23} ${my + 1} ${mx - 16} ${my + 9}`} />
                  <path d={`M ${mx + 19} ${my - 9} Q ${mx + 23} ${my + 1} ${mx + 16} ${my + 9}`} />
                </g>
              )}
              {mouthEl()}
              {hatEl()}
              {emoteEl()}
            </>
          )}
        </g>
      </g>
    </g>
  );
};

const GlassFrames: React.FC<{ l: number; r: number; y: number }> = ({ l, r, y }) => (
  <g fill="rgba(255,255,255,0.16)" stroke={O} strokeWidth={2.8}>
    <rect x={l - 16} y={y - 11} width={32} height={22} rx={6} />
    <rect x={r - 16} y={y - 11} width={32} height={22} rx={6} />
    <path d={`M ${l + 16} ${y - 3} H ${r - 16}`} fill="none" />
  </g>
);

const Fedora: React.FC = () => (
  <g stroke={O} strokeWidth={3.8} strokeLinejoin="round">
    <path d="M -88 -304 C -54 -318, 54 -318, 88 -304 C 80 -292, -80 -292, -88 -304 Z" fill="#4a3b2c" />
    <path d="M -50 -308 C -52 -352, -26 -368, 0 -364 C 26 -368, 52 -352, 50 -308 Z" fill="#4a3b2c" />
    <path d="M -50 -318 H 50" stroke="#1d1712" strokeWidth={8} />
  </g>
);

/* ---------- generic cast archetypes (spread into <Guy {...CAST.ceo} />) ----------
   Make a real public figure recognisable by 1-2 signature cues only (clothing, hair colour/shape, glasses),
   never by copying a photo. Put story-specific characters in cast.ts. */
export const CAST = {
  ceo: { hair: "slick" as Hair, hairColor: "#8f8f8f", outfit: "jacket" as Outfit, color: "#1f1f22", skin: SKIN.tan, id: "ceo" },
  founderYoung: { hair: "slick" as Hair, hairColor: "#1f1a17", outfit: "jacket" as Outfit, color: "#1f1f22", skin: SKIN.tan, id: "founder-y" },
  billionaire: { hair: "messy" as Hair, hairColor: "#3a2b22", outfit: "tee" as Outfit, color: "#232326", skin: SKIN.light, id: "billionaire" },
  spokes: { hair: "bob" as Hair, hairColor: "#5a3a26", outfit: "suit" as Outfit, color: "#3d4f7a", accent: "#e8e2d6", skin: SKIN.light, id: "spokes" },
  spy: { hair: "bob" as Hair, hairColor: "#141414", outfit: "trench" as Outfit, color: "#b89a6a", skin: SKIN.light, eyes: "shades" as Eyes, hat: true, id: "spy" },
  viewer: { hair: "short" as Hair, hairColor: "#2a211b", outfit: "hoodie" as Outfit, color: "#3f6e5a", skin: SKIN.brown, id: "viewer" },
  partner: { hair: "bald" as Hair, hairColor: "#6b5a4a", outfit: "suit" as Outfit, color: "#5b4a3a", accent: "#2f6d9e", skin: SKIN.light, eyes: "glasses" as Eyes, id: "partner" },
  journalist: { hair: "short" as Hair, hairColor: "#5a3a26", outfit: "shirt" as Outfit, color: "#d9c9a0", skin: SKIN.light, eyes: "glasses" as Eyes, id: "journalist" },
  anchor: { hair: "short" as Hair, hairColor: "#3a2a20", outfit: "suit" as Outfit, color: "#2d3550", accent: "#c23b3b", skin: SKIN.light, id: "anchor" },
  grandma: { hair: "bun" as Hair, hairColor: "#cbd5e1", outfit: "sweater" as Outfit, color: "#be185d", bottom: "skirt" as Bottom, pantsColor: "#334155", skin: SKIN.tan, eyes: "glasses" as Eyes, elder: true, cane: true, armR: 22, id: "grandma" },
  grandpa: { hair: "bald" as Hair, hairColor: "#cbd5e1", outfit: "vest" as Outfit, color: "#78350f", beard: "mustache" as Beard, pantsColor: "#44403c", skin: SKIN.light, eyes: "glasses" as Eyes, elder: true, cane: true, armR: 22, id: "grandpa" },
  scientist: { hair: "bald" as Hair, hairColor: "#64748b", outfit: "labcoat" as Outfit, color: "#0284c7", accent: "#dc2626", beard: "full" as Beard, skin: SKIN.light, eyes: "glasses" as Eyes, id: "scientist" },
  chef: { hair: "curly" as Hair, hairColor: "#27272a", outfit: "apron" as Outfit, color: "#b91c1c", hat: "chef" as Hat, skin: SKIN.dark, id: "chef" },
  student: { hair: "ponytail" as Hair, hairColor: "#451a03", outfit: "polo" as Outfit, color: "#e11d48", bottom: "skirt" as Bottom, pantsColor: "#1e293b", build: "slim" as Build, skin: SKIN.light, id: "student" },
  gamer: { hair: "messy" as Hair, hairColor: "#1e293b", outfit: "hoodie" as Outfit, color: "#4f46e5", accent: "#22c55e", hat: "headset" as Hat, build: "slim" as Build, skin: SKIN.light, id: "gamer" },
  hijabi: { hair: "hijab" as Hair, hairColor: "#1e293b", outfit: "trench" as Outfit, color: "#b89a6a", bottom: "skirt" as Bottom, pantsColor: "#334155", skin: SKIN.tan, id: "hijabi" },
};
