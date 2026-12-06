import React from "react";
import { interpolate } from "remotion";
import { clamp, hand, mono, O, sans, sign } from "./kit";

/** Live ticking counter with tabular monospace digits */
export const TickerCounter: React.FC<{
  f: number;
  from: number;
  to: number;
  startF: number;
  dur: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}> = ({ f, from, to, startF, dur, prefix = "", suffix = "", decimals = 0 }) => {
  const t = interpolate(f, [startF, startF + Math.max(1, dur)], [0, 1], clamp);
  const val = from + (to - from) * t;
  const formatted =
    decimals > 0
      ? val.toFixed(decimals)
      : Math.round(val).toLocaleString("en-US");
  return (
    <>
      {prefix}
      {formatted}
      {suffix}
    </>
  );
};

/** 2026 Wall Calendar with red X marks */
export const WallCalendar: React.FC<{ x: number; y: number; month?: string; year?: string; xs?: number }> = ({
  x,
  y,
  month = "OCT",
  year = "2026",
  xs = 4,
}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={4} y={6} width={150} height={175} rx={6} fill="rgba(0,0,0,0.14)" />
    <rect x={0} y={0} width={150} height={175} rx={6} fill="#f8f5ec" stroke={O} strokeWidth={3.5} />
    <rect x={0} y={0} width={150} height={44} rx={6} fill="#c83e37" stroke={O} strokeWidth={3.5} />
    <text x={75} y={31} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={22} fill="#fff">
      {month} {year}
    </text>
    {/* mini grid */}
    {new Array(3).fill(0).map((_, r) =>
      new Array(4).fill(0).map((__, c) => {
        const idx = r * 4 + c;
        const cx = 18 + c * 32;
        const cy = 62 + r * 34;
        return (
          <g key={idx}>
            <rect x={cx} y={cy} width={22} height={22} rx={3} fill="#ebe5d5" stroke="#cbbba4" strokeWidth={1.5} />
            {idx < xs && (
              <path
                d={`M ${cx + 4} ${cy + 4} L ${cx + 18} ${cy + 18} M ${cx + 18} ${cy + 4} L ${cx + 4} ${cy + 18}`}
                stroke="#dc2626"
                strokeWidth={3}
                strokeLinecap="round"
              />
            )}
          </g>
        );
      }),
    )}
  </g>
);

/** Office whiteboard with marker title + optional chaos/clean state */
export const Whiteboard: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  mode: "chaos" | "monolith";
}> = ({ x, y, w = 440, h = 230, mode }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={6} y={8} width={w} height={h} rx={8} fill="rgba(0,0,0,0.14)" />
    <rect x={0} y={0} width={w} height={h} rx={8} fill="#fbfaf6" stroke="#8c7b6b" strokeWidth={7} />
    <rect x={6} y={6} width={w - 12} height={h - 12} rx={4} fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth={2} />
    {mode === "chaos" ? (
      <g>
        <text x={w / 2} y={54} textAnchor="middle" fontFamily={hand} fontSize={40} fill="#18181b">
          OUR STACK: <tspan fontFamily={sans} fontWeight={800} fontSize={34} fill="#dc2626">42</tspan> SERVICES
        </text>
        {/* messy mini nodes + arrows */}
        {[
          [85, 110],
          [165, 92],
          [245, 116],
          [335, 96],
          [110, 175],
          [210, 168],
          [315, 176],
        ].map(([nx, ny], i, arr) => (
          <g key={i}>
            {i > 0 && (
              <path
                d={`M ${arr[i - 1][0]} ${arr[i - 1][1]} Q ${(arr[i - 1][0] + nx) / 2} ${ny - 26} ${nx} ${ny}`}
                stroke="#dc2626"
                strokeWidth={2.8}
                fill="none"
                strokeDasharray="6 4"
              />
            )}
            <circle cx={nx} cy={ny} r={14} fill="#fee2e2" stroke="#18181b" strokeWidth={2.5} />
          </g>
        ))}
      </g>
    ) : (
      <g>
        <text x={w / 2} y={58} textAnchor="middle" fontFamily={hand} fontSize={42} fill="#18181b">
          OUR STACK: <tspan fontFamily={sans} fontWeight={800} fontSize={36} fill="#16a34a">ONE</tspan> MONOLITH
        </text>
        <rect x={w / 2 - 90} y={88} width={180} height={102} rx={12} fill="#dcfce7" stroke="#16a34a" strokeWidth={4} />
        <text x={w / 2} y={142} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={28} fill="#14532d">
          -90% COST
        </text>
        <text x={w / 2} y={172} textAnchor="middle" fontFamily={hand} fontSize={26} fill="#15803d">
          zero network hops
        </text>
      </g>
    )}
    {/* marker tray */}
    <rect x={40} y={h - 2} width={w - 80} height={12} rx={3} fill="#78716c" stroke={O} strokeWidth={2.5} />
  </g>
);

