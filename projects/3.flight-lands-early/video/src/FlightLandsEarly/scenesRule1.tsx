import React from "react";
import { interpolate } from "remotion";
import { CabinAisle, OvalWindow } from "./cabinSets";
import { ATTENDANT, BIZ_17C, PROTAGONIST } from "./cast";
import { Guy } from "./guy";
import { Cam, clamp, ease, O, on2s, pop, sans, Stage } from "./kit";
import { BoardingPass17C, CabinSeatMapUI, SafetyCardBack, SafetyCardFront, SeatbackTrackerUI } from "./rule1Sets";
import { S, T } from "./timing";

type ShotProps = { v: number };
const win = (v: number, r: readonly [number, number]) => v >= r[0] && v < r[1];
const durOf = (r: readonly [number, number]) => r[1] - r[0];

/** 42 (108.26-109.34): Black marker card — Seat marker 1 illuminates cyan beside RULE 1. */
export const Shot42: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s42)) return null;
  const t = v - S.s42[0];
  const sc = 0.92 + pop(t, 0, 8) * 0.08;
  return (
    <Cam t={t} dur={durOf(S.s42)} from={[960, 540, 1.0]} drift={0} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#000" />
        <g transform={`translate(760 540) scale(${sc})`}>
          <rect x={-90} y={-115} width={180} height={230} rx={18} fill="#0e2942" stroke="#38bdf8" strokeWidth={6} />
          <rect x={-32} y={-80} width={64} height={26} rx={4} fill="none" stroke="#38bdf8" strokeWidth={3.5} />
          <text x={0} y={60} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={96} fill="#e0f2fe">
            1
          </text>
        </g>
        <text x={930} y={562} fontFamily={sans} fontWeight={800} fontSize={72} fill="#f6f3ec" letterSpacing="0.06em">
          RULE 1
        </text>
      </Stage>
    </Cam>
  );
};

/** 43 (109.34-112.66): ECU buckle + white chalk slash over unclipping hand icon. */
export const Shot43: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s43)) return null;
  const t = v - S.s43[0];
  const slash = ease(t, 14, 16);
  return (
    <Cam t={t} dur={durOf(S.s43)} from={[960, 540, 1.0]} to={[960, 540, 1.1]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#152338" />
        <rect x={0} y={450} width={760} height={180} fill="#0e1624" stroke={O} strokeWidth={7} />
        <rect x={1160} y={450} width={760} height={180} fill="#0e1624" stroke={O} strokeWidth={7} />
        <rect x={720} y={390} width={480} height={300} rx={22} fill="#8b9db0" stroke={O} strokeWidth={8} />
        <rect x={760} y={425} width={220} height={230} rx={12} fill="#a8b8c9" stroke={O} strokeWidth={5} />
        {/* Crisp white chalk-style slash */}
        <line
          x1={640}
          y1={760}
          x2={640 + 640 * slash}
          y2={760 - 440 * slash}
          stroke="#f8fafc"
          strokeWidth={24}
          strokeLinecap="round"
          opacity={slash > 0 ? 0.92 : 0}
        />
      </Stage>
    </Cam>
  );
};

/** 44 (112.66-116.24): High tight shot, Seat 18A. Protagonist boxed into narrow window row. */
export const Shot44: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s44)) return null;
  const t = v - S.s44[0];
  return (
    <Cam t={t} dur={durOf(S.s44)} from={[960, 500, 1.08]} to={[960, 520, 1.24]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#0b1524" />
        <rect x={460} y={120} width={1000} height={960} rx={50} fill="#182942" stroke={O} strokeWidth={7} />
        <Guy {...PROTAGONIST} f={v} id="s44-pax" x={960} y={920} s={1.45} seated eyes="wide" brows="worried" />
      </Stage>
    </Cam>
  );
};

