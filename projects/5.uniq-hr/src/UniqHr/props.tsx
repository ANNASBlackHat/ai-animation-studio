import React from "react";
import { interpolate } from "remotion";
import { clamp, hand, mono, O, pop, sans, sign, staggerPop } from "./kit";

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
}> = ({ f, startF, dur, from, to, prefix = "", suffix = "", x = 0, y = 0, size = 48, color = "#16a34a", anchor = "middle" }) => {
  const k = interpolate(f, [startF, startF + Math.max(1, dur)], [0, 1], clamp);
  const val = Math.round(from + (to - from) * k);
  return (
    <text x={x} y={y} textAnchor={anchor} fontFamily={mono} fontWeight={700} fontSize={size} fill={color}>
      {prefix}
      {val.toLocaleString("id-ID")}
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
    <text x={0} y={13} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={34} fill={color} letterSpacing="0.04em">
      {text}
    </text>
  </g>
);

const BEHAVIORS = [
  "#1  GOOD COACH",
  "#2  NO MICROMANAGE",
  "#3  PEDULI TIM",
  "#4  FOKUS HASIL",
  "#5  PENDENGAR BAIK",
  "#6  BANTU KARIR",
  "#7  VISI JELAS",
  "#8  SKILL TEKNIS",
];

/** Google Project Oxygen 1..8 Ranking Board */
export const RankingBoard: React.FC<{
  x: number;
  y: number;
  s?: number;
  f?: number;
  popStart?: number;
  highlightTop?: boolean;
  highlightBottom?: boolean;
}> = ({ x, y, s = 1, f = 999, popStart = 0, highlightTop = false, highlightBottom = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-320} y={-275} width={640} height={550} rx={18} fill="#18181b" stroke={O} strokeWidth={5} />
    <rect x={-300} y={-255} width={600} height={510} rx={10} fill="#27272a" />
    <text x={0} y={-212} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={30} fill="#fef08a">
      PROJECT OXYGEN · 8 PERILAKU
    </text>
    {BEHAVIORS.map((label, i) => {
      const k = staggerPop(f, popStart, 3, i);
      const isTop = i === 0 && highlightTop;
      const isBot = i === 7 && highlightBottom;
      const bg = isBot ? "#dc2626" : isTop ? "#eab308" : "#3f3f46";
      const fg = isTop ? "#18181b" : "#ffffff";
      return (
        <g key={label} transform={`translate(0 ${-168 + i * 52})`} opacity={k}>
          <rect x={-272} y={-20} width={544} height={42} rx={7} fill={bg} stroke="#09090b" strokeWidth={2.5} />
          <text x={-250} y={8} fontFamily={mono} fontWeight={700} fontSize={23} fill={fg}>
            {label}
          </text>
          {isBot && (
            <text x={252} y={8} textAnchor="end" fontFamily={sans} fontWeight={800} fontSize={18} fill="#fef08a">
              BUNCIT!
            </text>
          )}
          {isTop && (
            <text x={252} y={8} textAnchor="end" fontFamily={sans} fontWeight={800} fontSize={18} fill="#18181b">
              ★ #1
            </text>
          )}
        </g>
      );
    })}
  </g>
);

/** 360-degree Mirror Ring around the Boss */
export const MirrorRing360: React.FC<{
  x: number;
  y: number;
  r?: number;
  f?: number;
}> = ({ x, y, r = 215, f = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle cx={0} cy={0} r={r} fill="none" stroke="#0284c7" strokeWidth={10} strokeDasharray="24 14" transform={`rotate(${(f * 1.5) % 360})`} />
    <circle cx={0} cy={0} r={r - 22} fill="none" stroke="#38bdf8" strokeWidth={4} opacity={0.65} />
    <rect x={-86} y={-r - 26} width={172} height={44} rx={12} fill="#0284c7" stroke={O} strokeWidth={3.5} />
    <text x={0} y={-r + 3} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={24} fill="#ffffff">
      360° CERMIN
    </text>
  </g>
);

export const FeedbackTablet: React.FC<{
  x: number;
  y: number;
  s?: number;
  rot?: number;
  score?: number;
  lowMode?: boolean;
}> = ({ x, y, s = 1, rot = 0, score = 62, lowMode = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-165} y={-215} width={330} height={430} rx={22} fill="#1e293b" stroke={O} strokeWidth={4.5} />
    <path d="M -150 -198 L -150 198" stroke="rgba(255,255,255,0.2)" strokeWidth={3} strokeLinecap="round" />
    <rect x={-144} y={-188} width={288} height={376} rx={12} fill="#f8fafc" stroke={O} strokeWidth={3} />
    <rect x={-144} y={-188} width={288} height={56} rx={10} fill={lowMode ? "#dc2626" : "#16a34a"} />
    <text x={0} y={-152} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={22} fill="#ffffff">
      360° FEEDBACK TIM
    </text>
    <text x={0} y={-78} textAnchor="middle" fontFamily={sans} fontWeight={700} fontSize={20} fill="#64748b">
      SKOR MANAJER
    </text>
    <text x={0} y={-14} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={58} fill={lowMode ? "#dc2626" : "#16a34a"}>
      {score}/100
    </text>
    {/* Mini bar chart */}
    <rect x={-110} y={32} width={220} height={24} rx={8} fill="#e2e8f0" />
    <rect x={-110} y={32} width={Math.round((220 * score) / 100)} height={24} rx={8} fill={lowMode ? "#ef4444" : "#22c55e"} />
    <text x={0} y={98} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={24} fill="#0f172a">
      {lowMode ? "KOMUNIKASI: RENDAH" : "COACHING: NAIK!"}
    </text>
  </g>
);

export const UniqHrTerminal: React.FC<{
  x: number;
  y: number;
  s?: number;
  mode?: "cards" | "merge" | "logo" | "mirror";
  f?: number;
  popStart?: number;
}> = ({ x, y, s = 1, mode = "logo", f = 0, popStart = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <linearGradient id="hrScreen" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#eff6ff" />
        <stop offset="100%" stopColor="#dbeafe" />
      </linearGradient>
    </defs>
    <ellipse cx={0} cy={14} rx={155} ry={20} fill="rgba(0,0,0,0.22)" />
    <path d="M -42 10 L -26 -44 L 26 -44 L 42 10 Z" fill="#475569" stroke={O} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-175} y={-255} width={350} height={220} rx={18} fill="#1e293b" stroke={O} strokeWidth={4.5} />
    <path d="M -162 -242 L 162 -242" stroke="rgba(255,255,255,0.22)" strokeWidth={3} strokeLinecap="round" />
    <rect x={-158} y={-236} width={316} height={184} rx={10} fill="url(#hrScreen)" stroke={O} strokeWidth={2.5} />

    {mode === "logo" && (
      <g>
        <rect x={-110} y={-202} width={220} height={56} rx={12} fill="#0284c7" stroke={O} strokeWidth={3} />
        <text x={0} y={-164} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={34} fill="#ffffff" letterSpacing="0.06em">
          UNIQ
        </text>
        <text x={0} y={-108} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={26} fill="#0f172a">
          HR SYSTEM
        </text>
        <text x={0} y={-76} textAnchor="middle" fontFamily={hand} fontSize={26} fill="#0369a1">
          360° Review · KPI · Absensi
        </text>
      </g>
    )}
    {mode === "mirror" && (
      <g>
        <circle cx={0} cy={-152} r={44} fill="#e0f2fe" stroke="#0284c7" strokeWidth={5} />
        <text x={0} y={-143} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={26} fill="#0369a1">
          360°
        </text>
        <text x={0} y={-78} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={22} fill="#0f172a">
          CERMIN TIM KAMU
        </text>
      </g>
    )}
    {mode === "cards" && (
      <g>
        <text x={0} y={-198} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={20} fill="#0369a1">
          SEMUA DALAM SATU
        </text>
        {["360° REVIEW", "KPI", "ABSENSI"].map((lbl, idx) => {
          const k = pop(f, popStart + idx * 6, 8);
          return (
            <g key={lbl} transform={`translate(${(idx - 1) * 96} -124) scale(${0.4 + 0.6 * k})`} opacity={k}>
              <rect x={-44} y={-34} width={88} height={68} rx={10} fill="#ffffff" stroke="#0284c7" strokeWidth={3} />
              <text x={0} y={6} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={12} fill="#0f172a">
                {lbl}
              </text>
            </g>
          );
        })}
      </g>
    )}
    {mode === "merge" && (
      <g>
        <rect x={-118} y={-188} width={236} height={88} rx={14} fill="#0284c7" stroke={O} strokeWidth={3} />
        <text x={0} y={-135} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={28} fill="#ffffff">
          SATU SISTEM
        </text>
      </g>
    )}
  </g>
);

export const TornPaperDivider: React.FC<{ x?: number }> = ({ x = 960 }) => (
  <path
    d={`M ${x - 10} -20 L ${x + 14} 110 L ${x - 16} 240 L ${x + 18} 380 L ${x - 12} 520 L ${x + 16} 670 L ${x - 14} 820 L ${x + 12} 960 L ${x - 10} 1100 L ${x + 20} 1100 L ${x + 28} 960 L ${x + 4} 820 L ${x + 32} 670 L ${x + 4} 520 L ${x + 34} 380 L ${x + 2} 240 L ${x + 30} 110 L ${x + 10} -20 Z`}
    fill="#f5f4f0"
    stroke={O}
    strokeWidth={4}
  />
);
