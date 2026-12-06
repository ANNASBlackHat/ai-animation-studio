import React from "react";
import { Cloud, O, ParallaxLayer, Plant, sign } from "./kit";

/** 4-layer Warm Apartment Kitchen (Home-Base Set, revisited across Cold Open, Acts 1-6) */
export const KitchenSet: React.FC<{
  camX?: number;
  wallSign?: string;
  children?: React.ReactNode;
}> = ({ camX = 0, wallSign = "WATER LOG · EARTH", children }) => (
  <g>
    {/* Layer 0: Far city skyline outside kitchen window */}
    <ParallaxLayer depth={0.35} camX={camX}>
      <rect x={-300} y={0} width={2520} height={820} fill="#e6eef4" />
      <g opacity={0.52}>
        <rect x={160} y={180} width={150} height={420} fill="#cbd5e1" />
        <rect x={340} y={240} width={120} height={360} fill="#cbd5e1" />
        <rect x={1440} y={190} width={160} height={410} fill="#cbd5e1" />
        <rect x={1630} y={260} width={110} height={340} fill="#cbd5e1" />
      </g>
      <rect x={-300} y={0} width={2520} height={820} fill="#f3f1eb" opacity={0.35} />
    </ParallaxLayer>

    {/* Layer 1: Midground kitchen wall, window frame, cabinets & wall sign */}
    <ParallaxLayer depth={0.65} camX={camX}>
      <rect x={-300} y={0} width={520} height={820} fill="#f2ede2" stroke={O} strokeWidth={3} />
      <rect x={1700} y={0} width={520} height={820} fill="#f2ede2" stroke={O} strokeWidth={3} />
      <rect x={220} y={0} width={1480} height={155} fill="#f2ede2" stroke={O} strokeWidth={3} />
      <rect x={220} y={560} width={1480} height={260} fill="#ebe4d5" stroke={O} strokeWidth={3} />
      <line x1={680} y1={155} x2={680} y2={560} stroke="#94a3b8" strokeWidth={5} />
      <line x1={1240} y1={155} x2={1240} y2={560} stroke="#94a3b8" strokeWidth={5} />

      {/* Wall Chalkboard / Sign inside zoom-safe zone */}
      <rect x={710} y={185} width={500} height={115} rx={12} fill="#1e293b" stroke={O} strokeWidth={4} />
      <text x={960} y={257} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={36} fill="#e0f2fe">
        {wallSign}
      </text>

      {/* Pendant lights */}
      {[420, 1500].map((lx) => (
        <g key={lx}>
          <line x1={lx} y1={0} x2={lx} y2={150} stroke={O} strokeWidth={3.5} />
          <path d={`M ${lx - 42} 185 L ${lx + 42} 185 L ${lx + 22} 150 L ${lx - 22} 150 Z`} fill="#0d9488" stroke={O} strokeWidth={3.5} />
        </g>
      ))}
    </ParallaxLayer>

    {/* Layer 2: Foreground floor & plants */}
    <ParallaxLayer depth={1.0} camX={camX}>
      <rect x={-300} y={820} width={2520} height={260} fill="#d6cab8" stroke={O} strokeWidth={4} />
      <Plant x={1740} y={820} s={1.05} />
      {children}
    </ParallaxLayer>
  </g>
);

/** Kitchen Table / Counter foreground prop */
export const KitchenTable: React.FC<{ x?: number; y?: number; w?: number }> = ({ x = 580, y = 610, w = 760 }) => (
  <g>
    <rect x={x} y={y + 206} width={w} height={18} rx={9} fill="rgba(0,0,0,0.20)" />
    <rect x={x + 40} y={y + 20} width={28} height={192} fill="#78350f" stroke={O} strokeWidth={4} />
    <rect x={x + w - 68} y={y + 20} width={28} height={192} fill="#78350f" stroke={O} strokeWidth={4} />
    <rect x={x - 14} y={y} width={w + 28} height={32} rx={10} fill="#d97706" stroke={O} strokeWidth={4.5} />
    <path d={`M ${x} ${y + 6} L ${x + w} ${y + 6}`} stroke="rgba(255,255,255,0.28)" strokeWidth={3} strokeLinecap="round" />
  </g>
);

/** Top-Down Flat-Lay Kitchen Counter (No characters needed) */
export const FlatLayCounter: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#e7dccb" />
    {[220, 440, 660, 880].map((y) => (
      <line key={y} x1={0} y1={y} x2={1920} y2={y} stroke="#d4c3aa" strokeWidth={3} opacity={0.65} />
    ))}
    <circle cx={260} cy={230} r={86} fill="#f8fafc" stroke={O} strokeWidth={3.5} />
    <circle cx={260} cy={230} r={62} fill="#0ea5e9" opacity={0.25} stroke={O} strokeWidth={2.5} />
    {children}
  </g>
);

/** Deep Space / Interstellar Nebula Stage (for Act 2B & cosmic shots) */
export const SpaceNebulaSet: React.FC<{ camX?: number; children?: React.ReactNode }> = ({ camX = 0, children }) => (
  <g>
    <ParallaxLayer depth={0.35} camX={camX}>
      <rect x={-300} y={0} width={2520} height={1080} fill="#0f172a" />
      <ellipse cx={640} cy={440} rx={520} ry={260} fill="#1e3a8a" opacity={0.35} />
      <ellipse cx={1320} cy={580} rx={480} ry={240} fill="#4c1d95" opacity={0.28} />
    </ParallaxLayer>
    <ParallaxLayer depth={0.65} camX={camX}>
      {[
        [180, 140], [420, 290], [720, 110], [980, 210], [1260, 150], [1560, 280], [1780, 130],
        [260, 740], [580, 820], [1140, 780], [1480, 860], [1740, 720],
      ].map(([sx, sy], i) => (
        <circle key={i} cx={sx} cy={sy} r={i % 3 === 0 ? 5 : 3} fill="#e0f2fe" opacity={0.75} />
      ))}
    </ParallaxLayer>
    <ParallaxLayer depth={1.0} camX={camX}>
      {children}
    </ParallaxLayer>
  </g>
);

