import React from "react";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import {
  Cam,
  ColorGrade,
  DustMotes,
  Finish,
  O,
  Stage,
  clamp,
  ease,
  easeIn,
  hand,
  mono,
  pop,
  storyFrame,
  toReal,
} from "./kit";
import type { CamK, GradeMode } from "./kit";
import { chDur, chEndAbs, chStartAbs, chWin, inWin, isSpeaking } from "./timing";
import { Guy, SKIN } from "./guy";
import { GUARD, PROTAGONIST } from "./cast";
import { AudioGuideLanyard, ChildSneaker, DustShoePlate, ExhibitCard, FrozenVisitorRow, ThermalPrinter } from "./props";
import { StaffCorridorSet, WorkshopSet } from "./sets";

/* ==================================================================== Chapter 5
 * Rule 4 — The Restoration Corridor (VO-relative 324.0 -> 406.8s, shots 128..160).
 * Rendered on its OWN chapter-local timeline: local frame 0 == chapter start.
 * Every shot window is chapter-local via chWin("rule4", a, b); a,b are the REAL
 * narration times (VO-relative seconds). Story clock 30/s, render 60fps.
 * COLOUR SCRIPT: cold fluorescent / slate (industrial corridor + workshop).
 * The "what-if" cutaways (141-143) are cool muted grey — NOT red. The RULE 04
 * card pulses AMBER (echoing Shot 35's map pulse). Red appears ONLY on the Rule 4
 * child's sneaker. No CSS filter: blur().
 * ================================================================== */

/** VO-relative second -> chapter-local story frame. */
const L = (a: number) => chWin("rule4", a, a)[0];

export const RULE4_DURATION = chDur("rule4");

const COLD = "#c9cfc4";
const SLATE = "#2b3138";
const SLATE_D = "#191d22";
const FLUOR = "#eef4f4";
const LINO = "#a7ada6";
const LINO_D = "#7f857f";
const WHITE = "#f2f5f7";
const AMBER = "#d9a13a";
const AMBER_D = "#8a6a2f";
const GREEN = "#7dff6a";
const RED = "#d1283a"; // Rule 4 child's sneaker ONLY
const BLUE = "#26406e";
const SKIN_TAN = SKIN.tan;

/* --------------------------------------------------------------- shot frame */
type ShotArgs = { lf: number; dur: number; f: number };
type ShotProps = {
  f: number;
  a: number;
  b: number;
  bg?: string;
  grade?: GradeMode;
  vig?: number;
  grain?: boolean;
  from: CamK;
  to?: CamK;
  shake?: number;
  drift?: number;
  rot?: number;
  snap?: React.ComponentProps<typeof Cam>["snap"];
  dust?: number;
  children: (a: ShotArgs) => React.ReactNode;
};

const Shot: React.FC<ShotProps> = ({ f, a, b, bg, grade = "corridor", vig, grain, from, to, shake, drift, rot, snap, dust, children }) => {
  const win = chWin("rule4", a, b);
  if (!inWin(f, win)) return null;
  const lf = f - win[0];
  const dur = win[1] - win[0];
  return (
    <Cam t={lf} dur={dur} from={from} to={to} shake={shake} drift={drift} rot={rot} snap={snap} f={f}>
      <Stage bg={bg}>{children({ lf, dur, f })}</Stage>
      {dust ? <DustMotes f={lf} count={dust} /> : null}
      <ColorGrade mode={grade} />
      <Finish f={lf} vignette={vig} grain={grain} />
    </Cam>
  );
};

/* --------------------------------------------------------------- shared art */
/** Cold industrial linoleum floor with perspective tile seams. */
const LinoFloor: React.FC<{ y?: number; fill?: string; lit?: number }> = ({ y = 760, fill = LINO, lit = 0 }) => (
  <g>
    <rect x={-300} y={y} width={2520} height={1080 - y} fill={fill} />
    {[-120, 240, 600, 960, 1320, 1680, 2040].map((lx) => (
      <line key={lx} x1={lx} y1={y} x2={lx - 70} y2={1080} stroke={LINO_D} strokeWidth={3} opacity={0.55} />
    ))}
    <line x1={-300} y1={y} x2={2220} y2={y} stroke="#5d635d" strokeWidth={4} opacity={0.55} />
    {lit > 0 && <rect x={-300} y={y} width={2520} height={1080 - y} fill="#eaf4f4" opacity={lit * 0.12} />}
  </g>
);

const Boot: React.FC<{ x: number; y: number; s?: number; flip?: boolean; cuff?: string; lift?: number }> = ({ x, y, s = 1, flip = false, cuff = BLUE, lift = 0 }) => (
  <g transform={`translate(${x} ${y - lift}) scale(${(flip ? -1 : 1) * s} ${s})`}>
    <path
      d="M -30 -156 C -30 -116, -42 -68, -62 -34 C -72 -16, -66 0, -44 2 L 40 2 C 60 2, 64 -12, 56 -28 C 42 -58, 38 -108, 40 -156 Z"
      fill="#20242c"
      stroke={O}
      strokeWidth={6}
      strokeLinejoin="round"
    />
    <rect x={-36} y={-176} width={80} height={42} rx={10} fill={cuff} stroke={O} strokeWidth={5} />
    <rect x={-36} y={-176} width={80} height={14} rx={7} fill="#3a4d74" opacity={cuff === BLUE ? 1 : 0.35} />
    <path d="M -52 2 H 46" stroke="#0f1114" strokeWidth={9} strokeLinecap="round" />
    <path d="M -14 -120 L 8 -120 M -18 -84 L 12 -84" stroke="#0f1114" strokeWidth={4} strokeLinecap="round" />
  </g>
);

