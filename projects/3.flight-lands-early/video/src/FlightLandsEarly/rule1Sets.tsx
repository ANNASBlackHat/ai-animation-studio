import React from "react";
import { interpolate } from "remotion";
import { clamp, hand, O, sans, sign } from "./kit";

/** Clean vector Seatback Flight-Tracker UI (reused in Shots 50-54) */
export const SeatbackTrackerUI: React.FC<{ f: number; flashDist?: boolean; blinkAlt?: boolean }> = ({
  f,
  flashDist = false,
  blinkAlt = true,
}) => {
  const distOp = flashDist ? (Math.floor(f / 5) % 2 === 0 ? 1 : 0.45) : 1;
  const altOp = blinkAlt ? (Math.floor(f / 10) % 2 === 0 ? 1 : 0.25) : 1;
  return (
    <g>
      <rect width={1920} height={1080} fill="#0c1524" />
      {/* Seatback monitor bezel */}
      <rect x={210} y={90} width={1500} height={900} rx={36} fill="#0b121e" stroke={O} strokeWidth={8} />
      <rect x={255} y={135} width={1410} height={810} rx={18} fill="#07111f" stroke="#243c5e" strokeWidth={4} />

      {/* Top status bar */}
      <rect x={255} y={135} width={1410} height={96} rx={12} fill="#0d1e34" />
      <text x={305} y={196} fontFamily={sans} fontWeight={700} fontSize={32} fill="#94a3b8" letterSpacing="0.06em">
        FLIGHT TRACKER · 02:14 AM
      </text>
      <rect x={1150} y={154} width={480} height={58} rx={10} fill="#0a2842" stroke="#38bdf8" strokeWidth={3} opacity={distOp} />
      <text x={1390} y={193} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={30} fill="#38bdf8" opacity={distOp}>
        0 MI TO DESTINATION
      </text>

      {/* Route arc + tiny white plane parked dead on terminal line */}
      <path d="M 400 460 Q 930 270 1440 430" fill="none" stroke="#38bdf8" strokeWidth={5} strokeDasharray="16 14" opacity={0.7} />
      <circle cx={400} cy={460} r={10} fill="#64748b" />
      <line x1={1440} y1={320} x2={1440} y2={520} stroke="#38bdf8" strokeWidth={5} />
      <text x={1440} y={300} textAnchor="middle" fontFamily={sans} fontWeight={700} fontSize={24} fill="#7dd3fc">
        TERMINAL
      </text>
      {/* Tiny white plane icon parked dead on terminal line */}
      <g transform="translate(1440 430)">
        <path d="M -26 0 L 24 0 M -4 -22 L 10 0 L -4 22 M -20 -10 L -12 0 L -20 10" stroke="#f8fafc" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>

      {/* Telemetry bar 1 inch lower */}
      <rect x={320} y={565} width={1280} height={145} rx={14} fill="#0a182b" stroke="#1f3654" strokeWidth={3} />
      <text x={365} y={625} fontFamily={sans} fontWeight={700} fontSize={30} fill="#64748b" letterSpacing="0.08em">
        ALTITUDE:
      </text>
      <text x={365} y={685} fontFamily={sans} fontWeight={800} fontSize={54} fill="#38bdf8" opacity={altOp} letterSpacing="0.16em">
        ---
      </text>

      {/* Split UI panels at bottom */}
      <rect x={320} y={740} width={620} height={155} rx={14} fill="#0a182b" stroke="#1f3654" strokeWidth={3} />
      <text x={360} y={798} fontFamily={sans} fontWeight={700} fontSize={28} fill="#64748b">
        RUNWAY MAP
      </text>
      <text x={360} y={860} fontFamily={sans} fontWeight={800} fontSize={44} fill="#e2e8f0">
        N/A
      </text>

      <rect x={980} y={740} width={620} height={155} rx={14} fill="#0a182b" stroke="#1f3654" strokeWidth={3} />
      <text x={1020} y={798} fontFamily={sans} fontWeight={700} fontSize={28} fill="#64748b">
        WEATHER
      </text>
      <text x={1020} y={860} fontFamily={sans} fontWeight={800} fontSize={44} fill="#e2e8f0" letterSpacing="0.14em">
        ---
      </text>
    </g>
  );
};

