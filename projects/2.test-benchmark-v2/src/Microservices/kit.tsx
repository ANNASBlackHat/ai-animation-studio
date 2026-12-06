import React from "react";
import { AbsoluteFill, Easing, interpolate, random } from "remotion";
import { loadFont as loadCaveatBrush } from "@remotion/google-fonts/CaveatBrush";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadKalam } from "@remotion/google-fonts/Kalam";

export const hand = loadCaveatBrush("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
export const sign = loadKalam("normal", { weights: ["700"], subsets: ["latin"] }).fontFamily;
export const uiFont = loadInter("normal", { weights: ["600", "800"], subsets: ["latin"] }).fontFamily;

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const io = Easing.bezier(0.45, 0, 0.25, 1);
const outE = Easing.bezier(0.16, 1, 0.3, 1);
const back = Easing.bezier(0.34, 1.56, 0.64, 1);
const expInOut = Easing.bezier(0.85, 0, 0.15, 1);

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const ease = (f: number, at: number, dur = 10) => interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: outE });
export const easeIO = (f: number, at: number, dur = 20) => interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: io });
export const pop = (f: number, at: number, dur = 10) => interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: back });
export const snapIn = (f: number, at: number, dur = 7) => interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: expInOut });
export const staggerPop = (f: number, baseF: number, step = 7, i = 0) => pop(f, baseF + i * step, 9);

export const O = "#18181b";
export const BASE = 30;
export const storyFrame = (frame: number, fps: number) => (frame * BASE) / fps;
export const toReal = (storyF: number, fps: number) => Math.round((storyF * fps) / BASE);

/** Scene camera: focus point + zoom, with optional short snap-zoom sub-window (6-8f) and stress shake */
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
}> = ({ t, dur, from, to, children, shake = 0, f = 0, drift = 1 }) => {
  const k = easeIO(t, 0, Math.max(1, dur));
  const tt = to ?? from;
  const cx = lerp(from[0], tt[0], k);
  const cy = lerp(from[1], tt[1], k);
  const z = lerp(from[2], tt[2], k);
  const cxC = Math.min(Math.max(cx, 960 / z + 2), 1920 - 960 / z - 2);
  const cyC = Math.min(Math.max(cy, 540 / z + 2), 1080 - 540 / z - 2);
  const sx = shake ? (random(`sx${Math.floor(f)}`) - 0.5) * shake : 0;
  const sy = shake ? (random(`sy${Math.floor(f)}`) - 0.5) * shake : 0;
  const dx = Math.sin(f / 47) * 2.5 * drift + sx;
  const dy = Math.cos(f / 59) * 1.8 * drift + sy;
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
          transform: `translate(${960 - cxC * z + dx}px, ${540 - cyC * z + dy}px) scale(${z * 1.006})`,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

/** 2.5D Horizontal Parallax Layer (zero CSS blur) */
export const ParallaxLayer: React.FC<{ panX: number; depth: number; children: React.ReactNode }> = ({ panX, depth, children }) => (
  <g transform={`translate(${-panX * depth} 0)`}>{children}</g>
);

/** Full-frame SVG stage */
export const Stage: React.FC<{ children: React.ReactNode; bg?: string }> = ({ children, bg }) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", background: bg }}>
    {children}
  </svg>
);

/** Clean bright vignette (no muddy multiply tint, no slow SVG turbulence) */
export const Finish: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 86% 80% at 50% 50%, transparent 62%, rgba(24,20,14,0.24) 100%)" }} />
  </AbsoluteFill>
);