/** Early Molten Earth Horizon (Act 1) */
export const MoltenEarthSet: React.FC<{ camX?: number; children?: React.ReactNode }> = ({ camX = 0, children }) => (
  <g>
    <ParallaxLayer depth={0.35} camX={camX}>
      <rect x={-300} y={0} width={2520} height={820} fill="#2a1612" />
      <ellipse cx={960} cy={780} rx={980} ry={240} fill="#ea580c" opacity={0.25} />
    </ParallaxLayer>
    <ParallaxLayer depth={0.65} camX={camX}>
      <path d="M -300 820 L 220 620 L 660 760 L 1120 590 L 1560 740 L 2220 640 L 2220 820 Z" fill="#451a03" stroke={O} strokeWidth={3} />
    </ParallaxLayer>
    <ParallaxLayer depth={1.0} camX={camX}>
      <rect x={-300} y={820} width={2520} height={260} fill="#7c2d12" stroke={O} strokeWidth={4} />
      <path d="M -200 910 Q 320 870 760 920 T 1740 900" fill="none" stroke="#fb923c" strokeWidth={10} opacity={0.75} />
      {children}
    </ParallaxLayer>
  </g>
);

/** Science Lab / Press Interview Set (Act 2 & Act 3) */
export const LabStudioSet: React.FC<{ camX?: number; wallSign?: string; children?: React.ReactNode }> = ({
  camX = 0,
  wallSign = "PLANETARY LAB",
  children,
}) => (
  <g>
    <ParallaxLayer depth={0.35} camX={camX}>
      <rect x={-300} y={0} width={2520} height={820} fill="#e2e8f0" />
      {[200, 400, 600].map((y) => (
        <line key={y} x1={-300} y1={y} x2={2220} y2={y} stroke="#cbd5e1" strokeWidth={2} />
      ))}
    </ParallaxLayer>
    <ParallaxLayer depth={0.65} camX={camX}>
      <rect x={220} y={190} width={360} height={410} rx={12} fill="#f1f5f9" stroke="#94a3b8" strokeWidth={3} />
      <rect x={1340} y={190} width={360} height={410} rx={12} fill="#f1f5f9" stroke="#94a3b8" strokeWidth={3} />
      <rect x={680} y={175} width={560} height={115} rx={12} fill="#0f172a" stroke={O} strokeWidth={4} />
      <text x={960} y={248} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={36} fill="#38bdf8">
        {wallSign}
      </text>
    </ParallaxLayer>
    <ParallaxLayer depth={1.0} camX={camX}>
      <rect x={-300} y={820} width={2520} height={260} fill="#cbd5e1" stroke={O} strokeWidth={4} />
      {children}
    </ParallaxLayer>
  </g>
);

/** Earth Mantle Cross-Section (Act 3) */
export const MantleCrossSectionSet: React.FC<{ camX?: number; children?: React.ReactNode }> = ({ camX = 0, children }) => (
  <g>
    <ParallaxLayer depth={0.35} camX={camX}>
      <rect x={-300} y={0} width={2520} height={240} fill="#bae6fd" />
      <Cloud x={340} y={110} s={0.9} />
      <Cloud x={1480} y={95} s={1.0} />
    </ParallaxLayer>
    <ParallaxLayer depth={0.65} camX={camX}>
      <rect x={-300} y={240} width={2520} height={130} fill="#78350f" stroke={O} strokeWidth={4} />
      <rect x={-300} y={370} width={2520} height={460} fill="#b45309" stroke={O} strokeWidth={4} />
      <rect x={-300} y={830} width={2520} height={250} fill="#ea580c" stroke={O} strokeWidth={4} />
    </ParallaxLayer>
    <ParallaxLayer depth={1.0} camX={camX}>
      {children}
    </ParallaxLayer>
  </g>
);

/** Prehistoric Swamp (Act 5 Dino) */
export const SwampDinoSet: React.FC<{ camX?: number; children?: React.ReactNode }> = ({ camX = 0, children }) => (
  <g>
    <ParallaxLayer depth={0.35} camX={camX}>
      <rect x={-300} y={0} width={2520} height={820} fill="#d9ead3" />
      <Cloud x={420} y={140} s={1.0} />
      <Cloud x={1440} y={160} s={0.9} />
    </ParallaxLayer>
    <ParallaxLayer depth={0.65} camX={camX}>
      <path d="M -300 820 Q 200 540 600 820 T 1400 820 T 2220 820 Z" fill="#84a98c" opacity={0.65} />
    </ParallaxLayer>
    <ParallaxLayer depth={1.0} camX={camX}>
      <rect x={-300} y={820} width={2520} height={260} fill="#52796f" stroke={O} strokeWidth={4} />
      <ellipse cx={960} cy={900} rx={520} ry={58} fill="#38bdf8" opacity={0.45} stroke={O} strokeWidth={3} />
      {children}
    </ParallaxLayer>
  </g>
);
