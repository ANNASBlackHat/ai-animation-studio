import React from "react";
import { hand, O, Plant, sign, Skyline, Steam, WallCalendar } from "./kit";

/* ===================== 1. STARTUP OFFICE (4-Layer Bright Set) ===================== */
/**
 * Layer 0: Blurred city skyline + cubicles behind glass wall (`filter: blur(6px)`)
 * Layer 1: Midground wall + WallCalendar + whiteboard + framed Netflix poster
 * Layer 2: Hero desk + leather chair + laptop + mug + characters (children)
 */
export const StartupOffice: React.FC<{
  f: number;
  year?: string;
  month?: string;
  crossed?: number;
  boardContent?: React.ReactNode;
  children?: React.ReactNode;
  front?: React.ReactNode;
  trashOverflow?: number;
}> = ({ f, year = "2026", month = "FEB", crossed = 6, boardContent, children, front, trashOverflow = 0 }) => (
  <g>
    <defs>
      <linearGradient id="officeWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f5f3ec" />
        <stop offset="1" stopColor="#e8e3d5" />
      </linearGradient>
      <linearGradient id="deskTop" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#d9b384" />
        <stop offset="1" stopColor="#b88c5a" />
      </linearGradient>
      <linearGradient id="chairLeather" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#2c2c34" />
        <stop offset="0.5" stopColor="#3f3f49" />
        <stop offset="1" stopColor="#23232a" />
      </linearGradient>
      <clipPath id="officeGlass">
        <rect x={60} y={90} width={640} height={470} />
      </clipPath>
    </defs>

    {/* Base bright warm wall */}
    <rect width={1920} height={1080} fill="url(#officeWall)" />

    {/* LAYER 0: Far Background through glass wall (blurred, low contrast) */}
    <g clipPath="url(#officeGlass)">
      <rect x={60} y={90} width={640} height={470} fill="#d7e4ec" />
      <g style={{ filter: "blur(6px)", opacity: 0.85 }}>
        <Skyline y={560} mode="day" seed="offsky" h={330} tone="#adc0d1" x0={50} x1={720} f={f} />
        {/* Blurred cubicles */}
        <rect x={80} y={420} width={220} height={140} fill="#9bb0bd" />
        <rect x={360} y={400} width={280} height={160} fill="#8ea4b3" />
      </g>
    </g>
    <rect x={60} y={90} width={640} height={470} fill="none" stroke="#64748b" strokeWidth={8} />
    <path d="M 380 90 V 560" stroke="#64748b" strokeWidth={5} />

    {/* LAYER 1: Midground Wall Architecture (sharp thin strokes) */}
    <WallCalendar x={1650} y={130} year={year} month={month} crossed={crossed} rot={-2} />

    {/* Whiteboard */}
    <g transform="translate(760 110)">
      <rect x={0} y={0} width={810} height={440} rx={8} fill="#fbfbf8" stroke="#64748b" strokeWidth={7} />
      <rect x={0} y={432} width={810} height={18} rx={4} fill="#94a3b8" stroke={O} strokeWidth={3} />
      {/* marker tray */}
      <rect x={540} y={422} width={52} height={10} rx={3} fill="#dc2626" stroke={O} strokeWidth={2} />
      <rect x={602} y={422} width={52} height={10} rx={3} fill="#2563eb" stroke={O} strokeWidth={2} />
      {boardContent}
    </g>

    {/* Floor */}
    <rect x={0} y={810} width={1920} height={270} fill="#cbbba2" stroke={O} strokeWidth={5} />
    {new Array(10).fill(0).map((_, i) => (
      <path key={i} d={`M ${i * 220} 810 L ${i * 220 - 80} 1080`} stroke="rgba(0,0,0,0.06)" strokeWidth={3} />
    ))}

    <Plant x={1810} y={840} s={1.15} />

    {/* Trash can with optional paper overflow */}
    <g transform="translate(1660 845)">
      <ellipse cx={0} cy={6} rx={52} ry={10} fill="rgba(0,0,0,0.18)" />
      <path d="M -42 -110 H 42 L 34 0 H -34 Z" fill="#64748b" stroke={O} strokeWidth={4} />
      <path d="M -32 -90 H 32 M -30 -55 H 30" stroke="#475569" strokeWidth={3} />
      {new Array(Math.min(6, trashOverflow)).fill(0).map((_, i) => (
        <circle key={i} cx={-18 + (i % 3) * 18} cy={-114 - Math.floor(i / 3) * 14} r={14} fill="#fbf7ee" stroke={O} strokeWidth={3} />
      ))}
    </g>

    {/* CEO Ergonomic Leather Chair behind desk */}
    <g transform="translate(450 780)">
      <rect x={-70} y={-280} width={140} height={210} rx={24} fill="url(#chairLeather)" stroke={O} strokeWidth={5} />
      <path d="M -56 -266 H 56" stroke="rgba(255,255,255,0.22)" strokeWidth={3} strokeLinecap="round" />
      <path d="M -24 -260 V -95 M 24 -260 V -95" stroke="rgba(0,0,0,0.35)" strokeWidth={3} />
    </g>

    {/* LAYER 2: Foreground Heroes */}
    {children}

    {/* Foreground Desk + Shadows */}
    <g transform="translate(180 715)">
      <ellipse cx={300} cy={175} rx={320} ry={24} fill="rgba(0,0,0,0.2)" />
      <rect x={20} y={24} width={560} height={148} fill="#78583c" stroke={O} strokeWidth={5} />
      <rect x={0} y={0} width={600} height={32} rx={6} fill="url(#deskTop)" stroke={O} strokeWidth={5} />
      <path d="M 16 8 H 584" stroke="rgba(255,255,255,0.3)" strokeWidth={3} strokeLinecap="round" />
      {/* Nameplate */}
      <rect x={210} y={76} width={180} height={54} rx={5} fill="#27272a" stroke={O} strokeWidth={4} />
      <text x={300} y={114} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={32} fill="#fbbf24">
        CEO
      </text>
      {/* Steaming Coffee Mug */}
      <g transform="translate(490 -40)">
        <ellipse cx={0} cy={42} rx={26} ry={5} fill="rgba(0,0,0,0.2)" />
        <rect x={-20} y={0} width={40} height={42} rx={5} fill="#faf8f2" stroke={O} strokeWidth={4} />
        <path d="M 20 8 C 36 8, 36 32, 20 32" fill="none" stroke={O} strokeWidth={4} />
        <Steam x={0} y={-4} f={f} />
      </g>
    </g>

    {front}
  </g>
);

