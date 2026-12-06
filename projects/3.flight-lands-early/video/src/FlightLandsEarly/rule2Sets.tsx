import React from "react";
import { GateB12Sign } from "./cabinSets";
import { O, sans } from "./kit";

/** Top-down blueprint diagram: normal 90-deg angled jet bridge fading out vs. impossible straight tunnel */
export const JetBridgeBlueprint: React.FC<{ straightProgress: number }> = ({ straightProgress }) => (
  <g>
    <rect width={1920} height={1080} fill="#081322" />
    {/* Blueprint grid */}
    {Array.from({ length: 16 }).map((_, i) => (
      <line key={`v-${i}`} x1={i * 128} y1={0} x2={i * 128} y2={1080} stroke="#11243d" strokeWidth={2} />
    ))}
    {Array.from({ length: 9 }).map((_, i) => (
      <line key={`h-${i}`} x1={0} y1={i * 128} x2={1920} y2={i * 128} stroke="#11243d" strokeWidth={2} />
    ))}
    <text x={140} y={130} fontFamily={sans} fontWeight={800} fontSize={36} fill="#7dd3fc" letterSpacing="0.08em">
      SCHEMATIC · BOARDING BRIDGE L1
    </text>

    {/* Plane fuselage nose on left */}
    <path d="M 140 540 Q 140 450 320 450 H 540 V 630 H 320 Q 140 630 140 540 Z" fill="#102238" stroke="#38bdf8" strokeWidth={5} />
    <text x={340} y={552} textAnchor="middle" fontFamily={sans} fontWeight={700} fontSize={28} fill="#bae6fd">
      AIRCRAFT
    </text>

    {/* Normal 90-degree angled concourse path (fading out) */}
    <g opacity={0.28}>
      <path d="M 540 500 H 860 V 210" fill="none" stroke="#64748b" strokeWidth={44} strokeDasharray="18 14" />
      <rect x={730} y={120} width={260} height={80} rx={8} fill="none" stroke="#64748b" strokeWidth={4} strokeDasharray="10 8" />
      <text x={860} y={170} textAnchor="middle" fontFamily={sans} fontWeight={700} fontSize={24} fill="#94a3b8">
        CONCOURSE
      </text>
    </g>

    {/* Impossibly straight tunnel running off-screen */}
    <line
      x1={540}
      y1={540}
      x2={540 + 1380 * straightProgress}
      y2={540}
      stroke="#38bdf8"
      strokeWidth={46}
      opacity={0.24}
    />
    <line
      x1={540}
      y1={518}
      x2={540 + 1380 * straightProgress}
      y2={518}
      stroke="#38bdf8"
      strokeWidth={4}
    />
    <line
      x1={540}
      y1={562}
      x2={540 + 1380 * straightProgress}
      y2={562}
      stroke="#38bdf8"
      strokeWidth={4}
    />
    <text x={1220} y={485} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={30} fill="#38bdf8" opacity={straightProgress}>
      STRAIGHT · NO TERMINAL
    </text>
  </g>
);

/** Infinite ribbed jet bridge with repeating GATE B-12 overhead signs */
export const InfiniteJetBridge: React.FC<{
  f: number;
  signsCount?: number;
  children?: React.ReactNode;
}> = ({ f, signsCount = 4, children }) => {
  const mistShift = Math.sin(f / 22) * 18;
  return (
    <g>
      <rect width={1920} height={1080} fill="#04080f" />
      {/* Accordion ribs receding into perspective */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
        const sc = Math.pow(0.84, i);
        const w = 1720 * sc;
        const h = 980 * sc;
        const x = 960 - w / 2;
        const y = 540 - h / 2;
        return (
          <g key={i} opacity={Math.max(0.08, 1 - i * 0.1)}>
            <rect x={x} y={y} width={w} height={h} rx={16 * sc} fill="none" stroke="#1e314a" strokeWidth={16 * sc} />
            <rect x={x} y={y} width={w} height={h} rx={16 * sc} fill="none" stroke={O} strokeWidth={4 * sc} />
          </g>
        );
      })}
      {/* Repeating GATE B-12 signs at 20ft intervals */}
      {Array.from({ length: signsCount }).map((_, i) => {
        const sc = Math.pow(0.66, i) * 0.85;
        const y = 180 + (1 - Math.pow(0.66, i)) * 280;
        return (
          <g key={i} opacity={Math.max(0.25, 1 - i * 0.2)}>
            <GateB12Sign f={f + i * 7} x={960} y={y} scale={sc} />
          </g>
        );
      })}
      {children}
      {/* Thick black mist swallowing the far end */}
      <ellipse cx={960 + mistShift} cy={560} rx={360} ry={240} fill="#0b1524" opacity={0.62} />
    </g>
  );
};

/** Cracked smartphone on galley linoleum with airline app + pulsing FLIGHT IN PROGRESS */
export const CrackedSmartphoneUI: React.FC<{ f: number; pulseBanner?: boolean }> = ({ f, pulseBanner = false }) => {
  const bannerScale = pulseBanner ? 1 + Math.sin(f / 4) * 0.03 : 1;
  return (
    <g>
      {/* Dark gray galley linoleum */}
      <rect width={1920} height={1080} fill="#141c29" />
      <line x1={0} y1={340} x2={1920} y2={340} stroke="#0c121c" strokeWidth={4} />
      <line x1={0} y1={740} x2={1920} y2={740} stroke="#0c121c" strokeWidth={4} />

      {/* Phone body */}
      <rect x={685} y={120} width={550} height={840} rx={48} fill="#1b2433" stroke={O} strokeWidth={8} />
      <rect x={715} y={155} width={490} height={770} rx={34} fill="#0a1220" stroke="#2c3e59" strokeWidth={4} />

      {/* Airline App header */}
      <rect x={715} y={155} width={490} height={120} rx={28} fill="#11223b" />
      <text x={960} y={228} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={32} fill="#e2e8f0" letterSpacing="0.06em">
        AIRLINE TRACKER
      </text>
      <text x={960} y={365} textAnchor="middle" fontFamily={sans} fontWeight={700} fontSize={28} fill="#94a3b8">
        PASSENGER: SEAT 17C
      </text>
      <text x={960} y={420} textAnchor="middle" fontFamily={sans} fontWeight={700} fontSize={26} fill="#64748b">
        GATE B-12 · CONNECTION
      </text>

      {/* Bright green FLIGHT IN PROGRESS pill */}
      <g transform={`translate(960 565) scale(${bannerScale})`}>
        <rect x={-205} y={-52} width={410} height={104} rx={52} fill="#16a34a" stroke="#4ade80" strokeWidth={4} />
        <text x={0} y={12} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={32} fill="#ffffff" letterSpacing="0.04em">
          FLIGHT IN PROGRESS
        </text>
      </g>

      {/* Spiderweb glass cracks across screen */}
      <g stroke="rgba(226, 232, 240, 0.55)" strokeWidth={3.5} fill="none" strokeLinecap="round">
        <path d="M 1090 290 L 950 420 L 820 510 L 720 620" />
        <path d="M 1090 290 L 1190 430 L 1140 610" />
        <path d="M 1090 290 L 990 210 L 860 160" />
        <path d="M 950 420 L 1060 560 L 1180 790" />
        <path d="M 950 420 L 790 380 L 720 340" />
        <path d="M 1020 350 Q 1080 390 1120 330" />
        <path d="M 880 465 Q 940 520 1000 490" />
      </g>
    </g>
  );
};
