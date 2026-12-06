import React from "react";
import { O } from "./guy";
import { hand, ParallaxLayer, sign, uiFont } from "./kit";

const MID = "#52525b";

/* ===================== 1. STARTUP OFFICE (Home-Base Set) ===================== */
export const StartupOffice: React.FC<{
  f: number;
  panX?: number;
  boardTitle?: string;
  boardBadge?: string;
  boardBadgeColor?: string;
  calendarLabel?: string;
  latencyText?: string;
  latencyColor?: string;
  trashOverflow?: boolean;
  children?: React.ReactNode;
}> = ({
  f,
  panX = 0,
  boardTitle = "47 MICROSERVICES",
  boardBadge = "SCALE-READY",
  boardBadgeColor = "#dc2626",
  calendarLabel = "Q1",
  latencyText = "4,200 ms",
  latencyColor = "#dc2626",
  trashOverflow = true,
  children,
}) => (
  <g>
    <defs>
      <linearGradient id="offWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#efe9dc" />
        <stop offset="100%" stopColor="#e2dacb" />
      </linearGradient>
      <linearGradient id="chairGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#32343d" />
        <stop offset="50%" stopColor="#23242b" />
        <stop offset="100%" stopColor="#16171c" />
      </linearGradient>
      <linearGradient id="deskGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#d2a373" />
        <stop offset="100%" stopColor="#b88454" />
      </linearGradient>
    </defs>

    {/* Layer 0: Far BG through glass office wall (desaturated, no heavy strokes, no CSS blur) */}
    <rect width={1920} height={1080} fill="url(#offWall)" />
    <ParallaxLayer panX={panX} depth={0.35}>
      <rect x={140} y={130} width={1640} height={580} fill="#e4e8ec" />
      {/* Far city skyline outside back windows */}
      {[180, 340, 510, 690, 960, 1180, 1390, 1560].map((bx, i) => {
        const bh = 220 + ((i * 73) % 140);
        return <rect key={i} x={bx} y={480 - bh} width={130} height={bh} fill="#cfd8e0" />;
      })}
      {/* Soft far open-plan cubicles + distant devs */}
      {[260, 740, 1280].map((cx, i) => (
        <g key={i} opacity={0.5}>
          <rect x={cx} y={470} width={280} height={140} rx={6} fill="#b8c2cb" />
          <circle cx={cx + 80} cy={435} r={26} fill="#cbd2d9" />
          <rect x={cx + 50} y={462} width={60} height={50} rx={14} fill="#9aa8b8" />
          <rect x={cx + 150} y={420} width={90} height={60} rx={4} fill="#98a6b4" />
        </g>
      ))}
      <rect x={680} y={180} width={220} height={46} rx={6} fill="#76b0a6" opacity={0.45} />
      <text x={790} y={211} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={24} fill="#fff" opacity={0.6}>
        DEVOPS
      </text>
      {/* Frosted glass veil (glitch-free depth separation) */}
      <rect x={140} y={130} width={1640} height={580} fill="rgba(243,241,235,0.42)" />
    </ParallaxLayer>

    {/* Layer 1: Midground Architecture & Story Props */}
    <ParallaxLayer panX={panX} depth={0.65}>
      {/* Office wall framing around glass */}
      <rect x={0} y={0} width={1920} height={140} fill="#e8e1d2" stroke={MID} strokeWidth={3} />
      <rect x={0} y={140} width={210} height={670} fill="#e8e1d2" stroke={MID} strokeWidth={3} />
      <rect x={1710} y={140} width={210} height={670} fill="#e8e1d2" stroke={MID} strokeWidth={3} />
      {/* Glass mullions */}
      <rect x={210} y={140} width={1500} height={670} fill="none" stroke="#52525b" strokeWidth={6} />
      <path d="M 600 140 V 810 M 1320 140 V 810" stroke="#71717a" strokeWidth={4} />

      {/* Wall Calendar (zoom-safe x=1490) */}
      <g transform="translate(1480 185) rotate(2)">
        <rect x={0} y={0} width={160} height={175} rx={8} fill="#fbf8f1" stroke={MID} strokeWidth={3} />
        <rect x={0} y={0} width={160} height={44} rx={8} fill="#dc2626" stroke={MID} strokeWidth={3} />
        <text x={80} y={30} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={22} fill="#fff">
          2025
        </text>
        <text x={80} y={128} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={58} fill={O}>
          {calendarLabel}
        </text>
      </g>

      {/* Center Whiteboard (zoom-safe x=650..1270) */}
      <g transform="translate(650 175)">
        <rect x={0} y={0} width={620} height={290} rx={10} fill="#faf9f5" stroke={MID} strokeWidth={4} />
        <rect x={22} y={248} width={180} height={14} rx={4} fill="#a1a1aa" />
        <text x={310} y={66} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={32} fill={O}>
          {boardTitle}
        </text>
        {/* Tiny architecture boxes or single box */}
        {boardTitle.includes("47") ? (
          <g>
            {new Array(12).fill(0).map((_, i) => (
              <rect
                key={i}
                x={65 + (i % 6) * 84}
                y={96 + Math.floor(i / 6) * 44}
                width={64}
                height={28}
                rx={4}
                fill={i % 3 === 0 ? "#fecaca" : "#e2e8f0"}
                stroke={MID}
                strokeWidth={2}
              />
            ))}
            <path d="M 110 110 L 340 155 M 200 155 L 480 110 M 280 110 L 140 155" stroke="#dc2626" strokeWidth={2.5} opacity={0.75} />
          </g>
        ) : (
          <g>
            <rect x={175} y={96} width={270} height={74} rx={10} fill="#bbf7d0" stroke="#16a34a" strokeWidth={3} />
            <text x={310} y={142} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={26} fill="#166534">
              SINGLE BINARY
            </text>
          </g>
        )}
        {/* Stamp badge */}
        <g transform="translate(310 218) rotate(-2)">
          <rect x={-165} y={-24} width={330} height={46} rx={8} fill={boardBadgeColor} stroke={O} strokeWidth={3} />
          <text x={0} y={7} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={21} fill="#fff">
            {boardBadge}
          </text>
        </g>
      </g>

      {/* Latency / Status Monitor on left wall */}
      <g transform="translate(270 210)">
        <rect x={0} y={0} width={260} height={150} rx={10} fill="#18181b" stroke="#3f3f46" strokeWidth={4} />
        <text x={130} y={44} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={20} fill="#a1a1aa">
          AVG LATENCY
        </text>
        <text x={130} y={108} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={44} fill={latencyColor}>
          {latencyText}
        </text>
      </g>

      {/* Potted Plant */}
      <g transform="translate(290 810)">
        <path d="M -32 -72 H 32 L 24 0 H -24 Z" fill="#c8693f" stroke={MID} strokeWidth={3} />
        <rect x={-36} y={-82} width={72} height={14} rx={3} fill="#d97a4e" stroke={MID} strokeWidth={3} />
        {[-32, -10, 12, 32].map((a, i) => (
          <path key={i} d={`M 0 -76 C ${a * 0.5} -135, ${a * 1.4} -175, ${a * 1.6} -210 C ${a * 0.4} -180, ${a * 0.2} -135, 0 -76`} fill={i % 2 ? "#5aa85a" : "#4a8e4d"} stroke={MID} strokeWidth={2.5} />
        ))}
      </g>
    </ParallaxLayer>

    {/* Layer 2: Floor + Foreground Characters & Hero Desks */}
    <ParallaxLayer panX={panX} depth={1.0}>
      <rect x={-200} y={810} width={2320} height={270} fill="#cbb99e" stroke={O} strokeWidth={4} />
      <path d="M -200 885 H 2120 M -200 970 H 2120" stroke="rgba(0,0,0,0.08)" strokeWidth={3} />

      {/* Trash Can (mutating prop) */}
      <g transform="translate(1540 825)">
        <ellipse cx={0} cy={6} rx={52} ry={10} fill="rgba(0,0,0,0.22)" />
        <path d="M -42 -96 H 42 L 34 0 H -34 Z" fill="#94a3b8" stroke={O} strokeWidth={4} />
        <path d="M -46 -96 H 46" stroke={O} strokeWidth={6} strokeLinecap="round" />
        {trashOverflow && (
          <g fill="#f8fafc" stroke={O} strokeWidth={3}>
            <circle cx={-18} cy={-106} r={16} />
            <circle cx={14} cy={-108} r={18} />
            <circle cx={0} cy={-122} r={14} />
            <circle cx={68} cy={-4} r={14} />
            <circle cx={-66} cy={-2} r={12} />
          </g>
        )}
      </g>

      {/* Founder Leather Executive Chair */}
      <g transform="translate(1320 790)">
        <ellipse cx={0} cy={65} rx={86} ry={14} fill="rgba(0,0,0,0.22)" />
        <path d="M -72 -180 C -72 -215, 72 -215, 72 -180 L 66 10 H -66 Z" fill="url(#chairGrad)" stroke={O} strokeWidth={4.5} />
        <path d="M -60 -170 C -60 -195, 60 -195, 60 -170" stroke="rgba(255,255,255,0.22)" strokeWidth={3} fill="none" strokeLinecap="round" />
        <path d="M -24 -165 V -10 M 24 -165 V -10" stroke="rgba(255,255,255,0.12)" strokeWidth={3} />
        <rect x={-12} y={10} width={24} height={50} fill="#52525b" stroke={O} strokeWidth={3.5} />
      </g>

      {/* Maya Chair */}
      <g transform="translate(610 790)">
        <ellipse cx={0} cy={65} rx={72} ry={13} fill="rgba(0,0,0,0.22)" />
        <rect x={-56} y={-155} width={112} height={155} rx={18} fill="url(#chairGrad)" stroke={O} strokeWidth={4.5} />
        <path d="M -44 -144 H 44" stroke="rgba(255,255,255,0.2)" strokeWidth={3} strokeLinecap="round" />
      </g>

      {/* Characters injected between chairs and desks */}
      {children}

      {/* Maya's Desk (Left) */}
      <g transform="translate(610 770)">
        <ellipse cx={0} cy={98} rx={210} ry={18} fill="rgba(0,0,0,0.22)" />
        <rect x={-180} y={0} width={20} height={95} fill="#52525b" stroke={O} strokeWidth={4} />
        <rect x={160} y={0} width={20} height={95} fill="#52525b" stroke={O} strokeWidth={4} />
        <rect x={-210} y={-22} width={420} height={30} rx={6} fill="url(#deskGrad)" stroke={O} strokeWidth={4.5} />
        <path d="M -204 -17 H 204" stroke="rgba(255,255,255,0.25)" strokeWidth={2.5} />
        {/* Laptop facing Maya */}
        <path d="M -10 -22 L 10 -106 H 130 L 110 -22 Z" fill="#3f3f46" stroke={O} strokeWidth={4} strokeLinejoin="round" />
        <rect x={-40} y={-30} width={130} height={10} rx={3} fill="#94a3b8" stroke={O} strokeWidth={3} />
        {/* Coffee cup(s) */}
        <rect x={-150} y={-60} width={34} height={38} rx={5} fill="#f8fafc" stroke={O} strokeWidth={3.5} />
        <path d="M -134 -68 c -6 -10, 6 -14, 0 -24" stroke="rgba(255,255,255,0.65)" strokeWidth={3} fill="none" strokeLinecap="round" />
      </g>

      {/* Founder's Desk (Right) */}
      <g transform="translate(1320 770)">
        <ellipse cx={0} cy={98} rx={220} ry={18} fill="rgba(0,0,0,0.22)" />
        <rect x={-190} y={0} width={22} height={95} fill="#3f3f46" stroke={O} strokeWidth={4} />
        <rect x={168} y={0} width={22} height={95} fill="#3f3f46" stroke={O} strokeWidth={4} />
        <rect x={-220} y={-24} width={440} height={34} rx={6} fill="url(#deskGrad)" stroke={O} strokeWidth={4.5} />
        <path d="M -212 -18 H 212" stroke="rgba(255,255,255,0.25)" strokeWidth={2.5} />
        {/* Steaming Mug */}
        <g transform={`translate(-110 -24)`}>
          <rect x={-20} y={-44} width={40} height={44} rx={6} fill="#fbbf24" stroke={O} strokeWidth={3.5} />
          <path d="M 20 -34 c 16 0, 16 24, 0 24" fill="none" stroke={O} strokeWidth={3.5} />
          <path d={`M -6 ${-52 - (f % 12)} c -6 -12, 8 -16, 0 -28`} stroke="rgba(255,255,255,0.7)" strokeWidth={3} fill="none" strokeLinecap="round" />
        </g>
        {/* Nameplate */}
        <g transform="translate(55 -24)">
          <path d="M -70 0 L -58 -36 H 58 L 70 0 Z" fill="#18181b" stroke={O} strokeWidth={3.5} />
          <text x={0} y={-10} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={20} fill="#fbbf24">
            FOUNDER
          </text>
        </g>
      </g>
    </ParallaxLayer>
  </g>
);