/** Reusable Buzzing Pager Prop */
export const PagerProp: React.FC<{ x: number; y: number; f: number; alert?: boolean; rot?: number }> = ({ x, y, f, alert = true, rot = 0 }) => {
  const buzz = alert ? Math.sin(f * 2.1) * 4 : 0;
  const blink = alert && Math.floor(f / 4) % 2 === 0;
  return (
    <g transform={`translate(${x + buzz} ${y}) rotate(${rot})`}>
      <rect x={-36} y={-24} width={72} height={48} rx={8} fill="#1f2937" stroke={O} strokeWidth={4} />
      <rect x={-26} y={-14} width={52} height={24} rx={4} fill={blink ? "#ef4444" : "#7f1d1d"} stroke={O} strokeWidth={2.5} />
      <text x={0} y={4} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={16} fill="#fff">
        {alert ? "504 ERR" : "OK"}
      </text>
      {alert && (
        <g stroke="#ef4444" strokeWidth={3.5} fill="none" strokeLinecap="round">
          <path d="M -46 -12 C -54 -4, -54 8, -46 16" />
          <path d="M 46 -12 C 54 -4, 54 8, 46 16" />
        </g>
      )}
    </g>
  );
};

/** Reusable Tilted Paper / Receipt Card */
export const ReceiptCard: React.FC<{
  x: number;
  y: number;
  rot?: number;
  title: string;
  amount: string;
  sub?: string;
  danger?: boolean;
}> = ({ x, y, rot = -3, title, amount, sub, danger = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-165} y={-205} width={340} height={420} rx={6} fill="rgba(0,0,0,0.16)" />
    <rect x={-175} y={-215} width={340} height={420} rx={4} fill="#f8f6f0" stroke={O} strokeWidth={5} />
    <path d="M -175 -148 H 165" stroke={O} strokeWidth={3} strokeDasharray="10 8" />
    <text x={-5} y={-168} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={32} fill={O}>
      {title}
    </text>
    {[-110, -70, -30, 10].map((yy, i) => (
      <g key={i}>
        <path d={`M -140 ${yy} H 20`} stroke="#94a3b8" strokeWidth={8} strokeLinecap="round" />
        <path d={`M 60 ${yy} H 130`} stroke="#64748b" strokeWidth={8} strokeLinecap="round" />
      </g>
    ))}
    <path d="M -145 55 H 135" stroke={O} strokeWidth={4} />
    <text x={-5} y={120} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={54} fill={danger ? "#dc2626" : "#16a34a"}>
      {amount}
    </text>
    {sub && (
      <text x={-5} y={168} textAnchor="middle" fontFamily={hand} fontSize={30} fill="#52525b">
        {sub}
      </text>
    )}
  </g>
);