/** Executive leather chair with 2-stop gradient, vertical seams & center sheen */
export const DeskChair: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip = false }) => (
  <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
    <defs>
      <linearGradient id="chairL" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#3f3f46" />
        <stop offset="55%" stopColor="#27272a" />
        <stop offset="100%" stopColor="#18181b" />
      </linearGradient>
    </defs>
    {/* base */}
    <path d="M 0 -42 V 0 M -42 0 H 42" stroke={O} strokeWidth={7} strokeLinecap="round" />
    <circle cx={-38} cy={6} r={7} fill="#18181b" stroke={O} strokeWidth={2.5} />
    <circle cx={38} cy={6} r={7} fill="#18181b" stroke={O} strokeWidth={2.5} />
    {/* seat & backrest */}
    <path d="M -52 -240 C -58 -255, 58 -255, 52 -240 L 46 -72 H -46 Z" fill="url(#chairL)" stroke={O} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M -22 -242 V -80 M 22 -242 V -80" stroke="rgba(255,255,255,0.12)" strokeWidth={2.5} />
    <path d="M -42 -240 C -44 -200, -42 -140, -40 -90" stroke="rgba(255,255,255,0.2)" strokeWidth={2.5} fill="none" strokeLinecap="round" />
    <rect x={-56} y={-80} width={112} height={24} rx={8} fill="#27272a" stroke={O} strokeWidth={4} />
  </g>
);

