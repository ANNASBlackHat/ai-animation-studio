import React from "react";
import { O, ParallaxLayer, Plant, sign } from "./kit";

/** Bright 4-layer Tech Office Set (Google / Big Tech) */
export const TechOfficeSet: React.FC<{
  camX?: number;
  wallSign?: string;
  children?: React.ReactNode;
}> = ({ camX = 0, wallSign = "TECH CORP · TIM", children }) => (
  <g>
    <ParallaxLayer depth={0.35} camX={camX}>
      <rect x={-300} y={0} width={2520} height={820} fill="#e8edf2" />
      <g opacity={0.55}>
        <rect x={140} y={140} width={140} height={460} fill="#cbd5e1" />
        <rect x={310} y={220} width={110} height={380} fill="#cbd5e1" />
        <rect x={1480} y={150} width={150} height={450} fill="#cbd5e1" />
        <rect x={1660} y={240} width={120} height={360} fill="#cbd5e1" />
      </g>
      <rect x={-300} y={0} width={2520} height={820} fill="#f3f1eb" opacity={0.35} />
    </ParallaxLayer>

    <ParallaxLayer depth={0.65} camX={camX}>
      <rect x={-300} y={0} width={440} height={820} fill="#e7e5de" stroke={O} strokeWidth={3} />
      <rect x={1780} y={0} width={440} height={820} fill="#e7e5de" stroke={O} strokeWidth={3} />
      <rect x={140} y={0} width={1640} height={150} fill="#e7e5de" stroke={O} strokeWidth={3} />
      <line x1={680} y1={150} x2={680} y2={820} stroke="#94a3b8" strokeWidth={5} />
      <line x1={1240} y1={150} x2={1240} y2={820} stroke="#94a3b8" strokeWidth={5} />
      <rect x={680} y={175} width={560} height={125} rx={10} fill="#1e293b" stroke={O} strokeWidth={4} />
      <text x={960} y={253} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={40} fill="#e0f2fe">
        {wallSign}
      </text>
      {[380, 1540].map((lx) => (
        <g key={lx}>
          <line x1={lx} y1={0} x2={lx} y2={160} stroke={O} strokeWidth={3.5} />
          <path d={`M ${lx - 45} 195 L ${lx + 45} 195 L ${lx + 24} 160 L ${lx - 24} 160 Z`} fill="#334155" stroke={O} strokeWidth={3.5} />
        </g>
      ))}
    </ParallaxLayer>

    <ParallaxLayer depth={1.0} camX={camX}>
      <rect x={-300} y={820} width={2520} height={260} fill="#d6d3c9" stroke={O} strokeWidth={4} />
      <Plant x={1720} y={820} s={1.05} />
      {children}
    </ParallaxLayer>
  </g>
);

/** Bright Google Data Lab Stage */
export const DataLabSet: React.FC<{ camX?: number; children?: React.ReactNode }> = ({ camX = 0, children }) => (
  <g>
    <ParallaxLayer depth={0.35} camX={camX}>
      <rect x={-300} y={0} width={2520} height={820} fill="#eef2ff" />
      {[200, 400, 600].map((y) => (
        <line key={y} x1={-300} y1={y} x2={2220} y2={y} stroke="#c7d2fe" strokeWidth={2} />
      ))}
    </ParallaxLayer>
    <ParallaxLayer depth={0.65} camX={camX}>
      <rect x={240} y={180} width={340} height={420} rx={10} fill="#e0e7ff" stroke="#818cf8" strokeWidth={3} opacity={0.7} />
      <rect x={1340} y={180} width={340} height={420} rx={10} fill="#e0e7ff" stroke="#818cf8" strokeWidth={3} opacity={0.7} />
    </ParallaxLayer>
    <ParallaxLayer depth={1.0} camX={camX}>
      <rect x={-300} y={820} width={2520} height={260} fill="#cbd5e1" stroke={O} strokeWidth={4} />
      {children}
    </ParallaxLayer>
  </g>
);

/** Warm Local Office ("KANTOR KITA") for Reveal & Finale */
export const LocalOfficeSet: React.FC<{ camX?: number; children?: React.ReactNode }> = ({ camX = 0, children }) => (
  <g>
    <ParallaxLayer depth={0.35} camX={camX}>
      <rect x={-300} y={0} width={2520} height={820} fill="#f4efe6" />
      <rect x={-300} y={0} width={2520} height={820} fill="#fef3c7" opacity={0.22} />
    </ParallaxLayer>
    <ParallaxLayer depth={0.65} camX={camX}>
      <rect x={-300} y={0} width={2520} height={820} fill="#f3ead8" />
      <rect x={240} y={190} width={380} height={360} rx={10} fill="#e0f2fe" stroke={O} strokeWidth={4} opacity={0.75} />
      <rect x={1300} y={190} width={380} height={360} rx={10} fill="#e0f2fe" stroke={O} strokeWidth={4} opacity={0.75} />
      <rect x={700} y={175} width={520} height={115} rx={14} fill="#0284c7" stroke={O} strokeWidth={4.5} />
      <text x={960} y={248} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={46} fill="#ffffff">
        KANTOR KITA
      </text>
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

export const FlatLayDesk: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#d6b892" />
    {[180, 360, 540, 720, 900].map((y) => (
      <line key={y} x1={0} y1={y} x2={1920} y2={y} stroke="#c2a077" strokeWidth={3} opacity={0.65} />
    ))}
    <circle cx={250} cy={230} r={88} fill="#e7e5de" stroke={O} strokeWidth={3.5} />
    <circle cx={250} cy={230} r={62} fill="#78350f" stroke={O} strokeWidth={3} />
    {children}
  </g>
);

export const OfficeDesk: React.FC<{ x?: number; y?: number; w?: number; color?: string }> = ({
  x = 560,
  y = 590,
  w = 880,
  color = "#94a3b8",
}) => (
  <g>
    <rect x={x} y={y + 232} width={w} height={18} rx={9} fill="rgba(0,0,0,0.20)" />
    <rect x={x} y={y} width={w} height={238} rx={10} fill={color} stroke={O} strokeWidth={4.5} />
    <rect x={x - 16} y={y - 18} width={w + 32} height={28} rx={8} fill="#f1f5f9" stroke={O} strokeWidth={4.5} />
  </g>
);
