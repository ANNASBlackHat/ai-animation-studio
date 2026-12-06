import React from "react";
import { O, rnd, sans } from "./kit";

/** Overhead attendant-call button panel */
export const OverheadCallButton: React.FC<{
  f: number;
  slash?: number;
  pulse?: boolean;
  flashFast?: boolean;
}> = ({ f, slash = 0, pulse = false, flashFast = false }) => {
  const glow = flashFast
    ? Math.floor(f / 3) % 2 === 0
      ? 1
      : 0.35
    : pulse
      ? 0.72 + Math.sin(f / 6) * 0.28
      : 0.9;
  return (
    <g>
      <rect width={1920} height={1080} fill="#101b2c" />
      <rect x={460} y={240} width={1000} height={600} rx={36} fill="#1b2c45" stroke={O} strokeWidth={8} />
      {/* Attendant call button */}
      <circle cx={960} cy={540} r={165} fill="#0c1524" stroke={O} strokeWidth={7} />
      <circle cx={960} cy={540} r={135} fill="#f59e0b" opacity={glow} stroke={O} strokeWidth={6} />
      {/* Attendant silhouette icon inside button */}
      <circle cx={960} cy={495} r={28} fill="#1e293b" />
      <path d="M 910 590 Q 960 535 1010 590 Z" fill="#1e293b" />
      {slash > 0 && (
        <line
          x1={760}
          y1={720}
          x2={760 + 400 * slash}
          y2={720 - 360 * slash}
          stroke="#f8fafc"
          strokeWidth={22}
          strokeLinecap="round"
        />
      )}
    </g>
  );
};

/** Audio waveform on black: static -> smooth amber -> stretched bruised copper-gray pitch drop */
export const WaveformView: React.FC<{
  f: number;
  mode: "static" | "smoothWhite" | "amber" | "pitchDrop";
}> = ({ f, mode }) => {
  const pts: string[] = [];
  const count = 48;
  for (let i = 0; i <= count; i++) {
    const x = 180 + (i / count) * 1560;
    let y = 540;
    if (mode === "static") {
      y = 540 + (rnd(`wf-${i}-${Math.floor(f / 2)}`) - 0.5) * 240;
    } else if (mode === "smoothWhite" || mode === "amber") {
      y = 540 + Math.sin(i * 0.45 - f * 0.28) * 110 * Math.sin((i / count) * Math.PI);
    } else {
      // Stretched low & slow
      y = 540 + Math.sin(i * 0.22 - f * 0.1) * 165 * Math.sin((i / count) * Math.PI);
    }
    pts.push(`${x},${y.toFixed(1)}`);
  }
  const strokeColor = mode === "amber" ? "#f59e0b" : mode === "pitchDrop" ? "#78716c" : "#f8fafc";
  return (
    <g>
      <rect width={1920} height={1080} fill="#000" />
      <polyline points={pts.join(" ")} fill="none" stroke={strokeColor} strokeWidth={mode === "pitchDrop" ? 14 : 9} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

/** Warm Fantasy Insert #1: Sunlit airport tarmac & rolling boarding stairs */
export const WarmFantasyStairs: React.FC = () => (
  <g>
    <rect width={1920} height={1080} fill="#fef3c7" />
    <rect x={140} y={100} width={1640} height={880} rx={16} fill="#fde68a" stroke={O} strokeWidth={8} />
    {/* Warm sunlit sky & tarmac */}
    <rect x={140} y={100} width={1640} height={520} rx={12} fill="#fcd34d" />
    <rect x={140} y={620} width={1640} height={360} fill="#92400e" opacity={0.45} />
    {/* Rolling boarding stairs */}
    <polygon points="620,680 1180,310 1280,310 1280,680" fill="#f59e0b" stroke={O} strokeWidth={7} />
    <rect x={1160} y={240} width={220} height={90} rx={10} fill="#fef3c7" stroke={O} strokeWidth={6} />
    <circle cx={680} cy={710} r={34} fill="#451a03" stroke={O} strokeWidth={5} />
    <circle cx={1210} cy={710} r={34} fill="#451a03" stroke={O} strokeWidth={5} />
  </g>
);

/** Warm Fantasy Insert #2: Bright airport gate doorway with waiting travelers */
export const WarmFantasyGate: React.FC = () => (
  <g>
    <rect width={1920} height={1080} fill="#fef3c7" />
    <rect x={140} y={100} width={1640} height={880} rx={16} fill="#fde68a" stroke={O} strokeWidth={8} />
    <rect x={680} y={210} width={560} height={700} rx={18} fill="#fffbeb" stroke={O} strokeWidth={8} />
    <text x={960} y={295} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={44} fill="#b45309">
      ARRIVALS · GATE 12
    </text>
    {/* Warm silhouettes of waiting travelers */}
    {[820, 960, 1100].map((tx, i) => (
      <g key={i}>
        <circle cx={tx} cy={590} r={42} fill="#d97706" />
        <path d={`M ${tx - 55} 860 Q ${tx} 650 ${tx + 55} 860 Z`} fill="#d97706" />
      </g>
    ))}
  </g>
);

/** Small mounted steel box labeled PA STATUS with dead black diode */
export const PAStatusBox: React.FC = () => (
  <g>
    <rect width={1920} height={1080} fill="#101c2e" />
    <rect x={660} y={280} width={600} height={520} rx={24} fill="#36485e" stroke={O} strokeWidth={8} />
    <rect x={700} y={320} width={520} height={440} rx={14} fill="#28374a" stroke={O} strokeWidth={4} />
    <text x={960} y={435} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={48} fill="#cbd5e1" letterSpacing="0.08em">
      PA STATUS
    </text>
    {/* Dead black glass diode */}
    <circle cx={960} cy={585} r={62} fill="#090d14" stroke="#64748b" strokeWidth={7} />
    <circle cx={942} cy={567} r={14} fill="#1e293b" />
  </g>
);