/** Top-down aircraft cabin seat-map UI (reusable across Rules 1, 2, 3, 4 as activeDots drops 5 -> 4 -> 3 -> 1) */
export const CabinSeatMapUI: React.FC<{ activeDots: number; f: number }> = ({ activeDots, f }) => {
  const pulse = 0.8 + Math.sin(f / 6) * 0.2;
  const rearCoords = [
    { x: 1120, y: 495 }, // 17C
    { x: 1150, y: 585 }, // 18A
    { x: 1210, y: 495 }, // 19D-A
    { x: 1245, y: 495 }, // 19D-B
    { x: 1300, y: 585 }, // 21B
  ];
  return (
    <g>
      <rect width={1920} height={1080} fill="#0c1524" />
      <rect x={210} y={90} width={1500} height={900} rx={36} fill="#0b121e" stroke={O} strokeWidth={8} />
      <rect x={255} y={135} width={1410} height={810} rx={18} fill="#07111f" stroke="#243c5e" strokeWidth={4} />

      <text x={320} y={215} fontFamily={sans} fontWeight={800} fontSize={36} fill="#7dd3fc" letterSpacing="0.06em">
        CABIN OCCUPANCY · ROWS 1–22
      </text>
      <text x={1590} y={215} textAnchor="end" fontFamily={sans} fontWeight={800} fontSize={40} fill="#f8fafc">
        ACTIVE: {activeDots}
      </text>

      {/* Top-down fuselage outline */}
      <path d="M 340 540 Q 340 410 520 410 H 1460 Q 1580 410 1580 540 Q 1580 670 1460 670 H 520 Q 340 670 340 540 Z" fill="#0d1a2e" stroke="#2f4d73" strokeWidth={5} />
      {/* Row 10 barricade line */}
      <line x1={1050} y1={415} x2={1050} y2={665} stroke="#f59e0b" strokeWidth={6} strokeDasharray="12 8" />
      <text x={1050} y={385} textAnchor="middle" fontFamily={sans} fontWeight={700} fontSize={24} fill="#f59e0b">
        ROW 10
      </text>

      {/* Rows 1-9 empty dark outlines */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((r) => (
        <g key={r} opacity={0.45}>
          <rect x={540 + r * 54} y={445} width={30} height={52} rx={6} fill="none" stroke="#334b6e" strokeWidth={3} />
          <rect x={540 + r * 54} y={580} width={30} height={52} rx={6} fill="none" stroke="#334b6e" strokeWidth={3} />
        </g>
      ))}

      {/* Active white passenger dots behind Row 10 */}
      {rearCoords.map((pt, i) => {
        const alive = i < activeDots;
        return (
          <circle
            key={i}
            cx={pt.x}
            cy={pt.y}
            r={16}
            fill={alive ? "#f8fafc" : "#1e293b"}
            stroke={alive ? "#38bdf8" : "#334155"}
            strokeWidth={4}
            opacity={alive ? pulse : 0.4}
          />
        );
      })}
    </g>
  );
};

