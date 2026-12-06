import React from "react";
import { HIKER } from "./cast";
import { Guy } from "./guy";
import { O, rnd, sign } from "./kit";

/** Dusk-to-night forest backdrop with distant pines, mid-ground trunks, and drifting fog */
export const ForestBackdrop: React.FC<{
  f: number;
  seed?: string;
  fogLevel?: number;
  darkness?: number;
  panX?: number;
}> = ({ f, seed = "f1", fogLevel = 1, darkness = 0, panX = 0 }) => {
  const bgTrees: React.ReactNode[] = [];
  for (let i = 0; i < 20; i++) {
    const x = -140 + i * 115 + rnd(`${seed}bx${i}`) * 40;
    const h = 420 + rnd(`${seed}bh${i}`) * 260;
    const w = 70 + rnd(`${seed}bw${i}`) * 50;
    bgTrees.push(
      <g key={`bg-${i}`}>
        <rect x={x - 10} y={840 - h * 0.3} width={20} height={h * 0.3 + 40} fill="#161f29" />
        <polygon points={`${x},${840 - h} ${x - w},${840 - h * 0.25} ${x + w},${840 - h * 0.25}`} fill="#1a2633" stroke={O} strokeWidth={3} strokeLinejoin="round" />
        <polygon points={`${x},${840 - h * 0.8} ${x - w * 1.15},${840 - h * 0.1} ${x + w * 1.15},${840 - h * 0.1}`} fill="#16212c" stroke={O} strokeWidth={3} strokeLinejoin="round" />
      </g>
    );
  }

  const fgTrunks: React.ReactNode[] = [];
  const trunkXs = [130, 390, 720, 1140, 1460, 1770];
  trunkXs.forEach((tx, i) => {
    const tw = 46 + rnd(`${seed}tw${i}`) * 28;
    const col = i % 2 === 0 ? "#24201d" : "#2d2722";
    fgTrunks.push(
      <g key={`tr-${i}`}>
        <path d={`M ${tx - tw / 2} 920 L ${tx - tw * 0.36} -20 L ${tx + tw * 0.36} -20 L ${tx + tw / 2} 920 Z`} fill={col} stroke={O} strokeWidth={5} />
        <path d={`M ${tx - tw * 0.15} 220 L ${tx - tw * 0.15} 680`} stroke="rgba(0,0,0,0.28)" strokeWidth={4} strokeLinecap="round" />
      </g>
    );
  });

  const fogShift1 = Math.sin(f / 36) * 42;
  const fogShift2 = Math.cos(f / 48) * 52;

  return (
    <g>
      <defs>
        <linearGradient id={`${seed}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#141c28" />
          <stop offset="55%" stopColor="#263344" />
          <stop offset="100%" stopColor="#354454" />
        </linearGradient>
      </defs>
      <rect x={-200} y={-100} width={2320} height={1280} fill={`url(#${seed}-sky)`} />
      <circle cx={1540} cy={190} r={46} fill="#e8e2cf" opacity={0.18} />
      <g transform={`translate(${panX * 0.35} 0)`}>{bgTrees}</g>
      <path d="M -200 810 Q 500 785, 1020 810 T 2220 800 L 2220 1180 L -200 1180 Z" fill="#1e241e" stroke={O} strokeWidth={5} />
      <path d="M 760 1100 Q 860 930, 930 810 L 1030 810 Q 1080 930, 1220 1100 Z" fill="#3b332b" stroke={O} strokeWidth={4} />
      <g transform={`translate(${panX * 0.7} 0)`}>{fgTrunks}</g>
      {fogLevel > 0 && (
        <g opacity={Math.min(0.85, 0.38 * fogLevel)}>
          <ellipse cx={450 + fogShift1} cy={790} rx={520} ry={75} fill="#b7c6d4" />
          <ellipse cx={1360 + fogShift2} cy={820} rx={580} ry={85} fill="#a8b9c9" />
          <ellipse cx={960 - fogShift1 * 0.7} cy={890} rx={780} ry={65} fill="#c4d1dd" opacity={0.6} />
        </g>
      )}
      {darkness > 0 && <rect x={-200} y={-100} width={2320} height={1280} fill="#070a0f" opacity={darkness} />}
    </g>
  );
};

/** Fast-moving foreground silhouette trunks for parallax depth */
export const ParallaxTrunks: React.FC<{ offsetX: number; opacity?: number }> = ({ offsetX, opacity = 0.85 }) => (
  <g transform={`translate(${offsetX} 0)`} opacity={opacity}>
    {[-120, 560, 1340, 2060].map((x, i) => (
      <path key={i} d={`M ${x - 48} 1180 L ${x - 32} -80 L ${x + 32} -80 L ${x + 48} 1180 Z`} fill="#0e1116" stroke={O} strokeWidth={5} />
    ))}
  </g>
);

/** Wooden trail marker post ("TRAIL MARKER 9") */
export const Marker9Post: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={42} ry={10} fill="rgba(0,0,0,0.35)" />
    <rect x={-16} y={-230} width={32} height={230} rx={4} fill="#5c4633" stroke={O} strokeWidth={5} />
    <rect x={-88} y={-215} width={176} height={72} rx={6} fill="#d9c69e" stroke={O} strokeWidth={5} />
    <text x={0} y={-183} textAnchor="middle" fontFamily={sign} fontSize={21} fontWeight={700} fill={O}>
      TRAIL MARKER
    </text>
    <text x={0} y={-155} textAnchor="middle" fontFamily={sign} fontSize={32} fontWeight={700} fill="#8a2c24">
      9
    </text>
  </g>
);

/** Synchronized flashlight cone + bright lens */
export const FlashlightBeam: React.FC<{ x: number; y: number; angleDeg: number; len?: number; spread?: number; opacity?: number }> = ({ x, y, angleDeg, len = 420, spread = 110, opacity = 0.28 }) => (
  <g transform={`translate(${x} ${y}) rotate(${angleDeg})`}>
    <polygon points={`0,0 ${len},${-spread} ${len},${spread}`} fill="#fff2c2" opacity={opacity} />
    <circle cx={0} cy={0} r={9} fill="#fff8dc" stroke={O} strokeWidth={2.5} />
  </g>
);

/** Small handheld phone prop */
export const PhoneProp: React.FC<{ x?: number; y?: number; s?: number }> = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-26} y={-46} width={52} height={92} rx={8} fill="#1c1f24" stroke={O} strokeWidth={4} />
    <rect x={-20} y={-38} width={40} height={74} rx={4} fill="#263547" />
    <rect x={-12} y={-22} width={24} height={12} rx={2} fill="none" stroke="#e0e6ed" strokeWidth={2} />
    <rect x={-10} y={-20} width={5} height={8} fill="#d9453b" />
    <text x={0} y={6} textAnchor="middle" fontFamily={sign} fontSize={16} fontWeight={700} fill="#ff7369">
      11%
    </text>
    <text x={0} y={24} textAnchor="middle" fontFamily={sign} fontSize={9} fontWeight={700} fill="#cbd5e1">
      NO SIGNAL
    </text>
  </g>
);

