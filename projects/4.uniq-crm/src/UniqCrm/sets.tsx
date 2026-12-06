import React from "react";
import { Cloud, O, ParallaxLayer, Plant, sign } from "./kit";

/** Bright 4-layer Starbucks-style green cafe interior */
export const GreenCafeSet: React.FC<{
  camX?: number;
  menuText?: string;
  children?: React.ReactNode;
}> = ({ camX = 0, menuText = "KOPI  ·  TOP UP", children }) => (
  <g>
    {/* Layer 0: Far Background (city outside glass window, low-contrast desaturated) */}
    <ParallaxLayer depth={0.35} camX={camX}>
      <rect x={-300} y={0} width={2520} height={820} fill="#e6e9e4" />
      <g opacity={0.55}>
        <rect x={120} y={140} width={140} height={460} fill="#cbd5e1" />
        <rect x={290} y={220} width={110} height={380} fill="#cbd5e1" />
        <rect x={1480} y={160} width={150} height={440} fill="#cbd5e1" />
        <rect x={1660} y={240} width={120} height={360} fill="#cbd5e1" />
      </g>
      <rect x={-300} y={0} width={2520} height={820} fill="#f3f1eb" opacity={0.35} />
    </ParallaxLayer>

    {/* Layer 1: Midground Wall & Window Frames + Menu Board */}
    <ParallaxLayer depth={0.65} camX={camX}>
      {/* Side walls framing big window */}
      <rect x={-300} y={0} width={440} height={820} fill="#e7e3d8" stroke={O} strokeWidth={3} />
      <rect x={1780} y={0} width={440} height={820} fill="#e7e3d8" stroke={O} strokeWidth={3} />
      <rect x={140} y={0} width={1640} height={150} fill="#e7e3d8" stroke={O} strokeWidth={3} />
      {/* Window mullions */}
      <line x1={680} y1={150} x2={680} y2={820} stroke="#a8a29e" strokeWidth={5} />
      <line x1={1240} y1={150} x2={1240} y2={820} stroke="#a8a29e" strokeWidth={5} />
      {/* Green Menu Board (inside zoom-safe y: 170..330) */}
      <rect x={680} y={175} width={560} height={140} rx={10} fill="#14532d" stroke={O} strokeWidth={4} />
      <text x={960} y={258} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={44} fill="#dcfce7">
        {menuText}
      </text>
      {/* Hanging pendant lamps */}
      {[380, 1540].map((lx) => (
        <g key={lx}>
          <line x1={lx} y1={0} x2={lx} y2={160} stroke={O} strokeWidth={3.5} />
          <path d={`M ${lx - 45} 195 L ${lx + 45} 195 L ${lx + 24} 160 L ${lx - 24} 160 Z`} fill="#166534" stroke={O} strokeWidth={3.5} />
        </g>
      ))}
    </ParallaxLayer>

    {/* Layer 2: Floor & Foreground Hero Stage */}
    <ParallaxLayer depth={1.0} camX={camX}>
      <rect x={-300} y={820} width={2520} height={260} fill="#d6cfc2" stroke={O} strokeWidth={4} />
      <Plant x={1720} y={820} s={1.05} />
      {children}
    </ParallaxLayer>
  </g>
);

/** Warm neighborhood cafe ("KOPI KITA") for Reveal & Finale */
export const LocalCafeSet: React.FC<{
  camX?: number;
  children?: React.ReactNode;
}> = ({ camX = 0, children }) => (
  <g>
    <ParallaxLayer depth={0.35} camX={camX}>
      <rect x={-300} y={0} width={2520} height={820} fill="#f4efe6" />
      <g opacity={0.5}>
        <rect x={180} y={240} width={160} height={360} fill="#cbd5e1" />
        <rect x={1560} y={220} width={170} height={380} fill="#cbd5e1" />
      </g>
      <rect x={-300} y={0} width={2520} height={820} fill="#fef3c7" opacity={0.22} />
    </ParallaxLayer>

    <ParallaxLayer depth={0.65} camX={camX}>
      {/* Warm wood wall panels */}
      <rect x={-300} y={0} width={2520} height={820} fill="#f3ead8" />
      <rect x={240} y={190} width={380} height={360} rx={10} fill="#e0f2fe" stroke={O} strokeWidth={4} opacity={0.75} />
      <rect x={1300} y={190} width={380} height={360} rx={10} fill="#e0f2fe" stroke={O} strokeWidth={4} opacity={0.75} />
      {/* KOPI KITA Sign */}
      <rect x={710} y={175} width={500} height={120} rx={14} fill="#0284c7" stroke={O} strokeWidth={4.5} />
      <text x={960} y={252} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={50} fill="#ffffff">
        KOPI KITA
      </text>
      {/* Warm hanging bulbs */}
      {[520, 960, 1400].map((lx) => (
        <g key={lx}>
          <line x1={lx} y1={0} x2={lx} y2={135} stroke={O} strokeWidth={3} />
          <circle cx={lx} cy={148} r={18} fill="#fde047" stroke={O} strokeWidth={3} />
        </g>
      ))}
    </ParallaxLayer>

    <ParallaxLayer depth={1.0} camX={camX}>
      <rect x={-300} y={820} width={2520} height={260} fill="#cbb89d" stroke={O} strokeWidth={4} />
      <Plant x={210} y={820} s={1.0} />
      <Plant x={1710} y={820} s={1.0} />
      {children}
    </ParallaxLayer>
  </g>
);