/* ===================== 2. TOP-DOWN DESK FLAT-LAY ===================== */
export const DeskFlatLay: React.FC<{ f: number; children?: React.ReactNode }> = ({ f, children }) => (
  <g>
    <defs>
      <linearGradient id="woodTop" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#d4ab7d" />
        <stop offset="100%" stopColor="#bd8e5c" />
      </linearGradient>
    </defs>
    <rect width={1920} height={1080} fill="url(#woodTop)" />
    {/* Wood grain lines */}
    {[140, 320, 520, 740, 940].map((yy, i) => (
      <path key={i} d={`M 0 ${yy} Q 960 ${yy + (i % 2 ? 14 : -14)} 1920 ${yy}`} stroke="rgba(90,55,25,0.12)" strokeWidth={4} fill="none" />
    ))}
    {/* Keyboard top edge */}
    <g transform="translate(680 -40) rotate(-3)">
      <rect x={0} y={0} width={580} height={150} rx={14} fill="#27272a" stroke={O} strokeWidth={5} />
      {new Array(11).fill(0).map((_, c) => (
        <rect key={c} x={24 + c * 49} y={84} width={40} height={42} rx={6} fill="#52525b" stroke={O} strokeWidth={2.5} />
      ))}
    </g>
    {/* Coffee mug top-down */}
    <g transform="translate(220 260)">
      <ellipse cx={8} cy={12} rx={84} ry={84} fill="rgba(0,0,0,0.18)" />
      <rect x={74} y={-16} width={38} height={32} rx={12} fill="#f8fafc" stroke={O} strokeWidth={4.5} />
      <circle cx={0} cy={0} r={82} fill="#f8fafc" stroke={O} strokeWidth={5} />
      <circle cx={0} cy={0} r={64} fill="#5c3a21" stroke={O} strokeWidth={3} />
      <path d={`M -16 ${-20 - Math.sin(f / 10) * 4} Q 0 -30 18 -18`} stroke="rgba(255,255,255,0.35)" strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
    {/* Blueprint / Architecture Paper (slightly tilted -2.5 deg) */}
    <g transform="translate(960 565) rotate(-2.5)">
      <rect x={-550} y={-350} width={1120} height={720} rx={10} fill="rgba(0,0,0,0.18)" />
      <rect x={-560} y={-360} width={1120} height={720} rx={10} fill="#f7f4ec" stroke={O} strokeWidth={5} />
      {/* Grid lines */}
      {new Array(10).fill(0).map((_, i) => (
        <path key={`v${i}`} d={`M ${-480 + i * 105} -340 V 340`} stroke="rgba(59,130,246,0.14)" strokeWidth={2} />
      ))}
      {new Array(7).fill(0).map((_, i) => (
        <path key={`h${i}`} d={`M -540 ${-270 + i * 90} H 540`} stroke="rgba(59,130,246,0.14)" strokeWidth={2} />
      ))}
      {children}
    </g>
    {/* Sticky note & Pen */}
    <g transform="translate(1660 810) rotate(6)">
      <rect x={-105} y={-105} width={210} height={210} fill="#fef08a" stroke={O} strokeWidth={4} />
      <text x={0} y={-18} textAnchor="middle" fontFamily={hand} fontSize={44} fill="#dc2626">
        FIX LOGIN
      </text>
      <text x={0} y={42} textAnchor="middle" fontFamily={hand} fontSize={38} fill={O}>
        (47 repos?!)
      </text>
    </g>
    <g transform="translate(1630 340) rotate(28)">
      <rect x={-14} y={-150} width={28} height={290} rx={8} fill="#1e40af" stroke={O} strokeWidth={4} />
      <polygon points="-14,140 14,140 0,178" fill="#f8fafc" stroke={O} strokeWidth={3.5} />
    </g>
  </g>
);