/** Full-frame POV phone close-up with blinking battery and signal bars */
export const PhonePOV: React.FC<{ f: number; x: number; y: number; s?: number }> = ({ f, x, y, s = 1 }) => {
  const blink = Math.floor(f / 8) % 2 === 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={240} ry={340} fill="#3a638c" opacity={0.22} />
      <rect x={-145} y={-265} width={290} height={530} rx={36} fill="#15181d" stroke={O} strokeWidth={8} />
      <rect x={-125} y={-235} width={250} height={470} rx={18} fill="#1f2c3d" stroke="#0c1118" strokeWidth={4} />
      {/* Clock */}
      <text x={0} y={-135} textAnchor="middle" fontFamily={sign} fontSize={54} fontWeight={700} fill="#eef2f6">
        6:12
      </text>
      <text x={0} y={-95} textAnchor="middle" fontFamily={sign} fontSize={22} fontWeight={700} fill="#94a3b8">
        OCTOBER EVENING
      </text>
      {/* Blinking low battery */}
      <rect x={-52} y={-40} width={96} height={44} rx={8} fill="none" stroke="#e2e8f0" strokeWidth={5} />
      <rect x={44} y={-26} width={10} height={16} rx={2} fill="#e2e8f0" />
      <rect x={-44} y={-32} width={18} height={28} rx={3} fill="#e0483e" opacity={blink ? 1 : 0.35} />
      <text x={0} y={54} textAnchor="middle" fontFamily={sign} fontSize={44} fontWeight={700} fill="#ff6b61">
        11%
      </text>
      {/* No signal bars */}
      <g transform="translate(-44 105)">
        {[12, 22, 32, 42].map((h, i) => (
          <rect key={i} x={i * 24} y={42 - h} width={14} height={h} rx={2} fill="#475569" opacity={0.45} />
        ))}
      </g>
      <text x={0} y={185} textAnchor="middle" fontFamily={sign} fontSize={26} fontWeight={700} fill="#cbd5e1">
        NO SIGNAL
      </text>
    </g>
  );
};