/** 45 (116.24-117.66): Low insert, knees pressed hard into seatback ahead, shifting restlessly. */
export const Shot45: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s45)) return null;
  const t = v - S.s45[0];
  const shift = Math.sin(on2s(t) * 0.6) * 10;
  return (
    <Cam t={t} dur={durOf(S.s45)} from={[960, 540, 1.05]} to={[960, 540, 1.14]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#0e192b" />
        {/* Seatback in front */}
        <rect x={160} y={0} width={780} height={1080} fill="#1b2d48" stroke={O} strokeWidth={7} />
        {/* Knees pressed against plastic */}
        <g transform={`translate(${shift} 0)`}>
          <path d="M 1920 420 L 1060 440 Q 920 460 940 580 L 1020 960 H 1920 Z" fill="#2a394f" stroke={O} strokeWidth={8} />
        </g>
      </Stage>
    </Cam>
  );
};

/** 46 (117.66-119.04): ECU jaw & ear. Hand rubs temple/jaw. */
export const Shot46: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s46)) return null;
  const t = v - S.s46[0];
  return (
    <Cam t={t} dur={durOf(S.s46)} from={[960, 520, 1.15]} to={[960, 500, 1.25]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#0e1828" />
        <Guy {...PROTAGONIST} f={v} id="s46-pax" x={920} y={1360} s={3.4} eyes="closed" brows="worried" armR={140} />
      </Stage>
    </Cam>
  );
};

/** 47 (119.04-121.68): Medium across aisle, 17C. Businessman leans forward tapping wristwatch. */
export const Shot47: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s47)) return null;
  const t = v - S.s47[0];
  const tap = Math.sin(on2s(t) * 1.1) * 12;
  return (
    <Cam t={t} dur={durOf(S.s47)} from={[1060, 540, 1.05]} to={[1100, 540, 1.14]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#101c2e" />
        <rect x={800} y={240} width={720} height={840} rx={50} fill="#1d304d" stroke={O} strokeWidth={7} />
        <Guy {...BIZ_17C} f={v} id="s47-17c" x={1150} y={960} s={1.45} seated armL={55 + tap} armR={-20} brows="down" mouth="frown" />
      </Stage>
    </Cam>
  );
};

/** 48 (121.68-124.48): ECU 17C boarding pass (CONNECTING: 4:00 AM). */
export const Shot48: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s48)) return null;
  const t = v - S.s48[0];
  return (
    <Cam t={t} dur={durOf(S.s48)} from={[960, 540, 1.0]} to={[960, 540, 1.08]} drift={0} f={v}>
      <Stage>
        <BoardingPass17C />
      </Stage>
    </Cam>
  );
};

/** 49 (124.48-127.30): OTS Seat 18A tilting up onto glowing rectangular seatback monitor. */
export const Shot49: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s49)) return null;
  const t = v - S.s49[0];
  return (
    <Cam t={t} dur={durOf(S.s49)} from={[960, 700, 1.0]} to={[960, 480, 1.25]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#0e1828" />
        {/* Seatback ahead */}
        <rect x={360} y={100} width={1200} height={980} rx={50} fill="#182942" stroke={O} strokeWidth={7} />
        {/* Glowing rectangular monitor */}
        <rect x={540} y={210} width={840} height={490} rx={24} fill="#07111f" stroke="#38bdf8" strokeWidth={5} />
        <ellipse cx={960} cy={455} rx={360} ry={190} fill="#38bdf8" opacity={0.14} />
        {/* OTS silhouette shoulder bottom-left */}
        <path d="M 0 1080 V 740 Q 260 720 420 920 L 520 1080 Z" fill="#09101c" stroke={O} strokeWidth={7} />
      </Stage>
    </Cam>
  );
};

/** 50 (127.30-131.56): Seatback UI, full screen — plane icon parked dead on terminal line. */
export const Shot50: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s50)) return null;
  const t = v - S.s50[0];
  return (
    <Cam t={t} dur={durOf(S.s50)} from={[960, 480, 1.0]} to={[960, 460, 1.08]} drift={0} f={v}>
      <Stage>
        <SeatbackTrackerUI f={v} />
      </Stage>
    </Cam>
  );
};

/** 51 (131.56-133.40): UI crop, top bar — 0 MI TO DESTINATION flashes cyan. */
export const Shot51: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s51)) return null;
  const t = v - S.s51[0];
  return (
    <Cam t={t} dur={durOf(S.s51)} from={[1360, 210, 1.75]} to={[1380, 200, 1.85]} drift={0} f={v}>
      <Stage>
        <SeatbackTrackerUI f={v} flashDist />
      </Stage>
    </Cam>
  );
};

