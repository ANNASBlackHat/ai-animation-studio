import React from "react";
import { AbsoluteFill, Easing, interpolate, random } from "remotion";
import { loadFont as loadCaveatBrush } from "@remotion/google-fonts/CaveatBrush";
import { loadFont as loadKalam } from "@remotion/google-fonts/Kalam";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

export const hand = loadCaveatBrush("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
export const sign = loadKalam("normal", { weights: ["700"], subsets: ["latin"] }).fontFamily;
export const sans = loadInter("normal", { weights: ["600", "700", "800"], subsets: ["latin"] }).fontFamily;

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const io = Easing.bezier(0.45, 0, 0.25, 1);
const outE = Easing.bezier(0.16, 1, 0.3, 1);
const inExp = Easing.bezier(0.7, 0, 0.84, 0);
const back = Easing.bezier(0.34, 1.56, 0.64, 1);

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const ease = (f: number, at: number, dur = 10) => interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: outE });
export const easeIO = (f: number, at: number, dur = 20) => interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: io });
export const snapIn = (f: number, at: number, dur = 7) => interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: inExp });
export const pop = (f: number, at: number, dur = 10) => interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: back });
export const staggerPop = (f: number, baseF: number, step = 7, i = 0, dur = 9) => pop(f, baseF + i * step, dur);

export const O = "#2b2622";
export const BASE = 30;
export const storyFrame = (frame: number, fps: number) => (frame * BASE) / fps;
export const toReal = (storyF: number, fps: number) => Math.round((storyF * fps) / BASE);

/** Step story frames on 2s (~12 fps) for hand-made character animation */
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
  snap?: { at: number; dur?: number; to: CamK };
}> = ({ t, dur, from, to, children, shake = 0, f = 0, drift = 1, rot = 0, snap }) => {
  const k = easeIO(t, 0, Math.max(1, dur));
  const tt = to ?? from;
  let cx = lerp(from[0], tt[0], k);
  let cy = lerp(from[1], tt[1], k);
  let z = lerp(from[2], tt[2], k);

  if (snap) {
    const sk = snapIn(t, snap.at, snap.dur ?? 7);
    cx = lerp(cx, snap.to[0], sk);
    cy = lerp(cy, snap.to[1], sk);
    z = lerp(z, snap.to[2], sk);
  }

  const rotScale = rot !== 0 ? 1.12 : 1.006;
  const effZ = z * rotScale;
  const cxC = Math.min(Math.max(cx, 960 / effZ + 4), 1920 - 960 / effZ - 4);
  const cyC = Math.min(Math.max(cy, 540 / effZ + 4), 1080 - 540 / effZ - 4);

  const sx = shake ? (random(`sx${Math.floor(f / 2)}`) - 0.5) * shake : 0;
  const sy = shake ? (random(`sy${Math.floor(f / 2)}`) - 0.5) * shake : 0;
  const dx = (drift ? Math.sin(f / 47) * 3 * drift : 0) + sx;
  const dy = (drift ? Math.cos(f / 59) * 2 * drift : 0) + sy;

  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#050910" }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 1920,
          height: 1080,
          transformOrigin: "0 0",
          transform: `translate(${960 - cxC * effZ + dx}px, ${540 - cyC * effZ + dy}px) scale(${effZ}) rotate(${rot}deg)`,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

/** 2.5D Parallax helper for wide SVG layers (depth: 0.35 far, 0.65 mid, 1.0 foreground) */
export const ParallaxLayer: React.FC<{ depth: number; camX?: number; camY?: number; children: React.ReactNode }> = ({
  depth,
  camX = 0,
  camY = 0,
  children,
}) => <g transform={`translate(${camX * depth} ${camY * depth})`}>{children}</g>;

/** Full-frame SVG stage */
export const Stage: React.FC<{ children: React.ReactNode; bg?: string }> = ({ children, bg }) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", background: bg }}>
    {children}
  </svg>
);

/** Breathing vignette + film grain (skip on black cards and Document Mode) */
export const Finish: React.FC<{ f: number; vignette?: number }> = ({ f, vignette = 0.44 }) => {
  const breathe = vignette + Math.sin(f / 26) * 0.07;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 80% 75% at 50% 50%, transparent 48%, rgba(4,8,15,${breathe.toFixed(2)}) 100%)`,
        }}
      />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: 0.065, mixBlendMode: "multiply" }}>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={Math.floor(f) % 6} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width={1920} height={1080} filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
};

export type GradeMode = "cold" | "cyan" | "amber" | "green" | "rescue" | "doc";

/** Midnight Flight Color Script */
export const ColorGrade: React.FC<{ mode: GradeMode }> = ({ mode }) => {
  if (mode === "doc") return null;
  if (mode === "cyan") {
    return <AbsoluteFill style={{ pointerEvents: "none", background: "rgba(56, 189, 248, 0.10)", mixBlendMode: "screen" }} />;
  }
  if (mode === "amber") {
    return <AbsoluteFill style={{ pointerEvents: "none", background: "rgba(235, 155, 72, 0.16)", mixBlendMode: "screen" }} />;
  }
  if (mode === "green") {
    return <AbsoluteFill style={{ pointerEvents: "none", background: "rgba(34, 197, 94, 0.10)", mixBlendMode: "screen" }} />;
  }
  if (mode === "rescue") {
    return <AbsoluteFill style={{ pointerEvents: "none", background: "rgba(255, 248, 235, 0.10)", mixBlendMode: "screen" }} />;
  }
  // Default: Cold Cabin Blue (#0B192C wash)
  return <AbsoluteFill style={{ pointerEvents: "none", background: "rgba(11, 25, 44, 0.34)", mixBlendMode: "multiply" }} />;
};

export type Word = { w: string; at: number };

/** Black text card with word-by-word reveal */
export const TextCard: React.FC<{
  f: number;
  lines: { words: Word[]; from: number; to: number; font?: "hand" | "sans"; size?: number }[];
}> = ({ f, lines }) => (
  <AbsoluteFill style={{ background: "#000", alignItems: "center", justifyContent: "center" }}>
    {lines.map((ln, i) => {
      if (f < ln.from || f >= ln.to) return null;
      const isSans = ln.font === "sans";
      return (
        <div
          key={i}
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 140px",
          }}
        >
          <div
            style={{
              fontFamily: isSans ? sans : hand,
              fontWeight: isSans ? 800 : 400,
              fontSize: ln.size ?? (isSans ? 72 : 84),
              color: "#f6f3ec",
              textAlign: "center",
              lineHeight: 1.22,
              letterSpacing: isSans ? "0.03em" : "0.01em",
            }}
          >
            {ln.words.map((w, j) => {
              const o = interpolate(f, [w.at, w.at + 2.5], [0, 1], clamp);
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

export const TickerCounter: React.FC<{
  from: number;
  to: number;
  f: number;
  startF: number;
  dur: number;
  prefix?: string;
  suffix?: string;
}> = ({ from, to, f, startF, dur, prefix = "", suffix = "" }) => {
  const k = interpolate(f, [startF, startF + dur], [0, 1], { ...clamp, easing: outE });
  const val = Math.round(lerp(from, to, k));
  return (
    <>
      {prefix}
      {val.toLocaleString()}
      {suffix}
    </>
  );
};

export const rnd = (k: string) => random(k);
