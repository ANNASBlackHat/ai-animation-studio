import React from "react";
import { AbsoluteFill, Easing, interpolate, random } from "remotion";
import { loadFont as loadCaveatBrush } from "@remotion/google-fonts/CaveatBrush";
import { loadFont as loadKalam } from "@remotion/google-fonts/Kalam";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";

export const hand = loadCaveatBrush("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
export const sign = loadKalam("normal", { weights: ["700"], subsets: ["latin"] }).fontFamily;
export const sans = loadInter("normal", { weights: ["700", "800"], subsets: ["latin"] }).fontFamily;
export const mono = loadJetBrainsMono("normal", { weights: ["700"], subsets: ["latin"] }).fontFamily;

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const io = Easing.bezier(0.45, 0, 0.25, 1);
const outE = Easing.bezier(0.16, 1, 0.3, 1);
const inE = Easing.bezier(0.7, 0, 0.84, 0);
const back = Easing.bezier(0.34, 1.56, 0.64, 1);

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const ease = (f: number, at: number, dur = 10) => interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: outE });
export const easeIn = (f: number, at: number, dur = 7) => interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: inE });
export const easeIO = (f: number, at: number, dur = 20) => interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: io });
export const pop = (f: number, at: number, dur = 10) => interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: back });
export const staggerPop = (f: number, baseF: number, step: number, i: number, dur = 9) => pop(f, baseF + i * step, dur);

export const O = "#2b2622";
export const BASE = 30;
export const storyFrame = (frame: number, fps: number) => (frame * BASE) / fps;
export const toReal = (storyF: number, fps: number) => Math.round((storyF * fps) / BASE);
/** Step story frames on 2s (~12 fps) for hand-made character chatter */
export const on2s = (f: number) => Math.floor(f / 2.5) * 2.5;

export type CamK = [number, number, number]; // cx, cy, zoom

export const Cam: React.FC<{
  t: number;
  dur: number;
  from: CamK;
  to?: CamK;
  children: React.ReactNode;
  shake?: number;
  f?: number;
  drift?: number;
  rot?: number;
  snap?: { at: number; dur?: number; zoom: number; cx?: number; cy?: number };
}> = ({ t, dur, from, to, children, shake = 0, f = 0, drift = 1, rot = 0, snap }) => {
  const k = easeIO(t, 0, Math.max(1, dur));
  const tt = to ?? from;
  let cx = lerp(from[0], tt[0], k);
  let cy = lerp(from[1], tt[1], k);
  let z = lerp(from[2], tt[2], k);

  if (snap) {
    const sk = easeIn(t, snap.at, snap.dur ?? 7);
    if (snap.cx !== undefined) cx = lerp(cx, snap.cx, sk);
    if (snap.cy !== undefined) cy = lerp(cy, snap.cy, sk);
    z = lerp(z, snap.zoom, sk);
  }

  // Clamp so the visible viewport never crosses the stage edge (no black borders).
  const cxC = Math.min(Math.max(cx, 960 / z + 4), 1920 - 960 / z - 4);
  const cyC = Math.min(Math.max(cy, 540 / z + 4), 1080 - 540 / z - 4);

  const sx = shake ? (random(`sx${Math.floor(f / 2)}`) - 0.5) * shake : 0;
  const sy = shake ? (random(`sy${Math.floor(f / 2)}`) - 0.5) * shake : 0;
  const dx = (drift ? Math.sin(f / 47) * 3 * drift : 0) + sx;
  const dy = (drift ? Math.cos(f / 59) * 2 * drift : 0) + sy;

  const tx = 960 - cxC * z + dx;
  const ty = 540 - cyC * z + dy;
  const rotPart = rot ? ` translate(960px, 540px) rotate(${rot}deg) translate(-960px, -540px)` : "";

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 1920,
          height: 1080,
          transformOrigin: "0 0",
          transform: `translate(${tx}px, ${ty}px) scale(${z})${rotPart}`,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

/** 2.5D parallax plane inside a Stage (depth: 0.35 far, 0.65 midground, 1.0 foreground/floor) */
export const ParallaxLayer: React.FC<{ depth: number; camX?: number; camY?: number; children: React.ReactNode }> = ({
  depth,
  camX = 0,
  camY = 0,
  children,
}) => <g transform={`translate(${-camX * depth} ${-camY * depth})`}>{children}</g>;

export const Stage: React.FC<{ children: React.ReactNode; bg?: string }> = ({ children, bg }) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", background: bg }}>
    {children}
  </svg>
);

