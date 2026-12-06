import React from "react";
import { AbsoluteFill, Easing, interpolate, random } from "remotion";
import { loadFont as loadCaveatBrush } from "@remotion/google-fonts/CaveatBrush";
import { loadFont as loadKalam } from "@remotion/google-fonts/Kalam";

export const hand = loadCaveatBrush("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
export const sign = loadKalam("normal", { weights: ["700"], subsets: ["latin"] }).fontFamily;

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const io = Easing.bezier(0.45, 0, 0.25, 1);
const outE = Easing.bezier(0.16, 1, 0.3, 1);
const back = Easing.bezier(0.34, 1.56, 0.64, 1);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const ease = (f: number, at: number, dur = 10) => interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: outE });
export const easeIO = (f: number, at: number, dur = 20) => interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: io });
export const pop = (f: number, at: number, dur = 10) => interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: back });

export const O = "#2b2622";
/** All animation runs on a 30-per-second "story clock" (f can be fractional). Render at 60 fps for smooth motion:
 *  the main composition converts real frames -> story frames with storyFrame(). */
export const BASE = 30;
export const storyFrame = (frame: number, fps: number) => (frame * BASE) / fps;
export const toReal = (storyF: number, fps: number) => Math.round((storyF * fps) / BASE);
/** Step story frames on 2s (~12 fps) for hand-made character animation */
export const on2s = (f: number) => Math.floor(f / 2.5) * 2.5;

/** Scene camera: focus point + zoom, interpolated across the scene */
export type CamK = [number, number, number]; // cx, cy, zoom
export const Cam: React.FC<{ t: number; dur: number; from: CamK; to?: CamK; children: React.ReactNode; shake?: number; f?: number }> = ({ t, dur, from, to, children, shake = 0, f = 0 }) => {
  const k = easeIO(t, 0, Math.max(1, dur));
  const tt = to ?? from;
  const cx = lerp(from[0], tt[0], k);
  const cy = lerp(from[1], tt[1], k);
  const z = lerp(from[2], tt[2], k);
  const cxC = Math.min(Math.max(cx, 960 / z + 4), 1920 - 960 / z - 4);
  const cyC = Math.min(Math.max(cy, 540 / z + 4), 1080 - 540 / z - 4);
  const sx = shake ? (random(`sx${Math.floor(f / 2)}`) - 0.5) * shake : 0;
  const sy = shake ? (random(`sy${Math.floor(f / 2)}`) - 0.5) * shake : 0;
  // gentle handheld drift
  const dx = Math.sin(f / 47) * 3 + sx;
  const dy = Math.cos(f / 59) * 2 + sy;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: "0 0", transform: `translate(${960 - cxC * z + dx}px, ${540 - cyC * z + dy}px) scale(${z * 1.006})` }}>{children}</div>
    </AbsoluteFill>
  );
};

/** Full-frame SVG stage */
export const Stage: React.FC<{ children: React.ReactNode; bg?: string }> = ({ children, bg }) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", background: bg }}>
    {children}
  </svg>
);