/** Document Mode Laminated Safety Card (Front: BRACE / FASTEN SEATBELT) */
export const SafetyCardFront: React.FC<{ flipProgress?: number }> = ({ flipProgress = 0 }) => {
  const scaleX = Math.cos(flipProgress * Math.PI);
  return (
    <g transform={`translate(960 540) scale(${Math.max(0.02, Math.abs(scaleX))} 1) translate(-960 -540)`}>
      <rect width={1920} height={1080} fill="#e8e2d5" />
      <rect x={520} y={110} width={880} height={860} rx={26} fill="#fbf8f1" stroke={O} strokeWidth={7} />
      <rect x={520} y={110} width={880} height={115} rx={20} fill="#1d4ed8" stroke={O} strokeWidth={6} />
      <text x={960} y={182} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={44} fill="#ffffff" letterSpacing="0.06em">
        SAFETY INSTRUCTIONS
      </text>
      {/* Vector diagram boxes: BRACE & FASTEN SEATBELT */}
      <rect x={580} y={275} width={350} height={330} rx={14} fill="#f3efe6" stroke={O} strokeWidth={4} />
      <text x={755} y={335} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={32} fill="#1e293b">
        BRACE
      </text>
      <circle cx={755} cy={430} r={34} fill="#1e293b" />
      <path d="M 700 540 Q 755 460 820 510" fill="none" stroke="#1e293b" strokeWidth={18} strokeLinecap="round" />

      <rect x={990} y={275} width={350} height={330} rx={14} fill="#f3efe6" stroke={O} strokeWidth={4} />
      <text x={1165} y={335} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={28} fill="#1e293b">
        FASTEN SEATBELT
      </text>
      <rect x={1055} y={450} width={220} height={46} rx={8} fill="#475569" stroke={O} strokeWidth={4} />
      <rect x={1135} y={438} width={60} height={70} rx={6} fill="#94a3b8" stroke={O} strokeWidth={4} />

      <text x={960} y={760} textAnchor="middle" fontFamily={sans} fontWeight={700} fontSize={34} fill="#334155">
        KEEP BELT FASTENED WHILE SEATED
      </text>
      <text x={960} y={880} textAnchor="middle" fontFamily={sans} fontWeight={600} fontSize={26} fill="#64748b">
        BOEING 737-800 · REV 04
      </text>
    </g>
  );
};

/** Document Mode Laminated Safety Card (Back: hurried blue ballpoint ink) */
export const SafetyCardBack: React.FC<{ inkProgress: number }> = ({ inkProgress }) => {
  const line1Op = interpolate(inkProgress, [0, 0.45], [0.15, 1], clamp);
  const line2Op = interpolate(inkProgress, [0.4, 0.9], [0, 1], clamp);
  return (
    <g>
      <rect width={1920} height={1080} fill="#e8e2d5" />
      <rect x={520} y={110} width={880} height={860} rx={26} fill="#fbf8f1" stroke={O} strokeWidth={7} />
      {/* Hurried blue ballpoint ink */}
      <g opacity={line1Op}>
        <text x={960} y={420} textAnchor="middle" fontFamily={hand} fontSize={98} fill="#1d4ed8">
          STAY BUCKLED.
        </text>
        <path d="M 650 448 Q 960 458 1270 444" fill="none" stroke="#1d4ed8" strokeWidth={7} strokeLinecap="round" />
      </g>
      <g opacity={line2Op}>
        <text x={960} y={625} textAnchor="middle" fontFamily={hand} fontSize={92} fill="#1d4ed8">
          IT&apos;S NOT A GATE.
        </text>
        <path d="M 640 652 Q 960 662 1280 648" fill="none" stroke="#1d4ed8" strokeWidth={6} strokeLinecap="round" />
        <path d="M 655 670 Q 960 678 1265 666" fill="none" stroke="#1d4ed8" strokeWidth={5} strokeLinecap="round" />
      </g>
    </g>
  );
};

/** 17C Connecting Boarding Pass prop */
export const BoardingPass17C: React.FC = () => (
  <g>
    <rect width={1920} height={1080} fill="#0c1524" />
    <rect x={440} y={290} width={1040} height={500} rx={22} fill="#f4f0e6" stroke={O} strokeWidth={7} />
    <rect x={440} y={290} width={1040} height={110} rx={16} fill="#1e3a5f" stroke={O} strokeWidth={6} />
    <text x={500} y={362} fontFamily={sans} fontWeight={800} fontSize={40} fill="#ffffff" letterSpacing="0.06em">
      BOARDING PASS · SEAT 17C
    </text>
    <text x={500} y={505} fontFamily={sans} fontWeight={700} fontSize={34} fill="#475569">
      STATUS:
    </text>
    <text x={500} y={595} fontFamily={sans} fontWeight={800} fontSize={68} fill="#0f172a">
      CONNECTING: 4:00 AM
    </text>
    <text x={500} y={710} fontFamily={sign} fontWeight={700} fontSize={36} fill="#64748b">
      GATE B-12 · PRIORITY
    </text>
  </g>
);
