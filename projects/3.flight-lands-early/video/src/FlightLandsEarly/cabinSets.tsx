import React from "react";
import { O, rnd, sans, sign } from "./kit";

/** Perspective cabin aisle interior (reusable across wide/medium/tight shots) */
export const CabinAisle: React.FC<{
  f: number;
  openFrontDoor?: boolean;
  children?: React.ReactNode;
  front?: React.ReactNode;
}> = ({ f, openFrontDoor = true, children, front }) => {
  // Subtle blue emergency ceiling strip pulse
  const stripGlow = 0.72 + Math.sin(f / 18) * 0.08;
  return (
    <g>
      {/* Fuselage background */}
      <rect width={1920} height={1080} fill="#0c1829" />
      {/* Curved ceiling ribs */}
      <path d="M 0 0 H 1920 V 260 Q 960 120 0 260 Z" fill="#132238" stroke={O} strokeWidth={5} />
      {/* Overhead bins left & right */}
      <path d="M 0 110 L 730 290 L 730 410 L 0 360 Z" fill="#1b2d48" stroke={O} strokeWidth={5} />
      <path d="M 1920 110 L 1190 290 L 1190 410 L 1920 360 Z" fill="#1b2d48" stroke={O} strokeWidth={5} />
      {/* Bin seams & latches */}
      {[0.25, 0.52, 0.78].map((p, i) => {
        const lx = p * 730;
        const ly = 110 + p * 180;
        const rx = 1920 - lx;
        return (
          <g key={i}>
            <line x1={lx} y1={ly} x2={lx} y2={ly + 115 - p * 35} stroke={O} strokeWidth={4} />
            <rect x={lx - 18} y={ly + 70 - p * 20} width={22} height={10} rx={2} fill="#384d6b" stroke={O} strokeWidth={2.5} />
            <line x1={rx} y1={ly} x2={rx} y2={ly + 115 - p * 35} stroke={O} strokeWidth={4} />
            <rect x={rx - 4} y={ly + 70 - p * 20} width={22} height={10} rx={2} fill="#384d6b" stroke={O} strokeWidth={2.5} />
          </g>
        );
      })}
      {/* Blue ceiling mood lighting */}
      <path d="M 520 160 L 840 310 H 1080 L 1400 160" fill="none" stroke="#2c6eb5" strokeWidth={10} opacity={stripGlow} />
      {/* Side cabin walls with oval windows */}
      <path d="M 0 360 L 730 410 V 740 L 0 920 Z" fill="#16263d" stroke={O} strokeWidth={5} />
      <path d="M 1920 360 L 1190 410 V 740 L 1920 920 Z" fill="#16263d" stroke={O} strokeWidth={5} />
      {[0.18, 0.44, 0.72].map((p, i) => {
        const lx = p * 680;
        const ly = 470 + (1 - p) * 70;
        const sc = 1 - p * 0.55;
        return (
          <g key={i}>
            <ellipse cx={lx + 65} cy={ly} rx={36 * sc} ry={54 * sc} fill="#0a1322" stroke="#2b3f5e" strokeWidth={5 * sc} />
            <ellipse cx={1920 - lx - 65} cy={ly} rx={36 * sc} ry={54 * sc} fill="#0a1322" stroke="#2b3f5e" strokeWidth={5 * sc} />
          </g>
        );
      })}
      {/* Center aisle carpet */}
      <polygon points="730,740 1190,740 1560,1080 360,1080" fill="#111d30" stroke={O} strokeWidth={5} />
      <polygon points="820,740 1100,740 1320,1080 600,1080" fill="#172740" />
      {/* Front bulkhead & open forward door */}
      <rect x={730} y={290} width={460} height={450} fill="#142238" stroke={O} strokeWidth={5} />
      {openFrontDoor ? (
        <g>
          {/* Open forward boarding door leading into black mist */}
          <rect x={775} y={335} width={175} height={395} rx={12} fill="#03060a" stroke={O} strokeWidth={5} />
          <ellipse cx={862} cy={560} rx={75} ry={160} fill="#0d1828" opacity={0.45} />
          {/* Cockpit door further forward/right */}
          <rect x={975} y={345} width={165} height={385} rx={6} fill="#1d2f4a" stroke={O} strokeWidth={5} />
          <rect x={1000} y={485} width={28} height={46} rx={3} fill="#0c1522" stroke={O} strokeWidth={3} />
        </g>
      ) : (
        <rect x={850} y={335} width={220} height={395} rx={6} fill="#1d2f4a" stroke={O} strokeWidth={5} />
      )}
      {children}
      {/* Foreground seat backs left & right (rows 17-20) */}
      {[
        { y: 690, w: 320, h: 240, inset: 460 },
        { y: 780, w: 460, h: 300, inset: 240 },
      ].map((r, i) => (
        <g key={i}>
          <rect x={r.inset - 120} y={r.y} width={r.w} height={r.h} rx={24} fill="#1f324f" stroke={O} strokeWidth={5} />
          <rect x={1920 - r.inset + 120 - r.w} y={r.y} width={r.w} height={r.h} rx={24} fill="#1f324f" stroke={O} strokeWidth={5} />
        </g>
      ))}
      {front}
    </g>
  );
};