/** Coffee mug with rising steam curls (1 mug per character max!) */
export const CoffeeMug: React.FC<{ f: number; x: number; y: number; s?: number; color?: string }> = ({
  f,
  x,
  y,
  s = 1,
  color = "#e7e5e4",
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={2} rx={22} ry={5} fill="rgba(0,0,0,0.18)" />
    {/* steam */}
    {[0, 1].map((i) => {
      const cyc = (f * 0.04 + i * 0.5) % 1;
      return (
        <path
          key={i}
          d={`M ${-6 + i * 12} ${-36 - cyc * 28} Q ${-14 + i * 16} ${-48 - cyc * 28} ${-4 + i * 10} ${-60 - cyc * 28}`}
          stroke="rgba(255,255,255,0.75)"
          strokeWidth={3}
          fill="none"
          strokeLinecap="round"
          opacity={1 - cyc}
        />
      );
    })}
    <path d="M 16 -28 C 28 -28, 28 -8, 16 -8" fill="none" stroke={O} strokeWidth={4.5} />
    <rect x={-16} y={-34} width={32} height={34} rx={5} fill={color} stroke={O} strokeWidth={3.5} />
    <path d="M -11 -28 V -6" stroke="rgba(255,255,255,0.6)" strokeWidth={3} strokeLinecap="round" />
  </g>
);

/** Hanging Airport-Style Split-Flap Board (Rule of 3 + 2-stop gradient) */
export const SplitFlapBoard: React.FC<{
  x: number;
  y: number;
  topLine: string;
  bottomLine: string;
  accent?: string;
}> = ({ x, y, topLine, bottomLine, accent = "#22c55e" }) => (
  <g transform={`translate(${x} ${y})`}>
    <defs>
      <linearGradient id="boardBody" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#27272a" />
        <stop offset="100%" stopColor="#18181b" />
      </linearGradient>
    </defs>
    {/* ceiling rods */}
    <path d="M -290 -240 V 0 M 290 -240 V 0" stroke="#52525b" strokeWidth={6} />
    <rect x={-350} y={-10} width={700} height={190} rx={12} fill="url(#boardBody)" stroke={O} strokeWidth={5} />
    <path d="M -340 -2 H 340" stroke="rgba(255,255,255,0.22)" strokeWidth={2.5} />
    {/* top flap */}
    <rect x={-322} y={14} width={644} height={68} rx={6} fill="#09090b" stroke="#3f3f46" strokeWidth={2.5} />
    <path d="M -322 48 H 322" stroke="#27272a" strokeWidth={2} />
    <text x={0} y={60} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={32} fill="#f8fafc" letterSpacing="0.06em">
      {topLine}
    </text>
    {/* bottom flap */}
    <rect x={-322} y={96} width={644} height={68} rx={6} fill="#09090b" stroke="#3f3f46" strokeWidth={2.5} />
    <path d="M -322 130 H 322" stroke="#27272a" strokeWidth={2} />
    <text x={0} y={144} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={38} fill={accent} letterSpacing="0.05em">
      {bottomLine}
    </text>
  </g>
);

/** Physical Balance Scale (42 Services vs ONE Monolith) */
export const BalanceScale: React.FC<{
  x: number;
  y: number;
  tiltDeg: number; // negative = left heavier (down), positive = right heavier (down)
}> = ({ x, y, tiltDeg }) => (
  <g transform={`translate(${x} ${y})`}>
    <defs>
      <linearGradient id="brass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#fde047" />
        <stop offset="55%" stopColor="#eab308" />
        <stop offset="100%" stopColor="#a16207" />
      </linearGradient>
    </defs>
    <ellipse cx={0} cy={4} rx={165} ry={16} fill="rgba(0,0,0,0.24)" />
    {/* Stand */}
    <path d="M -110 0 L -80 -28 H 80 L 110 0 Z" fill="url(#brass)" stroke={O} strokeWidth={4.5} strokeLinejoin="round" />
    <rect x={-14} y={-280} width={28} height={252} fill="url(#brass)" stroke={O} strokeWidth={4.5} />
    <circle cx={0} cy={-280} r={22} fill="url(#brass)" stroke={O} strokeWidth={4.5} />
    {/* Tilting beam */}
    <g transform={`translate(0 -280) rotate(${tiltDeg})`}>
      <rect x={-260} y={-10} width={520} height={20} rx={8} fill="url(#brass)" stroke={O} strokeWidth={4} />
      {/* Left pan (42 Services - expensive/heavy clutter) */}
      <g transform={`translate(-235 0) rotate(${-tiltDeg})`}>
        <path d="M 0 0 L -52 128 M 0 0 L 52 128" stroke={O} strokeWidth={3.5} />
        <path d="M -64 128 H 64 L 48 152 H -48 Z" fill="#ca8a04" stroke={O} strokeWidth={4} strokeLinejoin="round" />
        {/* tangled red nodes + bill */}
        <rect x={-46} y={72} width={92} height={56} rx={6} fill="#fee2e2" stroke={O} strokeWidth={3.5} />
        <text x={0} y={98} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={20} fill="#b91c1c">
          42 APIS
        </text>
        <text x={0} y={120} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={18} fill="#dc2626">
          $48,900
        </text>
      </g>
      {/* Right pan (ONE Monolith - clean & lean) */}
      <g transform={`translate(235 0) rotate(${-tiltDeg})`}>
        <path d="M 0 0 L -52 128 M 0 0 L 52 128" stroke={O} strokeWidth={3.5} />
        <path d="M -64 128 H 64 L 48 152 H -48 Z" fill="#ca8a04" stroke={O} strokeWidth={4} strokeLinejoin="round" />
        <rect x={-48} y={72} width={96} height={56} rx={8} fill="#dcfce7" stroke={O} strokeWidth={3.5} />
        <text x={0} y={98} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={18} fill="#15803d">
          MONOLITH
        </text>
        <text x={0} y={120} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={18} fill="#16a34a">
          $4,890
        </text>
      </g>
    </g>
  </g>
);

/** Tilted Invoice / Receipt with 2-stop gradient & stamp */
export const ReceiptPaper: React.FC<{
  x: number;
  y: number;
  rot?: number;
  title: string;
  lines: [string, string][];
  total: string;
  totalColor?: string;
  stamp?: string;
  stampColor?: string;
  w?: number;
}> = ({ x, y, rot = -3, title, lines, total, totalColor = "#dc2626", stamp, stampColor = "#dc2626", w = 420 }) => {
  const h = 190 + lines.length * 46;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <defs>
        <linearGradient id="paperGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fcfbf7" />
          <stop offset="100%" stopColor="#ebe6d9" />
        </linearGradient>
      </defs>
      <rect x={10} y={14} width={w} height={h} rx={4} fill="rgba(0,0,0,0.22)" />
      <rect x={0} y={0} width={w} height={h} rx={4} fill="url(#paperGrad)" stroke={O} strokeWidth={4.5} />
      <text x={w / 2} y={54} textAnchor="middle" fontFamily={hand} fontSize={40} fill={O}>
        {title}
      </text>
      <path d={`M 24 72 H ${w - 24}`} stroke={O} strokeWidth={3} strokeDasharray="8 6" />
      {lines.map(([k, v], i) => (
        <g key={i}>
          <text x={28} y={114 + i * 46} fontFamily={mono} fontWeight={700} fontSize={22} fill="#3f3f46">
            {k}
          </text>
          <text x={w - 28} y={114 + i * 46} textAnchor="end" fontFamily={mono} fontWeight={700} fontSize={22} fill="#18181b">
            {v}
          </text>
        </g>
      ))}
      <path d={`M 24 ${h - 86} H ${w - 24}`} stroke={O} strokeWidth={3.5} />
      <text x={28} y={h - 36} fontFamily={sans} fontWeight={800} fontSize={28} fill={O}>
        TOTAL
      </text>
      <text x={w - 28} y={h - 34} textAnchor="end" fontFamily={mono} fontWeight={700} fontSize={32} fill={totalColor}>
        {total}
      </text>
      {stamp && (
        <g transform={`translate(${w * 0.68} ${h - 46}) rotate(-10)`}>
          <rect x={-105} y={-28} width={210} height={56} rx={6} fill="rgba(255,255,255,0.92)" stroke={stampColor} strokeWidth={5} />
          <text x={0} y={10} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={26} fill={stampColor}>
            {stamp}
          </text>
        </g>
      )}
    </g>
  );
};