/** Expanding concentric sound wave arcs */
export const SoundRipple: React.FC<{ f: number; x: number; y: number; dir?: 1 | -1; color?: string }> = ({ f, x, y, dir = 1, color = "#f4efe4" }) => {
  const phase = (f % 24) / 24;
  return (
    <g transform={`translate(${x} ${y}) scale(${dir} 1)`} fill="none" stroke={color} strokeLinecap="round">
      {[0, 0.33, 0.66].map((offset, i) => {
        const p = (phase + offset) % 1;
        const r = 24 + p * 95;
        return <path key={i} d={`M ${r * 0.4} ${-r * 0.7} A ${r} ${r} 0 0 1 ${r * 0.4} ${r * 0.7}`} strokeWidth={5} opacity={1 - p} />;
      })}
    </g>
  );
};

/** Shot 6 [B]: Close-up of boots backing away + snapping twig */
export const BootsTwigInsert: React.FC<{ stepK: number; snap: boolean }> = ({ stepK, snap }) => (
  <g>
    <rect x={-100} y={-100} width={2120} height={1280} fill="#1b211b" />
    {/* Dirt path texture */}
    <ellipse cx={960} cy={780} rx={720} ry={220} fill="#2d2620" stroke={O} strokeWidth={5} />
    {/* Snapped twig */}
    <g transform="translate(1050 790)">
      {snap ? (
        <>
          <path d="M -90 10 L -6 -16" stroke="#5c432d" strokeWidth={14} strokeLinecap="round" />
          <path d="M 6 -16 L 95 14" stroke="#5c432d" strokeWidth={14} strokeLinecap="round" />
          <path d="M -18 -38 L -28 -58 M 0 -42 L 0 -66 M 18 -38 L 28 -58" stroke="#f4efe4" strokeWidth={4} strokeLinecap="round" />
        </>
      ) : (
        <path d="M -90 6 L 90 4" stroke="#5c432d" strokeWidth={14} strokeLinecap="round" />
      )}
    </g>
    {/* Left & right hiking boots stepping back */}
    <g transform={`translate(${740 - stepK * 75} ${690 - stepK * 20})`}>
      <rect x={-60} y={-220} width={52} height={220} fill="#20252a" stroke={O} strokeWidth={5} />
      <path d="M -68 -10 L 68 -10 C 86 -10, 96 18, 86 42 L -74 42 Z" fill="#4f3928" stroke={O} strokeWidth={5} strokeLinejoin="round" />
    </g>
    <g transform={`translate(${1130 - stepK * 140} ${740 + stepK * 24})`}>
      <rect x={-52} y={-220} width={52} height={220} fill="#20252a" stroke={O} strokeWidth={5} />
      <path d="M -60 -10 L 76 -10 C 94 -10, 104 18, 94 42 L -66 42 Z" fill="#4f3928" stroke={O} strokeWidth={5} strokeLinejoin="round" />
    </g>
  </g>
);

/** Shot 10 [B]: Trail fork — main path right, dark narrow shortcut left */
export const TrailFork: React.FC = () => (
  <g>
    {/* Main trail (right) */}
    <path d="M 760 1120 Q 940 930, 1240 810 L 1380 810 Q 1160 940, 1180 1120 Z" fill="#3b332b" stroke={O} strokeWidth={4} />
    {/* Dark narrow shortcut (left) */}
    <path d="M 780 1120 Q 720 930, 560 810 L 640 810 Q 820 930, 920 1120 Z" fill="#25201b" stroke={O} strokeWidth={4} />
  </g>
);

/** Shot 27 [B]: Driver's license insert with portrait + first/last name */
export const DriverLicense: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-320} y={-200} width={640} height={400} rx={24} fill="#e8e2d4" stroke={O} strokeWidth={8} />
    <rect x={-320} y={-200} width={640} height={68} rx={20} fill="#28466b" stroke={O} strokeWidth={6} />
    <text x={0} y={-155} textAnchor="middle" fontFamily={sign} fontSize={30} fontWeight={700} fill="#f4efe4">
      DRIVER LICENSE
    </text>
    {/* Portrait frame */}
    <rect x={-280} y={-105} width={185} height={225} rx={10} fill="#cbd5e1" stroke={O} strokeWidth={5} />
    <svg x={-280} y={-105} width={185} height={225} viewBox="0 0 185 225">
      <Guy {...HIKER} id="dl-pic" f={0} x={92} y={285} s={0.78} eyes="dot" brows="flat" mouth="smile" bob={0} shadow={false} />
    </svg>
    {/* License details */}
    <text x={-60} y={-68} fontFamily={sign} fontSize={20} fontWeight={700} fill="#64748b">
      NAME
    </text>
    <text x={-60} y={-28} fontFamily={sign} fontSize={36} fontWeight={700} fill={O}>
      FIRST  LAST
    </text>
    <text x={-60} y={24} fontFamily={sign} fontSize={20} fontWeight={700} fill="#64748b">
      CLASS C   •   EXP 10/28
    </text>
    {/* Fake barcode */}
    <g transform="translate(-60 72)">
      {[0, 12, 20, 34, 42, 56, 68, 76, 90, 102, 114, 124, 138, 150, 162, 174].map((bx, i) => (
        <rect key={i} x={bx} y={0} width={i % 3 === 0 ? 7 : 4} height={44} fill={O} />
      ))}
    </g>
  </g>
);