/** Warm editorial vignette + optional film grain (skip on Document Mode / black cards). */
export const Finish: React.FC<{ f: number; vignette?: number; grain?: boolean }> = ({ f, vignette = 0.32, grain = true }) => {
  const breathe = vignette + Math.sin(f / 31) * 0.05;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 86% 82% at 50% 48%, transparent 60%, rgba(30,22,14,${breathe.toFixed(2)}) 100%)`,
        }}
      />
      {grain && (
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: 0.05, mixBlendMode: "multiply" }}>
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={Math.floor(f) % 6} />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width={1920} height={1080} filter="url(#grain)" />
        </svg>
      )}
    </AbsoluteFill>
  );
};

export type GradeMode = "day" | "sun" | "corridor" | "dark" | "doc";
/**
 * Museum colour script. Default is clean bright daylight (no wash); reserve dark/washes for the
 * Antiquities wing, the fluorescent staff corridor, and Document Mode.
 */
export const ColorGrade: React.FC<{ mode: GradeMode }> = ({ mode }) => {
  if (mode === "day") return null;
  if (mode === "sun") {
    return <AbsoluteFill style={{ pointerEvents: "none", background: "rgba(255, 240, 206, 0.12)", mixBlendMode: "screen" }} />;
  }
  if (mode === "corridor") {
    return <AbsoluteFill style={{ pointerEvents: "none", background: "rgba(150, 178, 190, 0.14)", mixBlendMode: "screen" }} />;
  }
  if (mode === "doc") {
    return <AbsoluteFill style={{ pointerEvents: "none", background: "rgba(206, 184, 140, 0.18)", mixBlendMode: "multiply" }} />;
  }
  // "dark" — Dark Antiquities wing
  return <AbsoluteFill style={{ pointerEvents: "none", background: "rgba(8, 10, 18, 0.58)", mixBlendMode: "multiply" }} />;
};

/** Warm skylight beam falling onto the marble floor. */
export const SkylightBeam: React.FC<{ x: number; w?: number; opacity?: number; lean?: number }> = ({ x, w = 320, opacity = 0.16, lean = 120 }) => (
  <g opacity={opacity} style={{ mixBlendMode: "screen" }}>
    <defs>
      <linearGradient id={`skyl-${x}-${w}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fff6df" stopOpacity={0.95} />
        <stop offset="100%" stopColor="#ffe9bd" stopOpacity={0} />
      </linearGradient>
    </defs>
    <path d={`M ${x - w / 2} 0 L ${x + w / 2} 0 L ${x + w / 2 + lean} 1080 L ${x - w / 2 + lean} 1080 Z`} fill={`url(#skyl-${x}-${w})`} />
    <ellipse cx={x + lean} cy={900} rx={w * 1.15} ry={70} fill="#fff2d2" opacity={0.35} />
  </g>
);

/** Floating dust motes for bright beam / dark-wing depth. */
export const DustMotes: React.FC<{ f: number; count?: number; area?: [number, number, number, number] }> = ({
  f,
  count = 26,
  area = [0, 0, 1920, 1080],
}) => {
  const [ax, ay, aw, ah] = area;
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {new Array(count).fill(0).map((_, i) => {
        const bx = ax + random(`dx${i}`) * aw;
        const by = ay + random(`dy${i}`) * ah;
        const drift = Math.sin((f + i * 13) / 90) * 18;
        const dy2 = ((f * (0.18 + random(`ds${i}`) * 0.35) + random(`do${i}`) * ah) % ah);
        return <circle key={i} cx={bx + drift} cy={ay + dy2} r={1.4 + random(`dr${i}`) * 2.2} fill="#fff8e6" opacity={0.10 + random(`da${i}`) * 0.18} />;
      })}
    </svg>
  );
};

export type WordCue = { w: string; at: number; accent?: boolean };
/** Black kinetic-type card with word-by-word reveal (Doc Mode / breather). */
export const TextCard: React.FC<{
  f: number;
  lines: { words: WordCue[]; from: number; to: number; underlineLast?: boolean }[];
}> = ({ f, lines }) => (
  <AbsoluteFill style={{ background: "#000", alignItems: "center", justifyContent: "center" }}>
    {lines.map((ln, i) => {
      if (f < ln.from || f >= ln.to) return null;
      return (
        <div
          key={i}
          style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 140px" }}
        >
          <div style={{ fontFamily: hand, fontSize: 88, color: "#f6f3ec", textAlign: "center", lineHeight: 1.28, letterSpacing: "0.01em" }}>
            {ln.words.map((w, j) => {
              const o = interpolate(f, [w.at, w.at + 2.5], [0, 1], clamp);
              const isLast = j === ln.words.length - 1;
              return (
                <span
                  key={j}
                  style={{
                    opacity: o,
                    color: w.accent ? "#ef4444" : "#f6f3ec",
                    textDecoration: ln.underlineLast && isLast ? "underline" : undefined,
                    textDecorationColor: ln.underlineLast && isLast ? "#ef4444" : undefined,
                    textUnderlineOffset: "10px",
                  }}
                >
                  {w.w}
                  {j < ln.words.length - 1 ? " " : ""}
                </span>
              );
            })}
          </div>
        </div>
      );
    })}
  </AbsoluteFill>
);

