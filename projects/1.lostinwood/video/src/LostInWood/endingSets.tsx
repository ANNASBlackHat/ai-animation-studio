import React from "react";
import { HIKER } from "./cast";
import { SearcherNoFace } from "./forestSets";
import { Guy } from "./guy";
import { O, sign } from "./kit";

/** Shot 234, 242-244, 273: Five-bar wooden gate with diagonal brace */
export const FiveBarGate: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* Gate posts */}
    <rect x={-190} y={-220} width={34} height={220} fill="#4a3724" stroke={O} strokeWidth={5} />
    <rect x={156} y={-220} width={34} height={220} fill="#4a3724" stroke={O} strokeWidth={5} />
    {/* 4 horizontal bars */}
    {[-195, -145, -95, -45].map((by, i) => (
      <rect key={i} x={-160} y={by} width={320} height={18} fill="#6b5138" stroke={O} strokeWidth={4} />
    ))}
    {/* Diagonal brace (the 5th bar) */}
    <line x1={-155} y1={-35} x2={155} y2={-195} stroke="#7c5e42" strokeWidth={18} strokeLinecap="round" />
    <line x1={-155} y1={-35} x2={155} y2={-195} stroke={O} strokeWidth={4} strokeLinecap="round" />
  </g>
);

/** Shots 247-248: Generic sheriff's truck with plain "SHERIFF" text */
export const SheriffTruck: React.FC<{ x: number; y: number; s?: number; windowDownK?: number }> = ({ x, y, s = 1, windowDownK = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={70} rx={360} ry={34} fill="rgba(0,0,0,0.45)" />
    {/* Truck body */}
    <path d="M -340 48 L -330 -30 L -190 -45 L -120 -145 L 150 -145 L 220 -45 L 335 -35 L 340 48 Z" fill="#2c3e50" stroke={O} strokeWidth={7} strokeLinejoin="round" />
    {/* Cab stripe + plain SHERIFF text */}
    <rect x={-150} y={-26} width={320} height={46} fill="#e2e8f0" stroke={O} strokeWidth={4} />
    <text x={10} y={8} textAnchor="middle" fontFamily={sign} fontSize={30} fontWeight={700} fill="#1e293b">
      SHERIFF
    </text>
    {/* Driver window (slides down with windowDownK) */}
    <rect x={-100} y={-130} width={150} height={82} fill="#0c1118" stroke={O} strokeWidth={5} />
    <rect x={-100} y={-130 + windowDownK * 78} width={150} height={82 * (1 - windowDownK)} fill="#475569" opacity={0.55} />
    {/* Headlights */}
    <circle cx={332} cy={-8} r={16} fill="#ffffff" stroke={O} strokeWidth={4} />
    <polygon points="348,-8 1280,-190 1280,170" fill="#ffffff" opacity={0.32} />
    {/* Wheels */}
    <circle cx={-190} cy={52} r={54} fill="#141619" stroke={O} strokeWidth={7} />
    <circle cx={-190} cy={52} r={24} fill="#64748b" />
    <circle cx={210} cy={52} r={54} fill="#141619" stroke={O} strokeWidth={7} />
    <circle cx={210} cy={52} r={24} fill="#64748b" />
  </g>
);

/** Shots 249, 252: Backlit faceless deputy silhouette in flat-brim campaign hat at normal height */
export const DeputySilhouette: React.FC<{ x: number; y: number; s?: number; tiltDeg?: number }> = ({ x, y, s = 1, tiltDeg = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* Shoulders */}
    <path d="M -110 120 L -85 -40 C -85 -70, 85 -70, 85 -40 L 110 120 Z" fill="#07090d" stroke="#94a3b8" strokeWidth={3} />
    {/* Head + flat-brim hat (normal height, rhymes with 9ft hat) */}
    <g transform={`translate(0 -95) rotate(${tiltDeg})`}>
      <circle cx={0} cy={0} r={56} fill="#07090d" stroke="#94a3b8" strokeWidth={3} />
      <ellipse cx={0} cy={-38} rx={104} ry={16} fill="#07090d" stroke="#cbd5e1" strokeWidth={3} />
      <path d="M -52 -42 L -38 -106 Q 0 -116, 38 -106 L 52 -42 Z" fill="#07090d" stroke="#cbd5e1" strokeWidth={3} />
    </g>
  </g>
);

/** Shot 258: 7 searchers raising one finger to their lips in 4 frames */
export const SearcherFingerToLips: React.FC<{ x: number; y: number; s?: number; liftK: number }> = ({ x, y, s = 1, liftK }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <SearcherNoFace x={0} y={0} s={1} />
    {/* Single hand + finger rising in front */}
    <g transform={`translate(0 ${-130 - liftK * 95})`}>
      <rect x={-7} y={-28} width={14} height={38} rx={7} fill="#d4a684" stroke={O} strokeWidth={3.5} />
      <circle cx={0} cy={12} r={13} fill="#d4a684" stroke={O} strokeWidth={3.5} />
    </g>
  </g>
);

/** Shot 271: Truck passenger window POV with trees streaking past & hiker's ghosted reflection */
export const TruckWindowPOV: React.FC<{ f: number }> = ({ f }) => {
  const shift = (f * 36) % 480;
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#0c121a" />
      {/* Passing trees outside */}
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={1920 - ((i * 480 + shift) % 2200)} y={0} width={54} height={1080} fill="#141a16" opacity={0.75} />
      ))}
      {/* Ghosted hiker reflection in glass */}
      <g opacity={0.28}>
        <Guy {...HIKER} id="h-refl" f={0} x={1080} y={960} s={1.25} eyes="dot" brows="worried" mouth="flat" bob={0} shadow={false} />
      </g>
      {/* Window frame & warm dash glow */}
      <path d="M 0 0 H 1920 V 1080 H 0 Z M 220 140 V 880 H 1700 V 140 Z" fill="#090c10" fillRule="evenodd" />
      <ellipse cx={420} cy={940} rx={220} ry={70} fill="#f59e0b" opacity={0.22} />
    </g>
  );
};
