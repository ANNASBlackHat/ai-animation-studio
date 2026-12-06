import React from "react";
import { HIKER } from "./cast";
import { Guy } from "./guy";
import { O, sign } from "./kit";

/** Desk radio + speaker grille + push-to-talk button + LED */
export const DeskRadio: React.FC<{
  ledOn?: boolean;
  ledBlink?: boolean;
  f?: number;
  pressed?: boolean;
}> = ({ ledOn = false, ledBlink = false, f = 0, pressed = false }) => {
  const lit = ledOn && (!ledBlink || Math.floor(f / 6) % 2 === 0);
  return (
    <g transform="translate(960 540)">
      {/* Radio body */}
      <rect x={-190} y={-130} width={380} height={260} rx={18} fill="#262c34" stroke={O} strokeWidth={8} />
      {/* Speaker grille */}
      <rect x={-155} y={-95} width={210} height={190} rx={10} fill="#14181e" stroke={O} strokeWidth={5} />
      {[0, 1, 2, 3, 4, 5].map((r) =>
        [0, 1, 2, 3, 4, 5].map((c) => (
          <circle key={`${r}-${c}`} cx={-130 + c * 32} cy={-70 + r * 28} r={5} fill="#090b0f" />
        ))
      )}
      {/* LED */}
      <circle cx={115} cy={-65} r={14} fill={lit ? "#f59e0b" : "#334155"} stroke={O} strokeWidth={4} />
      {lit && <circle cx={115} cy={-65} r={34} fill="#f59e0b" opacity={0.28} />}
      {/* Push-to-talk button */}
      <rect x={82} y={pressed ? 16 : 10} width={72} height={74} rx={10} fill={pressed ? "#b45309" : "#d97706"} stroke={O} strokeWidth={5} />
      <text x={118} y={pressed ? 58 : 52} textAnchor="middle" fontFamily={sign} fontSize={18} fontWeight={700} fill="#fef3c7">
        PTT
      </text>
    </g>
  );
};

/** Smooth amber waveform for Pruitt's calm voice */
export const AmberWaveform: React.FC<{ f: number; amp?: number; lean?: number }> = ({ f, amp = 48, lean = 0 }) => {
  const pts: string[] = [];
  for (let x = 160; x <= 1760; x += 24) {
    const norm = (x - 160) / 1600;
    const env = Math.sin(norm * Math.PI);
    const y = 540 + Math.sin(norm * 14 - f * 0.22) * amp * env + lean * env * -30;
    pts.push(`${x},${y.toFixed(1)}`);
  }
  return (
    <g>
      <polyline points={pts.join(" ")} fill="none" stroke="#f59e0b" strokeWidth={8} strokeLinecap="round" opacity={0.9} />
      <polyline points={pts.join(" ")} fill="none" stroke="#fef3c7" strokeWidth={3} strokeLinecap="round" opacity={0.7} />
    </g>
  );
};

/** Warm Polaroid-style fantasy insert frame */
export const FantasyPolaroid: React.FC<{
  variant: "ranger" | "gate" | "walkTwo" | "mother";
  f: number;
}> = ({ variant, f }) => {
  const rippleP = (f % 42) / 42;
  return (
    <g>
      <rect x={-100} y={-100} width={2120} height={1280} fill="#1f1710" />
      <g transform="translate(960 540) rotate(-1.5)">
        <rect x={-420} y={-340} width={840} height={680} rx={8} fill="#f7f1e3" stroke={O} strokeWidth={7} />
        <rect x={-380} y={-300} width={760} height={510} fill="#3d2c1e" stroke={O} strokeWidth={5} />
        {/* Warm golden sky inside fantasy */}
        <rect x={-380} y={-300} width={760} height={320} fill="#784b26" />
        <circle cx={220} cy={-160} r={54} fill="#fde68a" opacity={0.55} />
        {/* Lit gate */}
        <path d="M 110 210 L 110 40 L 290 40 L 290 210" fill="none" stroke="#fbbf24" strokeWidth={8} />
        <circle cx={200} cy={30} r={24} fill="#fef3c7" opacity={0.85} />

        {variant === "ranger" && (
          <g transform="translate(-40 185) scale(0.75)">
            <Guy {...HIKER} id="fan-rng" f={0} x={0} y={0} s={1} color="#8c6d46" back bob={0} />
            {/* Normal-height tan hat */}
            <path d="M -84 -304 H 84" stroke="#c2a378" strokeWidth={12} strokeLinecap="round" />
            <rect x={-42} y={-348} width={84} height={44} rx={10} fill="#c2a378" stroke={O} strokeWidth={4} />
          </g>
        )}

        {variant === "walkTwo" && (
          <>
            <Guy {...HIKER} id="fan-w1" f={f} x={-90} y={190} s={0.72} back walk={f} />
            <Guy {...HIKER} id="fan-w2" f={f} x={30} y={190} s={0.78} color="#8c6d46" back walk={f} />
          </>
        )}

        {variant === "mother" && (
          <g transform="translate(0 180)">
            {/* Lit doorway */}
            <rect x={-95} y={-260} width={190} height={260} fill="#fde68a" stroke={O} strokeWidth={6} />
            {/* Mother silhouette */}
            <path d="M -32 0 L -24 -160 C -24 -195, 24 -195, 24 -160 L 32 0 Z" fill="#291d14" />
            <circle cx={0} cy={-198} r={26} fill="#291d14" />
            {/* Slow uneven warm voice ripple */}
            <circle cx={0} cy={-180} r={36 + rippleP * 110} fill="none" stroke="#fef3c7" strokeWidth={4} opacity={1 - rippleP} />
          </g>
        )}
      </g>
    </g>
  );
};