/** True dual-scene ~0.25s horizontal whip-pan with crisp SVG speed-streaks (no CSS blur). */
export const WhipPan: React.FC<{
  progress: number;
  dir?: 1 | -1;
  outgoing: React.ReactNode;
  incoming: React.ReactNode;
}> = ({ progress, dir = 1, outgoing, incoming }) => {
  const p = interpolate(progress, [0, 1], [0, 1], { ...clamp, easing: io });
  const outX = -dir * 1920 * p;
  const inX = dir * 1920 * (1 - p);
  const streakAlpha = Math.sin(p * Math.PI) * 0.85;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#e8e4da" }}>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${outX}px)` }}>{outgoing}</div>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${inX}px)` }}>{incoming}</div>
      {streakAlpha > 0.04 && (
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: streakAlpha }}>
          {[110, 210, 340, 480, 610, 740, 880, 970].map((y, idx) => {
            const len = 340 + (idx % 3) * 220;
            const x = ((idx * 370 + p * 1400 * dir + 1920) % 1920) - len * 0.4;
            return <rect key={idx} x={x} y={y} width={len} height={idx % 2 === 0 ? 10 : 6} rx={4} fill={idx % 3 === 0 ? "#ffffff" : "rgba(245,240,230,0.75)"} />;
          })}
        </svg>
      )}
    </AbsoluteFill>
  );
};

/** ~0.23s high-contrast B&W manga radial speedlines for impact punctuation. */
export const MangaSpeedlines: React.FC<{ f: number; label?: string }> = ({ f, label }) => {
  const rays = 44;
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <rect width={1920} height={1080} fill="#f8f7f3" />
        <g transform="translate(960 540)">
          {new Array(rays).fill(0).map((_, i) => {
            const ang = (i / rays) * Math.PI * 2 + (Math.floor(f) % 2) * 0.03;
            const r0 = 180 + random(`ms${i}`) * 140;
            const w = 14 + random(`mw${i}`) * 28;
            const x1 = Math.cos(ang) * r0;
            const y1 = Math.sin(ang) * r0;
            const x2 = Math.cos(ang - w * 0.0022) * 1400;
            const y2 = Math.sin(ang - w * 0.0022) * 1400;
            const x3 = Math.cos(ang + w * 0.0022) * 1400;
            const y3 = Math.sin(ang + w * 0.0022) * 1400;
            return <path key={i} d={`M ${x1} ${y1} L ${x2} ${y2} L ${x3} ${y3} Z`} fill="#141414" />;
          })}
        </g>
        {label && (
          <g transform={`translate(960 540) rotate(-4) scale(${1 + (Math.floor(f) % 2) * 0.04})`}>
            <rect x={-340} y={-88} width={680} height={160} rx={12} fill="#dc2626" stroke="#141414" strokeWidth={8} />
            <text x={0} y={24} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={88} fill="#ffffff" letterSpacing="0.04em">
              {label}
            </text>
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};

/** Single connected OTS foreground shoulder/head silhouette anchored to an edge. */
export const OtsShoulder: React.FC<{ x?: number; y?: number; opacity?: number }> = ({ x = 0, y = 0, opacity = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={opacity}>
    <path
      d="M -40 160 C 90 140, 210 190, 232 300 C 242 350, 234 395, 224 415 C 248 424, 248 470, 218 485 C 204 510, 182 545, 194 585 C 260 635, 430 680, 505 840 C 540 915, 560 1010, 570 1120 L -60 1120 Z"
      fill="#1b1918"
      stroke="#0f0e0d"
      strokeWidth={5}
      strokeLinejoin="round"
    />
    <path
      d="M 192 225 C 220 265, 232 335, 220 400 M 196 588 C 270 640, 420 688, 494 838"
      fill="none"
      stroke="rgba(255,235,205,0.22)"
      strokeWidth={5}
      strokeLinecap="round"
    />
  </g>
);

export const rnd = (k: string) => random(k);

export const Cloud: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#fbfbf7" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c} stroke={O} strokeWidth={3.5}>
    <path d="M -90 20 C -110 20, -112 -8, -88 -12 C -86 -40, -50 -46, -38 -26 C -28 -56, 22 -58, 30 -26 C 52 -40, 84 -24, 76 0 C 100 4, 98 22, 80 22 Z" />
  </g>
);

export const Plant: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={O} strokeWidth={3.5} strokeLinejoin="round">
    <ellipse cx={0} cy={3} rx={38} ry={8} fill="rgba(0,0,0,0.18)" stroke="none" />
    {[-40, -15, 10, 35].map((a, i) => (
      <path key={i} d={`M 0 -60 C ${a * 0.6} -110, ${a * 1.4} -140, ${a * 1.6} -170 C ${a * 0.4} -150, ${a * 0.2} -110, 0 -60`} fill={i % 2 ? "#5aa85a" : "#4d9450"} />
    ))}
    <path d="M -34 -64 H 34 L 26 0 H -26 Z" fill="#c8693f" />
    <rect x={-38} y={-72} width={76} height={12} rx={3} fill="#d97a4e" />
    <path d="M -30 -60 L -24 -6" stroke="rgba(255,255,255,0.22)" strokeWidth={3} strokeLinecap="round" />
  </g>
);