/** Kitchen stall for the 12-kitchens metaphor (supports open/closed animated shutter!) */
export const KitchenStall: React.FC<{
  x: number;
  y: number;
  num: number;
  role: string;
  s?: number;
  shutter?: number; // 0 = open, 1 = slammed shut
  awningColor?: string;
}> = ({ x, y, num, role, s = 1, shutter = 0, awningColor = "#dc2626" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={96} ry={11} fill="rgba(0,0,0,0.18)" />
    {/* Stall body */}
    <rect x={-86} y={-210} width={172} height={210} rx={6} fill="#f4efe4" stroke={O} strokeWidth={4} />
    {/* Window opening */}
    <rect x={-70} y={-152} width={140} height={76} rx={4} fill="#3f332b" stroke={O} strokeWidth={3.5} />
    {/* Animated metal shutter */}
    {shutter > 0.02 && (
      <g>
        <rect x={-70} y={-152} width={140} height={76 * shutter} fill="#94a3b8" stroke={O} strokeWidth={3.5} />
        {shutter > 0.7 && (
          <text x={0} y={-106} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={22} fill="#dc2626">
            CLOSED
          </text>
        )}
      </g>
    )}
    {/* Counter */}
    <rect x={-92} y={-78} width={184} height={16} rx={4} fill="#d6c5ae" stroke={O} strokeWidth={3.5} />
    <rect x={-86} y={-62} width={172} height={62} fill="#c08457" stroke={O} strokeWidth={3.5} />
    {/* Number & Role tag */}
    <text x={0} y={-24} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={20} fill="#fef3c7">
      K{num} · {role}
    </text>
    {/* Striped awning */}
    <path d="M -96 -210 H 96 L 106 -166 H -106 Z" fill={awningColor} stroke={O} strokeWidth={4} strokeLinejoin="round" />
    {[-68, -22, 24, 70].map((sx, idx) => (
      <rect key={idx} x={sx} y={-208} width={22} height={40} fill="#fbfbf7" opacity={0.9} />
    ))}
  </g>
);

/** Grounded server rack with blinking LEDs & 2-stop metallic shading */
export const ServerRack: React.FC<{ f: number; x: number; y: number; label: string; hot?: boolean; s?: number }> = ({
  f,
  x,
  y,
  label,
  hot = false,
  s = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={72} ry={10} fill="rgba(0,0,0,0.22)" />
    <rect x={-60} y={-320} width={120} height={320} rx={8} fill="#334155" stroke={O} strokeWidth={4.5} />
    <path d="M -52 -310 V -10" stroke="rgba(255,255,255,0.18)" strokeWidth={3} strokeLinecap="round" />
    <rect x={-48} y={-305} width={96} height={36} rx={4} fill="#0f172a" stroke={O} strokeWidth={2.5} />
    <text x={0} y={-280} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={20} fill={hot ? "#f87171" : "#38bdf8"}>
      {label}
    </text>
    {[0, 1, 2, 3, 4].map((slot) => {
      const sy = -255 + slot * 46;
      const blink = ((Math.floor(f / 4) + slot) % 3) === 0;
      return (
        <g key={slot}>
          <rect x={-48} y={sy} width={96} height={34} rx={4} fill="#1e293b" stroke={O} strokeWidth={2.5} />
          <circle cx={-32} cy={sy + 17} r={5} fill={hot ? (blink ? "#ef4444" : "#f97316") : blink ? "#22c55e" : "#38bdf8"} />
          <rect x={-16} y={sy + 13} width={52} height={8} rx={2} fill="#475569" />
        </g>
      );
    })}
  </g>
);

/** Burger prop for the 1-Kitchen vs 12-Kitchens metaphor */
export const BurgerProp: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={O} strokeWidth={3.5} strokeLinejoin="round">
    <path d="M -28 -20 C -28 -44, 28 -44, 28 -20 Z" fill="#eab364" />
    <path d="M -32 -16 H 32" stroke="#4ade80" strokeWidth={6} strokeLinecap="round" />
    <rect x={-30} y={-13} width={60} height={10} rx={4} fill="#78350f" />
    <path d="M -28 -3 H 28 L 24 7 H -24 Z" fill="#d99b4e" />
  </g>
);