/** 52 (133.40-136.96): UI tilt down one inch to ALTITUDE: telemetry bar. */
export const Shot52: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s52)) return null;
  const t = v - S.s52[0];
  return (
    <Cam t={t} dur={durOf(S.s52)} from={[960, 460, 1.25]} to={[760, 640, 1.45]} drift={0} f={v}>
      <Stage>
        <SeatbackTrackerUI f={v} />
      </Stage>
    </Cam>
  );
};

/** 53 (136.96-139.22): ECU telemetry box — --- blinks coldly. */
export const Shot53: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s53)) return null;
  const t = v - S.s53[0];
  return (
    <Cam t={t} dur={durOf(S.s53)} from={[540, 645, 2.05]} to={[540, 645, 2.15]} drift={0} f={v}>
      <Stage>
        <SeatbackTrackerUI f={v} blinkAlt />
      </Stage>
    </Cam>
  );
};

/** 54 (139.22-141.64): Split UI panels — RUNWAY MAP: N/A | WEATHER: ---. */
export const Shot54: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s54)) return null;
  const t = v - S.s54[0];
  return (
    <Cam t={t} dur={durOf(S.s54)} from={[960, 815, 1.38]} to={[960, 815, 1.46]} drift={0} f={v}>
      <Stage>
        <SeatbackTrackerUI f={v} />
      </Stage>
    </Cam>
  );
};

/** 55 (141.64-145.60): Cabin seat-map UI — 5 white passenger dots behind Row 10. */
export const Shot55: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s55)) return null;
  const t = v - S.s55[0];
  return (
    <Cam t={t} dur={durOf(S.s55)} from={[960, 540, 1.0]} to={[1120, 540, 1.28]} drift={0} f={v}>
      <Stage>
        <CabinSeatMapUI activeDots={5} f={v} />
      </Stage>
    </Cam>
  );
};

/** 56 (145.60-149.72): Macro cabin wall panel — brushed aluminum lining and window rivets. */
export const Shot56: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s56)) return null;
  const t = v - S.s56[0];
  return (
    <Cam t={t} dur={durOf(S.s56)} from={[960, 540, 1.0]} to={[960, 540, 1.1]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#1b2b42" />
        {/* Panel seams */}
        <line x1={620} y1={0} x2={620} y2={1080} stroke={O} strokeWidth={6} />
        <line x1={1300} y1={0} x2={1300} y2={1080} stroke={O} strokeWidth={6} />
        {/* Window rivets */}
        {[180, 360, 540, 720, 900].map((ry, i) => (
          <g key={i}>
            <circle cx={585} cy={ry} r={10} fill="#465e7d" stroke={O} strokeWidth={3} />
            <circle cx={655} cy={ry} r={10} fill="#465e7d" stroke={O} strokeWidth={3} />
            <circle cx={1265} cy={ry} r={10} fill="#465e7d" stroke={O} strokeWidth={3} />
            <circle cx={1335} cy={ry} r={10} fill="#465e7d" stroke={O} strokeWidth={3} />
          </g>
        ))}
      </Stage>
    </Cam>
  );
};

/** 57 (149.72-152.06): Macro wall + cyan ripple on Ding dong (149.72s). */
export const Shot57: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s57)) return null;
  const t = v - S.s57[0];
  const r1 = ease(t, 0, 28) * 480;
  const r2 = ease(t, 10, 28) * 480;
  return (
    <Cam t={t} dur={durOf(S.s57)} from={[960, 540, 1.05]} to={[960, 540, 1.15]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#1b2b42" />
        <line x1={620} y1={0} x2={620} y2={1080} stroke={O} strokeWidth={6} />
        <line x1={1300} y1={0} x2={1300} y2={1080} stroke={O} strokeWidth={6} />
        {r1 > 0 && <circle cx={960} cy={540} r={r1} fill="none" stroke="#38bdf8" strokeWidth={10} opacity={1 - r1 / 520} />}
        {r2 > 0 && <circle cx={960} cy={540} r={r2} fill="none" stroke="#7dd3fc" strokeWidth={8} opacity={1 - r2 / 520} />}
      </Stage>
    </Cam>
  );
};