/** 0.25s Directional Whip-Pan overlay streaks (zero CSS filter: blur) */
export const WhipStreaks: React.FC<{ progress: number }> = ({ progress }) => {
  if (progress <= 0 || progress >= 1) return null;
  const alpha = Math.sin(progress * Math.PI);
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: alpha }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {new Array(18).fill(0).map((_, i) => {
          const y = 30 + i * 60;
          const len = 340 + (i % 4) * 220;
          const x = lerp(1920, -len, progress) + ((i * 173) % 500) - 250;
          return <rect key={i} x={x} y={y} width={len} height={i % 3 === 0 ? 10 : 5} rx={4} fill={i % 2 ? "rgba(255,255,255,0.55)" : "rgba(24,24,27,0.22)"} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

/** 0.23s B&W Manga Speedline Impact Frame */
export const ImpactSpeedlines: React.FC<{ f: number; from: number; to: number; label: string; sub?: string }> = ({ f, from, to, label, sub }) => {
  if (f < from || f >= to) return null;
  const t = f - from;
  const jitter = Math.floor(t) % 2 === 0 ? 0 : 4;
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <rect width={1920} height={1080} fill="#fbfbf7" />
        {new Array(48).fill(0).map((_, i) => {
          const ang = (i * 360) / 48 + jitter;
          const rad = (ang * Math.PI) / 180;
          const r0 = 260 + (i % 3) * 60;
          const r1 = 1250;
          const x1 = 960 + Math.cos(rad) * r0;
          const y1 = 540 + Math.sin(rad) * r0;
          const x2 = 960 + Math.cos(rad + 0.025) * r1;
          const y2 = 540 + Math.sin(rad + 0.025) * r1;
          const x3 = 960 + Math.cos(rad - 0.025) * r1;
          const y3 = 540 + Math.sin(rad - 0.025) * r1;
          return <polygon key={i} points={`${x1},${y1} ${x2},${y2} ${x3},${y3}`} fill="#18181b" />;
        })}
        <g transform={`translate(960 540) rotate(${jitter ? -1.5 : 1.5})`}>
          <rect x={-380} y={-110} width={760} height={220} rx={16} fill="#fff" stroke="#18181b" strokeWidth={10} />
          <text x={0} y={sub ? 8 : 34} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={108} fill="#dc2626">
            {label}
          </text>
          {sub && (
            <text x={0} y={76} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={40} fill="#18181b">
              {sub}
            </text>
          )}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** Black text card with handwritten words revealed one by one */
export type Word = { w: string; at: number };
export const TextCard: React.FC<{ f: number; lines: { words: Word[]; from: number; to: number }[] }> = ({ f, lines }) => (
  <AbsoluteFill style={{ background: "#09090b", alignItems: "center", justifyContent: "center" }}>
    {lines.map((ln, i) => {
      if (f < ln.from || f >= ln.to) return null;
      return (
        <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 140px" }}>
          <div style={{ fontFamily: hand, fontSize: 88, color: "#f6f3ec", textAlign: "center", lineHeight: 1.25, letterSpacing: "0.01em" }}>
            {ln.words.map((w, j) => {
              const o = interpolate(f, [w.at, w.at + 3], [0, 1], clamp);
              return (
                <span key={j} style={{ opacity: o }}>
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

/** Live ticking number helper */
export const tickerVal = (f: number, startF: number, dur: number, from: number, to: number) =>
  Math.round(lerp(from, to, easeIO(f, startF, Math.max(1, dur))));

/** Lower-third press / case-study badge */
export const LowerThirdBadge: React.FC<{ f: number; at: number; title: string; subtitle: string; badge?: string }> = ({ f, at, title, subtitle, badge = "CASE STUDY" }) => {
  const k = ease(f, at, 10);
  if (k <= 0.01) return null;
  return (
    <g transform={`translate(${lerp(-420, 90, k)} 880)`} opacity={k}>
      <rect x={0} y={0} width={540} height={116} rx={12} fill="#18181b" stroke="#f6f3ec" strokeWidth={3} />
      <rect x={16} y={18} width={160} height={30} rx={6} fill="#0ea5e9" />
      <text x={96} y={39} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={18} fill="#fff">
        {badge}
      </text>
      <text x={20} y={84} fontFamily={uiFont} fontWeight={800} fontSize={36} fill="#fff">
        {title}
      </text>
      <text x={20} y={106} fontFamily={uiFont} fontWeight={600} fontSize={20} fill="#cbd5e1">
        {subtitle}
      </text>
    </g>
  );
};

export const rnd = (k: string) => random(k);