/* ===================== 3. 12-KITCHEN METAPHOR STAGE (2.5D Parallax) ===================== */
export const KitchenStage: React.FC<{ panX: number; singleKitchen?: boolean; children?: React.ReactNode }> = ({ panX, singleKitchen = false, children }) => (
  <g>
    <rect width={1920} height={1080} fill="#e8e2d5" />
    {/* Layer 0: Far restaurant wall + menu boards */}
    <ParallaxLayer panX={panX} depth={0.35}>
      <rect x={-400} y={0} width={2900} height={680} fill="#e7e1d4" />
      {!singleKitchen &&
        [340, 960, 1580].map((mx, i) => (
          <g key={i} transform={`translate(${mx} 110)`}>
            <rect x={-180} y={0} width={360} height={135} rx={8} fill="#334155" opacity={0.7} />
            <text x={0} y={62} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={28} fill="#f8fafc" opacity={0.8}>
              {i === 1 ? "ORDER #1: BURGER" : `KITCHEN ZONE ${i + 1}`}
            </text>
            <text x={0} y={104} textAnchor="middle" fontFamily={uiFont} fontWeight={600} fontSize={22} fill="#cbd5e1" opacity={0.7}>
              {i === 1 ? "12 SEPARATE KITCHENS" : "COURIER REQUIRED"}
            </text>
          </g>
        ))}
      <rect x={-400} y={0} width={2900} height={680} fill="rgba(243,241,235,0.28)" />
    </ParallaxLayer>

    {/* Layer 1: Midground Kitchen Booths K1..K10 OR Single Monolith Kitchen */}
    <ParallaxLayer panX={panX} depth={0.65}>
      <rect x={-400} y={470} width={2900} height={240} fill="#f4f1ea" stroke={MID} strokeWidth={3} />
      {singleKitchen ? (
        <g transform="translate(360 350)">
          <rect x={0} y={0} width={1200} height={320} rx={14} fill="#d6d3cb" stroke={MID} strokeWidth={3.5} />
          <rect x={30} y={24} width={1140} height={58} rx={8} fill="#0d9488" stroke={MID} strokeWidth={2.5} />
          <text x={600} y={63} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={28} fill="#fff">
            ONE UNIFIED KITCHEN
          </text>
          <rect x={44} y={104} width={1112} height={150} rx={10} fill="#1e293b" stroke={MID} strokeWidth={3} />
        </g>
      ) : (
        new Array(10).fill(0).map((_, i) => (
          <g key={i} transform={`translate(${-80 + i * 260} 360)`}>
            <rect x={0} y={0} width={220} height={310} rx={8} fill="#d6d3cb" stroke={MID} strokeWidth={3} />
            <rect x={16} y={16} width={188} height={54} rx={6} fill={i % 2 ? "#0284c7" : "#0d9488"} stroke={MID} strokeWidth={2.5} />
            <text x={110} y={52} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={26} fill="#fff">
              KITCHEN {i + 1}
            </text>
            {/* Pass window */}
            <rect x={28} y={96} width={164} height={120} rx={6} fill="#1e293b" stroke={MID} strokeWidth={2.5} />
          </g>
        ))
      )}
    </ParallaxLayer>

    {/* Layer 2: Foreground Stainless Counter & Floor */}
    <ParallaxLayer panX={panX} depth={1.0}>
      <rect x={-400} y={670} width={2900} height={410} fill="#d1c8b8" stroke={O} strokeWidth={4} />
      {/* Checker tile strip */}
      {new Array(24).fill(0).map((_, i) => (
        <rect key={i} x={-360 + i * 120} y={960} width={60} height={120} fill="rgba(24,24,27,0.12)" />
      ))}
      {/* Stainless prep counter */}
      <rect x={-300} y={680} width={2700} height={44} rx={6} fill="#cbd5e1" stroke={O} strokeWidth={4.5} />
      <rect x={-300} y={724} width={2700} height={170} fill="#94a3b8" stroke={O} strokeWidth={4.5} />
      <path d="M -300 688 H 2400" stroke="rgba(255,255,255,0.45)" strokeWidth={3} />
      {children}
    </ParallaxLayer>
  </g>
);