/** Generic flat-brim tan campaign hat (no badge/emblem) + empty dark underneath */
export const CampaignHat: React.FC<{
  x: number;
  y: number;
  s?: number;
  swayDeg?: number;
  turnRatio?: number;
  armRaiseK?: number;
}> = ({ x, y, s = 1, swayDeg = 0, turnRatio = 0, armRaiseK = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${swayDeg})`}>
    {/* Pure empty shadow beneath the brim — NO face, NO mouth */}
    <path d="M -55 0 C -60 120, -45 260, -40 420 L 40 420 C 45 260, 60 120, 55 0 Z" fill="#06080b" />
    {/* Long thin arm raising radio into blank dark under brim */}
    {armRaiseK > 0 && (
      <g>
        <path
          d={`M 45 260 L ${120 - armRaiseK * 40} ${200 - armRaiseK * 80} L ${60 - armRaiseK * 55} ${120 - armRaiseK * 85}`}
          stroke="#06080b"
          strokeWidth={18}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Radio in hand */}
        <rect x={36 - armRaiseK * 55} y={88 - armRaiseK * 85} width={30} height={52} rx={4} fill="#1f2937" stroke={O} strokeWidth={3} />
      </g>
    )}
    {/* Flat-brim campaign hat */}
    <ellipse cx={turnRatio * 18} cy={0} rx={115} ry={20} fill="#b8986a" stroke={O} strokeWidth={6} />
    <path d={`M ${-56 + turnRatio * 14} -4 L ${-42 + turnRatio * 14} -78 Q 0 -92, ${42 + turnRatio * 14} -78 L ${56 + turnRatio * 14} -4 Z`} fill="#c7a777" stroke={O} strokeWidth={6} strokeLinejoin="round" />
    <path d={`M ${-53 + turnRatio * 14} -14 H ${53 + turnRatio * 14}`} stroke="#3f2e21" strokeWidth={10} />
  </g>
);

/** Shot 178: Height ruler comparing 6 ft standard person vs 9 ft+ hat */
export const HeightRuler9Ft: React.FC<{ drawK: number }> = ({ drawK }) => (
  <g transform="translate(1520 820)">
    <line x1={0} y1={0} x2={0} y2={-620 * drawK} stroke="#fbbf24" strokeWidth={5} strokeDasharray="10 8" />
    {drawK > 0.5 && (
      <>
        <line x1={-30} y1={-340} x2={30} y2={-340} stroke="#94a3b8" strokeWidth={4} />
        <text x={-45} y={-332} textAnchor="end" fontFamily={sign} fontSize={28} fontWeight={700} fill="#94a3b8">
          6 FT
        </text>
      </>
    )}
    {drawK > 0.85 && (
      <>
        <line x1={-35} y1={-540} x2={35} y2={-540} stroke="#f59e0b" strokeWidth={5} />
        <text x={-48} y={-532} textAnchor="end" fontFamily={sign} fontSize={32} fontWeight={700} fill="#f59e0b">
          9 FT+
        </text>
      </>
    )}
  </g>
);

/** Shots 194-196: Top-down map #3 showing hat attention cone snapping from quiet hiker to loud 7 dots */
export const TopDownAttentionMap: React.FC<{ f: number; phase: "flip" | "pulse" | "snap" }> = ({ f, phase }) => {
  const sevenXs = [480, 640, 800, 960, 1120, 1280, 1440];
  const coneDeg = phase === "flip" ? -35 : 0;
  const ringP = (f % 20) / 20;
  return (
    <g>
      <rect x={-100} y={-100} width={2120} height={1280} fill="#0e141c" />
      {/* Hat node at top */}
      <g transform={`translate(960 200) rotate(${coneDeg})`}>
        <polygon points="0,0 -260,560 260,560" fill="#f59e0b" opacity={0.18} />
        <circle cx={0} cy={0} r={22} fill="#b8986a" stroke={O} strokeWidth={5} />
      </g>
      {/* Quiet hiker dot in station (bottom-left) */}
      <circle cx={420} cy={820} r={14} fill="#38bdf8" stroke={O} strokeWidth={4} />
      <text x={420} y={865} textAnchor="middle" fontFamily={sign} fontSize={22} fontWeight={700} fill="#94a3b8">
        SILENT
      </text>
      {/* 7 loud pulsing dots */}
      {sevenXs.map((dx, i) => (
        <g key={i} transform={`translate(${dx} 680)`}>
          {(phase === "pulse" || phase === "snap") && (
            <circle cx={0} cy={0} r={18 + ringP * 44} fill="none" stroke="#f59e0b" strokeWidth={3} opacity={1 - ringP} />
          )}
          <circle cx={0} cy={0} r={15} fill="#f59e0b" stroke={O} strokeWidth={4} />
        </g>
      ))}
    </g>
  );
};