/** Shot 32 [B]: Empty car alone in dark trailhead gravel lot */
export const TrailheadCar: React.FC = () => (
  <g>
    {/* Gravel lot */}
    <rect x={-100} y={760} width={2120} height={420} fill="#22262b" stroke={O} strokeWidth={5} />
    {/* Empty parking lines */}
    <path d="M 320 840 L 480 1060 M 1560 840 L 1400 1060" stroke="#475569" strokeWidth={6} strokeDasharray="18 14" opacity={0.45} />
    {/* Lone car */}
    <g transform="translate(960 845)">
      <ellipse cx={0} cy={55} rx={270} ry={28} fill="rgba(0,0,0,0.45)" />
      {/* Car body */}
      <path d="M -250 38 L -240 -22 L -135 -42 L -75 -112 L 105 -112 L 175 -42 L 245 -20 L 250 38 Z" fill="#3a4a5e" stroke={O} strokeWidth={6} strokeLinejoin="round" />
      {/* Empty windows + visible empty dashboard */}
      <path d="M -115 -42 L -68 -98 L 15 -98 L 15 -42 Z" fill="#18222e" stroke={O} strokeWidth={4} />
      <path d="M 32 -42 L 32 -98 L 96 -98 L 155 -42 Z" fill="#18222e" stroke={O} strokeWidth={4} />
      {/* Empty steering wheel */}
      <circle cx={68} cy={-48} r={14} fill="none" stroke="#475569" strokeWidth={4} />
      {/* Wheels */}
      <circle cx={-145} cy={38} r={42} fill="#141619" stroke={O} strokeWidth={6} />
      <circle cx={-145} cy={38} r={18} fill="#64748b" />
      <circle cx={150} cy={38} r={42} fill="#141619" stroke={O} strokeWidth={6} />
      <circle cx={150} cy={38} r={18} fill="#64748b" />
    </g>
  </g>
);

/** Shot 21 [C]: Side-profile hiker lifting head toward voice on the right */
export const HikerProfile: React.FC<{ x: number; y: number; s?: number; liftDeg?: number }> = ({ x, y, s = 1, liftDeg = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* Body */}
    <path d="M -45 0 C -50 -90, -35 -160, 0 -175 C 35 -160, 50 -90, 45 0 Z" fill={HIKER.color} stroke={O} strokeWidth={5} />
    {/* Head lifting */}
    <g transform={`translate(4 -175) rotate(${-liftDeg})`}>
      <circle cx={0} cy={-66} r={64} fill={HIKER.skin} stroke={O} strokeWidth={5} />
      {/* Nose */}
      <path d="M 58 -68 L 72 -60 L 58 -52" fill={HIKER.skin} stroke={O} strokeWidth={4} strokeLinejoin="round" />
      {/* Hair */}
      <path d="M -64 -68 C -66 -128, 12 -140, 52 -110 C 16 -108, -22 -96, -42 -42 C -58 -44, -64 -54, -64 -68 Z" fill={HIKER.hairColor} stroke={O} strokeWidth={5} strokeLinejoin="round" />
      {/* Eye + brow */}
      <ellipse cx={30} cy={-74} rx={5.5} ry={6.5} fill={O} />
      <path d="M 18 -92 Q 32 -98 42 -90" stroke={O} strokeWidth={4} fill="none" strokeLinecap="round" />
      {/* Slight parted mouth */}
      <path d="M 46 -38 Q 56 -36 60 -42" stroke={O} strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
  </g>
);

