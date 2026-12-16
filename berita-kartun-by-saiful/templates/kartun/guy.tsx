/**
 * Editorial Cel-Shaded Character Rig (V3).
 * Reusable starter-kit template for Remotion SVG scenes.
 */
import React from "react";
import { random } from "remotion";

export const O = "#231f20";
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
  hat?: boolean;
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

const SH = { L: [-46, -182] as const, R: [46, -182] as const };
export const handPos = (side: "L" | "R", ang: number, len = 76) => {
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
    armL = 12,
    armR = 12,
    armLenL = 76,
    armLenR = 76,
    seated = false,
    hat = false,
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
  const bobY = walking ? -Math.abs(Math.sin(ph)) * 7 : Math.sin((f + seed) / 22) * 1.5 * bob;
  const sw = walking ? Math.sin(ph) * 24 : 0;
  const liftL = walking ? Math.max(0, Math.cos(ph)) * 9 : 0;
  const liftR = walking ? Math.max(0, -Math.cos(ph)) * 9 : 0;
  const bt = (f + Math.floor(seed)) % 97;
  const blink = bt < 4;
  const talkOpen = talk ? 0.35 + 0.65 * Math.abs(Math.sin((f + seed) * 0.9) * Math.sin((f + seed) * 0.37 + 1)) : 0;

  const ex = look * 7;
  const ey = lookY * 4.5;
  const bodyCol = color;
  const dark = shade(bodyCol, 0.74);
  const bright = shade(bodyCol, 1.12);
  const skinDark = shade(skin, 0.84);
  const skinLight = shade(skin, 1.06);
  const hc = hairColor;
  const hairHi = shade(hc, 1.28);
  const pantsCol = outfit === "suit" ? dark : "#283040";
  const pantsDark = shade(pantsCol, 0.75);

  const headPath =
    "M -56 -272 C -58 -310, -34 -330, 0 -330 C 34 -330, 58 -310, 56 -272 C 55 -240, 34 -214, 0 -214 C -34 -214, -55 -240, -56 -272 Z";

  const bodyPath =
    "M -42 -198 C -20 -204, 20 -204, 42 -198 C 52 -176, 54 -134, 48 -92 L -48 -92 C -54 -134, -52 -176, -42 -198 Z";

  const drawLeg = (side: "L" | "R", swing: number, lift: number, col: string) => {
    const hx = side === "L" ? -18 : 18;
    const fx = hx + swing;
    const fy = -10 - lift;
    const kx = (hx + fx) * 0.5 + (side === "L" ? -2 : 2);
    const ky = (-94 + fy) * 0.5;
    const shoeDir = side === "L" ? -1 : 1;
    return (
      <g>
        <path d={`M ${hx} -94 Q ${kx} ${ky} ${fx} ${fy}`} stroke={O} strokeWidth={24} fill="none" strokeLinecap="round" />
        <path d={`M ${hx} -94 Q ${kx} ${ky} ${fx} ${fy}`} stroke={col} strokeWidth={17} fill="none" strokeLinecap="round" />
        <g transform={`translate(${fx} ${fy + 2})`}>
          <path
            d={`M ${-11} 0 C ${-11} -9, ${11} -9, ${11} 0 L ${11 + shoeDir * 10} 6 C ${11 + shoeDir * 10} 10, ${-11} 10, ${-11} 6 Z`}
            fill="#f8fafc"
            stroke={O}
            strokeWidth={3.2}
            strokeLinejoin="round"
          />
          <path
            d={`M ${-10} 6 L ${10 + shoeDir * 9} 6`}
            stroke="#94a3b8"
            strokeWidth={2.5}
            strokeLinecap="round"
          />
        </g>
      </g>
    );
  };

  const legs = !seated && (
    <g>
      {drawLeg("L", sw, liftL, pantsDark)}
      {drawLeg("R", -sw, liftR, pantsCol)}
      <path d="M -46 -98 H 46 L 44 -82 H -44 Z" fill={pantsCol} stroke={O} strokeWidth={3.2} strokeLinejoin="round" />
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
    const sleeveCol = outfit === "tee" ? skin : side === "L" ? dark : bodyCol;
    return (
      <g>
        <path d={`M ${sx} ${sy} Q ${ex2} ${ey2} ${hx} ${hy}`} stroke={O} strokeWidth={21} fill="none" strokeLinecap="round" />
        <path d={`M ${sx} ${sy} Q ${ex2} ${ey2} ${hx} ${hy}`} stroke={sleeveCol} strokeWidth={14.5} fill="none" strokeLinecap="round" />
        {node && <g transform={`translate(${hx} ${hy})`}>{node}</g>}
        <circle cx={hx} cy={hy} r={9.5} fill={skin} stroke={O} strokeWidth={3.2} />
      </g>
    );
  };

  const hairBack = () => {
    if (hair === "bob")
      return (
        <path
          d="M -64 -268 C -72 -346, 72 -346, 64 -268 L 70 -202 C 58 -192, 44 -196, 40 -212 L -40 -212 C -44 -196, -58 -192, -70 -202 Z"
          fill={hc}
          stroke={O}
          strokeWidth={3.8}
          strokeLinejoin="round"
        />
      );
    return null;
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

  const headClip = `hc-${id}`;
  const bodyClip = `bc-${id}`;
  const skinGrad = `sg-${id}`;
  const bodyGrad = `bg-${id}`;

  return (
    <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s * (1 - squash)})`}>
      {shadow && !seated && <ellipse cx={0} cy={0} rx={58} ry={10} fill="rgba(0,0,0,0.2)" />}
      <g transform={`translate(0 ${bobY}) rotate(${tilt} 0 -80)`}>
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

        <path d={bodyPath} fill={`url(#${bodyGrad})`} />
        <g clipPath={`url(#${bodyClip})`}>
          <path d="M 28 -204 L 56 -204 L 56 -90 L 18 -90 C 32 -130, 34 -168, 28 -204 Z" fill={dark} opacity={0.35} />
          <path d="M -38 -194 C -46 -166, -48 -134, -44 -96" stroke="rgba(255,255,255,0.25)" strokeWidth={2.8} fill="none" strokeLinecap="round" />
          {back ? <path d="M 0 -198 V -92" stroke="rgba(0,0,0,0.22)" strokeWidth={2.8} /> : outfitDetail()}
        </g>
        <path d={bodyPath} fill="none" stroke={O} strokeWidth={3.6} strokeLinejoin="round" />

        {p.front}
        {arm("L", armL, armLenL, p.handL)}
        {arm("R", armR, armLenR, p.handR)}

        <rect x={-11} y={-222} width={22} height={26} rx={6} fill={skinDark} stroke={O} strokeWidth={3.2} />

        <g>
          {hairBack()}
          <ellipse cx={-55} cy={-266} rx={8} ry={11.5} fill={skin} stroke={O} strokeWidth={3.4} />
          <ellipse cx={55} cy={-266} rx={8} ry={11.5} fill={skinDark} stroke={O} strokeWidth={3.4} />
          <path d={headPath} fill={`url(#${skinGrad})`} />
          <g clipPath={`url(#${headClip})`}>
            <path d="M 32 -330 L 64 -330 L 64 -210 L -18 -210 C 20 -224, 42 -260, 32 -330 Z" fill={skinDark} opacity={0.28} />
          </g>
          <path d={headPath} fill="none" stroke={O} strokeWidth={3.6} strokeLinejoin="round" />
          {back ? (
            hair === "bald" ? (
              hairFront()
            ) : (
              <path
                d={
                  hair === "bob"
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
              {mouthEl()}
              {hat && <Fedora />}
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
};