/** Steel beverage cart slammed sideways across Row 10 */
export const BeverageCart: React.FC<{ x?: number; y?: number; scale?: number }> = ({ x = 960, y = 760, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {/* Cart shadow */}
    <ellipse cx={0} cy={145} rx={290} ry={28} fill="#050a12" opacity={0.65} />
    {/* Main brushed steel body */}
    <rect x={-260} y={-90} width={520} height={220} rx={10} fill="#6e7f91" stroke={O} strokeWidth={6} />
    <rect x={-240} y={-70} width={220} height={180} rx={4} fill="#5c6c7d" stroke={O} strokeWidth={4} />
    <rect x={20} y={-70} width={220} height={180} rx={4} fill="#5c6c7d" stroke={O} strokeWidth={4} />
    {/* Latches & handles */}
    <rect x={-35} y={-45} width={16} height={42} rx={3} fill="#9eb0c2" stroke={O} strokeWidth={3} />
    <rect x={19} y={-45} width={16} height={42} rx={3} fill="#9eb0c2" stroke={O} strokeWidth={3} />
    <rect x={-280} y={-105} width={560} height={22} rx={6} fill="#8ea0b2" stroke={O} strokeWidth={5} />
    {/* Wheels */}
    <circle cx={-190} cy={142} r={20} fill="#1c2430" stroke={O} strokeWidth={4} />
    <circle cx={190} cy={142} r={20} fill="#1c2430" stroke={O} strokeWidth={4} />
  </g>
);

/** Seat 18A Oval Window mask: renders exterior content inside the window, then cabin wall + reflection */
export const OvalWindow: React.FC<{
  f: number;
  cx?: number;
  cy?: number;
  rx?: number;
  ry?: number;
  frost?: boolean;
  reflectionOpacity?: number;
  exterior: React.ReactNode;
}> = ({ cx = 960, cy = 510, rx = 310, ry = 410, frost = false, reflectionOpacity = 0, exterior }) => (
  <g>
    <defs>
      <clipPath id="ovalWinClip">
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} />
      </clipPath>
    </defs>
    {/* Exterior sky/tarmac/fog */}
    <g clipPath="url(#ovalWinClip)">{exterior}</g>
    {/* Optional protagonist reflection ghosted on dark glass */}
    {reflectionOpacity > 0 && (
      <g clipPath="url(#ovalWinClip)" opacity={reflectionOpacity}>
        <circle cx={cx + 80} cy={cy + 30} r={115} fill="#466287" />
        <path d={`M ${cx - 40} ${cy + 390} Q ${cx + 80} ${cy + 140} ${cx + 210} ${cy + 390} Z`} fill="#3b5270" />
      </g>
    )}
    {/* Condensation frost ring */}
    {frost && (
      <ellipse
        cx={cx}
        cy={cy}
        rx={rx - 14}
        ry={ry - 14}
        fill="none"
        stroke="rgba(190, 220, 245, 0.25)"
        strokeWidth={24}
      />
    )}
    {/* Cabin plastic wall cutout */}
    <path
      d={`M 0 0 H 1920 V 1080 H 0 Z M ${cx - rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx + rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx - rx} ${cy} Z`}
      fill="#18283e"
      fillRule="evenodd"
    />
    {/* Window plastic bezel */}
    <ellipse cx={cx} cy={cy} rx={rx + 18} ry={ry + 18} fill="none" stroke="#243a58" strokeWidth={28} />
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={O} strokeWidth={7} />
  </g>
);

/** Flickering Cyan Gate B-12 LED box */
export const GateB12Sign: React.FC<{ f: number; x: number; y: number; scale?: number }> = ({ f, x, y, scale = 1 }) => {
  const flick = rnd(`b12-${Math.floor(f / 3)}`) > 0.22 ? 1 : 0.35;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x={-165} y={-52} width={330} height={104} rx={10} fill="#081321" stroke={O} strokeWidth={5} />
      <rect x={-152} y={-40} width={304} height={80} rx={6} fill="#0e243d" stroke="#38bdf8" strokeWidth={3} opacity={flick} />
      <text
        x={0}
        y={16}
        textAnchor="middle"
        fontFamily={sans}
        fontWeight={800}
        fontSize={46}
        fill="#38bdf8"
        opacity={flick}
        letterSpacing="0.06em"
      >
        GATE B-12
      </text>
    </g>
  );
};

/** Accordion jet bridge stretching into fog */
export const JetBridgeTunnel: React.FC<{ f: number }> = ({ f }) => {
  const fogShift = Math.sin(f / 28) * 14;
  return (
    <g>
      <rect width={1920} height={1080} fill="#050911" />
      {/* Repeating accordion ribs into deep fog */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const sc = 1 - i * 0.11;
        const w = 1600 * sc;
        const h = 920 * sc;
        const x = 960 - w / 2;
        const y = 540 - h / 2;
        const fade = Math.max(0.12, 1 - i * 0.12);
        return (
          <g key={i} opacity={fade}>
            <rect x={x} y={y} width={w} height={h} rx={20 * sc} fill="none" stroke="#22354f" strokeWidth={18 * sc} />
            <rect x={x} y={y} width={w} height={h} rx={20 * sc} fill="none" stroke={O} strokeWidth={4 * sc} />
          </g>
        );
      })}
      {/* Dark mist at end */}
      <ellipse cx={960 + fogShift} cy={560} rx={480} ry={340} fill="#0e1a2b" opacity={0.55} />
    </g>
  );
};

