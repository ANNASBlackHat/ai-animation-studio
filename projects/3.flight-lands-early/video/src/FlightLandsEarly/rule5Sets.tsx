import React from "react";
import { O, sans } from "./kit";

/** Emerald green emergency floor strip arrows pulsing along dark aisle */
export const EmergencyFloorStrip: React.FC<{ f: number; x?: number; y?: number }> = ({ f }) => {
  const pulse = 0.65 + Math.sin(f / 5) * 0.35;
  return (
    <g opacity={pulse}>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const y = 1020 - i * 52;
        const sc = 1 - i * 0.1;
        return (
          <g key={i} transform={`translate(960 ${y}) scale(${sc})`}>
            <path d="M -90 12 L 0 -18 L 90 12" fill="none" stroke="#22c55e" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
      })}
    </g>
  );
};

/** Industrial red manual overwing hatch handle + optional chalk slash / rattle / PULL strap */
export const OverwingHatchHandle: React.FC<{
  slash?: number;
  rattle?: number;
  showStrap?: boolean;
}> = ({ slash = 0, rattle = 0, showStrap = false }) => (
  <g>
    <rect width={1920} height={1080} fill="#0c1524" />
    {/* Hatch panel */}
    <rect x={420} y={140} width={1080} height={800} rx={36} fill="#18273e" stroke={O} strokeWidth={8} />
    <rect x={680} y={280} width={560} height={400} rx={24} fill="#0f1b2e" stroke={O} strokeWidth={6} />
    {/* Red manual handle */}
    <g transform={`translate(960 480) rotate(${rattle})`}>
      <rect x={-190} y={-48} width={380} height={96} rx={16} fill="#dc2626" stroke={O} strokeWidth={7} />
      <text x={0} y={14} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={36} fill="#ffffff" letterSpacing="0.08em">
        EXIT · PULL
      </text>
    </g>
    {showStrap && (
      <g transform={`translate(960 540) rotate(${rattle * 0.6})`}>
        <rect x={-32} y={0} width={64} height={290} rx={8} fill="#b91c1c" stroke={O} strokeWidth={6} />
        <text x={0} y={160} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={28} fill="#fef2f2" transform="rotate(-90 0 160)">
          PULL
        </text>
      </g>
    )}
    {slash > 0 && (
      <line
        x1={700}
        y1={700}
        x2={700 + 520 * slash}
        y2={700 - 440 * slash}
        stroke="#f8fafc"
        strokeWidth={24}
        strokeLinecap="round"
      />
    )}
  </g>
);

/** Macro internal steel locking pin straining upward against frame slot */
export const LatchPinMacro: React.FC<{ strain: number }> = ({ strain }) => (
  <g>
    <rect width={1920} height={1080} fill="#0a121f" />
    {/* Frame slot housing */}
    <rect x={440} y={180} width={1040} height={320} rx={18} fill="#36485e" stroke={O} strokeWidth={8} />
    <rect x={820} y={320} width={280} height={180} fill="#060b12" stroke={O} strokeWidth={6} />
    {/* Steel locking pin straining upward */}
    <rect x={870} y={400 - strain * 18} width={180} height={540} rx={16} fill="#8b9db0" stroke={O} strokeWidth={8} />
    <line x1={870} y1={520 - strain * 18} x2={1050} y2={520 - strain * 18} stroke="#526275" strokeWidth={8} />
  </g>
);

/** Exterior wing & tarmac mist */
export const WingTarmacExterior: React.FC<{ f: number; children?: React.ReactNode }> = ({ f, children }) => {
  const mist = Math.sin(f / 18) * 24;
  return (
    <g>
      <rect width={1920} height={1080} fill="#080e18" />
      <rect x={0} y={680} width={1920} height={400} fill="#111924" />
      {/* Swirling gray mist */}
      <ellipse cx={640 + mist} cy={620} rx={620} ry={170} fill="#33445c" opacity={0.34} />
      <ellipse cx={1320 - mist} cy={650} rx={580} ry={160} fill="#2b3a4f" opacity={0.38} />
      {/* Aluminum aircraft wing + upturned wingtip */}
      <polygon points="0,780 1480,680 1620,560 1660,565 1540,730 0,920" fill="#4f6075" stroke={O} strokeWidth={7} />
      <line x1={120} y1={830} x2={1460} y2={705} stroke="#364659" strokeWidth={5} />
      {children}
    </g>
  );
};

/** Tall dark ramp crew silhouette with faded reflective stripes & dead unlit batons */
export const TarmacRampFigure: React.FC<{
  x: number;
  y: number;
  scale?: number;
  armAngle?: number;
  armLen?: number;
  bonelessBend?: number;
}> = ({ x, y, scale = 1, armAngle = 25, armLen = 180, bonelessBend = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {/* Legs */}
    <rect x={-52} y={-240} width={44} height={240} rx={12} fill="#0e1726" stroke={O} strokeWidth={6} />
    <rect x={8} y={-240} width={44} height={240} rx={12} fill="#0e1726" stroke={O} strokeWidth={6} />
    {/* Faded reflective knee stripes */}
    <rect x={-52} y={-130} width={44} height={14} fill="#64748b" opacity={0.55} />
    <rect x={8} y={-130} width={44} height={14} fill="#64748b" opacity={0.55} />
    {/* Torso coveralls */}
    <rect x={-64} y={-490} width={128} height={270} rx={24} fill="#111c2e" stroke={O} strokeWidth={6} />
    <rect x={-64} y={-370} width={128} height={16} fill="#64748b" opacity={0.5} />
    {/* Dark hood & empty void face */}
    <circle cx={0} cy={-555} r={62} fill="#0b121e" stroke={O} strokeWidth={6} />
    <ellipse cx={0} cy={-552} rx={34} ry={42} fill="#020408" />

    {/* Left & Right Arms + Dead Unlit Black Signal Batons */}
    {[-1, 1].map((side) => {
      const ang = side * armAngle;
      const ex = side * Math.sin((Math.abs(ang) * Math.PI) / 180) * armLen;
      const ey = -450 + Math.cos((Math.abs(ang) * Math.PI) / 180) * armLen;
      return (
        <g key={side}>
          <path
            d={`M ${side * 58} -450 Q ${side * 58 + ex * 0.5 + bonelessBend * side} ${-450 + (ey + 450) * 0.4 - bonelessBend} ${side * 58 + ex} ${ey}`}
            fill="none"
            stroke="#111c2e"
            strokeWidth={32}
            strokeLinecap="round"
          />
          {/* Faded sleeve reflective band */}
          <circle cx={side * 58 + ex * 0.72} cy={-450 + (ey + 450) * 0.72} r={14} fill="#64748b" opacity={0.5} />
          {/* Dead matte-black baton */}
          <line
            x1={side * 58 + ex}
            y1={ey}
            x2={side * 58 + ex * 1.28}
            y2={ey - 75}
            stroke="#06090f"
            strokeWidth={18}
            strokeLinecap="round"
          />
        </g>
      );
    })}
  </g>
);
