import React from "react";
import { random } from "remotion";
import { handPos, O, SKIN, type Brows, type Eyes, type GuyProps, type Hair, type Mouth, type Outfit } from "../StarterKit/guy";
import { sign } from "./kit";

export { handPos, O, SKIN, type Brows, type Eyes, type GuyProps, type Hair, type Mouth, type Outfit };

export type GuyProProps = GuyProps & {
  eyebags?: boolean;
  rim?: boolean;
};

const shade = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, Math.min(255, Math.round(((n >> 16) & 255) * k)));
  const g = Math.max(0, Math.min(255, Math.round(((n >> 8) & 255) * k)));
  const b = Math.max(0, Math.min(255, Math.round((n & 255) * k)));
  return `rgb(${r},${g},${b})`;
};

const lift = (hex: string, amt = 1.12) => {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.round(((n >> 16) & 255) * amt));
  const g = Math.min(255, Math.round(((n >> 8) & 255) * amt));
  const b = Math.min(255, Math.round((n & 255) * amt));
  return `rgb(${r},${g},${b})`;
};

const SH = { L: [-50, -172] as const, R: [50, -172] as const };

/** Upgraded Guy with radial face gradient, chin crescent shadow, rim highlight, and optional stressed eyebags */
export const GuyPro: React.FC<GuyProProps> = (p) => {
  const {
    f,
    x,
    y,
    s = 1,
    flip = false,
    id = "gp",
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
    eyebags = false,
    rim = true,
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
  const dark = shade(color, 0.78);
  const skinDark = shade(skin, 0.84);
  const skinBright = lift(skin, 1.07);
  const hc = hairColor;

  const bodyPath = "M -40 -204 C -50 -172, -66 -126, -66 -98 C -66 -72, -42 -66, 0 -66 C 42 -66, 66 -72, 66 -98 C 66 -126, 50 -172, 40 -204 Z";
  const headGradId = `hg-${id}`;
  const bodyGradId = `bg-${id}`;
  const clipId = `cl-${id}`;
  const bodyClip = `bc-${id}`;

  const legs = !seated && (
    <g stroke={O} strokeWidth={6} strokeLinecap="round" fill="none">
      <path d={`M -16 -76 L ${-16 + sw} -4 l -8 0`} />
      <path d={`M 16 -76 L ${16 - sw} -4 l 8 0`} />
    </g>
  );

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
      case "jacket":
        return (
          <g>
            <path d="M -20 -204 L 0 -158 L 20 -204 Z" fill="#18181b" />
            <path d="M -26 -204 L -8 -150 L -16 -118 M 26 -204 L 8 -150 L 16 -118" stroke="#64646b" strokeWidth={4} fill="none" strokeLinejoin="round" />
            <path d="M 0 -150 V -70" stroke="#55555a" strokeWidth={3} />
          </g>
        );
      case "suit":
        return (
          <g>
            <path d="M -22 -204 L 0 -150 L 22 -204 Z" fill="#f4f1ea" stroke={O} strokeWidth={3} />
            <path d="M -6 -196 L 6 -196 L 9 -156 L 0 -146 L -9 -156 Z" fill={accent} stroke={O} strokeWidth={2.5} />
            <path d="M -24 -204 L -4 -140 M 24 -204 L 4 -140" stroke={O} strokeWidth={3} fill="none" />
          </g>
        );
      case "sweater":
        return (
          <g>
            <path d="M -30 -203 C -20 -184, 20 -184, 30 -203" fill={dark} stroke={O} strokeWidth={3.5} />
            <path d="M -60 -94 H 60" stroke={dark} strokeWidth={5} />
          </g>
        );
      default:
        return <path d="M -24 -203 C -16 -188, 16 -188, 24 -203" fill={dark} stroke={O} strokeWidth={3.5} />;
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

  const hairBack = () => {
    if (hair === "bob")
      return <path d="M -76 -262 C -82 -336, 82 -336, 76 -262 L 80 -196 C 68 -186, 52 -192, 48 -206 L -48 -206 C -52 -192, -68 -186, -80 -196 Z" fill={hc} stroke={O} strokeWidth={5} strokeLinejoin="round" />;
    return null;
  };
  const hairFront = () => {
    switch (hair) {
      case "slick":
        return (
          <g>
            <path d="M -67 -266 C -70 -326, -26 -350, 12 -346 C 54 -342, 78 -312, 68 -264 C 58 -292, 34 -306, 4 -306 C -28 -306, -54 -292, -67 -266 Z" fill={hc} stroke={O} strokeWidth={5} strokeLinejoin="round" />
            <path d="M -24 -332 C 6 -338, 30 -330, 46 -316" stroke="rgba(255,255,255,0.3)" strokeWidth={4} fill="none" strokeLinecap="round" />
          </g>
        );
      case "bob":
        return <path d="M -68 -262 C -64 -326, 64 -326, 68 -262 C 44 -298, -26 -304, -68 -262 Z" fill={hc} stroke={O} strokeWidth={5} strokeLinejoin="round" />;
      case "messy":
        return <path d="M -68 -262 C -72 -322, -22 -350, 22 -342 C 62 -334, 78 -302, 68 -258 C 60 -280, 46 -288, 36 -286 L 28 -304 C 8 -294, -34 -294, -68 -262 Z" fill={hc} stroke={O} strokeWidth={5} strokeLinejoin="round" />;
      default:
        return <path d="M -68 -258 C -74 -320, -28 -342, 8 -338 C 50 -334, 76 -304, 68 -256 C 62 -280, 44 -296, 12 -298 C -22 -300, -54 -288, -68 -258 Z" fill={hc} stroke={O} strokeWidth={5} strokeLinejoin="round" />;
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
    return (
      <g>
        <ellipse cx={eyeL} cy={eyY} rx={5.5} ry={6.8} fill={O} />
        <ellipse cx={eyeR} cy={eyY} rx={5.5} ry={6.8} fill={O} />
        {eyebags && (
          <g stroke="#7c5b4b" strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.75}>
            <path d={`M ${eyeL - 9} ${eyY + 11} Q ${eyeL} ${eyY + 15} ${eyeL + 9} ${eyY + 11}`} />
            <path d={`M ${eyeR - 9} ${eyY + 11} Q ${eyeR} ${eyY + 15} ${eyeR + 9} ${eyY + 11}`} />
          </g>
        )}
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
      default:
        return <path d={`M ${mx - 14} ${my - 4} Q ${mx} ${my + 8} ${mx + 14} ${my - 4}`} stroke={O} strokeWidth={4} fill="none" strokeLinecap="round" />;
    }
  };

  return (
    <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s * (1 - squash)})`}>
      {shadow && !seated && <ellipse cx={0} cy={0} rx={64} ry={11} fill="rgba(0,0,0,0.22)" />}
      <g transform={`translate(0 ${bobY}) rotate(${tilt} 0 -80)`}>
        {legs}
        <defs>
          <radialGradient id={headGradId} cx="0.34" cy="0.3" r="0.72">
            <stop offset="0" stopColor={skinBright} />
            <stop offset="0.72" stopColor={skin} />
            <stop offset="1" stopColor={skinDark} />
          </radialGradient>
          <linearGradient id={bodyGradId} x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0" stopColor={lift(color, 1.1)} />
            <stop offset="0.65" stopColor={color} />
            <stop offset="1" stopColor={dark} />
          </linearGradient>
          <clipPath id={bodyClip}>
            <path d={bodyPath} />
          </clipPath>
          <clipPath id={clipId}>
            <circle cx={0} cy={-262} r={66} />
          </clipPath>
        </defs>
        <path d={bodyPath} fill={`url(#${bodyGradId})`} />
        <g clipPath={`url(#${bodyClip})`}>
          {rim && <path d="M -52 -192 C -58 -150, -60 -116, -54 -84" stroke="rgba(255,255,255,0.22)" strokeWidth={4} fill="none" strokeLinecap="round" />}
          {outfitDetail()}
        </g>
        <path d={bodyPath} fill="none" stroke={O} strokeWidth={5} strokeLinejoin="round" />
        {p.front}
        {arm("L", armL, armLenL, p.handL)}
        {arm("R", armR, armLenR, p.handR)}
        <g>
          {hairBack()}
          <ellipse cx={-64} cy={-258} rx={9} ry={13} fill={skin} stroke={O} strokeWidth={4} />
          <ellipse cx={64} cy={-258} rx={9} ry={13} fill={skin} stroke={O} strokeWidth={4} />
          <circle cx={0} cy={-262} r={66} fill={`url(#${headGradId})`} />
          <g clipPath={`url(#${clipId})`}>
            <path d="M -56 -208 Q 10 -192 64 -238 L 68 -190 H -64 Z" fill={skinDark} opacity={0.42} />
          </g>
          <circle cx={0} cy={-262} r={66} fill="none" stroke={O} strokeWidth={5} />
          {hairFront()}
          {browsEl()}
          {eyesEl()}
          {mouthEl()}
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

/** Wheeled Microservice Packet Robot with live chest LED meter + steam puffs */
export const PacketBot: React.FC<{
  f: number;
  x: number;
  y: number;
  s?: number;
  ledTop: string;
  ledBot: string;
  ledColor?: string;
  steam?: boolean;
  panic?: boolean;
  talk?: boolean;
}> = ({ f, x, y, s = 1, ledTop, ledBot, ledColor = "#4ade80", steam = false, panic = false, talk = false }) => {
  const bob = Math.sin(f * 0.45) * (panic ? 5 : 2);
  const ant = Math.sin(f * 0.6) * (panic ? 8 : 2);
  const mouthH = talk ? 4 + Math.abs(Math.sin(f * 0.9)) * 10 : 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={68} ry={11} fill="rgba(0,0,0,0.24)" />
      {/* wheels */}
      <circle cx={-34} cy={-16} r={16} fill="#27272a" stroke={O} strokeWidth={4} />
      <circle cx={34} cy={-16} r={16} fill="#27272a" stroke={O} strokeWidth={4} />
      <circle cx={-34} cy={-16} r={6} fill="#a1a1aa" />
      <circle cx={34} cy={-16} r={6} fill="#a1a1aa" />
      <g transform={`translate(0 ${bob})`}>
        {steam &&
          [-1, 1].map((side, i) => {
            const p = ((f * 1.8 + i * 15) % 30) / 30;
            return (
              <circle
                key={i}
                cx={side * (56 + p * 30)}
                cy={-110 - p * 65}
                r={12 + p * 18}
                fill="#f8fafc"
                opacity={(1 - p) * 0.85}
                stroke={O}
                strokeWidth={2.5}
              />
            );
          })}
        {/* body shell */}
        <defs>
          <linearGradient id="botShell" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e4e4e7" />
            <stop offset="0.6" stopColor="#cbd5e1" />
            <stop offset="1" stopColor="#94a3b8" />
          </linearGradient>
        </defs>
        <rect x={-58} y={-140} width={116} height={114} rx={20} fill="url(#botShell)" stroke={O} strokeWidth={5} />
        <path d="M -46 -132 H 38" stroke="rgba(255,255,255,0.65)" strokeWidth={4} strokeLinecap="round" />
        {/* chest LED meter */}
        <rect x={-44} y={-114} width={88} height={64} rx={8} fill="#0f172a" stroke={O} strokeWidth={4} />
        <text x={0} y={-86} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={23} fill={ledColor}>
          {ledTop}
        </text>
        <text x={0} y={-58} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={20} fill="#f8fafc">
          {ledBot}
        </text>
        {/* antenna */}
        <path d={`M 0 -224 L ${ant} -252`} stroke={O} strokeWidth={4.5} strokeLinecap="round" />
        <circle cx={ant} cy={-258} r={9} fill={panic ? "#ef4444" : "#38bdf8"} stroke={O} strokeWidth={3.5} />
        {/* head */}
        <rect x={-48} y={-226} width={96} height={74} rx={18} fill="url(#botShell)" stroke={O} strokeWidth={5} />
        <rect x={-34} y={-212} width={68} height={34} rx={9} fill="#18181b" stroke={O} strokeWidth={3} />
        {/* visor eyes */}
        <circle cx={-15} cy={-195} r={6} fill={panic ? "#f87171" : "#38bdf8"} />
        <circle cx={15} cy={-195} r={6} fill={panic ? "#f87171" : "#38bdf8"} />
        {/* mouth */}
        <rect x={-16} y={-170} width={32} height={mouthH} rx={3} fill="#0f172a" stroke={O} strokeWidth={2} />
      </g>
    </g>
  );
};
