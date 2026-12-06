import React from "react";
import { random } from "remotion";
import { mono } from "./kit";

export const O = "#2b2622";
export const SKIN = { light: "#f3cfae", tan: "#e0aa7e", brown: "#b97c52", dark: "#7c4f33" };

export type Hair = "short" | "slick" | "bob" | "curly" | "bald" | "messy" | "none";
export type Outfit = "hoodie" | "suit" | "jacket" | "tee" | "shirt" | "trench" | "sweater" | "apron";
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
  bob?: number;
  shadow?: boolean;
  front?: React.ReactNode;
  handR?: React.ReactNode;
  handL?: React.ReactNode;
  tilt?: number;
  squash?: number;
  back?: boolean;
  stressed?: boolean;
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
    bob = 1,
    shadow = true,
    tilt = 0,
    squash = 0,
    back = false,
    stressed = false,
  } = p;

  const seed = random(id) * 1000;
  const walking = walk !== null;
  const ph = walking ? (walk as number) * 0.42 : 0;
  const bobY = walking ? -Math.abs(Math.sin(ph)) * 8 : Math.sin((f + seed) / 22) * 1.6 * bob;
  const sw = walking ? Math.sin(ph) * 22 : 0;
  const bt = (f + Math.floor(seed)) % 97;
  const blink = bt < 4;
  const talkOpen = talk ? 0.35 + 0.65 * Math.abs(Math.sin((f + seed) * 0.9) * Math.sin((f + seed) * 0.37 + 1)) : 0;
  const ex = look * 8;
  const ey = lookY * 5;
  const bodyCol = color;
  const dark = shade(bodyCol, 0.76);
  const bright = shade(bodyCol, 1.12);
  const skinDark = shade(skin, 0.86);
  const skinLight = shade(skin, 1.07);
  const hc = hairColor;

  const legs = !seated && (
    <g stroke={O} strokeWidth={6} strokeLinecap="round" fill="none">
      <path d={`M -16 -76 L ${-16 + sw} -4 l -8 0`} />
      <path d={`M 16 -76 L ${16 - sw} -4 l 8 0`} />
    </g>
  );

  const body = "M -40 -204 C -50 -172, -66 -126, -66 -98 C -66 -72, -42 -66, 0 -66 C 42 -66, 66 -72, 66 -98 C 66 -126, 50 -172, 40 -204 Z";

  const outfitDetail = () => {
    switch (outfit) {
      case "hoodie":
        return (
          <g>
            <path d="M -42 -202 C -30 -186, 30 -186, 42 -202" fill={dark} stroke={O} strokeWidth={3.5} />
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
            <path d="M -20 -204 L 0 -158 L 20 -204 Z" fill="#18181b" />
            <path d="M -26 -204 L -8 -150 L -16 -118 M 26 -204 L 8 -150 L 16 -118" stroke="#5b5b5f" strokeWidth={4} fill="none" strokeLinejoin="round" />
            <path d="M 0 -150 V -70" stroke="#55555a" strokeWidth={3} />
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
          </g>
        );
      case "sweater":
        return (
          <g>
            <path d="M -30 -203 C -20 -184, 20 -184, 30 -203" fill={dark} stroke={O} strokeWidth={3.5} />
            <path d="M -60 -94 H 60" stroke={dark} strokeWidth={5} />
          </g>
        );
      case "apron":
        return (
          <g>
            <path d="M -38 -195 H 38 L 48 -72 H -48 Z" fill="#f7f5ef" stroke={O} strokeWidth={3.5} strokeLinejoin="round" />
            <path d="M -24 -195 V -206 M 24 -195 V -206" stroke={O} strokeWidth={3} />
            <rect x={-22} y={-132} width={44} height={24} rx={4} fill="#e6e1d5" stroke={O} strokeWidth={2.5} />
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

  // Fixed hair="bob": raised control points (-348) so skull top is fully covered!
  const hairBack = () => {
    if (hair === "bob")
      return (
        <path
          d="M -78 -262 C -84 -352, 84 -352, 78 -262 L 82 -192 C 68 -182, 52 -188, 48 -204 L -48 -204 C -52 -188, -68 -182, -82 -192 Z"
          fill={hc}
          stroke={O}
          strokeWidth={4.5}
          strokeLinejoin="round"
        />
      );
    return null;
  };
  const hairFront = () => {
    switch (hair) {
      case "short":
        return <path d="M -68 -258 C -74 -322, -28 -344, 8 -340 C 50 -336, 76 -306, 68 -256 C 62 -280, 44 -296, 12 -298 C -22 -300, -54 -288, -68 -258 Z" fill={hc} stroke={O} strokeWidth={4.5} strokeLinejoin="round" />;
      case "slick":
        return (
          <g>
            <path d="M -67 -266 C -70 -328, -26 -352, 12 -348 C 54 -344, 78 -314, 68 -264 C 58 -292, 34 -306, 4 -306 C -28 -306, -54 -292, -67 -266 Z" fill={hc} stroke={O} strokeWidth={4.5} strokeLinejoin="round" />
            <path d="M -24 -332 C 6 -338, 30 -330, 46 -316" stroke="rgba(255,255,255,0.28)" strokeWidth={3.5} fill="none" strokeLinecap="round" />
          </g>
        );
      case "bob":
        return (
          <g>
            <path d="M -70 -260 C -74 -348, 74 -348, 70 -260 C 44 -298, -26 -304, -70 -260 Z" fill={hc} stroke={O} strokeWidth={4.5} strokeLinejoin="round" />
            <path d="M -34 -322 C -10 -332, 18 -332, 36 -318" stroke="rgba(255,255,255,0.2)" strokeWidth={3} fill="none" strokeLinecap="round" />
          </g>
        );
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
        return <path d="M -68 -262 C -72 -324, -22 -352, 22 -344 C 62 -336, 78 -304, 68 -258 C 60 -280, 46 -288, 36 -286 L 28 -304 C 8 -294, -34 -294, -68 -262 Z" fill={hc} stroke={O} strokeWidth={4.5} strokeLinejoin="round" />;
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
  const skinGrad = `sg-${id}`;
  const bodyGrad = `bg-${id}`;

  return (
    <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s * (1 - squash)})`}>
      {shadow && !seated && <ellipse cx={0} cy={0} rx={64} ry={11} fill="rgba(0,0,0,0.2)" />}
      <g transform={`translate(0 ${bobY}) rotate(${tilt} 0 -80)`}>
        {legs}
        <defs>
          <clipPath id={bodyClip}>
            <path d={body} />
          </clipPath>
          <clipPath id={clipId}>
            <circle cx={0} cy={-262} r={66} />
          </clipPath>
          <radialGradient id={skinGrad} cx="0.34" cy="0.3" r="0.72">
            <stop offset="0%" stopColor={skinLight} />
            <stop offset="68%" stopColor={skin} />
            <stop offset="100%" stopColor={skinDark} />
          </radialGradient>
          <linearGradient id={bodyGrad} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={bright} />
            <stop offset="55%" stopColor={bodyCol} />
            <stop offset="100%" stopColor={dark} />
          </linearGradient>
        </defs>
        <path d={body} fill={`url(#${bodyGrad})`} />
        <g clipPath={`url(#${bodyClip})`}>
          {/* Rim highlight along left shoulder */}
          <path d="M -38 -198 C -48 -166, -60 -126, -60 -98" stroke="rgba(255,255,255,0.22)" strokeWidth={3} fill="none" strokeLinecap="round" />
          {back ? <path d="M 0 -200 V -70" stroke="rgba(0,0,0,0.25)" strokeWidth={3} /> : outfitDetail()}
        </g>
        <path d={body} fill="none" stroke={O} strokeWidth={4.5} strokeLinejoin="round" />
        {p.front}
        {arm("L", armL, armLenL, p.handL)}
        {arm("R", armR, armLenR, p.handR)}
        <g>
          {hairBack()}
          <ellipse cx={-64} cy={-258} rx={9} ry={13} fill={skin} stroke={O} strokeWidth={4} />
          <ellipse cx={64} cy={-258} rx={9} ry={13} fill={skin} stroke={O} strokeWidth={4} />
          <circle cx={0} cy={-262} r={66} fill={`url(#${skinGrad})`} />
          <g clipPath={`url(#${clipId})`}>
            {/* Subtle chin crescent shadow */}
            <path d="M -52 -208 Q 0 -184, 52 -208 L 66 -190 L -66 -190 Z" fill={skinDark} opacity={0.35} />
          </g>
          <circle cx={0} cy={-262} r={66} fill="none" stroke={O} strokeWidth={4.5} />
          {back ? (
            hair === "bald" ? (
              hairFront()
            ) : (
              <path
                d={
                  hair === "bob"
                    ? "M -74 -248 C -80 -344, 80 -344, 74 -248 L 78 -198 C 40 -188, -40 -188, -78 -198 Z"
                    : "M -67 -246 C -74 -336, 74 -336, 67 -246 C 40 -228, -40 -228, -67 -246 Z"
                }
                fill={hc}
                stroke={O}
                strokeWidth={4.5}
                strokeLinejoin="round"
              />
            )
          ) : (
            <>
              {hairFront()}
              {browsEl()}
              {eyesEl()}
              {stressed && (
                <g stroke={skinDark} strokeWidth={2.5} fill="none" strokeLinecap="round" opacity={0.85}>
                  <path d={`M ${eyeL - 9} ${eyY + 11} Q ${eyeL} ${eyY + 15} ${eyeL + 9} ${eyY + 11}`} />
                  <path d={`M ${eyeR - 9} ${eyY + 11} Q ${eyeR} ${eyY + 15} ${eyeR + 9} ${eyY + 11}`} />
                </g>
              )}
              {mouthEl()}
            </>
          )}
        </g>
      </g>
    </g>
  );
};

const GlassFrames: React.FC<{ l: number; r: number; y: number }> = ({ l, r, y }) => (
  <g fill="rgba(255,255,255,0.14)" stroke={O} strokeWidth={3}>
    <rect x={l - 19} y={y - 13} width={38} height={26} rx={7} />
    <rect x={r - 19} y={y - 13} width={38} height={26} rx={7} />
    <path d={`M ${l + 19} ${y - 3} H ${r - 19}`} fill="none" />
  </g>
);

export const CAST = {
  founder: { hair: "slick" as Hair, hairColor: "#2a2420", outfit: "jacket" as Outfit, color: "#262930", skin: SKIN.tan, id: "founder" },
  maya: { hair: "bob" as Hair, hairColor: "#3c261a", outfit: "sweater" as Outfit, color: "#3d6b5e", skin: SKIN.light, eyes: "glasses" as Eyes, id: "maya" },
  chef: { hair: "short" as Hair, hairColor: "#4a3526", outfit: "apron" as Outfit, color: "#c94c38", skin: SKIN.brown, id: "chef" },
};

/** Microservice Bot daemon sprite with 2-stop metallic shading, rim highlight, chest LED & steam puffs */
export const BotSprite: React.FC<{
  f: number;
  x: number;
  y: number;
  s?: number;
  ledText: string;
  ledColor?: string;
  talk?: boolean;
  steam?: number; // 0..1
  alert?: boolean;
  flip?: boolean;
}> = ({ f, x, y, s = 1, ledText, ledColor = "#f59e0b", talk = false, steam = 0, alert = false, flip = false }) => {
  const bob = Math.sin(f * 0.45) * 4;
  const wheelRot = (f * 18) % 360;
  return (
    <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
      <ellipse cx={0} cy={0} rx={58} ry={10} fill="rgba(0,0,0,0.22)" />
      <defs>
        <linearGradient id="botShell" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="55%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
        <linearGradient id="botHead" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f1f5f9" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>
      {/* Steam puffs when overheating */}
      {steam > 0 &&
        [0, 1, 2].map((i) => {
          const cyc = ((f * 0.06 + i * 0.33) % 1);
          const sy = -255 - cyc * 95;
          const sx = (i - 1) * 26 + Math.sin(cyc * 6) * 8;
          const r = 12 + cyc * 14;
          return <circle key={i} cx={sx} cy={sy} r={r} fill="rgba(255,255,255,0.85)" stroke="#94a3b8" strokeWidth={2.5} opacity={(1 - cyc) * steam} />;
        })}
      <g transform={`translate(0 ${bob})`}>
        {/* Wheels */}
        {[-32, 32].map((wx, idx) => (
          <g key={idx} transform={`translate(${wx} -18) rotate(${wheelRot})`}>
            <circle cx={0} cy={0} r={18} fill="#334155" stroke={O} strokeWidth={4} />
            <circle cx={0} cy={0} r={6} fill="#94a3b8" stroke={O} strokeWidth={2.5} />
            <path d="M -12 0 H 12 M 0 -12 V 12" stroke="#1e293b" strokeWidth={2.5} />
          </g>
        ))}
        {/* Torso */}
        <rect x={-56} y={-158} width={112} height={124} rx={20} fill="url(#botShell)" stroke={O} strokeWidth={4.5} />
        <path d="M -46 -150 H 46" stroke="rgba(255,255,255,0.55)" strokeWidth={3} strokeLinecap="round" />
        {/* Chest LED */}
        <rect x={-44} y={-138} width={88} height={48} rx={8} fill="#0f172a" stroke={O} strokeWidth={3.5} />
        <text x={0} y={-106} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={20} fill={ledColor}>
          {ledText}
        </text>
        {/* Neck */}
        <rect x={-14} y={-174} width={28} height={18} fill="#64748b" stroke={O} strokeWidth={3.5} />
        {/* Head */}
        <rect x={-48} y={-246} width={96} height={74} rx={18} fill="url(#botHead)" stroke={O} strokeWidth={4.5} />
        <path d="M -38 -239 H 36" stroke="rgba(255,255,255,0.65)" strokeWidth={3} strokeLinecap="round" />
        {/* Antenna */}
        <path d="M 0 -246 V -270" stroke={O} strokeWidth={4} />
        <circle cx={0} cy={-276} r={9} fill={alert ? "#ef4444" : "#38bdf8"} stroke={O} strokeWidth={3.5} />
        {/* Visor */}
        <rect x={-36} y={-232} width={72} height={38} rx={9} fill="#0f172a" stroke={O} strokeWidth={3} />
        {/* Eyes */}
        {alert ? (
          <g stroke="#ef4444" strokeWidth={4} strokeLinecap="round">
            <path d="M -22 -219 L -10 -207 M -10 -219 L -22 -207" />
            <path d="M 10 -219 L 22 -207 M 22 -219 L 10 -207" />
          </g>
        ) : (
          <g fill="#38bdf8">
            <rect x={-22} y={-219} width={10} height={12} rx={3} />
            <rect x={12} y={-219} width={10} height={12} rx={3} />
          </g>
        )}
        {/* Mouth bar (pulses when talking) */}
        <rect
          x={-18}
          y={-186}
          width={36}
          height={talk ? 4 + Math.abs(Math.sin(f * 0.9)) * 7 : 4}
          rx={2}
          fill={alert ? "#ef4444" : "#38bdf8"}
        />
      </g>
    </g>
  );
};