/** Shot 37 [C]: Extreme close-up of hiker's eye with 7 tiny lights reflected in pupil */
export const EyeReflectionECU: React.FC<{ f: number }> = ({ f }) => {
  const pulse = 0.85 + 0.15 * Math.sin(f * 0.25);
  return (
    <g>
      <rect x={-100} y={-100} width={2120} height={1280} fill="#14110f" />
      {/* Skin around eye */}
      <rect x={-100} y={-100} width={2120} height={1280} fill={HIKER.skin} opacity={0.18} />
      {/* Eye socket */}
      <path d="M 280 540 Q 960 110, 1640 540 Q 960 970, 280 540 Z" fill="#f1ece1" stroke={O} strokeWidth={12} />
      {/* Iris */}
      <circle cx={960} cy={540} r={255} fill="#3c2f24" stroke={O} strokeWidth={8} />
      {/* Pupil */}
      <circle cx={960} cy={540} r={135} fill="#090b0f" />
      {/* 7 tiny lights reflected in a line across the pupil */}
      <g opacity={pulse}>
        {[-78, -52, -26, 0, 26, 52, 78].map((dx, i) => (
          <g key={i} transform={`translate(${960 + dx} 548)`}>
            <circle cx={0} cy={0} r={6} fill="#fff7dc" />
            <polygon points="0,0 -8,26 8,26" fill="#fff2c2" opacity={0.45} />
          </g>
        ))}
      </g>
    </g>
  );
};

/* ==================== REUSABLE RULE 1 PROPS ==================== */