/* ===================== 4. SERVER ROOM & SERVICE BOT ===================== */
export const ServerRoom: React.FC<{ f: number; alert?: boolean; children?: React.ReactNode }> = ({ f, alert = false, children }) => (
  <g>
    <rect width={1920} height={1080} fill="#e2e5ea" />
    {/* Layer 0/1: Server racks wall */}
    {[160, 480, 1180, 1500].map((rx, idx) => (
      <g key={idx} transform={`translate(${rx} 140)`}>
        <rect x={0} y={0} width={250} height={680} rx={10} fill="#334155" stroke={MID} strokeWidth={4} />
        <path d="M 10 12 V 668" stroke="rgba(255,255,255,0.18)" strokeWidth={3} />
        {new Array(9).fill(0).map((_, r) => {
          const blink = (Math.floor(f / 4) + r + idx * 3) % 5 === 0;
          return (
            <g key={r} transform={`translate(20 ${28 + r * 70})`}>
              <rect x={0} y={0} width={210} height={50} rx={5} fill="#1e293b" stroke="#0f172a" strokeWidth={2.5} />
              <circle cx={26} cy={25} r={7} fill={alert ? "#ef4444" : blink ? "#38bdf8" : "#22c55e"} />
              <circle cx={50} cy={25} r={7} fill={alert && blink ? "#fbbf24" : "#475569"} />
              <rect x={80} y={18} width={108} height={14} rx={3} fill="#334155" />
            </g>
          );
        })}
      </g>
    ))}
    {/* Overhead Cable Tray */}
    <rect x={0} y={50} width={1920} height={46} fill="#475569" stroke={MID} strokeWidth={3} />
    {/* Floor */}
    <rect x={0} y={820} width={1920} height={260} fill="#cbd5e1" stroke={O} strokeWidth={4} />
    <path d="M 0 900 H 1920 M 0 990 H 1920" stroke="rgba(0,0,0,0.08)" strokeWidth={3} />
    {children}
  </g>
);

