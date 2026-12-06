import React from "react";
import { interpolate } from "remotion";
import { clamp, ease, hand, mono, O, pop, sans, sign } from "./kit";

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
  const formatted = val.toLocaleString("id-ID");
  return (
    <text x={x} y={y} textAnchor={anchor} fontFamily={mono} fontWeight={700} fontSize={size} fill={color}>
      {prefix}
      {formatted}
      {suffix}
    </text>
  );
};

export const GoldCoin: React.FC<{ x: number; y: number; r?: number; label?: string }> = ({ x, y, r = 22, label = "Rp" }) => (
  <g transform={`translate(${x} ${y})`}>
    <defs>
      <linearGradient id="coinGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#fde047" />
        <stop offset="55%" stopColor="#facc15" />
        <stop offset="100%" stopColor="#ca8a04" />
      </linearGradient>
    </defs>
    <circle cx={0} cy={0} r={r} fill="url(#coinGrad)" stroke={O} strokeWidth={3.5} />
    <circle cx={0} cy={0} r={r * 0.72} fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth={2} />
    <text x={0} y={r * 0.32} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={r * 0.85} fill="#854d0e">
      {label}
    </text>
  </g>
);

export const RedStamp: React.FC<{
  x: number;
  y: number;
  text: string;
  rot?: number;
  scale?: number;
  color?: string;
  width?: number;
}> = ({ x, y, text, rot = -8, scale = 1, color = "#dc2626", width = 340 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`}>
    <rect x={-width / 2} y={-44} width={width} height={88} rx={10} fill="rgba(255,255,255,0.94)" stroke={color} strokeWidth={7} />
    <rect x={-width / 2 + 8} y={-36} width={width - 16} height={72} rx={6} fill="none" stroke={color} strokeWidth={2.5} strokeDasharray="8 5" />
    <text x={0} y={13} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={36} fill={color} letterSpacing="0.04em">
      {text}
    </text>
  </g>
);

export const CoffeeCupBank: React.FC<{
  x: number;
  y: number;
  s?: number;
  saldoText?: string;
  saldoNode?: React.ReactNode;
  accentColor?: string;
  steam?: boolean;
  f?: number;
}> = ({ x, y, s = 1, saldoText = "Rp 26 T", saldoNode, accentColor = "#15803d", steam = true, f = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <linearGradient id="cupBody" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="68%" stopColor="#f3f1eb" />
        <stop offset="100%" stopColor="#d6d3c9" />
      </linearGradient>
      <linearGradient id="cupSleeve" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#16a34a" />
        <stop offset="65%" stopColor={accentColor} />
        <stop offset="100%" stopColor="#14532d" />
      </linearGradient>
    </defs>
    <ellipse cx={0} cy={14} rx={115} ry={22} fill="rgba(0,0,0,0.20)" />
    {/* Cup body */}
    <path d="M -98 -280 L 98 -280 L 72 8 L -72 8 Z" fill="url(#cupBody)" stroke={O} strokeWidth={4.5} strokeLinejoin="round" />
    {/* Rim highlight */}
    <path d="M -86 -268 L -64 -4" stroke="rgba(255,255,255,0.65)" strokeWidth={5} strokeLinecap="round" />
    {/* Green sleeve */}
    <path d="M -92 -210 L 92 -210 L 82 -68 L -82 -68 Z" fill="url(#cupSleeve)" stroke={O} strokeWidth={4} strokeLinejoin="round" />
    {/* White badge on sleeve */}
    <rect x={-78} y={-186} width={156} height={94} rx={12} fill="#fbfbf7" stroke={O} strokeWidth={3.5} />
    <text x={0} y={-154} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={20} fill="#15803d">
      SALDO KAMU
    </text>
    {saldoNode ?? (
      <text x={0} y={-114} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={26} fill="#18181b">
        {saldoText}
      </text>
    )}
    {/* Cup lid */}
    <path d="M -112 -280 L 112 -280 L 106 -308 L -106 -308 Z" fill="#f5f4f0" stroke={O} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M -96 -308 L 96 -308 L 86 -332 L -86 -332 Z" fill="#e7e5de" stroke={O} strokeWidth={4} strokeLinejoin="round" />
    {steam && (
      <g opacity={0.55} stroke="#a8a29e" strokeWidth={4} fill="none" strokeLinecap="round">
        <path d={`M -24 -345 Q ${-38 + Math.sin(f / 6) * 8} -375, -20 -405`} />
        <path d={`M 18 -348 Q ${32 + Math.cos(f / 7) * 8} -382, 14 -415`} />
      </g>
    )}
  </g>
);

export const PhoneWallet: React.FC<{
  x: number;
  y: number;
  s?: number;
  rot?: number;
  title?: string;
  amount?: string;
  badge?: string;
  badgeColor?: string;
  vaultMode?: boolean;
}> = ({ x, y, s = 1, rot = 0, title = "DOMPET KOPI", amount = "Rp 100.000", badge = "TOP UP", badgeColor = "#16a34a", vaultMode = false }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <defs>
      <linearGradient id="phoneShell" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#3f3f46" />
        <stop offset="100%" stopColor="#18181b" />
      </linearGradient>
    </defs>
    <ellipse cx={6} cy={176} rx={96} ry={18} fill="rgba(0,0,0,0.22)" />
    <rect x={-105} y={-185} width={210} height={360} rx={26} fill="url(#phoneShell)" stroke={O} strokeWidth={4.5} />
    <path d="M -92 -165 L -92 155" stroke="rgba(255,255,255,0.22)" strokeWidth={3} strokeLinecap="round" />
    <rect x={-90} y={-155} width={180} height={300} rx={14} fill="#f8fafc" stroke={O} strokeWidth={3} />
    <rect x={-26} y={-172} width={52} height={7} rx={4} fill="#52525b" />
    {/* Screen header */}
    <rect x={-90} y={-155} width={180} height={52} rx={10} fill={badgeColor} />
    <text x={0} y={-121} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={20} fill="#fff">
      {title}
    </text>
    {vaultMode ? (
      <g transform="translate(0 10)">
        <rect x={-62} y={-78} width={124} height={116} rx={14} fill="#cbd5e1" stroke={O} strokeWidth={3.5} />
        <circle cx={0} cy={-20} r={34} fill="#94a3b8" stroke={O} strokeWidth={3.5} />
        <line x1={-22} y1={-20} x2={22} y2={-20} stroke={O} strokeWidth={4} />
        <line x1={0} y1={-42} x2={0} y2={2} stroke={O} strokeWidth={4} />
        <text x={0} y={76} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={26} fill="#0f172a">
          BANK MINI
        </text>
      </g>
    ) : (
      <g>
        <text x={0} y={-44} textAnchor="middle" fontFamily={sans} fontWeight={700} fontSize={18} fill="#64748b">
          SALDO AKTIF
        </text>
        <text x={0} y={-4} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={30} fill="#0f172a">
          {amount}
        </text>
        <rect x={-64} y={36} width={128} height={46} rx={23} fill={badgeColor} stroke={O} strokeWidth={3} />
        <text x={0} y={66} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={20} fill="#ffffff">
          {badge}
        </text>
      </g>
    )}
  </g>
);

export const MemberCard: React.FC<{
  x: number;
  y: number;
  rot?: number;
  s?: number;
  amount: string;
  dusty?: boolean;
}> = ({ x, y, rot = -4, s = 1, amount, dusty = false }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-130} y={-78} width={260} height={156} rx={16} fill={dusty ? "#d6d3c9" : "#15803d"} stroke={O} strokeWidth={4} />
    <path d="M -120 -66 L 120 -66" stroke="rgba(255,255,255,0.28)" strokeWidth={3} strokeLinecap="round" />
    <rect x={-105} y={-44} width={44} height={32} rx={6} fill="#fbbf24" stroke={O} strokeWidth={2.5} />
    <text x={-105} y={24} fontFamily={sign} fontWeight={700} fontSize={24} fill={dusty ? "#57534e" : "#dcfce7"}>
      SISA SALDO
    </text>
    <text x={-105} y={58} fontFamily={mono} fontWeight={700} fontSize={30} fill={dusty ? "#292524" : "#ffffff"}>
      {amount}
    </text>
  </g>
);

export const SplitFlapBoard: React.FC<{
  x: number;
  y: number;
  topText: string;
  bottomText: string;
  bottomRed?: boolean;
}> = ({ x, y, topText, bottomText, bottomRed = false }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-380} y={-155} width={760} height={310} rx={18} fill="#27272a" stroke={O} strokeWidth={5} />
    <rect x={-362} y={-137} width={724} height={274} rx={10} fill="#18181b" />
    {/* Top Flap */}
    <rect x={-330} y={-106} width={660} height={92} rx={8} fill="#3f3f46" stroke="#09090b" strokeWidth={3} />
    <line x1={-330} y1={-60} x2={330} y2={-60} stroke="#09090b" strokeWidth={2.5} />
    <text x={0} y={-44} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={54} fill="#fef08a" letterSpacing="0.04em">
      {topText}
    </text>
    {/* Bottom Flap */}
    <rect x={-330} y={14} width={660} height={92} rx={8} fill={bottomRed ? "#7f1d1d" : "#3f3f46"} stroke="#09090b" strokeWidth={3} />
    <line x1={-330} y1={60} x2={330} y2={60} stroke="#09090b" strokeWidth={2.5} />
    <text x={0} y={76} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={54} fill={bottomRed ? "#fca5a5" : "#ffffff"} letterSpacing="0.04em">
      {bottomText}
    </text>
  </g>
);

export const MoneyBag: React.FC<{ x: number; y: number; s?: number; label?: string }> = ({ x, y, s = 1, label = "$" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <linearGradient id="bagGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#fde68a" />
        <stop offset="100%" stopColor="#d97706" />
      </linearGradient>
    </defs>
    <ellipse cx={0} cy={4} rx={52} ry={10} fill="rgba(0,0,0,0.22)" />
    <path d="M -38 0 C -58 -24, -48 -78, -16 -96 L -28 -124 L 28 -124 L 16 -96 C 48 -78, 58 -24, 38 0 Z" fill="url(#bagGrad)" stroke={O} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-22} y={-102} width={44} height={12} rx={4} fill="#b45309" stroke={O} strokeWidth={2.5} />
    <text x={0} y={-32} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={44} fill="#78350f">
      {label}
    </text>
  </g>
);

export const UniqPosTerminal: React.FC<{
  x: number;
  y: number;
  s?: number;
  showLogo?: boolean;
  f?: number;
  popStart?: number;
}> = ({ x, y, s = 1, showLogo = false, f = 0, popStart = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <linearGradient id="posScreen" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#eff6ff" />
        <stop offset="100%" stopColor="#dbeafe" />
      </linearGradient>
    </defs>
    <ellipse cx={0} cy={14} rx={155} ry={20} fill="rgba(0,0,0,0.22)" />
    {/* Stand */}
    <path d="M -42 10 L -26 -44 L 26 -44 L 42 10 Z" fill="#475569" stroke={O} strokeWidth={4} strokeLinejoin="round" />
    {/* Tablet frame */}
    <rect x={-165} y={-250} width={330} height={214} rx={18} fill="#1e293b" stroke={O} strokeWidth={4.5} />
    <path d="M -154 -238 L 154 -238" stroke="rgba(255,255,255,0.22)" strokeWidth={3} strokeLinecap="round" />
    <rect x={-148} y={-232} width={296} height={178} rx={10} fill="url(#posScreen)" stroke={O} strokeWidth={2.5} />
    {showLogo ? (
      <g>
        <rect x={-110} y={-198} width={220} height={54} rx={12} fill="#0284c7" stroke={O} strokeWidth={3} />
        <text x={0} y={-161} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={32} fill="#ffffff" letterSpacing="0.06em">
          UNIQ
        </text>
        <text x={0} y={-106} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={24} fill="#0f172a">
          CRM & LOYALTY
        </text>
        <text x={0} y={-76} textAnchor="middle" fontFamily={hand} fontSize={26} fill="#0369a1">
          Bank Mini Kafe Kamu
        </text>
      </g>
    ) : (
      <g>
        <text x={0} y={-194} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={22} fill="#0369a1">
          BANK SENDIRI
        </text>
        {["SALDO", "POIN", "VOUCHER"].map((lbl, idx) => {
          const k = pop(f, popStart + idx * 6, 8);
          return (
            <g key={lbl} transform={`translate(${(idx - 1) * 90} -122) scale(${0.4 + 0.6 * k})`} opacity={k}>
              <rect x={-38} y={-34} width={76} height={68} rx={10} fill="#ffffff" stroke="#0284c7" strokeWidth={3} />
              <text x={0} y={8} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={14} fill="#0f172a">
                {lbl}
              </text>
            </g>
          );
        })}
      </g>
    )}
  </g>
);

export const TornPaperDivider: React.FC<{ x?: number }> = ({ x = 960 }) => (
  <g>
    <path
      d={`M ${x - 10} -20 L ${x + 14} 110 L ${x - 16} 240 L ${x + 18} 380 L ${x - 12} 520 L ${x + 16} 670 L ${x - 14} 820 L ${x + 12} 960 L ${x - 10} 1100 L ${x + 20} 1100 L ${x + 28} 960 L ${x + 4} 820 L ${x + 32} 670 L ${x + 4} 520 L ${x + 34} 380 L ${x + 2} 240 L ${x + 30} 110 L ${x + 10} -20 Z`}
      fill="#f5f4f0"
      stroke={O}
      strokeWidth={4}
    />
  </g>
);
