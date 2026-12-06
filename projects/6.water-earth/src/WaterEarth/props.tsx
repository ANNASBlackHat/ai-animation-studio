import React from "react";
import { interpolate } from "remotion";
import { clamp, hand, mono, O, sans, sign } from "./kit";

export const TickerCounter: React.FC<{
  f: number;
  startF: number;
  dur: number;
  from: number;
  to: number;
  prefix?: string;
  suffix?: string;
  x?: number;
  y?: number;
  size?: number;
  color?: string;
  anchor?: "start" | "middle" | "end";
}> = ({ f, startF, dur, from, to, prefix = "", suffix = "", x = 0, y = 0, size = 48, color = "#0284c7", anchor = "middle" }) => {
  const k = interpolate(f, [startF, startF + Math.max(1, dur)], [0, 1], clamp);
  const val = Math.round(from + (to - from) * k);
  return (
    <text x={x} y={y} textAnchor={anchor} fontFamily={mono} fontWeight={700} fontSize={size} fill={color}>
      {prefix}
      {val.toLocaleString("en-US")}
      {suffix}
    </text>
  );
};

export const RedStamp: React.FC<{
  x: number;
  y: number;
  text: string;
  rot?: number;
  scale?: number;
  color?: string;
  width?: number;
}> = ({ x, y, text, rot = -8, scale = 1, color = "#dc2626", width = 360 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`}>
    <rect x={-width / 2} y={-44} width={width} height={88} rx={10} fill="rgba(255,255,255,0.95)" stroke={color} strokeWidth={7} />
    <rect x={-width / 2 + 8} y={-36} width={width - 16} height={72} rx={6} fill="none" stroke={color} strokeWidth={2.5} strokeDasharray="8 5" />
    <text x={0} y={13} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={32} fill={color} letterSpacing="0.04em">
      {text}
    </text>
  </g>
);

/** Relabelable Hero Water Bottle (Central Metaphor #1) */
export const WaterBottle: React.FC<{
  x: number;
  y: number;
  s?: number;
  rot?: number;
  label?: string;
  labelColor?: string;
  crossedOut?: boolean;
}> = ({ x, y, s = 1, rot = 0, label = "100% PURE", labelColor = "#0284c7", crossedOut = false }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <defs>
      <linearGradient id="bottleGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#bae6fd" />
        <stop offset="45%" stopColor="#e0f2fe" />
        <stop offset="100%" stopColor="#7dd3fc" />
      </linearGradient>
    </defs>
    <ellipse cx={0} cy={12} rx={48} ry={10} fill="rgba(0,0,0,0.20)" />
    {/* Cap */}
    <rect x={-18} y={-196} width={36} height={22} rx={5} fill="#0284c7" stroke={O} strokeWidth={3.5} />
    {/* Neck & Body */}
    <path d="M -16 -174 L -38 -134 L -38 0 C -38 10 38 10 38 0 L 38 -134 L 16 -174 Z" fill="url(#bottleGrad)" stroke={O} strokeWidth={4} strokeLinejoin="round" />
    {/* Rim highlight */}
    <path d="M -26 -125 L -26 -10" stroke="rgba(255,255,255,0.55)" strokeWidth={4} strokeLinecap="round" />
    {/* Label */}
    <rect x={-36} y={-105} width={72} height={58} rx={6} fill="#ffffff" stroke={O} strokeWidth={3} />
    <text x={0} y={-70} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={14} fill={labelColor}>
      {label}
    </text>
    {crossedOut && <line x1={-32} y1={-96} x2={32} y2={-54} stroke="#dc2626" strokeWidth={4.5} strokeLinecap="round" />}
  </g>
);

/** Crystal-clear glass of tap water */
export const WaterGlass: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <linearGradient id="glassWater" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#bae6fd" />
        <stop offset="100%" stopColor="#38bdf8" />
      </linearGradient>
    </defs>
    <ellipse cx={0} cy={8} rx={44} ry={9} fill="rgba(0,0,0,0.20)" />
    <path d="M -38 -110 L -30 0 C -30 8 30 8 30 0 L 38 -110 Z" fill="#f8fafc" stroke={O} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -34 -82 L -28 -2 C -28 4 28 4 28 -2 L 34 -82 Z" fill="url(#glassWater)" opacity={0.85} />
    <ellipse cx={0} cy={-82} rx={34} ry={7} fill="#e0f2fe" stroke={O} strokeWidth={2.5} />
  </g>
);

/** Icy Asteroid / Comet Rock */
export const AsteroidIceRock: React.FC<{ x: number; y: number; s?: number; rot?: number; icy?: boolean }> = ({
  x,
  y,
  s = 1,
  rot = 0,
  icy = true,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <defs>
      <linearGradient id="rockGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor={icy ? "#bae6fd" : "#94a3b8"} />
        <stop offset="100%" stopColor={icy ? "#0284c7" : "#475569"} />
      </linearGradient>
    </defs>
    <path
      d="M -68 -24 L -32 -66 L 34 -54 L 72 -12 L 54 48 L -12 64 L -64 32 Z"
      fill="url(#rockGrad)"
      stroke={O}
      strokeWidth={4.5}
      strokeLinejoin="round"
    />
    <circle cx={-18} cy={-12} r={14} fill="rgba(255,255,255,0.35)" />
    <circle cx={24} cy={16} r={10} fill="rgba(0,0,0,0.18)" />
  </g>
);

/** H2O Molecule (with optional Deuterium heavy tag) */
export const H2OMolecule: React.FC<{ x: number; y: number; s?: number; deuterium?: boolean }> = ({
  x,
  y,
  s = 1,
  deuterium = false,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <line x1={0} y1={0} x2={-58} y2={42} stroke={O} strokeWidth={8} strokeLinecap="round" />
    <line x1={0} y1={0} x2={58} y2={42} stroke={O} strokeWidth={8} strokeLinecap="round" />
    <circle cx={0} cy={0} r={38} fill="#ef4444" stroke={O} strokeWidth={4} />
    <text x={0} y={10} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={28} fill="#ffffff">
      O
    </text>
    <circle cx={-58} cy={42} r={24} fill="#e0f2fe" stroke={O} strokeWidth={3.5} />
    <text x={-58} y={50} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={20} fill="#0f172a">
      H
    </text>
    <circle cx={58} cy={42} r={deuterium ? 30 : 24} fill={deuterium ? "#fde047" : "#e0f2fe"} stroke={O} strokeWidth={3.5} />
    <text x={58} y={50} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={20} fill="#0f172a">
      {deuterium ? "D" : "H"}
    </text>
  </g>
);

/** Screen-Space Lower-Third Nameplate Badge (rendered outside <Cam>) */
export const LowerThirdBadge: React.FC<{ name: string; org: string; accent?: string }> = ({
  name,
  org,
  accent = "#0284c7",
}) => (
  <div
    style={{
      position: "absolute",
      left: 72,
      bottom: 64,
      display: "flex",
      alignItems: "center",
      gap: 16,
      background: "rgba(15, 23, 42, 0.92)",
      border: `4px solid ${O}`,
      borderLeft: `12px solid ${accent}`,
      borderRadius: 12,
      padding: "14px 26px",
      color: "#f8fafc",
      boxShadow: "0 10px 24px rgba(0,0,0,0.28)",
    }}
  >
    <div>
      <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 28, lineHeight: 1.1 }}>{name}</div>
      <div style={{ fontFamily: hand, fontSize: 24, color: "#94a3b8", marginTop: 2 }}>{org}</div>
    </div>
  </div>
);

/** Torn-Paper Split-Screen Divider */
export const TornPaperDivider: React.FC<{ x?: number }> = ({ x = 960 }) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
    <path
      d={`M ${x - 10} 0 L ${x + 14} 160 L ${x - 12} 320 L ${x + 16} 480 L ${x - 8} 640 L ${x + 18} 820 L ${x - 10} 1080 L ${x + 28} 1080 L ${x + 36} 820 L ${x + 18} 640 L ${x + 38} 480 L ${x + 14} 320 L ${x + 34} 160 L ${x + 22} 0 Z`}
      fill="#f8fafc"
      stroke={O}
      strokeWidth={4}
    />
  </svg>
);