/** Ceiling fluorescent tube with a cold spill cone. */
const FluorTube: React.FC<{ x: number; y: number; s?: number; on?: number }> = ({ x, y, s = 1, on = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={0.25 + on * 0.75}>
    <rect x={-84} y={-12} width={168} height={18} rx={5} fill="#fdfef6" stroke={O} strokeWidth={3} />
    {on > 0.02 && (
      <g style={{ mixBlendMode: "screen" }} opacity={on}>
        <path d="M -70 6 L 70 6 L 190 820 L -190 820 Z" fill="#eaf4f4" opacity={0.16} />
        <ellipse cx={0} cy={760} rx={190} ry={54} fill="#f2f8f8" opacity={0.24} />
      </g>
    )}
  </g>
);

/** Gray audio-guide box; `glow` runs the warm amber seam, `beep` flashes the amber readout. */
const GuideBox: React.FC<{ x: number; y: number; s?: number; glow?: number; beep?: number }> = ({ x, y, s = 1, glow = 0, beep = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-92} y={-124} width={184} height={248} rx={26} fill="#b9bec6" stroke={O} strokeWidth={6} />
    <rect x={-70} y={-104} width={140} height={70} rx={8} fill="#5b6169" stroke={O} strokeWidth={4} />
    <circle cx={0} cy={48} r={16} fill="#6f757d" stroke={O} strokeWidth={4} />
    <rect x={-84} y={-128} width={168} height={9} rx={4} fill={AMBER} opacity={0.25 + glow * 0.75} />
    <rect x={-84} y={112} width={168} height={9} rx={4} fill={AMBER} opacity={0.15 + glow * 0.5} />
    {beep > 0.02 && (
      <text x={0} y={92} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={42} fill={AMBER} opacity={beep}>
        BEEP.
      </text>
    )}
  </g>
);

/** Thin amber waveform pulses (guide tones). */
const Wave: React.FC<{ x: number; y: number; lf: number; s?: number; tight?: number }> = ({ x, y, lf, s = 1, tight = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} style={{ mixBlendMode: "screen" }}>
    {[0, 1, 2, 3].map((i) => {
      const p = ((lf + i * 9) % 36) / 36;
      const r = (26 + p * 150) * tight;
      return <path key={i} d={`M ${-r} 0 Q 0 ${-p * 22 * tight} ${r} 0`} fill="none" stroke={AMBER} strokeWidth={3.5} opacity={(1 - p) * 0.8} strokeLinecap="round" />;
    })}
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const h = (0.3 + Math.abs(Math.sin(lf * 0.5 + i))) * 26 * tight;
      return <line key={`b${i}`} x1={-60 + i * 24} y1={-h} x2={-60 + i * 24} y2={h} stroke={AMBER} strokeWidth={3} opacity={0.5} strokeLinecap="round" />;
    })}
  </g>
);

/** Cool, muted wash for the desaturated "what-if" cutaways (never red). */
const CoolVeil: React.FC<{ k?: number }> = ({ k = 0.2 }) => <rect x={0} y={0} width={1920} height={1080} fill="#7f95a5" opacity={k} style={{ mixBlendMode: "multiply" }} />;
const FluorWash: React.FC<{ k?: number }> = ({ k = 0.1 }) => <rect x={0} y={0} width={1920} height={1080} fill="#eaf4f4" opacity={k} style={{ mixBlendMode: "screen" }} />;