/** Reusable upright laced boots (Rule 1 dawn trail & Rule 3 wall of boots) */
export const UprightBoots: React.FC<{ x: number; y: number; s?: number; color?: string }> = ({ x, y, s = 1, color = "#543b28" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={8} rx={76} ry={14} fill="rgba(0,0,0,0.28)" />
    {[-34, 34].map((bx, i) => (
      <g key={i} transform={`translate(${bx} 0)`}>
        {/* Boot shaft */}
        <path d="M -20 -95 L 18 -95 L 22 -14 L 38 0 L 38 14 L -24 14 Z" fill={color} stroke={O} strokeWidth={4.5} strokeLinejoin="round" />
        {/* Sole */}
        <rect x={-24} y={8} width={64} height={10} rx={3} fill="#1f1b18" stroke={O} strokeWidth={3} />
        {/* Laces */}
        {[-74, -56, -38].map((ly) => (
          <line key={ly} x1={-6} y1={ly} x2={12} y2={ly} stroke="#e6dfd1" strokeWidth={3.5} strokeLinecap="round" />
        ))}
      </g>
    ))}
  </g>
);

/** Shot 46: Clenched fist shaking at hiker's side */
export const ClenchedFist: React.FC<{ f: number; x: number; y: number; s?: number }> = ({ f, x, y, s = 1 }) => {
  const jx = Math.sin(f * 1.9) * 4;
  const jy = Math.cos(f * 2.3) * 3;
  return (
    <g transform={`translate(${x + jx} ${y + jy}) scale(${s})`}>
      {/* Sleeve & forearm */}
      <path d="M -70 -380 L -45 -60 L 45 -60 L 70 -380 Z" fill={HIKER.color} stroke={O} strokeWidth={8} />
      {/* Fist */}
      <rect x={-62} y={-68} width={124} height={116} rx={36} fill={HIKER.skin} stroke={O} strokeWidth={7} />
      {/* Knuckle creases */}
      {[-28, 0, 28].map((kx) => (
        <line key={kx} x1={kx} y1={-40} x2={kx} y2={16} stroke={O} strokeWidth={5} strokeLinecap="round" />
      ))}
      <path d="M -52 12 Q 0 36, 48 10" stroke={O} strokeWidth={6} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** Shot 50 & 52-53: Top-down map / Real vs These dot graphic */
export const DotsGraphic: React.FC<{
  f: number;
  mode: "sync" | "realVsThese";
  argue?: boolean;
}> = ({ f, mode, argue = false }) => {
  const sevenXs = [-390, -260, -130, 0, 130, 260, 390];
  const sweep = Math.sin(f / 16) * 85;
  const realOffsets = [
    [-340 + Math.sin(f / 11) * 40, -60 + Math.cos(f / 13) * 35],
    [-190 + Math.cos(f / 9) * 55, 45 + Math.sin(f / 15) * 30],
    [-40 + Math.sin(f / 14) * 35, -35 + Math.cos(f / 10) * 40],
    [130 + Math.cos(f / 12) * 48, 55 + Math.sin(f / 8) * 35],
    [290 + Math.sin(f / 10) * 30, -50 + Math.cos(f / 14) * 45],
  ];

  if (mode === "sync") {
    return (
      <g>
        <rect x={-100} y={-100} width={2120} height={1280} fill="#101720" />
        {/* Top-down contour rings */}
        {[260, 420, 580, 740].map((r, i) => (
          <ellipse key={i} cx={960} cy={540} rx={r * 1.4} ry={r * 0.85} fill="none" stroke="#223142" strokeWidth={3} strokeDasharray="12 10" />
        ))}
        {/* 7 dots sweeping in perfect sync */}
        {sevenXs.map((dx, i) => (
          <g key={i} transform={`translate(${960 + dx + sweep} 540)`}>
            <polygon points="0,0 -48,-165 48,-165" fill="#fff2c2" opacity={0.28} />
            <circle cx={0} cy={0} r={16} fill="#f59e0b" stroke={O} strokeWidth={4} />
          </g>
        ))}
      </g>
    );
  }

  return (
    <g>
      <rect x={-100} y={-100} width={2120} height={1280} fill="#0e141c" />
      {/* Top half: REAL SEARCHERS */}
      <text x={140} y={115} fontFamily={sign} fontSize={30} fontWeight={700} fill="#94a3b8">
        REAL SEARCHERS
      </text>
      {realOffsets.map(([rx, ry], i) => {
        const cx = argue ? 960 + (i - 2) * 42 : 960 + rx;
        const cy = argue ? 290 + (i % 2) * 24 : 290 + ry;
        return <circle key={i} cx={cx} cy={cy} r={15} fill="#cbd5e1" stroke={O} strokeWidth={4} />;
      })}
      {argue && (
        <text x={960} y={220} textAnchor="middle" fontFamily={sign} fontSize={28} fontWeight={700} fill="#94a3b8">
          ?  !  ?
        </text>
      )}
      {/* Divider */}
      <line x1={80} y1={540} x2={1840} y2={540} stroke="#334155" strokeWidth={4} />
      {/* Bottom half: THESE */}
      <text x={140} y={625} fontFamily={sign} fontSize={30} fontWeight={700} fill="#f59e0b">
        THESE
      </text>
      {sevenXs.map((dx, i) => (
        <circle key={i} cx={960 + dx + sweep} cy={790} r={16} fill="#f59e0b" stroke={O} strokeWidth={4} />
      ))}
    </g>
  );
};

/** Shot 64: Reusable hand-drawn trail map with Marker 9 & split dot */
export const TrailMap: React.FC<{ splitK: number }> = ({ splitK }) => (
  <g transform="translate(960 540)">
    <rect x={-480} y={-320} width={960} height={640} rx={12} fill="#f2ead9" stroke={O} strokeWidth={6} />
    {/* Contour lines */}
    <path d="M -420 -180 Q -120 -240, 140 -120 T 420 -160" fill="none" stroke="#c8bda8" strokeWidth={3} />
    <path d="M -420 120 Q -80 40, 180 180 T 420 110" fill="none" stroke="#c8bda8" strokeWidth={3} />
    {/* Main trail */}
    <path d="M -400 220 Q -120 40, 40 -20 T 400 -210" fill="none" stroke="#6b5643" strokeWidth={10} strokeDasharray="18 14" strokeLinecap="round" />
    {/* Marker 9 X */}
    <g transform="translate(-40 10)">
      <line x1={-22} y1={-22} x2={22} y2={22} stroke="#b91c1c" strokeWidth={8} strokeLinecap="round" />
      <line x1={22} y1={-22} x2={-22} y2={22} stroke="#b91c1c" strokeWidth={8} strokeLinecap="round" />
      <text x={0} y={54} textAnchor="middle" fontFamily={sign} fontSize={26} fontWeight={700} fill={O}>
        MARKER 9
      </text>
    </g>
    {/* Group dots + one splitting off */}
    {[-85, -60, -35].map((dx, i) => (
      <circle key={i} cx={-60 + dx * 0.5} cy={-30 + i * 16} r={10} fill="#1e293b" />
    ))}
    <circle cx={-40 + splitK * 210} cy={10 + splitK * 120} r={12} fill="#dc2626" stroke={O} strokeWidth={3} />
  </g>
);

/** Reusable flat warm paper case-file page (no grain, no drift — Document Mode) */
export const RangerLogPage: React.FC<{
  header: string;
  lines: string[];
  typeProgress: number;
  underlineWord?: string;
  stampText?: string;
  stampScale?: number;
}> = ({ header, lines, typeProgress, underlineWord, stampText, stampScale = 0 }) => (
  <g>
    <rect x={-100} y={-100} width={2120} height={1280} fill="#e8dfd0" />
    {/* Paper sheet */}
    <rect x={280} y={110} width={1360} height={860} rx={8} fill="#f7f2e7" stroke="#c8bda8" strokeWidth={4} />
    {/* Ruled lines */}
    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
      <line key={i} x1={350} y1={320 + i * 82} x2={1570} y2={320 + i * 82} stroke="#d6dce5" strokeWidth={2.5} />
    ))}
    {/* Header */}
    <text x={370} y={220} fontFamily={sign} fontSize={44} fontWeight={700} fill={O}>
      {header}
    </text>
    <line x1={370} y1={244} x2={1060} y2={244} stroke={O} strokeWidth={4} />
    {/* Typed body lines */}
    {lines.map((ln, idx) => {
      const chars = Math.max(0, Math.floor((typeProgress * lines.join("").length) - lines.slice(0, idx).join("").length));
      const shown = ln.slice(0, chars);
      const hasUnderline = underlineWord && shown.includes(underlineWord);
      return (
        <g key={idx}>
          <text x={370} y={306 + idx * 82} fontFamily={sign} fontSize={38} fontWeight={700} fill="#26221e">
            {shown}
          </text>
          {hasUnderline && <line x1={370} y1={318 + idx * 82} x2={860} y2={318 + idx * 82} stroke="#ea580c" strokeWidth={5} strokeLinecap="round" />}
        </g>
      );
    })}
    {/* Red/Orange Stamp */}
    {stampText && stampScale > 0 && (
      <g transform={`translate(1240 660) rotate(-12) scale(${stampScale})`}>
        <rect x={-210} y={-56} width={420} height={112} rx={10} fill="none" stroke="#b91c1c" strokeWidth={8} />
        <text x={0} y={16} textAnchor="middle" fontFamily={sign} fontSize={48} fontWeight={700} fill="#b91c1c">
          {stampText}
        </text>
      </g>
    )}
  </g>
);

