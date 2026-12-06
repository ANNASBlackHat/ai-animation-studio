import React from "react";
import { random } from "remotion";

export const O = "#2b2622"; // outline
export const SKIN = { light: "#f3cfae", tan: "#e0aa7e", brown: "#b97c52", dark: "#7c4f33" };

export type Hair = "short" | "slick" | "bob" | "curly" | "bald" | "messy" | "none";
export type Outfit = "hoodie" | "suit" | "jacket" | "tee" | "shirt" | "trench" | "sweater";
export type Eyes = "dot" | "glasses" | "shades" | "wide" | "closed";
export type Mouth = "smile" | "grin" | "flat" | "frown" | "open" | "o";
export type Brows = "flat" | "up" | "down" | "worried" | "none";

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
  eyes?: Eyes;
  mouth?: Mouth;
  brows?: Brows;
  talk?: boolean;
  look?: number;
  lookY?: number;
  walk?: number | null;
  armL?: number | null;
  armR?: number | null;
  armLenL?: number;
  armLenR?: number;
  seated?: boolean;
  hat?: boolean;
  bob?: number;
  shadow?: boolean;
  front?: React.ReactNode; // drawn over body (local coords)
  handR?: React.ReactNode; // drawn at right hand
  handL?: React.ReactNode;
  tilt?: number;
  squash?: number;
  back?: boolean;
};

const shade = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, Math.min(255, Math.round(((n >> 16) & 255) * k)));
  const g = Math.max(0, Math.min(255, Math.round(((n >> 8) & 255) * k)));
  const b = Math.max(0, Math.min(255, Math.round((n & 255) * k)));
  return `rgb(${r},${g},${b})`;
};