/** 58 (152.06-154.58): 0.6s callback to Shot 19's cabin speaker, then back to dark oval window. */
export const Shot58: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s58)) return null;
  const t = v - S.s58[0];
  const showSpeaker = t < 18;
  return (
    <Cam t={t} dur={durOf(S.s58)} from={[960, 540, 1.05]} to={[960, 520, 1.15]} f={v}>
      <Stage>
        {showSpeaker ? (
          <g>
            <rect width={1920} height={1080} fill="#0c1524" />
            <rect x={540} y={270} width={840} height={540} rx={36} fill="#16243b" stroke={O} strokeWidth={8} />
            <rect x={735} y={460} width={450} height={150} rx={18} fill="#1c2838" stroke={O} strokeWidth={6} />
          </g>
        ) : (
          <OvalWindow f={v} exterior={<rect width={1920} height={1080} fill="#080e18" />} />
        )}
      </Stage>
    </Cam>
  );
};

/** 59 (154.58-157.00): Exterior fog wide with faint cyan sound-waves drifting across empty tarmac. */
export const Shot59: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s59)) return null;
  const t = v - S.s59[0];
  const waveX = (t / 70) * 300;
  return (
    <Cam t={t} dur={durOf(S.s59)} from={[960, 540, 1.0]} to={[960, 540, 1.12]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#070d16" />
        <rect x={0} y={660} width={1920} height={420} fill="#111824" />
        <ellipse cx={960} cy={540} rx={720} ry={220} fill="#2d3e54" opacity={0.32} />
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            d={`M ${680 + i * 90 + waveX} 420 Q ${740 + i * 90 + waveX} 540 ${680 + i * 90 + waveX} 660`}
            fill="none"
            stroke="#38bdf8"
            strokeWidth={7}
            opacity={0.35 - i * 0.08}
          />
        ))}
      </Stage>
    </Cam>
  );
};

/** 60 (157.00-160.30): Tight 3/4, flight attendant rigid beside Row 10, eyes darting forward. */
export const Shot60: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s60)) return null;
  const t = v - S.s60[0];
  const dart = Math.floor(t / 22) % 2 === 0 ? -1 : 1;
  return (
    <Cam t={t} dur={durOf(S.s60)} from={[960, 520, 1.15]} to={[960, 500, 1.24]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#101c2e" />
        <Guy {...ATTENDANT} f={v} id="s60-fa" x={960} y={960} s={1.65} eyes="wide" brows="worried" mouth="flat" look={dart} />
      </Stage>
    </Cam>
  );
};

/** 61 (160.30-163.36): Medium, tray & pocket. She pulls laminated safety card from Seat 17A's pocket. */
export const Shot61: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s61)) return null;
  const t = v - S.s61[0];
  const pull = ease(t, 12, 30) * 110;
  return (
    <Cam t={t} dur={durOf(S.s61)} from={[960, 560, 1.0]} to={[960, 540, 1.12]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#101c2e" />
        {/* Seatback 17A pocket */}
        <rect x={360} y={200} width={760} height={880} rx={44} fill="#192a44" stroke={O} strokeWidth={7} />
        <rect x={460} y={540} width={560} height={320} rx={16} fill="#122036" stroke={O} strokeWidth={5} />
        {/* Laminated card sliding out */}
        <rect x={540} y={440 - pull} width={280} height={220} rx={12} fill="#fbf8f1" stroke={O} strokeWidth={6} />
        <Guy {...ATTENDANT} f={v} id="s61-fa" x={1320} y={980} s={1.35} flip armR={75} eyes="wide" brows="worried" />
      </Stage>
    </Cam>
  );
};