/* ==================== REUSABLE RULE 2 (CREEK) ASSETS ==================== */

/** Faceless orange-vest + orange-cap searcher turned slightly away (cloned 7x) */
export const SearcherNoFace: React.FC<{
  x: number;
  y: number;
  s?: number;
  silhouette?: boolean;
  dottedOverlay?: boolean;
}> = ({ x, y, s = 1, silhouette = false, dottedOverlay = false }) => {
  const vestCol = silhouette ? "#0b0e12" : "#d96b27";
  const capCol = silhouette ? "#0b0e12" : "#e07628";
  const skinCol = silhouette ? "#0b0e12" : "#d4a684";
  const coatCol = silhouette ? "#0b0e12" : "#242930";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={52} ry={10} fill="rgba(0,0,0,0.32)" />
      {/* Legs */}
      <path d="M -16 -72 L -16 -4 l -8 0 M 16 -72 L 16 -4 l 8 0" stroke={O} strokeWidth={6} strokeLinecap="round" fill="none" />
      {/* Body */}
      <path d="M -38 -200 C -48 -168, -62 -124, -62 -96 C -62 -72, -38 -66, 0 -66 C 38 -66, 62 -72, 62 -96 C 62 -124, 48 -168, 38 -200 Z" fill={coatCol} stroke={O} strokeWidth={5} />
      {/* Safety orange vest */}
      <path d="M -36 -200 L -8 -148 L 8 -148 L 36 -200 L 48 -155 L 54 -92 L -54 -92 L -48 -155 Z" fill={vestCol} stroke={O} strokeWidth={4} strokeLinejoin="round" />
      {!silhouette && <rect x={-46} y={-118} width={92} height={10} fill="#cbd5e1" opacity={0.75} />}
      {/* Head turned slightly away — NO FACE */}
      <circle cx={0} cy={-258} r={62} fill={skinCol} stroke={O} strokeWidth={5} />
      {/* Hair back */}
      <path d="M -60 -258 C -64 -320, 64 -320, 60 -258 C 28 -244, -28 -244, -60 -258 Z" fill={silhouette ? "#0b0e12" : "#1f1a17"} stroke={O} strokeWidth={4} />
      {/* Orange cap */}
      <path d="M -62 -282 C -58 -334, 58 -334, 62 -282 Z" fill={capCol} stroke={O} strokeWidth={5} />
      <path d="M -66 -282 Q 0 -272, 74 -282 Q 35 -296, -66 -282 Z" fill={capCol} stroke={O} strokeWidth={4} />
      {dottedOverlay && (
        <rect x={-72} y={-340} width={144} height={348} rx={16} fill="none" stroke="#fbbf24" strokeWidth={3.5} strokeDasharray="10 8" />
      )}
    </g>
  );
};

