import React from "react";
import { HIKER } from "./cast";
import { Guy } from "./guy";
import { hand, O, sign } from "./kit";

/** Phone-cone reveal: renders children inside a pure-black room lit only by a radial amber-white cone */
export const PhoneConeReveal: React.FC<{
  id: string;
  cx: number;
  cy: number;
  r: number;
  children: React.ReactNode;
}> = ({ id, cx, cy, r, children }) => (
  <g>
    <defs>
      <radialGradient id={`grad-${id}`} cx={cx} cy={cy} r={r} gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#fff" stopOpacity={1} />
        <stop offset="65%" stopColor="#fff" stopOpacity={0.85} />
        <stop offset="100%" stopColor="#000" stopOpacity={0} />
      </radialGradient>
      <mask id={`mask-${id}`}>
        <rect x={-200} y={-200} width={2320} height={1480} fill="#000" />
        <circle cx={cx} cy={cy} r={r} fill={`url(#grad-${id})`} />
      </mask>
    </defs>
    <rect x={-200} y={-200} width={2320} height={1480} fill="#020305" />
    <g mask={`url(#mask-${id})`}>
      {children}
      {/* Subtle warm phone tint inside the cone only */}
      <circle cx={cx} cy={cy} r={r} fill="#fbbf24" opacity={0.09} />
    </g>
  </g>
);

/** Shot 105: Chalk-scratch lamp icon crossed out */
export const CrossedLampIcon: React.FC<{ crossK: number }> = ({ crossK }) => (
  <g transform="translate(960 540)">
    <polygon points="-70,-90 70,-90 105,10 -105,10" fill="none" stroke="#f6f3ec" strokeWidth={8} strokeLinejoin="round" />
    <line x1={0} y1={10} x2={0} y2={115} stroke="#f6f3ec" strokeWidth={8} strokeLinecap="round" />
    <line x1={-55} y1={115} x2={55} y2={115} stroke="#f6f3ec" strokeWidth={8} strokeLinecap="round" />
    {crossK > 0 && (
      <g stroke="#ef4444" strokeWidth={12} strokeLinecap="round">
        <line x1={-130} y1={-120} x2={-130 + 260 * Math.min(1, crossK * 2)} y2={-120 + 250 * Math.min(1, crossK * 2)} />
        {crossK > 0.5 && (
          <line x1={130} y1={-120} x2={130 - 260 * ((crossK - 0.5) * 2)} y2={-120 + 250 * ((crossK - 0.5) * 2)} />
        )}
      </g>
    )}
  </g>
);

/** Shot 106-107 & 143: One-room tin-roof ranger station exterior */
export const StationExterior: React.FC<{ doorOpenK?: number }> = ({ doorOpenK = 0 }) => (
  <g>
    {/* Ridge ground */}
    <path d="M -100 840 Q 960 790, 2020 840 L 2020 1180 L -100 1180 Z" fill="#1b211b" stroke={O} strokeWidth={5} />
    {/* Station cabin */}
    <rect x={540} y={420} width={840} height={420} fill="#362c24" stroke={O} strokeWidth={7} />
    {/* Corrugated tin roof */}
    <polygon points="480,435 960,260 1440,435" fill="#475569" stroke={O} strokeWidth={7} strokeLinejoin="round" />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
      <line key={i} x1={560 + i * 130} y1={435} x2={960} y2={260} stroke="#334155" strokeWidth={3} opacity={0.55} />
    ))}
    {/* Dark window */}
    <rect x={1060} y={510} width={200} height={150} fill="#0a0d12" stroke={O} strokeWidth={6} />
    <line x1={1160} y1={510} x2={1160} y2={660} stroke={O} strokeWidth={4} />
    <line x1={1060} y1={585} x2={1260} y2={585} stroke={O} strokeWidth={4} />
    {/* Door */}
    <rect x={650} y={500} width={175} height={340} fill="#080a0e" stroke={O} strokeWidth={6} />
    <rect x={650 + doorOpenK * 12} y={500} width={175 * (1 - doorOpenK * 0.65)} height={340} fill="#4a3a2d" stroke={O} strokeWidth={6} />
    <circle cx={795 - doorOpenK * 90} cy={675} r={8} fill="#cbd5e1" stroke={O} strokeWidth={3} />
  </g>
);