/** breathing vignette + paper grain like hand-made cartoons */
export const Finish: React.FC<{ f: number; vignette?: number }> = ({ f, vignette = 0.42 }) => {
  const breathe = vignette + Math.sin(f / 26) * 0.07;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 75% at 50% 50%, transparent 50%, rgba(12,14,18,${breathe.toFixed(2)}) 100%)` }} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: 0.07, mixBlendMode: "multiply" }}>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={Math.floor(f) % 6} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width={1920} height={1080} filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
};

/** Color script overlay: cold blue (lost), warm amber (relief), near-black + orange (ending) */
export const ColorGrade: React.FC<{ mode: "cold" | "warm" | "nightOrange" }> = ({ mode }) => {
  if (mode === "warm") {
    return <AbsoluteFill style={{ pointerEvents: "none", background: "rgba(235, 155, 72, 0.16)", mixBlendMode: "screen" }} />;
  }
  if (mode === "nightOrange") {
    return <AbsoluteFill style={{ pointerEvents: "none", background: "radial-gradient(circle at 50% 60%, rgba(235,115,35,0.14) 0%, rgba(4,6,10,0.68) 85%)" }} />;
  }
  return <AbsoluteFill style={{ pointerEvents: "none", background: "rgba(24, 58, 108, 0.22)", mixBlendMode: "multiply" }} />;
};

/** Black text card with handwritten words revealed one by one */
export type Word = { w: string; at: number };
export const TextCard: React.FC<{ f: number; lines: { words: Word[]; from: number; to: number }[] }> = ({ f, lines }) => (
  <AbsoluteFill style={{ background: "#000", alignItems: "center", justifyContent: "center" }}>
    {lines.map((ln, i) => {
      if (f < ln.from || f >= ln.to) return null;
      return (
        <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 120px" }}>
          <div style={{ fontFamily: hand, fontSize: 84, color: "#f6f3ec", textAlign: "center", lineHeight: 1.25, letterSpacing: "0.01em" }}>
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

/* ---------------- shared scenery helpers ---------------- */
export const rnd = (k: string) => random(k);

/** City skyline with windows. mode night/day/dusk */
export const Skyline: React.FC<{ y: number; mode: "night" | "day"; seed: string; h?: number; tone?: string; x0?: number; x1?: number; f?: number }> = ({ y, mode, seed, h = 420, tone, x0 = -200, x1 = 2120, f = 0 }) => {
  const blds: React.ReactNode[] = [];
  let x = x0;
  let i = 0;
  while (x < x1) {
    const w = 110 + rnd(`${seed}w${i}`) * 150;
    const bh = h * (0.45 + rnd(`${seed}h${i}`) * 0.55);
    const col = tone ?? (mode === "night" ? ["#2c3a5c", "#34446a", "#283454", "#3a4a72"][i % 4] : ["#9fb4c9", "#b3c4d4", "#8fa6bd", "#c2cfdb"][i % 4]);
    const winOn = mode === "night" ? "#f3d27a" : "#d8e6f2";
    const winOff = mode === "night" ? "#1f2a44" : "#7f97ad";
    const cols = Math.floor((w - 24) / 26);
    const rows = Math.floor((bh - 40) / 34);
    const wins: React.ReactNode[] = [];
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        const on = rnd(`${seed}${i}-${r}-${c}`) > (mode === "night" ? 0.55 : 0.2);
        const flick = mode === "night" && rnd(`${seed}fl${i}${r}${c}`) > 0.985 && Math.floor(f / 20) % 2 === 0;
        wins.push(<rect key={`${r}-${c}`} x={x + 14 + c * 26} y={y - bh + 24 + r * 34} width={14} height={20} fill={on && !flick ? winOn : winOff} />);
      }
    blds.push(
      <g key={i}>
        <rect x={x} y={y - bh} width={w} height={bh + 4} fill={col} stroke={O} strokeWidth={4} />
        {wins}
        {rnd(`${seed}roof${i}`) > 0.6 && <rect x={x + w * 0.3} y={y - bh - 26} width={w * 0.25} height={26} fill={col} stroke={O} strokeWidth={4} />}
        {rnd(`${seed}ant${i}`) > 0.75 && <path d={`M ${x + w * 0.7} ${y - bh} V ${y - bh - 60}`} stroke={O} strokeWidth={4} />}
      </g>,
    );
    x += w - 4;
    i++;
  }
  return <g>{blds}</g>;
};

export const Cloud: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#fbfbf7" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c} stroke={O} strokeWidth={4}>
    <path d="M -90 20 C -110 20, -112 -8, -88 -12 C -86 -40, -50 -46, -38 -26 C -28 -56, 22 -58, 30 -26 C 52 -40, 84 -24, 76 0 C 100 4, 98 22, 80 22 Z" />
  </g>
);

export const Tree: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={O} strokeWidth={4}>
    <rect x={-7} y={-70} width={14} height={70} fill="#7a5a3a" />
    <circle cx={0} cy={-100} r={48} fill="#6fbf5a" />
    <circle cx={-20} cy={-112} r={14} fill="#86d06e" stroke="none" />
  </g>
);

export const Plant: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={O} strokeWidth={4} strokeLinejoin="round">
    {[-40, -15, 10, 35].map((a, i) => (
      <path key={i} d={`M 0 -60 C ${a * 0.6} -110, ${a * 1.4} -140, ${a * 1.6} -170 C ${a * 0.4} -150, ${a * 0.2} -110, 0 -60`} fill={i % 2 ? "#5aa85a" : "#4d9450"} />
    ))}
    <path d="M -34 -64 H 34 L 26 0 H -26 Z" fill="#c8693f" />
    <rect x={-38} y={-72} width={76} height={12} rx={3} fill="#d97a4e" />
  </g>
);

/** placard / newspaper with hand lettering */
export const Placard: React.FC<{ x: number; y: number; text: string; rot?: number; w?: number; h?: number; fs?: number; color?: string; stick?: boolean; paper?: boolean }> = ({ x, y, text, rot = 0, w = 190, h = 90, fs = 38, color = "#c23b3b", stick = true, paper = false }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    {stick && <rect x={-5} y={0} width={10} height={140} fill="#9a7048" stroke={O} strokeWidth={3.5} />}
    <rect x={-w / 2} y={-h} width={w} height={h} rx={4} fill={paper ? "#f1ede2" : "#fbf7ee"} stroke={O} strokeWidth={4} />
    {paper && (
      <g stroke="rgba(0,0,0,0.25)" strokeWidth={4}>
        <path d={`M ${-w / 2 + 14} ${-24} H ${w / 2 - 14} M ${-w / 2 + 14} ${-12} H ${w / 2 - 40}`} />
      </g>
    )}
    <text x={0} y={paper ? -h + fs + 6 : -h / 2 + fs * 0.36} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={fs} fill={color}>
      {text}
    </text>
  </g>
);

/** chip icon (generic) */
export const ChipIcon: React.FC<{ x: number; y: number; s?: number; glow?: boolean }> = ({ x, y, s = 1, glow }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={O} strokeWidth={4}>
    {[-24, -8, 8, 24].map((p) => (
      <g key={p}>
        <path d={`M ${p} -44 V -58 M ${p} 44 V 58 M -44 ${p} H -58 M 44 ${p} H 58`} stroke="#b9b9b0" strokeWidth={5} />
      </g>
    ))}
    <rect x={-44} y={-44} width={88} height={88} rx={8} fill="#2f3a34" />
    <rect x={-24} y={-24} width={48} height={48} rx={4} fill={glow ? "#76d38a" : "#5fae72"} />
  </g>
);

export const Crate: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={O} strokeWidth={4}>
    <rect x={-80} y={-130} width={160} height={130} fill="#c9925a" />
    <path d="M -80 -100 H 80 M -80 -30 H 80" stroke="#8f6237" strokeWidth={5} />
    <path d="M -80 -130 L 80 0" stroke="#a87444" strokeWidth={4} opacity={0.6} />
    <rect x={-80} y={-130} width={160} height={130} fill="none" />
    <ChipIcon x={0} y={-66} s={0.45} />
  </g>
);