/** Reinforced cockpit door with dark keypad & locked bar */
export const CockpitDoor: React.FC = () => (
  <g>
    <rect width={1920} height={1080} fill="#101c2e" />
    <rect x={630} y={80} width={660} height={960} rx={12} fill="#1d2f4a" stroke={O} strokeWidth={7} />
    <rect x={665} y={115} width={590} height={890} rx={6} fill="#223654" stroke={O} strokeWidth={4} />
    {/* Dead dark keypad */}
    <rect x={715} y={430} width={110} height={175} rx={8} fill="#0b111c" stroke={O} strokeWidth={4} />
    {[0, 1, 2].map((r) =>
      [0, 1, 2].map((c) => (
        <rect key={`${r}-${c}`} x={733 + c * 26} y={455 + r * 30} width={18} height={20} rx={2} fill="#1c2738" />
      )),
    )}
    {/* Locked mechanical deadbolt bar */}
    <rect x={665} y={655} width={590} height={36} fill="#46586e" stroke={O} strokeWidth={4} />
    <rect x={1150} y={635} width={75} height={76} rx={6} fill="#60738a" stroke={O} strokeWidth={4} />
    {/* Peephole */}
    <circle cx={960} cy={310} r={22} fill="#09101a" stroke="#536882" strokeWidth={5} />
  </g>
);

/** Night sky exterior with drifting clouds & red-eye plane profile */
export const NightPlaneExterior: React.FC<{ f: number }> = ({ f }) => {
  const drift = (f * 3.5) % 400;
  return (
    <g>
      <rect width={1920} height={1080} fill="#060d18" />
      {/* Cloud streaks */}
      {[0, 1, 2, 3].map((i) => (
        <ellipse
          key={i}
          cx={((i * 580 - drift + 2200) % 2400) - 240}
          cy={240 + i * 190}
          rx={320}
          ry={48}
          fill="#101f36"
          opacity={0.55}
        />
      ))}
      {/* Jetliner fuselage */}
      <path d="M 220 530 Q 960 440 1620 500 L 1710 545 Q 1680 610 1560 615 L 260 595 Z" fill="#1e2f47" stroke={O} strokeWidth={6} />
      {/* Tail fin */}
      <path d="M 320 530 L 180 280 L 310 280 L 460 510 Z" fill="#17253a" stroke={O} strokeWidth={6} />
      {/* Wing */}
      <path d="M 880 580 L 640 700 L 980 610 Z" fill="#152236" stroke={O} strokeWidth={5} />
      {/* Pale blue cabin windows */}
      {Array.from({ length: 18 }).map((_, i) => (
        <rect key={i} x={560 + i * 52} y={525} width={22} height={32} rx={7} fill="#5ca4e6" opacity={0.8} stroke={O} strokeWidth={2.5} />
      ))}
    </g>
  );
};

/** 5-Rule Cabin Seat Row Marker Card on pure black */
export const RuleRowCard: React.FC<{ f: number; startF: number; highlight4?: boolean }> = ({ f, startF, highlight4 = false }) => {
  const markers = [1, 2, 3, 4, 5];
  const pulse4 = highlight4 ? 1 + Math.sin(f / 3) * 0.08 : 1;
  return (
    <g>
      <rect width={1920} height={1080} fill="#000" />
      {markers.map((n, i) => {
        const vis = f >= startF + i * 7;
        const is4 = n === 4 && highlight4;
        const x = 360 + i * 300;
        const y = 540;
        return (
          <g key={n} transform={`translate(${x} ${y}) scale(${is4 ? pulse4 : 1})`} opacity={vis ? 1 : 0}>
            <rect
              x={-88}
              y={-110}
              width={176}
              height={220}
              rx={16}
              fill={is4 ? "#0e2942" : "#0b1320"}
              stroke={is4 ? "#38bdf8" : "#64748b"}
              strokeWidth={is4 ? 6 : 4}
            />
            {/* Seatbelt buckle icon at top */}
            <rect x={-32} y={-76} width={64} height={26} rx={4} fill="none" stroke={is4 ? "#38bdf8" : "#94a3b8"} strokeWidth={3.5} />
            <text
              x={0}
              y={58}
              textAnchor="middle"
              fontFamily={sans}
              fontWeight={800}
              fontSize={92}
              fill={is4 ? "#e0f2fe" : "#f6f3ec"}
            >
              {n}
            </text>
          </g>
        );
      })}
      <text x={960} y={810} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={44} fill="#94a3b8">
        {highlight4 ? "RULE 4 — THE INTERCOM" : "FIVE RULES · STAY BUCKLED"}
      </text>
    </g>
  );
};