/** Shot 78-96: Creek clearing with dark rushing water + stepping stones */
export const CreekSet: React.FC<{ f: number; highlightWater?: boolean; reedsInWater?: boolean }> = ({ f, highlightWater = true, reedsInWater = false }) => {
  const shift = (f * 6) % 180;
  return (
    <g>
      <rect x={-100} y={-100} width={2120} height={1280} fill="#141c27" />
      {/* Open sky clearing */}
      <circle cx={1480} cy={170} r={54} fill="#e2e8f0" opacity={0.16} />
      {/* Far bank + trees */}
      <path d="M -100 500 Q 480 470, 960 495 T 2020 485 L 2020 650 L -100 650 Z" fill="#1b231d" stroke={O} strokeWidth={5} />
      {/* Dark rushing creek */}
      <rect x={-100} y={620} width={2120} height={310} fill="#0e1620" stroke={O} strokeWidth={5} />
      {highlightWater &&
        [0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <path
            key={i}
            d={`M ${-180 + i * 280 + shift} ${675 + (i % 3) * 65} Q ${-100 + i * 280 + shift} ${665 + (i % 3) * 65}, ${-20 + i * 280 + shift} ${675 + (i % 3) * 65}`}
            stroke="#64748b"
            strokeWidth={4}
            fill="none"
            opacity={0.42}
            strokeLinecap="round"
          />
        ))}
      {/* Stepping stones */}
      {[760, 860, 960, 1060, 1160].map((sx, i) => (
        <ellipse key={i} cx={sx} cy={780 - i * 28} rx={36} ry={16} fill="#475569" stroke={O} strokeWidth={4} />
      ))}
      {/* Reeds (used in reflection shot) */}
      {reedsInWater &&
        [320, 560, 1340, 1620].map((rx, i) => (
          <path key={i} d={`M ${rx} 920 Q ${rx + Math.sin(f / 14 + i) * 14} 810, ${rx + 8} 720`} stroke="#2b3a2e" strokeWidth={6} fill="none" strokeLinecap="round" />
        ))}
      {/* Near bank */}
      <path d="M -100 900 Q 480 880, 960 905 T 2020 895 L 2020 1180 L -100 1180 Z" fill="#1e241e" stroke={O} strokeWidth={5} />
    </g>
  );
};

/** Shot 80 & 101: Top-down stepping stones across the dark creek */
export const SteppingStonesTopDown: React.FC<{ litCount: number }> = ({ litCount }) => {
  const stones = [
    [420, 540],
    [600, 520],
    [780, 555],
    [960, 530],
    [1140, 550],
    [1320, 525],
    [1500, 540],
  ];
  return (
    <g>
      <rect x={-100} y={-100} width={2120} height={1280} fill="#0c131c" />
      {/* Left & right banks */}
      <rect x={-100} y={-100} width={420} height={1280} fill="#1b211b" stroke={O} strokeWidth={6} />
      <rect x={1600} y={-100} width={420} height={1280} fill="#1b211b" stroke={O} strokeWidth={6} />
      {stones.map(([sx, sy], i) => {
        const lit = i < litCount;
        return (
          <g key={i} transform={`translate(${sx} ${sy})`}>
            {lit && <circle cx={0} cy={0} r={66} fill="#fbbf24" opacity={0.22} />}
            <ellipse cx={0} cy={0} rx={44} ry={34} fill={lit ? "#94a3b8" : "#334155"} stroke={lit ? "#fbbf24" : O} strokeWidth={5} />
          </g>
        );
      })}
    </g>
  );
};

/** Shot 87: Thermometer reading 40 degrees */
export const Thermometer40: React.FC = () => (
  <g transform="translate(960 540)">
    <rect x={-150} y={-320} width={300} height={640} rx={36} fill="#e8e2d4" stroke={O} strokeWidth={8} />
    <rect x={-26} y={-240} width={52} height={380} rx={26} fill="#cbd5e1" stroke={O} strokeWidth={5} />
    <circle cx={0} cy={175} r={54} fill="#dc2626" stroke={O} strokeWidth={5} />
    {/* Mercury up to 40 deg */}
    <rect x={-14} y={20} width={28} height={155} fill="#dc2626" />
    {/* Tick marks */}
    {[-160, -100, -40, 20, 80].map((ty, i) => (
      <line key={i} x1={26} y1={ty} x2={64} y2={ty} stroke={O} strokeWidth={4} />
    ))}
    <text x={82} y={32} fontFamily={sign} fontSize={44} fontWeight={700} fill="#1d4ed8">
      40°F
    </text>
  </g>
);

/** Shot 102: ECU boot toe an inch from the first stepping stone */
export const BootToeEdge: React.FC = () => (
  <g>
    <rect x={-100} y={-100} width={2120} height={1280} fill="#0e1620" />
    {/* Near bank edge */}
    <path d="M -100 420 L 760 420 Q 820 560, 740 720 L -100 720 Z" fill="#21261f" stroke={O} strokeWidth={6} />
    {/* First stepping stone just ahead */}
    <ellipse cx={1160} cy={570} rx={155} ry={105} fill="#475569" stroke={O} strokeWidth={6} />
    {/* Boot toe */}
    <path d="M 140 460 L 660 470 C 740 472, 775 540, 735 610 L 140 620 Z" fill="#4f3928" stroke={O} strokeWidth={8} strokeLinejoin="round" />
  </g>
);