/** Intelligible Microservice Robot with Chest LED & Talk Waveform */
export const ServiceBot: React.FC<{
  f: number;
  x: number;
  y: number;
  s?: number;
  talk?: boolean;
  ledTop: string;
  ledMain: string;
  ledColor?: string;
  overheat?: boolean;
}> = ({ f, x, y, s = 1, talk = false, ledTop, ledMain, ledColor = "#22c55e", overheat = false }) => {
  const bob = Math.sin(f / 10) * 3;
  const steam = overheat ? (f % 18) / 18 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={86} ry={14} fill="rgba(0,0,0,0.22)" />
      {/* Steam puffs when overheating */}
      {overheat && (
        <g opacity={1 - steam}>
          <circle cx={-60 - steam * 25} cy={-300 - steam * 90} r={18 + steam * 18} fill="#fff" stroke={O} strokeWidth={3} />
          <circle cx={65 + steam * 20} cy={-290 - steam * 105} r={16 + steam * 20} fill="#fff" stroke={O} strokeWidth={3} />
        </g>
      )}
      <g transform={`translate(0 ${bob})`}>
        {/* Wheels */}
        <circle cx={-48} cy={-24} r={24} fill="#27272a" stroke={O} strokeWidth={4.5} />
        <circle cx={48} cy={-24} r={24} fill="#27272a" stroke={O} strokeWidth={4.5} />
        <circle cx={-48} cy={-24} r={9} fill="#94a3b8" />
        <circle cx={48} cy={-24} r={9} fill="#94a3b8" />
        {/* Chassis */}
        <defs>
          <linearGradient id="botBody" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f1f5f9" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </linearGradient>
        </defs>
        <rect x={-88} y={-220} width={176} height={184} rx={22} fill="url(#botBody)" stroke={O} strokeWidth={4.5} />
        <path d="M -78 -204 V -54" stroke="rgba(255,255,255,0.65)" strokeWidth={4} strokeLinecap="round" />
        {/* Chest LED Screen */}
        <rect x={-72} y={-194} width={144} height={124} rx={12} fill="#09090b" stroke={O} strokeWidth={4} />
        <text x={0} y={-162} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={18} fill="#94a3b8">
          {ledTop}
        </text>
        <text x={0} y={-108} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={26} fill={ledColor}>
          {ledMain}
        </text>
        {/* Head */}
        <path d="M 0 -296 V -326" stroke={O} strokeWidth={5} />
        <circle cx={0} cy={-334} r={11} fill={overheat ? "#ef4444" : "#38bdf8"} stroke={O} strokeWidth={3.5} />
        <rect x={-64} y={-298} width={128} height={74} rx={18} fill="url(#botBody)" stroke={O} strokeWidth={4.5} />
        {/* Eyes & Voice Bar */}
        <rect x={-44} y={-282} width={88} height={42} rx={10} fill="#0f172a" />
        <circle cx={-20} cy={-266} r={7} fill={overheat ? "#ef4444" : "#38bdf8"} />
        <circle cx={20} cy={-266} r={7} fill={overheat ? "#ef4444" : "#38bdf8"} />
        <rect
          x={-26}
          y={-250}
          width={52}
          height={talk ? 4 + Math.abs(Math.sin(f * 0.9)) * 7 : 3}
          rx={2}
          fill={overheat ? "#fbbf24" : "#38bdf8"}
        />
      </g>
    </g>
  );
};