/** 62 (163.36-166.40): Top-down tray table. Card glides silently onto tray beside water cup. */
export const Shot62: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s62)) return null;
  const t = v - S.s62[0];
  const slide = ease(t, 8, 32);
  return (
    <Cam t={t} dur={durOf(S.s62)} from={[960, 540, 1.0]} to={[960, 540, 1.08]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#111d30" />
        {/* Top-down tray table */}
        <rect x={260} y={160} width={1400} height={760} rx={32} fill="#2a3d59" stroke={O} strokeWidth={8} />
        {/* Half-empty water cup */}
        <circle cx={1360} cy={360} r={96} fill="#5ca4d6" opacity={0.65} stroke={O} strokeWidth={6} />
        {/* Safety card sliding onto tray */}
        <g transform={`translate(${1200 - slide * 440} 520) rotate(-6)`}>
          <rect x={-220} y={-270} width={440} height={540} rx={16} fill="#fbf8f1" stroke={O} strokeWidth={7} />
          <rect x={-220} y={-270} width={440} height={80} rx={12} fill="#1d4ed8" stroke={O} strokeWidth={5} />
        </g>
      </Stage>
    </Cam>
  );
};

/** 63 (166.40-168.08): Document Mode (flat, no grain/drift) — Safety card front, flips 180 deg at 167.38s. */
export const Shot63: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s63)) return null;
  const t = v - S.s63[0];
  const flipStart = T(167.38) - S.s63[0];
  const flip = interpolate(t, [flipStart, flipStart + 18], [0, 0.5], clamp);
  return (
    <Cam t={t} dur={durOf(S.s63)} from={[960, 540, 1.0]} drift={0} f={v}>
      <Stage>
        <SafetyCardFront flipProgress={flip} />
      </Stage>
    </Cam>
  );
};

/** 64 (168.08-171.72): Document Mode, back of card — hurried blue ballpoint ink resolving. */
export const Shot64: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s64)) return null;
  const t = v - S.s64[0];
  const ink = ease(t, 4, 48);
  return (
    <Cam t={t} dur={durOf(S.s64)} from={[960, 540, 1.0]} drift={0} f={v}>
      <Stage>
        <SafetyCardBack inkProgress={ink} />
      </Stage>
    </Cam>
  );
};

/** 65 (171.72-173.50): ECU ink text — STAY BUCKLED. */
export const Shot65: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s65)) return null;
  const t = v - S.s65[0];
  return (
    <Cam t={t} dur={durOf(S.s65)} from={[960, 410, 1.55]} to={[960, 410, 1.65]} drift={0} f={v}>
      <Stage>
        <SafetyCardBack inkProgress={1} />
      </Stage>
    </Cam>
  );
};

/** 66 (173.50-175.82): ECU ink text, pan down — IT'S NOT A GATE. */
export const Shot66: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s66)) return null;
  const t = v - S.s66[0];
  return (
    <Cam t={t} dur={durOf(S.s66)} from={[960, 460, 1.55]} to={[960, 625, 1.68]} drift={0} f={v}>
      <Stage>
        <SafetyCardBack inkProgress={1} />
      </Stage>
    </Cam>
  );
};

/** 67 (175.82-179.08): Close-up, 17C — shakes his head in disbelief, mouth tight. */
export const Shot67: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s67)) return null;
  const t = v - S.s67[0];
  const shakeHead = Math.sin(on2s(t) * 0.6) * 14;
  return (
    <Cam t={t} dur={durOf(S.s67)} from={[960, 500, 1.15]} to={[960, 490, 1.24]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#101c2e" />
        <Guy {...BIZ_17C} f={v} id="s67-17c" x={960 + shakeHead} y={1020} s={1.95} eyes="dot" brows="down" mouth="flat" />
      </Stage>
    </Cam>
  );
};

/** 68 (179.08-180.40): Tighter on 17C — half-smile scoff, hand dropping toward lap. */
export const Shot68: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s68)) return null;
  const t = v - S.s68[0];
  return (
    <Cam t={t} dur={durOf(S.s68)} from={[960, 470, 1.48]} to={[960, 490, 1.58]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#101c2e" />
        <Guy {...BIZ_17C} f={v} id="s68-17c" x={960} y={1020} s={1.95} eyes="dot" brows="up" mouth="grin" />
      </Stage>
    </Cam>
  );
};