/* --------------------------------------------------------------- Shot 128 — RULE 04 card (amber pulse) */
const Shot128: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={324.0} b={325.4} bg="#070a0d" grade="day" grain={false} vig={0.4} from={[960, 540, 1.0]} to={[960, 540, 1.06]}>
    {({ lf }) => {
      const t = ease(lf, 2, 8);
      const pulse = (lf % 34) / 34;
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#070a0d" />
          <g transform="translate(960 540)" opacity={t}>
            <rect x={-430} y={-250} width={860} height={500} rx={16} fill="#0f1319" stroke="#2a333c" strokeWidth={4} />
            <circle cx={0} cy={-36} r={150 + pulse * 30} fill="none" stroke={AMBER} strokeWidth={4} opacity={(1 - pulse) * 0.5} />
            <circle cx={0} cy={-36} r={150} fill={AMBER} opacity={0.05 + (1 - pulse) * 0.05} style={{ mixBlendMode: "screen" }} />
            <text x={0} y={-160} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={72} fill={WHITE} letterSpacing="0.12em">
              RULE 04
            </text>
            {/* reaching hand icon, crossed out in amber */}
            <g transform="translate(0 -20)">
              <g transform="translate(-30 -14) rotate(-14)">
                <ellipse cx={0} cy={0} rx={52} ry={68} fill="#3a4650" stroke="#8a929a" strokeWidth={6} />
                <path d="M -38 -38 L -58 -116 M -12 -50 L -16 -136 M 16 -50 L 24 -130 M 42 -32 L 60 -104" stroke="#8a929a" strokeWidth={11} strokeLinecap="round" />
              </g>
              <line x1={-130} y1={-72} x2={130} y2={72} stroke={AMBER} strokeWidth={13} strokeLinecap="round" />
            </g>
            <text x={0} y={212} textAnchor="middle" fontFamily={hand} fontSize={50} fill="#c9c2b4">
              never reach down
            </text>
          </g>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 129 — 3-cut rapid callback */
const Shot129: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={325.4} b={328.1} bg="#070a0d" grade="day" grain={false} vig={0.36} from={[960, 540, 1.0]} to={[960, 540, 1.05]}>
    {({ lf, dur }) => {
      const third = dur / 3;
      const ph = lf < third ? 0 : lf < third * 2 ? 1 : 2;
      const pulse = (lf % 24) / 24;
      return (
        <g>
          {ph === 0 && (
            <g>
              <rect x={0} y={0} width={1920} height={1080} fill="#070a0d" />
              <g transform="translate(960 540)">
                <rect x={-560} y={-330} width={1120} height={660} rx={10} fill="#0b0f13" stroke="#2a333c" strokeWidth={4} />
                {[-280, 0, 280].map((x) => (
                  <line key={x} x1={x} y1={-310} x2={x} y2={310} stroke="#1b242c" strokeWidth={2} />
                ))}
                {[-160, 160].map((yy) => (
                  <line key={yy} x1={-540} y1={yy} x2={540} y2={yy} stroke="#1b242c" strokeWidth={2} />
                ))}
                <rect x={160} y={-280} width={380} height={560} fill="#05070a" stroke={AMBER_D} strokeWidth={3} />
                <text x={350} y={-220} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={34} fill={AMBER}>
                  ZONE 4
                </text>
                <text x={350} y={-176} textAnchor="middle" fontFamily={mono} fontSize={22} fill={AMBER_D}>
                  STAFF CORRIDOR
                </text>
                <circle cx={350} cy={40} r={16 + pulse * 34} fill="none" stroke={AMBER} strokeWidth={3} opacity={(1 - pulse) * 0.6} />
              </g>
            </g>
          )}
          {ph === 1 && (
            <g>
              <rect x={0} y={0} width={1920} height={1080} fill="#20262b" />
              <LinoFloor y={640} fill={LINO} lit={0.2} />
              <ChildSneaker x={760} y={760} s={1.8} rot={8} />
              <path d={`M ${980 + (lf % third) * 6} 700 C 1180 660, 1420 690, 1600 640 L 1760 760 L 960 820 Z`} fill="#0c0f12" opacity={0.72} />
            </g>
          )}
          {ph === 2 && (
            <g>
              <rect x={0} y={0} width={1920} height={1080} fill="#1b2026" />
              <g transform="translate(960 540) rotate(-3)">
                <rect x={-150} y={-210} width={300} height={420} rx={6} fill="#fdfcf8" stroke={O} strokeWidth={6} />
                <rect x={-134} y={-194} width={268} height={14} rx={3} fill="#d9d3c2" />
              </g>
            </g>
          )}
          {/* crisp snap flashes at the two cuts */}
          <rect x={0} y={0} width={1920} height={1080} fill="#fff" opacity={Math.abs(lf - third) < 2 || Math.abs(lf - third * 2) < 2 ? 0.2 : 0} style={{ mixBlendMode: "screen" }} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 130 — close, harsh fluorescent entry */
const Shot130: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={328.1} b={330.2} bg="#20262b" grade="corridor" vig={0.4} from={[980, 620, 2.3]} to={[980, 630, 2.42]}>
    {({ lf }) => {
      const wash = ease(lf, 2, 14);
      const speaking = isSpeaking(f, "narrator");
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#20262b" />
          <g transform="translate(960 1380) scale(2.5)">
            <Guy
              {...PROTAGONIST}
              id="s130-you"
              f={lf}
              x={0}
              y={0}
              s={1}
              still
              eyes="dot"
              brows="flat"
              look={0.05}
              lookY={0.08}
              mouth="flat"
              bob={speaking ? 1.5 : 0.6}
              armL={-14}
              armR={-14}
            />
          </g>
          <rect x={0} y={0} width={1920} height={560} fill={FLUOR} opacity={wash * 0.16} style={{ mixBlendMode: "screen" }} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 131 — tight insert: hand ready, boots */
const Shot131: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={330.2} b={333.6} bg="#242a30" grade="corridor" vig={0.42} from={[980, 620, 1.5]} to={[1040, 620, 1.6]}>
    {({ lf }) => {
      const reach = Math.sin(lf * 0.14) * 5;
      const step = Math.sin(lf * 0.4) * 8;
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#242a30" />
          <path d="M 240 1080 C 260 620, 580 440, 980 440 L 1820 440 L 1820 1080 Z" fill={BLUE} stroke={O} strokeWidth={7} />
          <path d="M 380 900 C 440 700, 700 600, 980 600" stroke="#3a588c" strokeWidth={16} fill="none" />
          <g transform={`translate(${1220 + reach} 600)`}>
            <ellipse cx={0} cy={0} rx={84} ry={104} fill={SKIN.light} stroke={O} strokeWidth={6} transform="rotate(14)" />
            <path d="M -42 -72 L -56 -164 M -10 -76 L -8 -172 M 24 -72 L 34 -160 M 54 -54 L 74 -134" stroke={O} strokeWidth={11} strokeLinecap="round" />
          </g>
          <g transform="translate(560 1010)">
            <Boot x={0} y={step} s={1.5} cuff={BLUE} />
            <Boot x={210} y={-step} s={1.5} flip cuff={BLUE} />
          </g>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 132 — heavy steel EMPLOYEES ONLY door */
const Shot132: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={333.6} b={336.9} bg="#15181c" grade="corridor" vig={0.42} from={[960, 580, 1.06]} to={[960, 570, 1.14]}>
    {({ lf }) => {
      const push = ease(lf, 4, 22);
      const spill = 0.35 + push * 0.65;
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#15181c" />
          <rect x={-300} y={0} width={2520} height={820} fill="#22262b" />
          <LinoFloor y={820} fill="#7f857f" lit={0.18} />
          <g transform="translate(1060 300)">
            <rect x={-240} y={0} width={480} height={560} fill="#0d0f12" stroke="#0d0f12" strokeWidth={6} />
            <g transform={`translate(${-230 - push * 40} 0) rotate(${-push * 12} 0 560)`}>
              <rect x={0} y={0} width={460} height={560} rx={4} fill="#5f7c86" stroke={O} strokeWidth={6} />
              <rect x={18} y={18} width={424} height={524} rx={3} fill="none" stroke="#43565c" strokeWidth={3} />
              <rect x={-4} y={190} width={28} height={70} rx={6} fill="#c9d0d4" stroke={O} strokeWidth={3} />
              <rect x={-4} y={300} width={28} height={70} rx={6} fill="#c9d0d4" stroke={O} strokeWidth={3} />
              <g transform="translate(230 130)">
                <rect x={-150} y={-48} width={300} height={96} rx={6} fill="#1d2327" stroke={O} strokeWidth={4} />
                <text x={0} y={-8} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={30} fill="#e8eef0">
                  EMPLOYEES
                </text>
                <text x={0} y={30} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={26} fill="#e8eef0">
                  ONLY
                </text>
              </g>
            </g>
            <path d={`M 10 20 L ${60 + push * 120} 20 L ${260 + push * 240} 700 L 10 700 Z`} fill="#f4f8f8" opacity={spill * 0.6} style={{ mixBlendMode: "screen" }} />
          </g>
          <Guy {...GUARD} id="s132-guard" f={lf} x={980} y={1010} s={1.05} walk={lf * 0.4} back mouth="flat" armL={-16} armR={78} />
          <Guy {...PROTAGONIST} id="s132-you" f={lf} x={800} y={1010} s={0.98} walk={lf * 0.4} back mouth="flat" armL={-16} armR={-20} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 133 — narrow corridor, crates & paint cans */
const Shot133: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={336.9} b={339.4} bg={COLD} grade="corridor" vig={0.34} from={[960, 560, 1.05]} to={[1180, 560, 1.12]}>
    {({ lf }) => (
      <g>
        <StaffCorridorSet camX={lf * 2.2} />
        <FluorTube x={360} y={30} s={0.9} />
        <FluorTube x={1040} y={30} s={0.9} />
        <FluorTube x={1720} y={30} s={0.9} />
        <Guy {...GUARD} id="s133-guard" f={lf} x={840} y={1000} s={0.9} walk={lf * 0.5} back mouth="flat" armL={-16} armR={-20} />
        <Guy {...PROTAGONIST} id="s133-you" f={lf} x={1010} y={1000} s={0.9} walk={lf * 0.5} back mouth="flat" armL={-16} armR={-20} />
        <FluorWash k={0.08} />
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 134 — low floor, canvas tarp + glass to the left */
const Shot134: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={339.4} b={342.7} bg="#2c3238" grade="corridor" vig={0.4} from={[900, 840, 1.5]} to={[1080, 830, 1.62]} shake={1}>
    {({ lf }) => {
      const drag = Math.sin(lf * 0.05) * 4;
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#2c3238" />
          <LinoFloor y={430} fill={LINO} lit={0.18} />
          {/* glass windows into the restoration lab, left */}
          <rect x={-300} y={0} width={520} height={470} fill="#cfe0e4" opacity={0.5} stroke={O} strokeWidth={5} />
          <path d="M -240 20 L -60 400" stroke="rgba(255,255,255,0.55)" strokeWidth={10} strokeLinecap="round" />
          {/* heavy draped canvas tarp bulging at baseboard height ahead */}
          <path d={`M 720 470 C 820 380, 1140 380, 1280 470 L 1300 560 L 700 560 Z`} fill="#a49d88" stroke={O} strokeWidth={5} />
          <path d={`M 760 468 C 900 ${410 + drag}, 1120 ${410 + drag}, 1240 470`} fill="none" stroke="#8a8471" strokeWidth={5} />
          <path d="M 820 500 C 980 470, 1100 490, 1200 520" fill="none" stroke="#bdb6a0" strokeWidth={4} opacity={0.7} />
          <rect x={0} y={560} width={1920} height={520} fill="#0c0f12" opacity={0.35} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 135 — wide glass windows, restoration workshop */
const Shot135: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={342.7} b={344.6} bg="#333a40" grade="corridor" vig={0.36} from={[960, 560, 1.5]} to={[1040, 560, 1.6]}>
    {({ lf }) => (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill="#333a40" />
        <LinoFloor y={860} fill={LINO} lit={0.14} />
        {/* long glass wall with mullions into the bright lab */}
        <g>
          <rect x={140} y={230} width={1640} height={520} rx={6} fill="#dcebe9" opacity={0.55} stroke={O} strokeWidth={6} />
          {[140, 550, 960, 1370, 1780].map((mx) => (
            <rect key={mx} x={mx - 10} y={230} width={20} height={520} fill="#a9c2c8" stroke={O} strokeWidth={2} />
          ))}
          {/* vague lab silhouettes + bench inside */}
          <rect x={220} y={560} width={1500} height={26} fill="#8aa0a4" />
          {[[360, 470], [700, 452], [1180, 476], [1520, 458]].map(([cx, cy], i) => (
            <g key={i} transform={`translate(${cx} ${cy})`}>
              <circle cx={0} cy={-90} r={30} fill="#9fb3b3" />
              <path d="M -46 -54 C -34 -6, -40 56, -34 90 L 34 90 C 40 56, 34 -6, 46 -54 Z" fill="#9fb3b3" />
            </g>
          ))}
          <path d="M 200 260 L 420 720" stroke="rgba(255,255,255,0.5)" strokeWidth={12} strokeLinecap="round" />
        </g>
        <FluorTube x={400} y={60} s={0.85} />
        <FluorTube x={1200} y={60} s={0.85} />
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 136 — close on glass: machinery wakes */
const Shot136: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={344.6} b={346.5} bg="#2b3238" grade="corridor" vig={0.38} from={[1180, 560, 1.6]} to={[1300, 560, 1.72]}>
    {({ lf }) => {
      const whir = Math.sin(lf * 0.9) * 1.5;
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#2b3238" />
          {/* glass pane edges */}
          <rect x={0} y={0} width={1920} height={1080} fill="none" />
          <rect x={300} y={120} width={1360} height={840} rx={6} fill="#dcebe9" opacity={0.25} stroke="#a9c2c8" strokeWidth={5} />
          <rect x={980} y={470} width={520} height={200} fill="#8aa0a4" stroke={O} strokeWidth={4} />
          <rect x={1020} y={440} width={60} height={30} fill="#c9d2d2" stroke={O} strokeWidth={2} />
          <g transform={`translate(1120 ${470 + whir}) scale(1.35)`}>
            <ThermalPrinter x={0} y={0} s={1} progress={0.1} lines={["", "", ""]} />
          </g>
          <path d="M 360 180 L 620 940" stroke="rgba(255,255,255,0.4)" strokeWidth={12} strokeLinecap="round" />
          <rect x={0} y={0} width={1920} height={1080} fill="#0c1014" opacity={0.16} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 137 — floor macro: red sneaker emerges */
const Shot137: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={346.5} b={348.6} bg="#2c3238" grade="corridor" vig={0.4} from={[820, 760, 1.7]} to={[980, 760, 1.82]}>
    {({ lf }) => {
      const slide = ease(lf, 2, dur10(lf));
      const x = 700 + slide * 300;
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#2c3238" />
          <LinoFloor y={470} fill={LINO} lit={0.22} />
          {/* tarp gap the sneaker slides out from */}
          <path d="M -100 470 C 120 360, 520 360, 700 470 L 700 560 L -100 560 Z" fill="#a49d88" stroke={O} strokeWidth={5} />
          <path d="M 40 462 C 240 402, 520 410, 660 470" fill="none" stroke="#8a8471" strokeWidth={6} />
          <ChildSneaker x={x} y={560} s={2.6} rot={6} />
          {/* soft rubber-on-tile skid */}
          <path d={`M 640 578 Q ${x - 60} 596 ${x + 40} 578`} fill="none" stroke="#cdd2cd" strokeWidth={5} opacity={0.5} strokeDasharray="18 12" />
        </g>
      );
    }}
  </Shot>
);

const dur10 = (lf: number) => Math.max(6, lf * 0.4 + 6);

/* --------------------------------------------------------------- Shot 138 — sneaker slides across the linoleum */
const Shot138: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={348.6} b={350.6} bg="#2c3238" grade="corridor" vig={0.4} from={[760, 700, 1.55]} to={[1260, 700, 1.6]} shake={1}>
    {({ lf }) => {
      const x = 620 + lf * 12;
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#2c3238" />
          <LinoFloor y={470} fill={LINO} lit={0.22} />
          <ChildSneaker x={x} y={600} s={2.7} rot={5} />
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1={x - 120 - i * 70} y1={580 + i * 14} x2={x - 40 - i * 70} y2={580 + i * 14} stroke="#cdd2cd" strokeWidth={5} opacity={0.45 - i * 0.08} strokeLinecap="round" />
          ))}
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 139 — low ECU: sneaker taps the left boot */
const Shot139: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={350.6} b={352.4} bg="#272d33" grade="corridor" vig={0.42} from={[900, 780, 1.8]} to={[980, 780, 1.9]}>
    {({ lf }) => {
      const tap = Math.max(0, Math.sin(lf * 0.5)) * 10;
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#272d33" />
          <LinoFloor y={560} fill={LINO} lit={0.24} />
          {/* protagonist left boot toe */}
          <g transform="translate(1120 700) scale(1.9)">
            <Boot x={0} y={0} s={1} cuff={BLUE} />
          </g>
          {/* red sneaker nosing in from the left, tapping */}
          <g transform={`translate(${760 + tap} 812)`}>
            <ChildSneaker x={0} y={0} s={3.0} rot={-6} />
          </g>
          {tap > 2 && <circle cx={820 + tap} cy={808} r={26} fill="none" stroke="#e6ebe6" strokeWidth={3} opacity={0.4} />}
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 140 — close, eyes snap down */
const Shot140: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={352.4} b={354.3} bg="#1b2026" grade="corridor" vig={0.44} from={[960, 560, 2.0]} to={[960, 580, 2.14]} snap={{ at: 4, zoom: 2.35, dur: 5 }}>
    {({ lf }) => {
      const wid = ease(lf, 2, 10);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#1b2026" />
          <g transform="translate(960 1340) scale(2.6)">
            <Guy {...PROTAGONIST} id="s140-you" f={lf} x={0} y={0} s={1} still eyes="wide" brows="up" look={0.05} lookY={0.45} mouth="o" armL={-14} armR={-14} />
          </g>
          <rect x={0} y={0} width={1920} height={1080} fill={FLUOR} opacity={0.04 + wid * 0.04} style={{ mixBlendMode: "screen" }} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 141 — desaturated what-if #1: crouch down */
const Shot141: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={354.3} b={357.2} bg="#3c464e" grade="day" vig={0.42} from={[960, 620, 1.2]} to={[960, 600, 1.3]}>
    {({ lf }) => {
      const crouch = ease(lf, 3, 24);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#3c464e" />
          <LinoFloor y={760} fill="#7c847f" lit={0} />
          {/* muted crouching figure, knees bending */}
          <g transform={`translate(900 ${900 - crouch * 10})`}>
            <circle cx={0} cy={-150 - crouch * 56} r={50} fill="#5a6670" stroke={O} strokeWidth={5} />
            <path d={`M -76 ${-108 - crouch * 56} C ${-60 - crouch * 20} ${-20}, ${-70} ${60}, -60 120 L 60 120 C 40 60, 30 -20, 76 ${-108 - crouch * 56} Z`} fill="#4a5560" stroke={O} strokeWidth={5} />
            <path d={`M -40 ${40 - crouch * 40} L -70 ${120}`} stroke={O} strokeWidth={9} strokeLinecap="round" />
            <path d={`M 40 ${40 - crouch * 40} L 70 ${120}`} stroke={O} strokeWidth={9} strokeLinecap="round" />
          </g>
          <CoolVeil k={0.24} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 142 — desaturated what-if #2: reach for the tarp */
const Shot142: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={357.2} b={359.9} bg="#39434b" grade="day" vig={0.42} from={[980, 620, 1.35]} to={[980, 640, 1.44]}>
    {({ lf }) => {
      const reach = ease(lf, 3, 22);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#39434b" />
          <LinoFloor y={720} fill="#79817c" lit={0} />
          <path d="M 360 720 C 460 600, 780 600, 940 720 L 960 820 L 340 820 Z" fill="#8d938c" stroke={O} strokeWidth={5} />
          {/* muted hands reaching toward the tarp edge */}
          <g transform={`translate(${760 + reach * 90} ${640 - reach * 30})`}>
            <ellipse cx={0} cy={0} rx={80} ry={66} fill="#9aa0a4" stroke={O} strokeWidth={6} transform="rotate(-16)" />
            <path d="M -36 -50 L -84 -108 M -8 -54 L -30 -122 M 24 -48 L 24 -118 M 52 -30 L 82 -86" stroke="#9aa0a4" strokeWidth={16} strokeLinecap="round" />
          </g>
          <CoolVeil k={0.24} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 143 — desaturated what-if: pause under the sheet */
const Shot143: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={359.9} b={362.6} bg="#333d44" grade="day" vig={0.44} from={[960, 640, 1.4]} to={[960, 640, 1.5]}>
    {({ lf }) => {
      const hold = ease(lf, 2, 10);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#333d44" />
          <LinoFloor y={760} fill="#707873" lit={0} />
          {/* tarp corner lifted a hair */}
          <path d={`M 700 620 C 900 520, 1240 520, 1400 620 L 1400 760 L 700 760 Z`} fill="#8d938c" stroke={O} strokeWidth={5} />
          <path d={`M 700 620 C 820 ${560 - hold * 26}, 1000 ${540 - hold * 30}, 1080 600`} fill="none" stroke="#a8aea6" strokeWidth={6} />
          <g transform={`translate(900 520) rotate(${-hold * 8})`}>
            <ellipse cx={0} cy={0} rx={70} ry={58} fill="#9aa0a4" stroke={O} strokeWidth={6} />
            <path d="M -30 -44 L -62 -92 M -4 -46 L -20 -104 M 22 -40 L 30 -100" stroke="#9aa0a4" strokeWidth={14} strokeLinecap="round" />
          </g>
          <CoolVeil k={0.26} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 144 — the guide ticks once */
const Shot144: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={362.6} b={364.8} bg="#1a1f26" grade="corridor" vig={0.4} from={[960, 620, 1.7]} to={[960, 610, 1.8]}>
    {({ lf }) => {
      const glow = 0.5 + 0.5 * Math.sin(lf / 6);
      const knob = 0.5 - 0.5 * Math.cos(lf / 9);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#1a1f26" />
          <g transform="translate(960 1320) scale(2.2)">
            <Guy
              {...PROTAGONIST}
              id="s144-you"
              f={lf}
              x={0}
              y={0}
              s={1}
              still
              lookY={0.22}
              mouth="flat"
              armL={-14}
              armR={-74}
              armLenR={76}
              front={
                <g>
                  <AudioGuideLanyard y={-150} />
                  <circle cx={0} cy={-126} r={5} fill={GREEN} opacity={0.85} />
                  <circle cx={0} cy={-126} r={10 + glow * 6} fill={GREEN} opacity={0.16} />
                </g>
              }
            />
          </g>
          {/* single amber tick mark above the box */}
          <g transform="translate(960 470)" opacity={knob}>
            <line x1={-26} y1={-18} x2={26} y2={-18} stroke={AMBER} strokeWidth={6} strokeLinecap="round" />
            <line x1={0} y1={-30} x2={0} y2={6} stroke={AMBER} strokeWidth={6} strokeLinecap="round" opacity={0.4} />
          </g>
          <ellipse cx={960} cy={640} rx={220} ry={140} fill={AMBER} opacity={0.04 + glow * 0.03} style={{ mixBlendMode: "screen" }} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 145 — BEEP (ECU audio-guide box) */
const Shot145: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={364.8} b={365.8} bg="#15191f" grade="corridor" vig={0.4} from={[960, 560, 1.8]} to={[960, 550, 1.92]}>
    {({ lf }) => {
      const beep = Math.sin((lf / 30) * Math.PI);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#15191f" />
          <GuideBox x={960} y={560} s={2.2} glow={0.4 + beep * 0.6} beep={Math.max(0, beep)} />
          <Wave x={960} y={430} lf={lf} s={1.5} tight={0.6} />
          <rect x={0} y={0} width={1920} height={1080} fill={AMBER} opacity={0.04 + beep * 0.05} style={{ mixBlendMode: "screen" }} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 146 — low ground kick */
const Shot146: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={365.8} b={367.4} bg="#272d33" grade="corridor" vig={0.42} from={[900, 800, 1.7]} to={[1100, 790, 1.8]} shake={1}>
    {({ lf }) => {
      const swing = easeIn(lf, 0, 14);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#272d33" />
          <LinoFloor y={520} fill={LINO} lit={0.2} />
          {/* swinging left boot */}
          <g transform={`translate(${820 + swing * 220} ${700 - Math.sin(swing * Math.PI) * 60}) rotate(${-40 + swing * 50})`}>
            <Boot x={0} y={0} s={1.9} cuff={BLUE} />
          </g>
          {/* red sneaker knocked loose */}
          <g transform={`translate(${1160 + swing * 160} ${806 - swing * 40}) rotate(${swing * 60})`}>
            <ChildSneaker x={0} y={0} s={2.6} rot={0} />
          </g>
          {/* impact pock */}
          {swing > 0.2 && <circle cx={1120} cy={812} r={14 + swing * 30} fill="none" stroke="#e6ebe6" strokeWidth={3} opacity={(1 - swing) * 0.6} />}
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 147 — wide floor: shoe spins away, boots march */
const Shot147: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={367.4} b={368.9} bg="#2c3238" grade="corridor" vig={0.4} from={[900, 820, 1.5]} to={[1150, 815, 1.55]} shake={1}>
    {({ lf }) => {
      const x = 1180 + lf * 16;
      const y = 720 + Math.abs(Math.sin(lf * 0.3)) * 40;
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#2c3238" />
          <LinoFloor y={470} fill={LINO} lit={0.2} />
          {/* spinning sneaker away toward the baseboard */}
          <ChildSneaker x={x} y={y} s={2.4} rot={x * 0.6} />
          <ChildSneaker x={x - 190} y={y - 4} s={1.6} rot={x * 0.4} />
          {/* boots marching straight past, not looking back */}
          <g transform={`translate(${560 + lf * 12} 980)`}>
            <Boot x={0} y={Math.sin(lf * 0.4) * 8} s={1.6} cuff={BLUE} />
            <Boot x={200} y={-Math.sin(lf * 0.4) * 8} s={1.6} flip cuff={BLUE} />
          </g>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 148 — side tracking glass: printer whirs awake */
const Shot148: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={368.9} b={372.4} bg="#2b3238" grade="corridor" vig={0.38} from={[700, 560, 1.5]} to={[1250, 560, 1.55]}>
    {({ lf }) => {
      const whir = Math.sin(lf * 1.1) * 2;
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#2b3238" />
          <LinoFloor y={860} fill={LINO} lit={0.14} />
          <rect x={140} y={210} width={1640} height={560} rx={6} fill="#dcebe9" opacity={0.45} stroke={O} strokeWidth={6} />
          {[140, 550, 960, 1370, 1780].map((mx) => (
            <rect key={mx} x={mx - 10} y={210} width={20} height={560} fill="#a9c2c8" stroke={O} strokeWidth={2} />
          ))}
          <rect x={640} y={520} width={640} height={26} fill="#8aa0a4" />
          <g transform={`translate(900 ${540 + whir}) scale(1.3)`}>
            <ThermalPrinter x={0} y={-40} s={1} progress={0.15} lines={["", "", ""]} />
          </g>
          <path d="M 200 240 L 460 900" stroke="rgba(255,255,255,0.45)" strokeWidth={12} strokeLinecap="round" />
          {/* walking protagonist silhouette through the glass, left→right */}
          <g opacity={0.5}>
            <Guy {...PROTAGONIST} id="s148-you" f={lf} x={420 + lf * 6} y={1000} s={0.7} walk={lf * 1.1} mouth="flat" armL={-14} armR={-14} />
          </g>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 149 — macro through glass: card feeds out */
const Shot149: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={372.4} b={375.8} bg="#2b3238" grade="corridor" vig={0.4} from={[960, 560, 1.7]} to={[960, 580, 1.82]}>
    {({ lf }) => {
      const feed = ease(lf, 2, 26);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#2b3238" />
          {/* stainless bench + slot */}
          <rect x={0} y={560} width={1920} height={60} fill="#9aa8ac" stroke={O} strokeWidth={4} />
          <rect x={640} y={300} width={640} height={70} rx={8} fill="#d7d2c6" stroke={O} strokeWidth={5} />
          <rect x={700} y={340} width={520} height={20} rx={4} fill="#3a3d42" />
          <circle cx={1264} cy={318} r={7} fill={GREEN} />
          {/* fresh white card sliding out onto the bench */}
          <g transform={`translate(960 ${380 + feed * 120})`}>
            <rect x={-260} y={-18} width={520} height={150} rx={4} fill="#fdfcf8" stroke={O} strokeWidth={4} />
            <rect x={-244} y={-4} width={488} height={12} rx={3} fill="#e6e1d4" opacity={0.7} />
          </g>
          <rect x={0} y={0} width={1920} height={1080} fill="#0c1014" opacity={0.14} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 150 — ECU card Line 1: BLUE JACKET */
const Shot150: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={375.8} b={379.2} bg="#20262b" grade="day" grain={false} vig={0.4} from={[960, 540, 1.35]} to={[960, 540, 1.42]}>
    {({ lf }) => {
      const k1 = ease(lf, 4, 24);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#20262b" />
          <ExhibitCard x={960} y={540} k1={k1} k2={0} k3={0} />
          <rect x={0} y={0} width={1920} height={1080} fill="#eef4f4" opacity={0.04} style={{ mixBlendMode: "screen" }} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 151 — ECU card Line 2: ENTERED: 2:14 PM */
const Shot151: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={379.2} b={382.7} bg="#20262b" grade="day" grain={false} vig={0.4} from={[960, 560, 1.45]} to={[960, 560, 1.52]}>
    {({ lf }) => {
      const k2 = ease(lf, 3, 22);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#20262b" />
          <ExhibitCard x={960} y={560} k1={1} k2={k2} k3={0} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 152 — ECU blank line stalls as the shoulder passes */
const Shot152: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={382.7} b={386.2} bg="#20262b" grade="corridor" vig={0.4} from={[1020, 560, 1.35]} to={[1300, 560, 1.4]}>
    {({ lf }) => {
      const k3 = ease(lf, 2, 18);
      const off = ease(lf, 10, 40);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#20262b" />
          <ExhibitCard x={1020} y={560} k1={1} k2={1} k3={k3} stall />
          {/* blue shoulder passing out of range, left → off-right */}
          <path d={`M ${300 + off * 1200} 1080 C ${340 + off * 1200} 640, ${560 + off * 1200} 520, ${760 + off * 1200} 520 L ${1500 + off * 1200} 520 L ${1500 + off * 1200} 1080 Z`} fill={BLUE} stroke={O} strokeWidth={7} opacity={0.92} />
          <rect x={0} y={0} width={1920} height={1080} fill="#0c1014" opacity={0.1} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 153 — wide inside workshop */
const Shot153: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={386.2} b={388.6} bg="#dfe6e6" grade="corridor" vig={0.36} from={[960, 560, 1.06]} to={[1100, 560, 1.12]}>
    {({ lf }) => (
      <g>
        <WorkshopSet camX={lf * 1.6} track={0} count={4} />
        <FluorWash k={0.09} />
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 154 — medium row through glass, four rigid */
const Shot154: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={388.6} b={391.2} bg="#cfd8d8" grade="corridor" vig={0.38} from={[960, 620, 1.3]} to={[1180, 620, 1.36]}>
    {({ lf, dur }) => {
      const track = interpolate(lf, [0, dur], [-0.8, 0.8], clamp);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#cfd8d8" />
          <rect x={-300} y={0} width={2520} height={820} fill="#d7dede" stroke={O} strokeWidth={3} />
          <rect x={-300} y={820} width={2520} height={260} fill="#b8c0c0" stroke={O} strokeWidth={4} />
          <FluorTube x={500} y={30} s={0.9} />
          <FluorTube x={1300} y={30} s={0.9} />
          <FrozenVisitorRowInline track={track} />
          {/* glass mullion overlay */}
          {[300, 900, 1500].map((mx) => (
            <rect key={mx} x={mx - 12} y={0} width={24} height={1080} fill="#a9c2c8" opacity={0.5} />
          ))}
        </g>
      );
    }}
  </Shot>
);

/* local wrapper so Shot154 keeps a unique Guy id base per frame */
const FrozenVisitorRowInline: React.FC<{ track: number }> = ({ track }) => (
  <>
    {[0, 1, 2, 3].map((i) => (
      <DustShoePlate key={`p${i}`} x={480 + i * 320} y={1004} s={0.55} variant={i % 2 === 0 ? "sneaker" : "leather"} dust={0.9} />
    ))}
    <FrozenVisitorRow x={960} y={1004} s={1.05} track={track} count={4} spacing={320} idBase="s154" />
  </>
);

/* --------------------------------------------------------------- Shot 155 — macro: the silent visitors up close */
const Shot155: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={391.2} b={393.3} bg="#c6cfcf" grade="corridor" vig={0.4} from={[960, 600, 1.5]} to={[1120, 600, 1.56]}>
    {({ lf, dur }) => {
      const track = interpolate(lf, [0, dur], [-0.6, 0.7], clamp);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#c6cfcf" />
          {[520, 900, 1280, 1660].map((cx, i) => (
            <g key={i} transform={`translate(${cx} 500)`}>
              <circle cx={0} cy={0} r={150} fill="#e6d2b8" stroke={O} strokeWidth={7} />
              <circle cx={0} cy={0} r={150} fill="none" stroke="#b9a48a" strokeWidth={3} />
              {/* hair cap */}
              <path d="M -150 -30 C -150 -150, 150 -150, 150 -30 C 90 -80, -90 -80, -150 -30 Z" fill={["#3c261a", "#2a2118", "#241a12", "#33302b"][i]} stroke={O} strokeWidth={4} />
              {/* unblinking eyes tracking in unison */}
              <circle cx={-46 + track * 8} cy={18} r={30} fill="#fff" stroke={O} strokeWidth={4} />
              <circle cx={46 + track * 8} cy={18} r={30} fill="#fff" stroke={O} strokeWidth={4} />
              <circle cx={-46 + track * 16} cy={18} r={13} fill="#141414" />
              <circle cx={46 + track * 16} cy={18} r={13} fill="#141414" />
              <path d="M -24 100 H 24" stroke={O} strokeWidth={7} strokeLinecap="round" />
            </g>
          ))}
          <rect x={0} y={0} width={1920} height={1080} fill="#0c1014" opacity={0.06} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 156 — macro: grey dust fused around the shoes */
const Shot156: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={393.3} b={396.0} bg="#3a4046" grade="corridor" vig={0.42} from={[960, 620, 1.5]} to={[1080, 630, 1.6]}>
    {({ lf }) => {
      const crumble = Math.sin(lf * 0.15) * 2;
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#3a4046" />
          <rect x={-300} y={0} width={2520} height={500} fill="#2b3138" />
          <DustShoePlate x={960} y={560 + crumble} s={1.7} variant="sneaker" dust={1} />
          <text x={960} y={960} textAnchor="middle" fontFamily={mono} fontSize={24} fill="#7a858c" letterSpacing="0.14em">
            SOLE — SEALED
          </text>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 157 — macro: second pair, leather, on the plate */
const Shot157: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={396.0} b={399.3} bg="#3a4046" grade="corridor" vig={0.42} from={[1100, 620, 1.5]} to={[900, 640, 1.6]}>
    {({ lf }) => {
      const crumble = Math.sin(lf * 0.12) * 2;
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#3a4046" />
          <rect x={-300} y={0} width={2520} height={500} fill="#2b3138" />
          <DustShoePlate x={960} y={580 + crumble} s={1.7} variant="leather" dust={1} />
          <text x={960} y={980} textAnchor="middle" fontFamily={mono} fontSize={24} fill="#7a858c" letterSpacing="0.14em">
            REAL LACES · REAL FABRIC · ZERO CARVING
          </text>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 158 — tracking past faces, pupils in unison */
const Shot158: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={399.3} b={402.3} bg="#c6cfcf" grade="corridor" vig={0.4} from={[600, 560, 1.35]} to={[1500, 560, 1.4]}>
    {({ lf, dur }) => {
      const track = interpolate(lf, [0, dur], [-1, 1], clamp);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#c6cfcf" />
          {[340, 700, 1060, 1420, 1780].map((cx, i) => (
            <g key={i} transform={`translate(${cx} 540)`}>
              <circle cx={0} cy={0} r={115} fill={["#f3cfae", "#e0aa7e", "#b97c52", "#f3cfae", "#7c4f33"][i]} stroke={O} strokeWidth={6} />
              <path d="M -115 -20 C -115 -120, 115 -120, 115 -20 C 60 -60, -60 -60, -115 -20 Z" fill="#241a12" stroke={O} strokeWidth={4} />
              <circle cx={-32 + track * 10} cy={14} r={22} fill="#fff" stroke={O} strokeWidth={3} />
              <circle cx={32 + track * 10} cy={14} r={22} fill="#fff" stroke={O} strokeWidth={3} />
              <circle cx={-32 + track * 20} cy={14} r={10} fill="#141414" />
              <circle cx={32 + track * 20} cy={14} r={10} fill="#141414" />
            </g>
          ))}
          {/* glass seam the face row slides behind */}
          {[520, 1240].map((mx) => (
            <rect key={mx} x={mx - 10} y={0} width={20} height={1080} fill="#a9c2c8" opacity={0.45} />
          ))}
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 159 — close glass overlay: reflection over the eyes */
const Shot159: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={402.3} b={404.4} bg="#b9c3c3" grade="corridor" vig={0.42} from={[960, 560, 1.25]} to={[1040, 560, 1.32]}>
    {({ lf }) => {
      const drift = Math.sin(lf * 0.1) * 6;
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#b9c3c3" />
          {/* dim witness face behind the glass */}
          <g transform="translate(960 560)">
            <circle cx={0} cy={0} r={220} fill="#e6d2b8" stroke={O} strokeWidth={7} opacity={0.7} />
            <path d="M -220 -40 C -220 -190, 220 -190, 220 -40 C 120 -110, -120 -110, -220 -40 Z" fill="#2a2118" opacity={0.7} />
            <circle cx={-78} cy={30} r={46} fill="#fff" stroke={O} strokeWidth={5} opacity={0.7} />
            <circle cx={78} cy={30} r={46} fill="#fff" stroke={O} strokeWidth={5} opacity={0.7} />
            <circle cx={-78} cy={30} r={20} fill="#141414" opacity={0.8} />
            <circle cx={78} cy={30} r={20} fill="#141414" opacity={0.8} />
          </g>
          {/* protagonist reflection ghosting over them (faces the glass) */}
          <g transform={`translate(${960 + drift} 1360) scale(2.4)`} opacity={0.28}>
            <Guy {...PROTAGONIST} id="s159-refl" f={lf} x={0} y={0} s={1} still mouth="flat" armL={-14} armR={-14} />
          </g>
          <rect x={0} y={0} width={1920} height={1080} fill="#dfeaec" opacity={0.16} style={{ mixBlendMode: "screen" }} />
          <path d="M 200 120 L 520 980" stroke="rgba(255,255,255,0.4)" strokeWidth={14} strokeLinecap="round" />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 160 — hard wide plaque & eyes → service door burst */
const Shot160: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={404.4} b={406.8} bg="#2b3238" grade="corridor" vig={0.4} from={[960, 580, 1.08]} to={[1100, 570, 1.14]}>
    {({ lf, dur }) => {
      const burst = ease(lf, dur * 0.55, 16);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#2b3238" />
          <rect x={-300} y={0} width={2520} height={820} fill="#cfd8d8" stroke={O} strokeWidth={3} />
          <rect x={-300} y={820} width={2520} height={260} fill="#b8c0c0" stroke={O} strokeWidth={4} />
          {/* the watching row of eyes, in unison */}
          {[360, 640, 920, 1200, 1480].map((cx, i) => (
            <g key={i} transform={`translate(${cx} 420)`}>
              <circle cx={0} cy={0} r={62} fill="#e6d2b8" stroke={O} strokeWidth={5} />
              <circle cx={-20} cy={8} r={13} fill="#fff" stroke={O} strokeWidth={3} />
              <circle cx={20} cy={8} r={13} fill="#fff" stroke={O} strokeWidth={3} />
              <circle cx={-20 + i * 2} cy={8} r={6} fill="#141414" />
              <circle cx={20 + i * 2} cy={8} r={6} fill="#141414" />
            </g>
          ))}
          {/* thermal printer on the bench beside the row */}
          <g transform="translate(960 660) scale(1.05)">
            <ThermalPrinter x={0} y={0} s={1} progress={1} lines={["BLUE JACKET", "ENTERED 2:14 PM", ""]} />
          </g>
          {/* service door burst: warm afternoon sunlight floods over the boots */}
          <g transform="translate(1500 300)" opacity={burst}>
            <rect x={-160} y={0} width={320} height={520} fill="#0d0f12" stroke={O} strokeWidth={6} />
            <rect x={-150} y={14} width={150} height={492} rx={3} fill="#7f6a44" stroke={O} strokeWidth={4} />
          </g>
          {burst > 0.02 && (
            <g style={{ mixBlendMode: "screen" }} opacity={burst}>
              <path d="M 1500 130 L 1920 60 L 1920 1080 L 1500 760 Z" fill="#ffe6b8" opacity={0.5} />
              <ellipse cx={1560} cy={1010} rx={520} ry={120} fill="#ffeecb" opacity={0.45} />
            </g>
          )}
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- SFX (cut-synced, ~0.5s J-cut lead) */
const SFX: { at: number; name: string; vol: number }[] = [
  { at: 324.0, name: "boom", vol: 0.5 },
  { at: 325.4, name: "tick", vol: 0.34 },
  { at: 325.9, name: "tick", vol: 0.3 },
  { at: 326.4, name: "tick", vol: 0.28 },
  { at: 328.1, name: "riser", vol: 0.24 },
  { at: 330.2, name: "tick", vol: 0.22 },
  { at: 333.6, name: "thud", vol: 0.5 },
  { at: 336.9, name: "riser", vol: 0.26 },
  { at: 339.4, name: "riser", vol: 0.2 },
  { at: 342.7, name: "tick", vol: 0.2 },
  { at: 344.6, name: "sparkle", vol: 0.2 },
  { at: 346.5, name: "pop", vol: 0.22 },
  { at: 348.6, name: "pop", vol: 0.26 },
  { at: 350.6, name: "tick", vol: 0.34 },
  { at: 352.4, name: "pop", vol: 0.24 },
  { at: 354.3, name: "thud", vol: 0.26 },
  { at: 357.2, name: "pop", vol: 0.22 },
  { at: 359.9, name: "thud", vol: 0.24 },
  { at: 362.6, name: "tick", vol: 0.4 },
  { at: 364.8, name: "tick", vol: 0.55 },
  { at: 365.8, name: "thud", vol: 0.5 },
  { at: 367.4, name: "tick", vol: 0.3 },
  { at: 368.9, name: "riser", vol: 0.28 },
  { at: 372.4, name: "tick", vol: 0.3 },
  { at: 375.8, name: "tick", vol: 0.32 },
  { at: 379.2, name: "tick", vol: 0.32 },
  { at: 382.7, name: "pop", vol: 0.24 },
  { at: 386.2, name: "riser", vol: 0.28 },
  { at: 388.6, name: "pop", vol: 0.2 },
  { at: 391.2, name: "boom", vol: 0.32 },
  { at: 393.3, name: "pop", vol: 0.24 },
  { at: 399.3, name: "tick", vol: 0.3 },
  { at: 402.3, name: "tick", vol: 0.28 },
  { at: 404.4, name: "boom", vol: 0.45 },
  { at: 406.4, name: "pop", vol: 0.3 },
];

/* --------------------------------------------------------------- Compose */
export const Rule4Video: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = storyFrame(frame, fps);
  return (
    <AbsoluteFill style={{ background: "#0c1014" }}>
      <Shot128 f={f} />
      <Shot129 f={f} />
      <Shot130 f={f} />
      <Shot131 f={f} />
      <Shot132 f={f} />
      <Shot133 f={f} />
      <Shot134 f={f} />
      <Shot135 f={f} />
      <Shot136 f={f} />
      <Shot137 f={f} />
      <Shot138 f={f} />
      <Shot139 f={f} />
      <Shot140 f={f} />
      <Shot141 f={f} />
      <Shot142 f={f} />
      <Shot143 f={f} />
      <Shot144 f={f} />
      <Shot145 f={f} />
      <Shot146 f={f} />
      <Shot147 f={f} />
      <Shot148 f={f} />
      <Shot149 f={f} />
      <Shot150 f={f} />
      <Shot151 f={f} />
      <Shot152 f={f} />
      <Shot153 f={f} />
      <Shot154 f={f} />
      <Shot155 f={f} />
      <Shot156 f={f} />
      <Shot157 f={f} />
      <Shot158 f={f} />
      <Shot159 f={f} />
      <Shot160 f={f} />
      {SFX.map((s, i) => (
        <Sequence key={i} from={toReal(Math.max(0, L(s.at) - 15), fps)} durationInFrames={Math.round(1.6 * fps)}>
          <Audio src={staticFile(`museum/sfx/${s.name}.wav`)} volume={s.vol} />
        </Sequence>
      ))}
      <Audio src={staticFile("museum/voice.wav")} trimBefore={Math.round(324.0*fps)} trimAfter={Math.round(406.8*fps)} />
    </AbsoluteFill>
  );
};