/** Bright Bank Vault Stage */
export const VaultSet: React.FC<{ camX?: number; children?: React.ReactNode }> = ({ camX = 0, children }) => (
  <g>
    <ParallaxLayer depth={0.35} camX={camX}>
      <rect x={-300} y={0} width={2520} height={820} fill="#dbe2ea" />
      {/* Subtle wall tiles */}
      {[200, 400, 600].map((y) => (
        <line key={y} x1={-300} y1={y} x2={2220} y2={y} stroke="#cbd5e1" strokeWidth={2} />
      ))}
    </ParallaxLayer>
    <ParallaxLayer depth={0.65} camX={camX}>
      {/* Open round vault door on the left */}
      <circle cx={340} cy={460} r={240} fill="#94a3b8" stroke={O} strokeWidth={5} />
      <circle cx={340} cy={460} r={195} fill="#cbd5e1" stroke={O} strokeWidth={3.5} />
      <circle cx={340} cy={460} r={54} fill="#64748b" stroke={O} strokeWidth={4} />
    </ParallaxLayer>
    <ParallaxLayer depth={1.0} camX={camX}>
      <rect x={-300} y={820} width={2520} height={260} fill="#b8c4d0" stroke={O} strokeWidth={4} />
      {children}
    </ParallaxLayer>
  </g>
);

/** Bright Daytime City Street Exterior */
export const StreetSet: React.FC<{ camX?: number; children?: React.ReactNode }> = ({ camX = 0, children }) => (
  <g>
    <ParallaxLayer depth={0.35} camX={camX}>
      <rect x={-300} y={0} width={2520} height={820} fill="#dbeafe" />
      <Cloud x={340} y={160} s={1.1} />
      <Cloud x={1120} y={130} s={0.95} />
      <Cloud x={1680} y={180} s={1.05} />
    </ParallaxLayer>
    <ParallaxLayer depth={0.65} camX={camX}>
      <rect x={80} y={240} width={380} height={580} fill="#e2e8f0" stroke={O} strokeWidth={3.5} />
      {/* Cafe storefront on the left */}
      <rect x={140} y={420} width={280} height={400} fill="#f1f5f9" stroke={O} strokeWidth={4} />
      <rect x={120} y={370} width={320} height={64} rx={8} fill="#15803d" stroke={O} strokeWidth={4} />
      <text x={280} y={413} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={34} fill="#ffffff">
        KOPI
      </text>
      <rect x={1350} y={280} width={440} height={540} fill="#ede9fe" stroke={O} strokeWidth={3.5} opacity={0.85} />
    </ParallaxLayer>
    <ParallaxLayer depth={1.0} camX={camX}>
      <rect x={-300} y={820} width={2520} height={260} fill="#cbd5e1" stroke={O} strokeWidth={4} />
      <line x1={-300} y1={890} x2={2220} y2={890} stroke="#94a3b8" strokeWidth={4} strokeDasharray="36 28" />
      {children}
    </ParallaxLayer>
  </g>
);

/** Top-down wooden cafe table for Flat-Lay Desk shots */
export const FlatLayDesk: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#d6b892" />
    {[180, 360, 540, 720, 900].map((y) => (
      <line key={y} x1={0} y1={y} x2={1920} y2={y} stroke="#c2a077" strokeWidth={3} opacity={0.65} />
    ))}
    {/* Subtle coaster in corner */}
    <circle cx={260} cy={240} r={92} fill="#e7e5de" stroke={O} strokeWidth={3.5} />
    <circle cx={260} cy={240} r={66} fill="#78350f" stroke={O} strokeWidth={3} />
    {children}
  </g>
);

/** Shared counter desk foreground prop */
export const CafeCounter: React.FC<{ x?: number; y?: number; w?: number; color?: string }> = ({
  x = 560,
  y = 580,
  w = 880,
  color = "#a87951",
}) => (
  <g>
    <rect x={x} y={y + 240} width={w} height={18} rx={9} fill="rgba(0,0,0,0.20)" />
    <rect x={x} y={y} width={w} height={246} rx={10} fill={color} stroke={O} strokeWidth={4.5} />
    <rect x={x - 16} y={y - 18} width={w + 32} height={28} rx={8} fill="#e7e5de" stroke={O} strokeWidth={4.5} />
  </g>
);