/** 69 (180.40-183.52): ECU 17C seatbelt buckle — thumb lifts silver flap; latch snaps open at 182.74s. */
export const Shot69: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s69)) return null;
  const t = v - S.s69[0];
  const openAt = T(182.74) - S.s69[0];
  const isOpen = t >= openAt;
  const gap = isOpen ? 90 : 0;
  return (
    <Cam t={t} dur={durOf(S.s69)} from={[960, 540, 1.05]} to={[960, 540, 1.18]} shake={isOpen && t < openAt + 8 ? 10 : 0} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#142136" />
        <rect x={0} y={450} width={760 - gap} height={180} fill="#0e1624" stroke={O} strokeWidth={7} />
        <rect x={1160 + gap} y={450} width={760 - gap} height={180} fill="#0e1624" stroke={O} strokeWidth={7} />
        <rect x={720 - gap} y={390} width={260} height={300} rx={16} fill="#8b9db0" stroke={O} strokeWidth={8} />
        <rect x={980 + gap} y={390} width={220} height={300} rx={16} fill="#a8b8c9" stroke={O} strokeWidth={8} />
      </Stage>
    </Cam>
  );
};

/** 70 (183.52-185.58): Medium, 17C — leans down to pull briefcase strap up. */
export const Shot70: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s70)) return null;
  const t = v - S.s70[0];
  return (
    <Cam t={t} dur={durOf(S.s70)} from={[960, 560, 1.05]} to={[960, 520, 1.14]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#101c2e" />
        <Guy {...BIZ_17C} f={v} id="s70-17c" x={960} y={960} s={1.45} armR={-45} brows="down" mouth="flat" />
        {/* Briefcase */}
        <rect x={1060} y={660} width={220} height={160} rx={16} fill="#3d2b1f" stroke={O} strokeWidth={6} />
      </Stage>
    </Cam>
  );
};

/** 71 (185.58-188.00): Low angle behind 17C pushing toward open front cabin door. */
export const Shot71: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s71)) return null;
  const t = v - S.s71[0];
  return (
    <Cam t={t} dur={durOf(S.s71)} from={[960, 560, 1.08]} to={[880, 520, 1.34]} f={v}>
      <Stage>
        <CabinAisle f={v}>
          <Guy {...BIZ_17C} f={v} id="s71-17c" x={1080} y={880} s={0.85} back />
        </CabinAisle>
      </Stage>
    </Cam>
  );
};

/** 72 (188.00-189.64): Exterior fog, macro — pressure ripple shifts faintly inside gray mist. */
export const Shot72: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s72)) return null;
  const t = v - S.s72[0];
  const shift = ease(t, 0, durOf(S.s72)) * 60;
  return (
    <Cam t={t} dur={durOf(S.s72)} from={[960, 540, 1.05]} to={[960, 540, 1.15]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#060b13" />
        <ellipse cx={960 + shift} cy={540} rx={580} ry={260} fill="#2c3d54" opacity={0.38} />
        <ellipse cx={960 - shift * 0.5} cy={560} rx={260} ry={140} fill="#0b131f" opacity={0.65} />
      </Stage>
    </Cam>
  );
};

/** 73 (189.64-191.90): ECU 17C open belt — loose nylon belt ends dangling motionless beside seat. */
export const Shot73: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s73)) return null;
  const t = v - S.s73[0];
  return (
    <Cam t={t} dur={durOf(S.s73)} from={[960, 540, 1.0]} to={[960, 580, 1.08]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#101b2c" />
        <rect x={460} y={180} width={1000} height={900} rx={44} fill="#192a44" stroke={O} strokeWidth={7} />
        {/* Dangling unbuckled straps */}
        <path d="M 620 420 Q 590 720 630 980" fill="none" stroke="#0b111c" strokeWidth={85} strokeLinecap="round" />
        <path d="M 1300 420 Q 1330 720 1290 980" fill="none" stroke="#0b111c" strokeWidth={85} strokeLinecap="round" />
        <rect x={575} y={920} width={110} height={90} rx={10} fill="#8b9db0" stroke={O} strokeWidth={6} />
      </Stage>
    </Cam>
  );
};

/** 74 (191.90-193.06): Black transition (1.16s). */
export const Shot74: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s74)) return null;
  return (
    <Stage>
      <rect width={1920} height={1080} fill="#000" />
    </Stage>
  );
};