const SH = { L: [-50, -172] as const, R: [50, -172] as const };
export const handPos = (side: "L" | "R", ang: number, len = 74) => {
  const r = (ang * Math.PI) / 180;
  const [sx, sy] = SH[side];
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
    eyes = "dot",
    mouth = "smile",
    brows = "flat",
    talk = false,
    look = 0,
    lookY = 0,
    walk = null,
    armL = null,
    armR = null,
    armLenL = 74,
    armLenR = 74,
    seated = false,
    hat = false,
    bob = 1,
    shadow = true,
    tilt = 0,
    squash = 0,
    back = false,
  } = p;
  const seed = random(id) * 1000;
  // idle breathing / walk bob
  const walking = walk !== null;
  const ph = walking ? (walk as number) * 0.42 : 0;
  const bobY = walking ? -Math.abs(Math.sin(ph)) * 8 : Math.sin((f + seed) / 22) * 1.6 * bob;
  const sw = walking ? Math.sin(ph) * 22 : 0;
  // blink
  const bt = (f + Math.floor(seed)) % 97;
  const blink = bt < 4;
  // talk mouth
  const talkOpen = talk ? 0.35 + 0.65 * Math.abs(Math.sin((f + seed) * 0.9) * Math.sin((f + seed) * 0.37 + 1)) : 0;
  const ex = look * 8;
  const ey = lookY * 5;
  const bodyCol = color;
  const dark = shade(bodyCol, 0.78);
  const skinDark = shade(skin, 0.85);
  const hc = hairColor;

  const legs = !seated && (
    <g stroke={O} strokeWidth={6} strokeLinecap="round" fill="none">
      <path d={`M -16 -76 L ${-16 + sw} -4 l ${-8} 0`} />
      <path d={`M 16 -76 L ${16 - sw} -4 l 8 0`} />
    </g>
  );

  const body = "M -40 -204 C -50 -172, -66 -126, -66 -98 C -66 -72, -42 -66, 0 -66 C 42 -66, 66 -72, 66 -98 C 66 -126, 50 -172, 40 -204 Z";

  const outfitDetail = () => {
    switch (outfit) {
      case "hoodie":
        return (
          <g>
            <path d="M -42 -202 C -30 -186, 30 -186, 42 -202" fill={dark} stroke={O} strokeWidth={4} />
            <path d="M -10 -190 L -12 -160 M 10 -190 L 12 -160" stroke={O} strokeWidth={3} strokeLinecap="round" />
            <path d="M -36 -112 H 36" stroke={dark} strokeWidth={4} />
          </g>
        );
      case "suit":
        return (
          <g>
            <path d="M -22 -204 L 0 -150 L 22 -204 Z" fill="#f4f1ea" stroke={O} strokeWidth={3} />
            <path d="M -6 -196 L 6 -196 L 9 -156 L 0 -146 L -9 -156 Z" fill={accent} stroke={O} strokeWidth={2.5} />
            <path d="M -24 -204 L -4 -140 M 24 -204 L 4 -140" stroke={O} strokeWidth={3} fill="none" />
            <circle cx={0} cy={-118} r={3} fill={O} />
          </g>
        );
      case "jacket":
        return (
          <g>
            <path d="M -20 -204 L 0 -158 L 20 -204 Z" fill="#141414" />
            <path d="M -26 -204 L -8 -150 L -16 -118 M 26 -204 L 8 -150 L 16 -118" stroke="#5b5b5f" strokeWidth={4} fill="none" strokeLinejoin="round" />
            <path d="M 0 -150 V -70" stroke="#55555a" strokeWidth={3} />
            <path d="M -50 -150 C -46 -130, -46 -110, -50 -96" stroke="#47474b" strokeWidth={3} fill="none" />
            <path d="M 30 -190 C 40 -170, 46 -150, 48 -130" stroke="rgba(255,255,255,0.18)" strokeWidth={5} fill="none" strokeLinecap="round" />
          </g>
        );
      case "tee":
        return <path d="M -24 -203 C -16 -188, 16 -188, 24 -203" fill={dark} stroke={O} strokeWidth={3.5} />;
      case "shirt":
        return (
          <g>
            <path d="M -26 -204 L -4 -184 L -14 -170 Z M 26 -204 L 4 -184 L 14 -170 Z" fill="#f7f7f2" stroke={O} strokeWidth={3} strokeLinejoin="round" />
            <path d="M 0 -184 V -72" stroke={dark} strokeWidth={3} />
            {[-160, -136, -112].map((yy) => (
              <circle key={yy} cx={6} cy={yy} r={2.6} fill={O} />
            ))}
          </g>
        );
      case "trench":
        return (
          <g>
            <path d="M -42 -204 L -20 -160 L -6 -200 Z M 42 -204 L 20 -160 L 6 -200 Z" fill={dark} stroke={O} strokeWidth={3.5} strokeLinejoin="round" />
            <rect x={-66} y={-122} width={132} height={14} fill={dark} stroke={O} strokeWidth={3} />
            <rect x={-10} y={-125} width={20} height={20} rx={3} fill="none" stroke={O} strokeWidth={3} />
            <path d="M 0 -160 V -70" stroke={O} strokeWidth={3} />
          </g>
        );
      case "sweater":
        return (
          <g>
            <path d="M -30 -203 C -20 -184, 20 -184, 30 -203" fill={dark} stroke={O} strokeWidth={3.5} />
            <path d="M -60 -94 H 60" stroke={dark} strokeWidth={5} />
          </g>
        );
    }
  };

  const arm = (side: "L" | "R", ang: number | null, len: number, node?: React.ReactNode) => {
    if (ang === null) return null;
    const [sx, sy] = SH[side];
    const [hx, hy] = handPos(side, ang, len);
    const r = (ang * Math.PI) / 180;
    const dir = side === "L" ? -1 : 1;
    // elbow bend slightly
    const ex2 = sx + Math.sin(r) * len * 0.5 * dir + (side === "L" ? -6 : 6);
    const ey2 = sy + Math.cos(r) * len * 0.5 + 4;
    return (
      <g>
        <path d={`M ${sx} ${sy} Q ${ex2} ${ey2} ${hx} ${hy}`} stroke={O} strokeWidth={6} fill="none" strokeLinecap="round" />
        {node && <g transform={`translate(${hx} ${hy})`}>{node}</g>}
        <circle cx={hx} cy={hy} r={9} fill={skin} stroke={O} strokeWidth={3.5} />
      </g>
    );
  };

  const hairBack = () => {
    if (hair === "bob")
      return <path d="M -76 -262 C -82 -336, 82 -336, 76 -262 L 80 -196 C 68 -186, 52 -192, 48 -206 L -48 -206 C -52 -192, -68 -186, -80 -196 Z" fill={hc} stroke={O} strokeWidth={5} strokeLinejoin="round" />;
    return null;
  };
  const hairFront = () => {
    switch (hair) {
      case "short":
        return <path d="M -68 -258 C -74 -320, -28 -342, 8 -338 C 50 -334, 76 -304, 68 -256 C 62 -280, 44 -296, 12 -298 C -22 -300, -54 -288, -68 -258 Z" fill={hc} stroke={O} strokeWidth={5} strokeLinejoin="round" />;
      case "slick":
        return (
          <g>
            <path d="M -67 -266 C -70 -326, -26 -350, 12 -346 C 54 -342, 78 -312, 68 -264 C 58 -292, 34 -306, 4 -306 C -28 -306, -54 -292, -67 -266 Z" fill={hc} stroke={O} strokeWidth={5} strokeLinejoin="round" />
            <path d="M -24 -332 C 6 -338, 30 -330, 46 -316" stroke="rgba(255,255,255,0.3)" strokeWidth={4} fill="none" strokeLinecap="round" />
          </g>
        );
      case "bob":
        return <path d="M -68 -262 C -64 -326, 64 -326, 68 -262 C 44 -298, -26 -304, -68 -262 Z" fill={hc} stroke={O} strokeWidth={5} strokeLinejoin="round" />;
      case "curly":
        return (
          <g fill={hc} stroke={O} strokeWidth={4.5}>
            {[-56, -34, -10, 14, 38, 58].map((cx, i) => (
              <circle key={i} cx={cx} cy={-300 - (i % 2) * 10 + Math.abs(cx) * 0.25} r={22} />
            ))}
            <path d="M -64 -280 C -40 -296, 40 -296, 64 -280 L 60 -300 L -60 -300 Z" stroke="none" />
          </g>
        );
      case "bald":
        return (
          <g fill={hc} stroke={O} strokeWidth={4}>
            <path d="M -68 -250 C -72 -276, -62 -292, -50 -296 C -54 -280, -56 -266, -54 -248 Z" />
            <path d="M 68 -250 C 72 -276, 62 -292, 50 -296 C 54 -280, 56 -266, 54 -248 Z" />
          </g>
        );
      case "messy":
        return <path d="M -68 -262 C -72 -322, -22 -350, 22 -342 C 62 -334, 78 -302, 68 -258 C 60 -280, 46 -288, 36 -286 L 28 -304 C 8 -294, -34 -294, -68 -262 Z" fill={hc} stroke={O} strokeWidth={5} strokeLinejoin="round" />;
      default:
        return null;
    }
  };

  const eyeL = -22 + ex;
  const eyeR = 22 + ex;
  const eyY = -262 + ey;
  const eyesEl = () => {
    if (eyes === "closed" || blink)
      return (
        <g stroke={O} strokeWidth={4} fill="none" strokeLinecap="round">
          <path d={`M ${eyeL - 7} ${eyY} Q ${eyeL} ${eyY + (eyes === "closed" ? -6 : 2)} ${eyeL + 7} ${eyY}`} />
          <path d={`M ${eyeR - 7} ${eyY} Q ${eyeR} ${eyY + (eyes === "closed" ? -6 : 2)} ${eyeR + 7} ${eyY}`} />
          {eyes === "glasses" && <GlassFrames l={eyeL} r={eyeR} y={eyY} />}
        </g>
      );
    if (eyes === "wide")
      return (
        <g>
          {[eyeL, eyeR].map((cx, i) => (
            <g key={i}>
              <circle cx={cx} cy={eyY} r={12} fill="#fff" stroke={O} strokeWidth={3} />
              <circle cx={cx + look * 3} cy={eyY + lookY * 2} r={5} fill={O} />
            </g>
          ))}
        </g>
      );
    if (eyes === "shades")
      return (
        <g>
          <rect x={eyeL - 20} y={eyY - 12} width={38} height={24} rx={8} fill="#121212" stroke={O} strokeWidth={3} />
          <rect x={eyeR - 18} y={eyY - 12} width={38} height={24} rx={8} fill="#121212" stroke={O} strokeWidth={3} />
          <path d={`M ${eyeL + 18} ${eyY - 4} H ${eyeR - 18}`} stroke={O} strokeWidth={3} />
          <path d={`M ${eyeL - 12} ${eyY - 6} l 8 0`} stroke="rgba(255,255,255,0.5)" strokeWidth={3} strokeLinecap="round" />
        </g>
      );
    return (
      <g>
        <ellipse cx={eyeL} cy={eyY} rx={5.5} ry={6.8} fill={O} />
        <ellipse cx={eyeR} cy={eyY} rx={5.5} ry={6.8} fill={O} />
        {eyes === "glasses" && <GlassFrames l={eyeL} r={eyeR} y={eyY} />}
      </g>
    );
  };

  const browsEl = () => {
    if (brows === "none") return null;
    const by = -286 + ey;
    const d =
      brows === "up"
        ? [`M ${eyeL - 12} ${by - 8} Q ${eyeL} ${by - 14} ${eyeL + 12} ${by - 8}`, `M ${eyeR - 12} ${by - 8} Q ${eyeR} ${by - 14} ${eyeR + 12} ${by - 8}`]
        : brows === "down"
          ? [`M ${eyeL - 12} ${by - 6} L ${eyeL + 12} ${by + 2}`, `M ${eyeR - 12} ${by + 2} L ${eyeR + 12} ${by - 6}`]
          : brows === "worried"
            ? [`M ${eyeL - 12} ${by + 2} L ${eyeL + 12} ${by - 6}`, `M ${eyeR - 12} ${by - 6} L ${eyeR + 12} ${by + 2}`]
            : [`M ${eyeL - 11} ${by} L ${eyeL + 11} ${by}`, `M ${eyeR - 11} ${by} L ${eyeR + 11} ${by}`];
    return (
      <g stroke={O} strokeWidth={4} strokeLinecap="round" fill="none">
        <path d={d[0]} />
        <path d={d[1]} />
      </g>
    );
  };

  const mx = look * 7;
  const my = -224 + ey;
  const mouthEl = () => {
    if (talk) {
      const h = 3 + talkOpen * 15;
      return (
        <g>
          <path d={`M ${mx - 13} ${my - 4} Q ${mx} ${my - 4 + h * 1.6} ${mx + 13} ${my - 4} Z`} fill="#5a2a24" stroke={O} strokeWidth={3.5} strokeLinejoin="round" />
          {h > 9 && <path d={`M ${mx - 6} ${my + h * 0.9} Q ${mx} ${my + h * 0.6} ${mx + 6} ${my + h * 0.9}`} fill="#e07a6e" stroke="none" />}
        </g>
      );
    }
    switch (mouth) {
      case "smile":
        return <path d={`M ${mx - 14} ${my - 4} Q ${mx} ${my + 8} ${mx + 14} ${my - 4}`} stroke={O} strokeWidth={4} fill="none" strokeLinecap="round" />;
      case "grin":
        return (
          <g>
            <path d={`M ${mx - 18} ${my - 6} Q ${mx} ${my + 22} ${mx + 18} ${my - 6} Z`} fill="#5a2a24" stroke={O} strokeWidth={3.5} strokeLinejoin="round" />
            <path d={`M ${mx - 14} ${my - 4} H ${mx + 14}`} stroke="#fff" strokeWidth={4} />
          </g>
        );
      case "flat":
        return <path d={`M ${mx - 10} ${my} H ${mx + 10}`} stroke={O} strokeWidth={4} strokeLinecap="round" />;
      case "frown":
        return <path d={`M ${mx - 13} ${my + 4} Q ${mx} ${my - 6} ${mx + 13} ${my + 4}`} stroke={O} strokeWidth={4} fill="none" strokeLinecap="round" />;
      case "open":
        return <ellipse cx={mx} cy={my + 2} rx={10} ry={13} fill="#5a2a24" stroke={O} strokeWidth={3.5} />;
      case "o":
        return <circle cx={mx} cy={my + 2} r={7} fill="#5a2a24" stroke={O} strokeWidth={3} />;
    }
  };

  const clipId = `cl-${id}`;
  const bodyClip = `bc-${id}`;
  return (
    <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s * (1 - squash)})`}>
      {shadow && !seated && <ellipse cx={0} cy={0} rx={64} ry={11} fill="rgba(0,0,0,0.18)" />}
      <g transform={`translate(0 ${bobY}) rotate(${tilt} 0 -80)`}>
        {legs}
        {/* body */}
        <defs>
          <clipPath id={bodyClip}>
            <path d={body} />
          </clipPath>
          <clipPath id={clipId}>
            <circle cx={0} cy={-262} r={66} />
          </clipPath>
        </defs>
        <path d={body} fill={bodyCol} />
        <g clipPath={`url(#${bodyClip})`}>
          <ellipse cx={58} cy={-120} rx={36} ry={110} fill="rgba(0,0,0,0.13)" />
          {back ? <path d="M 0 -200 V -70" stroke="rgba(0,0,0,0.25)" strokeWidth={3} /> : outfitDetail()}
        </g>
        <path d={body} fill="none" stroke={O} strokeWidth={5} strokeLinejoin="round" />
        {p.front}
        {arm("L", armL, armLenL, p.handL)}
        {arm("R", armR, armLenR, p.handR)}
        {/* head */}
        <g transform={`translate(0 0)`}>
          {hairBack()}
          <ellipse cx={-64} cy={-258} rx={9} ry={13} fill={skin} stroke={O} strokeWidth={4} />
          <ellipse cx={64} cy={-258} rx={9} ry={13} fill={skin} stroke={O} strokeWidth={4} />
          <circle cx={0} cy={-262} r={66} fill={skin} />
          <g clipPath={`url(#${clipId})`}>
            <circle cx={34} cy={-250} r={62} fill={skinDark} opacity={0.55} />
            <circle cx={-6} cy={-266} r={58} fill={skin} />
          </g>
          <circle cx={0} cy={-262} r={66} fill="none" stroke={O} strokeWidth={5} />
          {back ? (
            hair === "bald" ? (
              hairFront()
            ) : (
              <path d={hair === "bob" ? "M -74 -248 C -80 -336, 80 -336, 74 -248 L 78 -200 C 40 -190, -40 -190, -78 -200 Z" : "M -67 -246 C -74 -334, 74 -334, 67 -246 C 40 -228, -40 -228, -67 -246 Z"} fill={hc} stroke={O} strokeWidth={5} strokeLinejoin="round" />
            )
          ) : (
            <>
              {hairFront()}
              {browsEl()}
              {eyesEl()}
              {mouthEl()}
            </>
          )}
          {hat && <Fedora />}
        </g>
      </g>
    </g>
  );
};

const GlassFrames: React.FC<{ l: number; r: number; y: number }> = ({ l, r, y }) => (
  <g fill="rgba(255,255,255,0.12)" stroke={O} strokeWidth={3}>
    <rect x={l - 19} y={y - 13} width={38} height={26} rx={7} />
    <rect x={r - 19} y={y - 13} width={38} height={26} rx={7} />
    <path d={`M ${l + 19} ${y - 3} H ${r - 19}`} fill="none" />
  </g>
);

const Fedora: React.FC = () => (
  <g stroke={O} strokeWidth={5} strokeLinejoin="round">
    <path d="M -98 -300 C -60 -316, 60 -316, 98 -300 C 90 -288, -90 -288, -98 -300 Z" fill="#4a3b2c" />
    <path d="M -56 -304 C -58 -350, -30 -368, 0 -364 C 30 -368, 58 -350, 56 -304 Z" fill="#4a3b2c" />
    <path d="M -56 -316 H 56" stroke="#1d1712" strokeWidth={9} />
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
};
