import React from "react";
import { AbsoluteFill, Easing, interpolate, random } from "remotion";
import {
  BASE,
  ChipIcon,
  clamp,
  Cloud,
  Crate,
  ease,
  easeIO,
  Finish,
  hand,
  lerp,
  O,
  Placard,
  Plant,
  pop,
  rnd,
  sign,
  Skyline,
  Stage,
  storyFrame,
  TextCard,
  toReal,
  Tree,
  type CamK,
  type Word,
} from "../StarterKit/kit";

export {
  BASE,
  ChipIcon,
  clamp,
  Cloud,
  Crate,
  ease,
  easeIO,
  Finish,
  hand,
  lerp,
  O,
  Placard,
  Plant,
  pop,
  rnd,
  sign,
  Skyline,
  Stage,
  storyFrame,
  TextCard,
  toReal,
  Tree,
  type CamK,
  type Word,
};

const snapEase = Easing.bezier(0.75, 0, 0.9, 1);

/** Staggered micro-pop helper (0.20-0.27s = 6-8 story frames between props) */
export const staggerPop = (f: number, baseF: number, i: number, step = 6, dur = 9) => pop(f, baseF + i * step, dur);

/** Upgraded Camera: supports linear drift (3-5%/s), smooth easeIO, and exponential snapIn zooms */
export type CamCurve = "easeIO" | "linear" | "snapIn";
export const CamPro: React.FC<{
  t: number;
  dur: number;
  from: CamK;
  to?: CamK;
  curve?: CamCurve;
  shake?: number;
  f?: number;
  children: React.ReactNode;
}> = ({ t, dur, from, to, curve = "easeIO", shake = 0, f = 0, children }) => {
  const safeDur = Math.max(1, dur);
  const k =
    curve === "linear"
      ? interpolate(t, [0, safeDur], [0, 1], clamp)
      : curve === "snapIn"
        ? interpolate(t, [0, safeDur], [0, 1], { ...clamp, easing: snapEase })
        : easeIO(t, 0, safeDur);
  const tt = to ?? from;
  const cx = lerp(from[0], tt[0], k);
  const cy = lerp(from[1], tt[1], k);
  const z = lerp(from[2], tt[2], k);
  const cxC = Math.min(Math.max(cx, 960 / z + 4), 1920 - 960 / z - 4);
  const cyC = Math.min(Math.max(cy, 540 / z + 4), 1080 - 540 / z - 4);
  const sx = shake ? (random(`sx${Math.floor(f / 2)}`) - 0.5) * shake : 0;
  const sy = shake ? (random(`sy${Math.floor(f / 2)}`) - 0.5) * shake : 0;
  const dx = Math.sin(f / 47) * 2.5 + sx;
  const dy = Math.cos(f / 59) * 1.8 + sy;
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

/** 2.5D Parallax SVG Group: depth 0.35 (far BG), 0.65 (midground), 1.0 (foreground) */
export const ParallaxLayer: React.FC<{ camX: number; depth: number; blur?: number; opacity?: number; children: React.ReactNode }> = ({
  camX,
  depth,
  blur = 0,
  opacity = 1,
  children,
}) => (
  <g transform={`translate(${camX * depth} 0)`} style={blur > 0 ? { filter: `blur(${blur}px)`, opacity } : { opacity }}>
    {children}
  </g>
);

/** 2D Rack-Focus Layer */
export const FocusLayer: React.FC<{ blur: number; children: React.ReactNode }> = ({ blur, children }) => (
  <g style={blur > 0.2 ? { filter: `blur(${blur.toFixed(1)}px)` } : undefined}>{children}</g>
);

/** Over-The-Shoulder Silhouette Foreground for shot/reverse-shot dialogue */
export const OtsShoulder: React.FC<{ side?: "left" | "right"; blur?: number }> = ({ side = "left", blur = 4 }) => {
  const x = side === "left" ? 0 : 1920;
  const dir = side === "left" ? 1 : -1;
  return (
    <g transform={`translate(${x} 1080) scale(${dir} 1)`} style={{ filter: `blur(${blur}px)` }} opacity={0.94}>
      <path d="M -60 40 L -60 -360 C 120 -360, 260 -250, 320 -60 L 340 40 Z" fill="#18181d" />
      <circle cx={115} cy={-490} r={145} fill="#18181d" />
    </g>
  );
};

/** Live Ticking Number Counter */
export const TickerCounter: React.FC<{
  f: number;
  from: number;
  to: number;
  startF: number;
  dur: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  formatComma?: boolean;
}> = ({ f, from, to, startF, dur, prefix = "", suffix = "", decimals = 0, formatComma = true }) => {
  const k = interpolate(f, [startF, startF + Math.max(1, dur)], [0, 1], clamp);
  const val = lerp(from, to, k);
  const str = decimals > 0 ? val.toFixed(decimals) : Math.round(val).toString();
  const formatted = formatComma ? str.replace(/\B(?=(\d{3})+(?!\d))/g, ",") : str;
  return (
    <>
      {prefix}
      {formatted}
      {suffix}
    </>
  );
};

/** 0.25s (6-8f) High-Contrast B&W Manga Radial Speedlines for shock / punchlines */
export const MangaImpact: React.FC<{ f: number; label?: string; sub?: string }> = ({ f, label, sub }) => {
  const lines = 48;
  return (
    <AbsoluteFill style={{ background: "#fbf9f2" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <rect width={1920} height={1080} fill="#fbf9f2" />
        {new Array(lines).fill(0).map((_, i) => {
          const a = (i / lines) * Math.PI * 2 + (Math.floor(f) % 2) * 0.04;
          const rIn = 260 + rnd(`mi${i}`) * 150;
          const rOut = 1320;
          const w = 0.018 + rnd(`mw${i}`) * 0.032;
          const x1 = 960 + Math.cos(a - w) * rOut;
          const y1 = 540 + Math.sin(a - w) * rOut;
          const x2 = 960 + Math.cos(a) * rIn;
          const y2 = 540 + Math.sin(a) * rIn;
          const x3 = 960 + Math.cos(a + w) * rOut;
          const y3 = 540 + Math.sin(a + w) * rOut;
          return <polygon key={i} points={`${x1},${y1} ${x2},${y2} ${x3},${y3}`} fill="#111115" />;
        })}
        {label && (
          <g transform={`translate(960 540) rotate(-3) scale(${1 + (Math.floor(f) % 2) * 0.04})`}>
            <rect x={-380} y={-88} width={760} height={176} rx={14} fill="#dc2626" stroke="#111115" strokeWidth={8} />
            <text x={0} y={24} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={84} fill="#fff">
              {label}
            </text>
            {sub && (
              <text x={0} y={70} textAnchor="middle" fontFamily={hand} fontSize={36} fill="#fde047">
                {sub}
              </text>
            )}
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};

/** 0.25s Directional Whip-Pan Blur transition overlay */
export const WhipPanOverlay: React.FC<{ progress: number; dir?: "left" | "right" }> = ({ progress, dir = "left" }) => {
  if (progress <= 0 || progress >= 1) return null;
  const bell = Math.sin(progress * Math.PI);
  const shift = (dir === "left" ? -1 : 1) * (progress - 0.5) * 1800;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: bell * 0.92 }}>
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "linear-gradient(90deg, rgba(243,241,235,0) 0%, rgba(235,232,223,0.95) 25%, rgba(43,38,34,0.35) 50%, rgba(235,232,223,0.95) 75%, rgba(243,241,235,0) 100%)",
          transform: `translateX(${shift}px) scaleX(1.8)`,
          filter: "blur(18px)",
        }}
      />
    </AbsoluteFill>
  );
};

/** Lower-Third Nameplate Badge (Prime Video / Netflix) */
export const LowerThirdBadge: React.FC<{ name: string; org: string; accent?: string; p?: number; x?: number; y?: number }> = ({
  name,
  org,
  accent = "#16a34a",
  p = 1,
  x = 120,
  y = 890,
}) => {
  if (p <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <rect x={0} y={0} width={450} height={104} rx={10} fill="#f5f4f0" stroke={O} strokeWidth={5} />
      <rect x={0} y={0} width={18} height={104} rx={4} fill={accent} stroke={O} strokeWidth={4} />
      <text x={38} y={46} fontFamily={sign} fontWeight={700} fontSize={38} fill={O}>
        {name}
      </text>
      <text x={38} y={84} fontFamily={hand} fontSize={28} fill="#52525b">
        {org}
      </text>
    </g>
  );
};

/** Stateful Wall Calendar Prop */
export const WallCalendar: React.FC<{ x: number; y: number; year: string; month: string; crossed?: number; rot?: number }> = ({
  x,
  y,
  year,
  month,
  crossed = 0,
  rot = -2,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={0} y={0} width={170} height={190} rx={8} fill="#fbf7ee" stroke={O} strokeWidth={4.5} />
    <rect x={0} y={0} width={170} height={46} rx={6} fill="#dc2626" stroke={O} strokeWidth={4.5} />
    <text x={85} y={33} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={28} fill="#fff">
      {month} {year}
    </text>
    {[0, 1, 2, 3].map((r) =>
      [0, 1, 2, 3].map((c) => {
        const idx = r * 4 + c;
        const cx = 24 + c * 36;
        const cy = 70 + r * 28;
        return (
          <g key={idx}>
            <rect x={cx} y={cy} width={22} height={18} rx={2} fill="#e8e4d8" stroke="rgba(0,0,0,0.2)" strokeWidth={1.5} />
            {idx < crossed && (
              <path d={`M ${cx + 2} ${cy + 2} L ${cx + 20} ${cy + 16} M ${cx + 20} ${cy + 2} L ${cx + 2} ${cy + 16}`} stroke="#dc2626" strokeWidth={3} strokeLinecap="round" />
            )}
          </g>
        );
      }),
    )}
  </g>
);

/** Coffee steam curls */
export const Steam: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => (
  <g transform={`translate(${x} ${y})`} stroke="rgba(255,255,255,0.75)" strokeWidth={4} fill="none" strokeLinecap="round">
    {[-12, 8].map((ox, i) => {
      const dy = ((f * 1.4 + i * 16) % 36) / 36;
      const op = Math.sin(dy * Math.PI);
      return (
        <path
          key={i}
          opacity={op * 0.85}
          d={`M ${ox} ${-dy * 26} C ${ox - 10} ${-dy * 26 - 14}, ${ox + 10} ${-dy * 26 - 26}, ${ox} ${-dy * 26 - 40}`}
        />
      );
    })}
  </g>
);