/** Shot 125-137: Reusable Document-Mode Missing Person Flyer */
export const MissingFlyer: React.FC<{
  year: string;
  paperColor?: string;
  portraitSeed?: number;
  isHiker?: boolean;
  crooked?: boolean;
  underlineLastSeen?: boolean;
  dateText?: string;
  revealFace?: number;
}> = ({
  year,
  paperColor = "#f4efe4",
  portraitSeed = 0,
  isHiker = false,
  crooked = false,
  underlineLastSeen = false,
  dateText,
  revealFace = 1,
}) => {
  const hairColors = ["#3b2a20", "#8c6d46", "#1f1a17", "#6b4423"];
  const shirtColors = ["#3b526b", "#6b3b4a", "#4a5d4a", "#5c4d3c"];
  return (
    <g transform={`translate(960 540) rotate(${crooked ? 4 : 0})`}>
      <rect x={-280} y={-380} width={560} height={760} rx={6} fill={paperColor} stroke={O} strokeWidth={6} />
      {/* Red pin */}
      <circle cx={0} cy={-345} r={14} fill="#dc2626" stroke={O} strokeWidth={4} />
      {/* Header */}
      <rect x={-240} y={-315} width={480} height={68} fill="#991b1b" />
      <text x={0} y={-268} textAnchor="middle" fontFamily={sign} fontSize={40} fontWeight={700} fill="#f8fafc">
        MISSING PERSON
      </text>
      {/* Portrait box */}
      <rect x={-165} y={-215} width={330} height={310} fill="#cbd5e1" stroke={O} strokeWidth={5} />
      <g opacity={revealFace}>
        <svg x={-165} y={-215} width={330} height={310} viewBox="0 0 330 310">
          <Guy
            {...HIKER}
            id={`fl-${year}-${portraitSeed}`}
            f={0}
            x={165}
            y={380}
            s={1.08}
            hairColor={isHiker ? HIKER.hairColor : hairColors[portraitSeed % 4]}
            color={isHiker ? HIKER.color : shirtColors[portraitSeed % 4]}
            eyes={portraitSeed % 2 === 1 && !isHiker ? "glasses" : "dot"}
            mouth={isHiker ? "smile" : "flat"}
            bob={0}
            shadow={false}
          />
        </svg>
      </g>
      {/* Year & Date */}
      <text x={0} y={160} textAnchor="middle" fontFamily={sign} fontSize={48} fontWeight={700} fill={O}>
        {dateText ?? year}
      </text>
      {/* Last seen line */}
      <text x={0} y={245} textAnchor="middle" fontFamily={sign} fontSize={32} fontWeight={700} fill="#1e293b">
        LAST SEEN: MARKER 9
      </text>
      {underlineLastSeen && <line x1={-195} y1={260} x2={195} y2={260} stroke="#ea580c" strokeWidth={6} strokeLinecap="round" />}
    </g>
  );
};

/** Shot 135: Phone gallery UI showing "Shared with: 0" */
export const PhoneGalleryUI: React.FC = () => (
  <g transform="translate(960 540)">
    <rect x={-210} y={-380} width={420} height={760} rx={36} fill="#11161d" stroke={O} strokeWidth={8} />
    <rect x={-185} y={-320} width={370} height={560} rx={12} fill="#cbd5e1" />
    <svg x={-185} y={-320} width={370} height={560} viewBox="0 0 370 560">
      <rect x={0} y={0} width={370} height={560} fill="#b8c9d9" />
      <Guy {...HIKER} id="gal-h" f={0} x={185} y={540} s={1.45} mouth="smile" bob={0} shadow={false} />
    </svg>
    <rect x={-185} y={260} width={370} height={76} rx={10} fill="#1e293b" />
    <text x={0} y={308} textAnchor="middle" fontFamily={sign} fontSize={28} fontWeight={700} fill="#f8fafc">
      SHARED WITH: 0
    </text>
  </g>
);

/** Shot 138-142: Open station logbook with torn page stub + carved handwriting */
export const TornLogbook: React.FC<{ carvedChars: number; underlineK: number }> = ({ carvedChars, underlineK }) => {
  const msg = "It only follows the ones who answer.";
  const shown = msg.slice(0, carvedChars);
  return (
    <g transform="translate(960 540)">
      {/* Book cover */}
      <rect x={-560} y={-360} width={1120} height={720} rx={12} fill="#3f2e22" stroke={O} strokeWidth={8} />
      {/* Left torn stub */}
      <path d="M -530 -330 L -15 -330 L -15 330 L -530 330 Z" fill="#efe6d5" stroke="#c8bda8" strokeWidth={3} />
      <path d="M -490 -330 L -465 -140 L -485 20 L -460 190 L -485 330 L -530 330 L -530 -330 Z" fill="#e5dac5" stroke="#a8987e" strokeWidth={3} />
      {/* Right page */}
      <rect x={15} y={-330} width={515} height={660} fill="#f7f2e7" stroke="#c8bda8" strokeWidth={3} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line key={i} x1={45} y1={-210 + i * 95} x2={495} y2={-210 + i * 95} stroke="#d6dce5" strokeWidth={2.5} />
      ))}
      {/* Deeply pressed/carved handwriting */}
      <text x={55} y={-125} fontFamily={hand} fontSize={44} fill="#1c1917">
        {shown.slice(0, 15)}
      </text>
      <text x={55} y={-30} fontFamily={hand} fontSize={44} fill="#1c1917">
        {shown.slice(16)}
      </text>
      {underlineK > 0 && (
        <line x1={55} y1={-14} x2={55 + 390 * underlineK} y2={-14} stroke="#ea580c" strokeWidth={6} strokeLinecap="round" />
      )}
    </g>
  );
};