/* ===================== 5. CASE STUDY / DATA STAGE ===================== */
export const StudioStage: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g>
    <defs>
      <radialGradient id="stageSpot" cx="0.5" cy="0.15" r="0.75">
        <stop offset="0%" stopColor="rgba(255,248,225,0.22)" />
        <stop offset="100%" stopColor="rgba(15,23,42,0)" />
      </radialGradient>
    </defs>
    <rect width={1920} height={1080} fill="#1e293b" />
    {/* Subtle studio grid */}
    {new Array(16).fill(0).map((_, i) => (
      <path key={i} d={`M ${i * 130} 0 V 820`} stroke="rgba(148,163,184,0.08)" strokeWidth={2} />
    ))}
    {new Array(7).fill(0).map((_, i) => (
      <path key={i} d={`M 0 ${i * 130} H 1920`} stroke="rgba(148,163,184,0.08)" strokeWidth={2} />
    ))}
    <rect width={1920} height={820} fill="url(#stageSpot)" />
    {/* Grounded Stage Floor */}
    <rect x={0} y={810} width={1920} height={270} fill="#334155" stroke={O} strokeWidth={4} />
    <path d="M 0 826 H 1920" stroke="rgba(255,255,255,0.16)" strokeWidth={3} />
    {children}
  </g>
);
