import React from "react";
import { AbsoluteFill, interpolate, random, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import {
  Cam,
  ColorGrade,
  DustMotes,
  Finish,
  O,
  OtsShoulder,
  Stage,
  clamp,
  ease,
  easeIn,
  hand,
  lerp,
  mono,
  pop,
  sans,
  sign,
  storyFrame,
  toReal,
} from "./kit";
import type { CamK, GradeMode } from "./kit";
import { chDur, chEndAbs, chStartAbs, chWin, inWin } from "./timing";
import { Guy, SKIN } from "./guy";
import { GUARD, PROTAGONIST } from "./cast";
import { AudioGuideLanyard, CeilingSpotlight, VelvetRopeRow } from "./props";
import { AntiquitiesWingSet } from "./sets";

/* ==================================================================== Chapter 4
 * Rule 3 — The Dark Antiquities Wing (VO-relative 253.6 -> 324.0s, shots 96..127).
 * Rendered on its OWN chapter-local timeline: local frame 0 == chapter start.
 * Every shot window is chapter-local via chWin("rule3", a, b); a,b are the REAL
 * narration times (VO-relative seconds). Story clock 30/s, render 60fps.
 * Colour script: pitch black + white spotlight cones. Warning tones are AMBER;
 * red appears ONLY on the velvet rope in Shot 120. No CSS filter: blur().
 * ================================================================== */

/** VO-relative second -> chapter-local story frame. */
const L = (a: number) => chWin("rule3", a, a)[0];

export const RULE3_DURATION = chDur("rule3");

const BLACK = "#06070a";
const NEAR = "#0b0d12";
const STONE = "#8b8474";
const STONE_D = "#5d584d";
const WHITE = "#f2f5f7";
const AMBER = "#d9a13a";
const AMBER_D = "#8a6a2f";
const GREEN = "#7dff6a";
const BLUE = "#26406e";
const SLATE = "#2b3138";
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

const Shot: React.FC<ShotProps> = ({ f, a, b, bg, grade = "dark", vig, grain, from, to, shake, drift, rot, snap, dust, children }) => {
  const win = chWin("rule3", a, b);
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

/** Stone gallery floor with perspective seams + optional lit wash. */
const StoneFloor: React.FC<{ y?: number; fill?: string; lit?: number }> = ({ y = 760, fill = "#6f6a5e", lit = 0 }) => (
  <g>
    <rect x={-300} y={y} width={2520} height={1080 - y} fill={fill} />
    {[-120, 240, 600, 960, 1320, 1680, 2040].map((lx) => (
      <line key={lx} x1={lx} y1={y} x2={lx - 70} y2={1080} stroke="#000" opacity={0.2} strokeWidth={3} />
    ))}
    <line x1={-300} y1={y} x2={2220} y2={y} stroke="#000" opacity={0.28} strokeWidth={4} />
    {lit > 0 && <rect x={-300} y={y} width={2520} height={1080 - y} fill="#fff4d2" opacity={lit * 0.09} />}
  </g>
);

/** Faint stone pedestal swallowed by darkness. */
const Pedestal: React.FC<{ x: number; y: number; s?: number; op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <rect x={-34} y={-220} width={68} height={220} fill="#090b0d" stroke="#1d242a" strokeWidth={2} />
    <rect x={-44} y={-238} width={88} height={22} fill="#0b0e11" stroke="#222a30" strokeWidth={2} />
    <rect x={-34} y={-192} width={68} height={4} fill="#20262c" opacity={0.6} />
  </g>
);

/** Carved stone sarcophagus; `lit` raises the stone out of the dark. */
const Sarcophagus: React.FC<{ x: number; y: number; s?: number; lit?: number }> = ({ x, y, s = 1, lit = 0 }) => {
  const k = Math.max(0, Math.min(1, lit));
  const body = k > 0.5 ? "#b7b2a4" : "#3a3b3a";
  const lid = k > 0.5 ? "#cbc6b8" : "#333534";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={8} rx={192} ry={22} fill="#000" opacity={0.4} />
      <rect x={-160} y={-96} width={320} height={96} rx={8} fill={body} stroke="#0d0f12" strokeWidth={4} />
      <path d="M -172 -96 C -120 -152, 120 -152, 172 -96 Z" fill={lid} stroke="#0d0f12" strokeWidth={4} />
      <path d="M -92 -120 Q 0 -144 92 -120" fill="none" stroke="#0d0f12" strokeWidth={3} opacity={0.55} />
      <rect x={-62} y={-72} width={124} height={18} rx={4} fill="none" stroke="#0d0f12" strokeWidth={2.5} opacity={0.5} />
      {k > 0.5 && <path d="M -150 -92 C -100 -142, 100 -142, 150 -92" fill="none" stroke="#fff" strokeWidth={2} opacity={0.35} />}
    </g>
  );
};

/** Fluted basalt pillar. */
const BasaltPillar: React.FC<{ x: number; y: number; s?: number; lit?: number }> = ({ x, y, s = 1, lit = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-40} y={-420} width={80} height={420} fill={lit > 0.5 ? "#4a4a48" : "#1a1c1e"} stroke="#0d0f12" strokeWidth={4} />
    {[-24, -8, 8, 24].map((px) => (
      <line key={px} x1={px} y1={-410} x2={px} y2={-10} stroke="#000" opacity={0.28} strokeWidth={3} />
    ))}
    <rect x={-54} y={-442} width={108} height={24} fill={lit > 0.5 ? "#55544f" : "#202225"} stroke="#0d0f12" strokeWidth={3} />
    {lit > 0.5 && <line x1={-34} y1={-410} x2={-34} y2={-16} stroke="#fff" strokeWidth={2} opacity={0.22} />}
  </g>
);

/** White ceiling motion-sensor dome; `active` wakes the green lens + scan cone. */
const SensorDome: React.FC<{ x: number; y: number; s?: number; active?: number; lf?: number }> = ({ x, y, s = 1, active = 0, lf = 0 }) => {
  const a = Math.max(0, Math.min(1, active));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-62} y={-16} width={124} height={20} rx={7} fill="#3a3d42" stroke={O} strokeWidth={3} />
      <path d="M -50 4 C -50 46, 50 46, 50 4 Z" fill="#e9ecec" stroke={O} strokeWidth={3} />
      <path d="M -30 12 C -22 30, 22 30, 30 12" fill="none" stroke="#b9c2c6" strokeWidth={2.5} opacity={0.7} />
      <circle cx={0} cy={20} r={7} fill={GREEN} opacity={0.3 + a * 0.7} />
      {a > 0.02 && (
        <g style={{ mixBlendMode: "screen" }} opacity={a}>
          <path d={`M -34 30 L -190 ${600 - y} L 190 ${600 - y} L 34 30 Z`} fill={GREEN} opacity={0.07} />
          <circle cx={0} cy={20} r={16 + ((lf % 40) / 40) * 46} fill="none" stroke={GREEN} strokeWidth={2} opacity={0.5} />
          <circle cx={0} cy={20} r={10 + ((lf + 20) % 40) / 40 * 34} fill="none" stroke={GREEN} strokeWidth={2} opacity={0.35} />
        </g>
      )}
    </g>
  );
};

/** Gray audio-guide box, close-up; `glow` runs the warm amber seam. */
const GuideBox: React.FC<{ x: number; y: number; s?: number; glow?: number; led?: number }> = ({ x, y, s = 1, glow = 0, led = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-92} y={-124} width={184} height={248} rx={26} fill="#b9bec6" stroke={O} strokeWidth={6} />
    <rect x={-70} y={-104} width={140} height={70} rx={8} fill="#5b6169" stroke={O} strokeWidth={4} />
    <circle cx={0} cy={48} r={16} fill="#6f757d" stroke={O} strokeWidth={4} />
    <rect x={-84} y={-128} width={168} height={9} rx={4} fill={AMBER} opacity={0.25 + glow * 0.75} />
    <rect x={-84} y={112} width={168} height={9} rx={4} fill={AMBER} opacity={0.15 + glow * 0.5} />
    <path d="M -70 0 H 70" stroke="#8a9098" strokeWidth={3} opacity={0.6} />
    {led > 0.02 && (
      <g>
        <circle cx={62} cy={30} r={5} fill={GREEN} opacity={led} />
        <circle cx={62} cy={30} r={12 + led * 6} fill={GREEN} opacity={led * 0.22} />
      </g>
    )}
  </g>
);

/** Thin amber waveform pulses radiating outward. */
const Wave: React.FC<{ x: number; y: number; lf: number; s?: number; color?: string; tight?: number }> = ({ x, y, lf, s = 1, color = AMBER, tight = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} style={{ mixBlendMode: "screen" }}>
    {[0, 1, 2, 3].map((i) => {
      const p = ((lf + i * 9) % 36) / 36;
      const r = (26 + p * 150) * tight;
      return <path key={i} d={`M ${-r} 0 Q 0 ${-p * 22 * tight} ${r} 0`} fill="none" stroke={color} strokeWidth={3.5} opacity={(1 - p) * 0.8} strokeLinecap="round" />;
    })}
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const h = (0.3 + Math.abs(Math.sin(lf * 0.5 + i))) * 26 * tight;
      return <line key={`b${i}`} x1={-60 + i * 24} y1={-h} x2={-60 + i * 24} y2={h} stroke={color} strokeWidth={3} opacity={0.5} strokeLinecap="round" />;
    })}
  </g>
);

/** Analog watch; hands advance with `lf` toward 5:00. */
const Watch: React.FC<{ x: number; y: number; s?: number; lf: number; desat?: boolean }> = ({ x, y, s = 1, lf, desat = false }) => {
  const face = desat ? "#c2c6c8" : "#ece6d8";
  const ink = desat ? "#4a5258" : "#2b2622";
  const minA = ((4.9 + lf * 0.02) / 60) * Math.PI * 2 - Math.PI / 2;
  const hourA = (5 / 12) * Math.PI * 2 - Math.PI / 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* wrist */}
      <rect x={-150} y={130} width={300} height={160} rx={40} fill={desat ? "#8f959a" : "#b78a63"} stroke={O} strokeWidth={5} />
      <rect x={-210} y={-8} width={58} height={190} rx={16} fill={desat ? "#3f464c" : "#2a2c30"} stroke={O} strokeWidth={4} />
      <rect x={152} y={-8} width={58} height={190} rx={16} fill={desat ? "#3f464c" : "#2a2c30"} stroke={O} strokeWidth={4} />
      <circle cx={0} cy={0} r={150} fill={desat ? "#6f767b" : "#8a6a3a"} stroke={O} strokeWidth={7} />
      <circle cx={0} cy={0} r={128} fill={face} stroke={O} strokeWidth={4} />
      {new Array(12).fill(0).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <line key={i} x1={Math.cos(a) * 104} y1={Math.sin(a) * 104} x2={Math.cos(a) * 118} y2={Math.sin(a) * 118} stroke={ink} strokeWidth={5} strokeLinecap="round" />;
      })}
      <line x1={0} y1={0} x2={Math.cos(hourA) * 66} y2={Math.sin(hourA) * 66} stroke={ink} strokeWidth={10} strokeLinecap="round" />
      <line x1={0} y1={0} x2={Math.cos(minA) * 104} y2={Math.sin(minA) * 104} stroke={ink} strokeWidth={6} strokeLinecap="round" />
      <circle cx={0} cy={0} r={8} fill={ink} />
      <text x={0} y={62} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={26} fill={desat ? "#4a5258" : "#6a4a20"}>
        5:00
      </text>
    </g>
  );
};

/** Cool, muted wash for the desaturated "what-if" cutaways (never red). */
const CoolVeil: React.FC<{ k?: number }> = ({ k = 0.16 }) => (
  <rect x={0} y={0} width={1920} height={1080} fill="#7f95a5" opacity={k} style={{ mixBlendMode: "multiply" }} />
);

/* --------------------------------------------------------------- Shot 96 — RULE 03 card */
const Shot96: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={253.6} b={254.8} bg={BLACK} grade="day" grain={false} vig={0.4} from={[960, 540, 1.0]} to={[960, 540, 1.05]}>
    {({ lf }) => {
      const t = ease(lf, 2, 10);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill={BLACK} />
          <g transform="translate(960 540)" opacity={t}>
            <rect x={-430} y={-260} width={860} height={520} rx={16} fill="#0f1116" stroke="#252b32" strokeWidth={4} />
            <text x={0} y={-150} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={72} fill={WHITE} letterSpacing="0.12em">
              RULE 03
            </text>
            {/* dark arch icon with crossed-out earpiece */}
            <g transform="translate(-70 -6)">
              <path d="M -128 70 L -128 -30 C -128 -104, 128 -104, 128 -30 L 128 70 Z" fill="#06070a" stroke="#8a929a" strokeWidth={8} />
              <path d="M -96 70 L -96 -24 C -96 -78, 96 -78, 96 -24 L 96 70 Z" fill="#020304" />
            </g>
            <g transform="translate(80 -6) rotate(-8)">
              <path d="M -46 -30 C -46 -78, 46 -78, 46 -30" fill="none" stroke="#c9d0d6" strokeWidth={12} strokeLinecap="round" />
              <rect x={-62} y={-30} width={34} height={64} rx={12} fill="#8a9098" stroke={O} strokeWidth={4} />
              <rect x={28} y={-30} width={34} height={64} rx={12} fill="#8a9098" stroke={O} strokeWidth={4} />
              <line x1={-82} y1={-66} x2={82} y2={62} stroke={AMBER} strokeWidth={13} strokeLinecap="round" />
            </g>
            <text x={0} y={205} textAnchor="middle" fontFamily={hand} fontSize={52} fill="#c9c2b4">
              keep the lanyard on
            </text>
          </g>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 97 — split frame, bright corridor / black arch */
const Shot97: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={254.8} b={257.3} bg={NEAR} grade="day" vig={0.36} from={[1000, 560, 1.05]} to={[1120, 560, 1.12]}>
    {({ lf }) => (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill={NEAR} />
        {/* warm lit corridor, left */}
        <rect x={-300} y={0} width={1300} height={820} fill="#4a4b50" />
        <rect x={-300} y={110} width={1300} height={640} fill="#cbbd9f" stroke={O} strokeWidth={3} />
        {[60, 400, 740].map((px) => (
          <rect key={px} x={px} y={170} width={230} height={520} fill="#e4dccc" stroke={O} strokeWidth={3} />
        ))}
        <StoneFloor y={760} fill="#9a8f76" />
        {/* black arch, right */}
        <rect x={1000} y={0} width={1220} height={1080} fill={BLACK} />
        <path d="M 1360 1080 L 1360 380 C 1360 220, 1760 220, 1760 380 L 1760 1080 Z" fill="#020304" stroke="#22282e" strokeWidth={6} />
        <g transform="translate(1560 290)">
          <rect x={-160} y={-32} width={320} height={64} rx={6} fill="#101317" stroke="#2a3036" strokeWidth={3} />
          <text x={0} y={8} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={28} fill="#7a8088" letterSpacing="0.12em">
            WING C
          </text>
        </g>
        {/* the seam between the two worlds */}
        <line x1={1000} y1={0} x2={1000} y2={1080} stroke="#dfe6ea" strokeWidth={3} opacity={0.35} style={{ mixBlendMode: "screen" }} />
        <Guy {...GUARD} id="s97-guard" f={lf} x={470} y={1000} s={0.95} walk={-lf} back mouth="flat" armL={-16} armR={-20} />
        <Guy
          {...PROTAGONIST}
          id="s97-you"
          f={lf}
          x={720}
          y={1004}
          s={1.02}
          walk={-lf}
          mouth="flat"
          lookY={0.1}
          armL={-18}
          armR={-22}
          front={<AudioGuideLanyard y={-150} />}
        />
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 98 — low angle ceiling dome */
const Shot98: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={257.3} b={260.34} bg={NEAR} grade="dark" vig={0.42} from={[960, 760, 1.25]} to={[960, 600, 1.35]} dust={6}>
    {({ lf }) => {
      const wake = ease(lf, 18, 14);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill={NEAR} />
          {/* ceiling plane receding to top */}
          <rect x={-300} y={-40} width={2520} height={560} fill="#1a1d22" />
          {[-100, 300, 700, 1100, 1500, 1900].map((lx) => (
            <line key={lx} x1={lx} y1={0} x2={lx - 180} y2={520} stroke="#252b32" strokeWidth={3} />
          ))}
          <SensorDome x={960} y={210} s={1.5} active={wake} lf={lf} />
          {/* dark corridor below */}
          <rect x={-300} y={520} width={2520} height={560} fill="#0c0e12" />
          <StoneFloor y={900} fill="#3a3a36" />
          {/* user passing beneath, silhouetted */}
          <g opacity={0.6}>
            <Guy {...PROTAGONIST} id="s98-you" f={lf} x={880 + lf * 1.6} y={1050} s={0.9} walk={lf * 0.9} back mouth="flat" armL={-16} armR={-20} />
          </g>
          <ellipse cx={960} cy={210} rx={300} ry={110} fill={GREEN} opacity={wake * 0.05} style={{ mixBlendMode: "screen" }} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 99 — wide overhead bloom */
const Shot99: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={260.34} b={262.62} bg="#1c1d21" grade="dark" vig={0.4} from={[960, 600, 1.1]} to={[1000, 580, 1.18]}>
    {({ lf }) => {
      const on = ease(lf, 4, 22);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#1c1d21" />
          <rect x={-300} y={0} width={2520} height={720} fill="#2b2c30" />
          {/* bright doorway threshold */}
          <rect x={760} y={170} width={400} height={600} fill="#e8dfc8" stroke={O} strokeWidth={4} opacity={0.6 + on * 0.3} />
          <StoneFloor y={730} fill="#8f8570" lit={on} />
          <CeilingSpotlight x={700} y={60} on={on} poolY={900} />
          <CeilingSpotlight x={1220} y={60} on={on * 0.8} poolY={900} />
          <Guy {...GUARD} id="s99-guard" f={lf} x={860} y={1000} s={0.92} walk={-lf} back mouth="flat" armL={-16} armR={-20} />
          <Guy {...PROTAGONIST} id="s99-you" f={lf} x={1080} y={1000} s={0.92} walk={-lf} back mouth="flat" armL={-16} armR={-20} />
          <ellipse cx={960} cy={980} rx={520} ry={90} fill="#fff1c8" opacity={on * 0.06} style={{ mixBlendMode: "screen" }} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 100 — ceiling sensor grid UI */
const Shot100: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={262.62} b={265.68} bg="#070a0d" grade="day" grain={false} vig={0.34} from={[960, 540, 1.0]} to={[960, 540, 1.04]}>
    {({ lf }) => {
      const scan = interpolate(lf, [0, 92], [-300, 300], clamp);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#070a0d" />
          <g transform="translate(960 540)">
            <rect x={-620} y={-340} width={1240} height={680} rx={8} fill="#0c1014" stroke="#2a333c" strokeWidth={4} />
            {[-420, -140, 140, 420].map((x) => (
              <line key={x} x1={x} y1={-320} x2={x} y2={320} stroke="#1b242c" strokeWidth={2} />
            ))}
            {[-220, 0, 220].map((y) => (
              <line key={y} x1={-600} y1={y} x2={600} y2={y} stroke="#1b242c" strokeWidth={2} />
            ))}
            {/* Zones 1 & 2 lit */}
            <g>
              <rect x={-560} y={-280} width={330} height={210} fill="rgba(180,210,220,0.10)" stroke="#9fb0b8" strokeWidth={3} />
              <text x={-395} y={-150} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={28} fill="#d7e2e6">
                ZONE 1
              </text>
              <text x={-395} y={-112} textAnchor="middle" fontFamily={mono} fontSize={20} fill={GREEN}>
                MOTION · LIT
              </text>
            </g>
            <g>
              <rect x={-200} y={-280} width={330} height={210} fill="rgba(180,210,220,0.10)" stroke="#9fb0b8" strokeWidth={3} />
              <text x={-35} y={-150} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={28} fill="#d7e2e6">
                ZONE 2
              </text>
              <text x={-35} y={-112} textAnchor="middle" fontFamily={mono} fontSize={20} fill={GREEN}>
                MOTION · LIT
              </text>
            </g>
            {/* Zone 3 black — WING C */}
            <rect x={180} y={-280} width={420} height={560} fill="#04060a" stroke="#20262c" strokeWidth={3} />
            <text x={390} y={-226} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={30} fill="#8a929a">
              ZONE 3 · WING C
            </text>
            <text x={390} y={-176} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={26} fill={AMBER}>
              NO MOTION
            </text>
            <text x={390} y={-138} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={40} fill={AMBER}>
              20:00
            </text>
            {/* scan sweep */}
            <line x1={scan} y1={-320} x2={scan} y2={320} stroke="rgba(160,220,200,0.35)" strokeWidth={2} style={{ mixBlendMode: "screen" }} />
            <text x={-580} y={-352} fontFamily={mono} fontWeight={700} fontSize={26} fill="#c9d2d8" letterSpacing="0.1em">
              CEILING SENSOR GRID
            </text>
            <text x={580} y={352} textAnchor="end" fontFamily={mono} fontSize={20} fill="#6f7a82">
              SEC-4 // LIVE
            </text>
          </g>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 101 — POV into the black arch */
const Shot101: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={265.68} b={268.56} bg={BLACK} grade="dark" vig={0.5} from={[960, 560, 1.0]} to={[960, 560, 1.12]} dust={4}>
    {({ lf }) => (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill={BLACK} />
        {/* arch mouth, faintly rim-lit */}
        <path d="M 520 1080 L 520 400 C 520 180, 1400 180, 1400 400 L 1400 1080 Z" fill="#020304" stroke="#20262c" strokeWidth={6} />
        <path d="M 570 1080 L 570 410 C 570 210, 1350 210, 1350 410 L 1350 1080 Z" fill="#010203" />
        {/* pedestals swallowed by darkness */}
        <Pedestal x={760} y={980} s={1.15} op={0.55} />
        <Pedestal x={1160} y={1000} s={1.25} op={0.45} />
        <Pedestal x={1420} y={1010} s={0.9} op={0.3} />
        <ellipse cx={960} cy={1010} rx={480} ry={60} fill="#0a0c10" opacity={0.8} />
        <g transform="translate(960 300)" opacity={0.6}>
          <text x={0} y={0} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={34} fill="#3a4148" letterSpacing="0.16em">
            WING C
          </text>
        </g>
        <line x1={620} y1={1080} x2={700} y2={980} stroke="#2a3036" strokeWidth={3} opacity={0.5} />
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 102 — macro threshold floor */
const Shot102: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={268.56} b={270.76} bg={BLACK} grade="dark" vig={0.42} from={[960, 650, 1.5]} to={[1000, 660, 1.62]}>
    {({ lf }) => (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill={BLACK} />
        {/* dark wing above the threshold */}
        <rect x={-300} y={-40} width={2520} height={640} fill="#030405" />
        {/* lit stone below the threshold */}
        <StoneFloor y={620} fill="#7d7666" lit={0.4} />
        {/* razor line of floor light */}
        <line x1={-300} y1={620} x2={2220} y2={620} stroke="#fff8e6" strokeWidth={6} style={{ mixBlendMode: "screen" }} />
        <rect x={-300} y={614} width={2520} height={14} fill="#fff1c8" opacity={0.18} style={{ mixBlendMode: "screen" }} />
        {/* tile seams under the light */}
        {[-120, 240, 600, 960, 1320, 1680, 2040].map((lx) => (
          <line key={lx} x1={lx} y1={620} x2={lx - 90} y2={1080} stroke="#5d584d" strokeWidth={3} opacity={0.6} />
        ))}
        <line x1={820} y1={620} x2={760} y2={1080} stroke="#4a463d" strokeWidth={3} opacity={0.5} />
        <ellipse cx={960} cy={640} rx={620} ry={26} fill="#fff1c8" opacity={0.12} style={{ mixBlendMode: "screen" }} />
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 103 — top-down dot map, Zone 3 empty */
const Shot103: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={270.76} b={272.5} bg="#070a0d" grade="day" grain={false} vig={0.36} from={[960, 540, 1.0]} to={[960, 540, 1.06]}>
    {({ lf }) => {
      const ping = (lf % 40) / 40;
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#070a0d" />
          <g transform="translate(960 540)">
            <rect x={-560} y={-330} width={1120} height={660} rx={10} fill="#0b0f13" stroke="#2a333c" strokeWidth={4} />
            {[-280, 0, 280].map((x) => (
              <line key={x} x1={x} y1={-310} x2={x} y2={310} stroke="#1b242c" strokeWidth={2} />
            ))}
            {[-160, 160].map((y) => (
              <line key={y} x1={-540} y1={y} x2={540} y2={y} stroke="#1b242c" strokeWidth={2} />
            ))}
            {/* lit gallery loop */}
            <path d="M -520 -280 H -120 V 40 H 120 V -120 H 520 V 280 H -520 Z" fill="none" stroke="#5a6b74" strokeWidth={4} opacity={0.7} />
            {/* Zone 3 — empty black chamber */}
            <rect x={200} y={-280} width={340} height={560} fill="#030507" stroke="#20262c" strokeWidth={3} />
            <text x={370} y={-236} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={26} fill="#7a858c">
              WING C
            </text>
            <text x={370} y={-198} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={40} fill={AMBER}>
              20:00
            </text>
            <text x={370} y={-160} textAnchor="middle" fontFamily={mono} fontSize={20} fill={AMBER_D}>
              NO SIGNAL
            </text>
            <circle cx={370} cy={70} r={14 + ping * 30} fill="none" stroke={AMBER} strokeWidth={2} opacity={(1 - ping) * 0.5} />
            <text x={-520} y={-352} fontFamily={mono} fontWeight={700} fontSize={26} fill="#c9d2d8" letterSpacing="0.1em">
              FLOORPLAN · TOP DOWN
            </text>
            <text x={520} y={352} textAnchor="end" fontFamily={mono} fontSize={20} fill="#6f7a82">
              ZONE 3 = EMPTY
            </text>
          </g>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 104 — close collar & corner */
const Shot104: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={272.5} b={274.66} bg="#2a2b2f" grade="corridor" vig={0.38} from={[960, 620, 1.6]} to={[960, 650, 1.7]}>
    {({ lf }) => {
      const brush = ease(lf, 8, 18);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#2a2b2f" />
          {/* sharp gallery corner wall planes */}
          <path d="M 0 0 L 900 0 L 700 1080 L 0 1080 Z" fill="#3a3b40" />
          <path d="M 900 0 L 1920 0 L 1920 1080 L 700 1080 Z" fill="#1e1f23" />
          <line x1={900} y1={0} x2={700} y2={1080} stroke="#0d0e11" strokeWidth={8} />
          <g transform="translate(980 1260) scale(2.2)">
            <Guy
              {...PROTAGONIST}
              id="s104-you"
              f={lf}
              x={0}
              y={0}
              s={1}
              still
              look={-0.5}
              lookY={0.1}
              mouth="flat"
              armL={-14}
              armR={-84 - brush * 20}
              armLenR={96}
              front={
                <g>
                  <AudioGuideLanyard y={-150} />
                  <circle cx={0} cy={-126} r={5 + brush * 2} fill={AMBER} opacity={0.4 + brush * 0.6} />
                </g>
              }
            />
          </g>
          <rect x={0} y={980} width={1920} height={100} fill="#141519" opacity={0.9} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 105 — macro audio-guide box, warm seam */
const Shot105: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={274.66} b={277.76} bg={BLUE} grade="day" vig={0.36} from={[960, 560, 1.7]} to={[960, 540, 1.82]}>
    {({ lf }) => {
      const glow = 0.5 + 0.5 * Math.sin(lf / 8);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill={BLUE} />
          {/* fabric folds of the blue jacket */}
          {[-200, 120, 440, 760, 1080, 1400, 1720, 2040].map((x, i) => (
            <path key={x} d={`M ${x} 0 C ${x + 60} 300, ${x - 40} 720, ${x + 40} 1080`} stroke="#1c3157" strokeWidth={10} fill="none" opacity={i % 2 ? 0.5 : 0.3} />
          ))}
          <ellipse cx={960} cy={540} rx={520} ry={400} fill="#3a5688" opacity={0.25} />
          <GuideBox x={960} y={540} s={2.1} glow={glow} led={0.25} />
          <ellipse cx={960} cy={430} rx={340} ry={150} fill={AMBER} opacity={0.06 + glow * 0.05} style={{ mixBlendMode: "screen" }} />
          <rect x={0} y={0} width={1920} height={1080} fill="#000" opacity={0.18} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 106 — low tracking boots, drag */
const Shot106: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={277.76} b={280.3} bg="#2c2d31" grade="corridor" vig={0.4} from={[960, 860, 1.5]} to={[1180, 850, 1.62]} shake={1}>
    {({ lf }) => {
      const step = Math.sin(lf * 0.2) * 8;
      const drag = interpolate(lf, [0, 70], [0, 26], clamp);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#2c2d31" />
          <StoneFloor y={470} fill="#8a8068" lit={0.15} />
          <g transform={`translate(${640 + lf * 3} 980)`}>
            <Boot x={0} y={-drag} s={1.85} cuff={BLUE} />
            <Boot x={210} y={step} s={1.85} flip cuff={BLUE} />
          </g>
          {/* sluggish scuff arcs */}
          <path d={`M ${560 + lf * 3} 1000 Q ${760 + lf * 3} 1040 ${960 + lf * 3} 1000`} fill="none" stroke="#5d584d" strokeWidth={4} opacity={0.5} strokeDasharray="14 12" />
          <ellipse cx={780 + lf * 3} cy={1004} rx={330} ry={34} fill="rgba(0,0,0,0.16)" />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 107 — ECU ear + amber waveform (Tone 1) */
const Shot107: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={280.3} b={283.14} bg={NEAR} grade="day" vig={0.44} from={[960, 540, 1.8]} to={[980, 540, 1.9]}>
    {({ lf }) => (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill={NEAR} />
        {/* ear close-up */}
        <g transform="translate(700 560)">
          <ellipse cx={0} cy={0} rx={300} ry={360} fill="#d8b48f" stroke={O} strokeWidth={8} />
          <path d="M -60 -180 C 120 -220, 210 -40, 150 90 C 100 200, -40 220, -120 120" fill="none" stroke="#b08a66" strokeWidth={10} />
          <path d="M -20 -100 C 80 -120, 130 -10, 90 70 C 60 130, -20 130, -60 70" fill="none" stroke="#9a7857" strokeWidth={9} />
          <ellipse cx={40} cy={80} rx={54} ry={40} fill="#3a2b1e" opacity={0.5} />
        </g>
        {/* gray earbud */}
        <g transform="translate(930 470)">
          <rect x={-70} y={-52} width={140} height={104} rx={30} fill="#aeb4bc" stroke={O} strokeWidth={5} />
          <circle cx={0} cy={0} r={28} fill="#6f757d" stroke={O} strokeWidth={4} />
        </g>
        <Wave x={930} y={470} lf={lf} s={1.4} />
        <rect x={0} y={0} width={1920} height={1080} fill={AMBER} opacity={0.03} style={{ mixBlendMode: "screen" }} />
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 108 — ECU eyes widen (Tone 2) */
const Shot108: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={283.14} b={285.3} bg="#0c0e12" grade="day" vig={0.44} from={[960, 560, 2.0]} to={[960, 580, 2.12]}>
    {({ lf }) => {
      const wid = ease(lf, 2, 14);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#0c0e12" />
          <g transform="translate(960 1340) scale(2.6)">
            <Guy {...PROTAGONIST} id="s108-you" f={lf} x={0} y={0} s={1} still eyes="wide" brows="up" look={0.1} lookY={-0.05} mouth="o" armL={-14} armR={-14} />
          </g>
          <Wave x={960} y={520} lf={lf} s={2.4} tight={0.5} />
          <rect x={0} y={0} width={1920} height={1080} fill="#d9a13a" opacity={0.05 + wid * 0.03} style={{ mixBlendMode: "screen" }} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 109 — desaturated what-if #1: rip the cord */
const Shot109: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={285.3} b={287.7} bg="#48545c" grade="day" vig={0.42} from={[960, 540, 1.45]} to={[960, 540, 1.56]}>
    {({ lf }) => {
      const pull = ease(lf, 4, 26);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#48545c" />
          {/* back of head + shoulders, muted */}
          <g transform="translate(960 560)">
            <circle cx={0} cy={-120} r={150} fill="#4a4038" stroke={O} strokeWidth={7} />
            <path d="M -300 300 C -260 60, -160 -10, 0 -10 C 160 -10, 260 60, 300 300 Z" fill="#5a6670" stroke={O} strokeWidth={7} />
            <rect x={-60} y={30} width={120} height={60} fill="#a99c8c" opacity={0.6} />
            {/* cord around neck */}
            <path d={`M -120 40 Q 0 ${100 + pull * 30} 120 40`} fill="none" stroke="#8a929a" strokeWidth={9} />
            {/* hands yanking */}
            <g transform={`translate(-10 ${-40 - pull * 40})`}>
              <circle cx={-120} cy={0} r={56} fill="#b9b2a8" stroke={O} strokeWidth={6} />
              <circle cx={120} cy={0} r={56} fill="#b9b2a8" stroke={O} strokeWidth={6} />
              <path d="M -160 0 L -80 0 M 80 0 L 160 0" stroke={O} strokeWidth={5} strokeLinecap="round" />
              <rect x={-40} y={-26} width={80} height={52} rx={10} fill="#9aa0a4" stroke={O} strokeWidth={5} opacity={0.9} />
            </g>
          </g>
          <CoolVeil k={0.22} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 110 — desaturated what-if #2: crouch behind sarcophagus */
const Shot110: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={287.7} b={290.02} bg="#2a343c" grade="dark" vig={0.46} from={[960, 620, 1.25]} to={[960, 600, 1.34]}>
    {({ lf }) => (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill="#2a343c" />
        {/* dark wing, cool */}
        <path d="M 500 1080 L 500 360 C 500 180, 1420 180, 1420 360 L 1420 1080 Z" fill="#141a20" stroke="#3a4650" strokeWidth={5} />
        <rect x={-300} y={0} width={2520} height={1080} fill="#2a343c" opacity={0.35} />
        <StoneFloor y={880} fill="#3a444c" />
        {/* crouched figure behind the tomb */}
        <g transform={`translate(980 ${860 - ease(lf, 4, 22) * 24})`} opacity={0.85}>
          <circle cx={0} cy={-150} r={46} fill="#2a323a" />
          <path d="M -70 -110 C -50 -20, -60 40, -50 90 L 50 90 C 60 40, 50 -20, 70 -110 Z" fill="#3a4750" />
        </g>
        <Sarcophagus x={980} y={1000} s={1.5} lit={0.25} />
        <BasaltPillar x={520} y={1040} s={1.1} lit={0.2} />
        <CoolVeil k={0.2} />
        <ellipse cx={960} cy={980} rx={520} ry={70} fill="#0d1216" opacity={0.7} />
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 111 — desaturated what-if #3: watch to 5:00 */
const Shot111: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={290.02} b={291.0} bg="#3a444c" grade="dark" vig={0.4} from={[960, 540, 1.5]} to={[960, 540, 1.6]}>
    {({ lf }) => (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill="#3a444c" />
        <Watch x={960} y={520} s={1.9} lf={lf} desat />
        <CoolVeil k={0.24} />
        {/* faint rapid tick marks */}
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1={1500} y1={200 + i * 120} x2={1560} y2={200 + i * 120} stroke="#c2c6c8" strokeWidth={4} opacity={0.3 + (i % 2) * 0.2} />
        ))}
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 112 — hard snap to reality: hand freezes */
const Shot112: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={291.0} b={292.18} bg="#20242b" grade="corridor" vig={0.38} from={[960, 600, 1.7]} to={[960, 580, 1.85]} snap={{ at: 6, zoom: 1.95, dur: 5 }}>
    {({ lf }) => {
      const freeze = easeIn(lf, 2, 10);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#20242b" />
          <path d="M 0 0 L 1920 0 L 1920 300 L 0 420 Z" fill="#2c3138" />
          {/* frozen hand an inch from the gray box */}
          <g transform="translate(960 620)">
            <GuideBox x={0} y={40} s={1.8} glow={0.3} />
            <g transform={`translate(${-40 - freeze * 14} ${-250})`}>
              <circle cx={0} cy={0} r={70} fill={SKIN.light} stroke={O} strokeWidth={6} />
              <path d="M -70 0 L -120 -10 M -70 22 L -124 26 M -64 44 L -112 60" stroke={O} strokeWidth={5} strokeLinecap="round" />
            </g>
            {/* tension gap line */}
            <line x1={-20} y1={-150} x2={-20} y2={-60} stroke={AMBER} strokeWidth={4} strokeDasharray="6 8" opacity={0.7} />
          </g>
          <rect x={0} y={0} width={1920} height={1080} fill="#dfe6ea" opacity={freeze * 0.05} style={{ mixBlendMode: "screen" }} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 113 — guard steps between you and the black arch */
const Shot113: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={292.18} b={294.3} bg="#15161a" grade="dark" vig={0.42} from={[960, 560, 1.12]} to={[960, 560, 1.2]}>
    {({ lf }) => {
      const block = ease(lf, 2, 16);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#15161a" />
          {/* lit corridor, left */}
          <rect x={-300} y={0} width={1100} height={820} fill="#cbbd9f" />
          {[60, 400, 740].map((px) => (
            <rect key={px} x={px} y={170} width={220} height={520} fill="#e4dccc" stroke={O} strokeWidth={3} />
          ))}
          {/* black arch, right */}
          <rect x={800} y={0} width={1420} height={820} fill={BLACK} />
          <path d="M 1160 820 L 1160 330 C 1160 190, 1520 190, 1520 330 L 1520 820 Z" fill="#020304" stroke="#242a30" strokeWidth={5} />
          <StoneFloor y={760} fill="#8f8570" lit={0.2} />
          <line x1={800} y1={0} x2={800} y2={1080} stroke="#0d0f12" strokeWidth={6} />
          {/* protagonist heading toward the arch */}
          <g transform={`translate(${1090 - block * 50} 1010)`} opacity={0.9}>
            <Guy {...PROTAGONIST} id="s113-you" f={lf} x={0} y={0} s={0.98} walk={lf * 0.6} look={-0.7} lookY={-0.1} mouth="flat" armL={-16} armR={-20} />
          </g>
          {/* guard slides squarely into the gap between him and the arch */}
          <g transform={`translate(${1330 - block * 40} 1020)`}>
            <Guy {...GUARD} id="s113-guard" f={lf} x={0} y={0} s={1.15} walk={lf * 0.5} back mouth="flat" armL={-20} armR={70} />
          </g>
          <ellipse cx={980} cy={1000} rx={420} ry={60} fill="#000" opacity={0.4} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 114 — tight insert: guard steers elbow */
const Shot114: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={294.3} b={297.0} bg="#2a2b2f" grade="corridor" vig={0.44} from={[960, 560, 1.7]} to={[1040, 560, 1.8]}>
    {({ lf }) => (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill="#2a2b2f" />
        {/* marble doorframe at right */}
        <rect x={1500} y={-40} width={200} height={1160} fill="#cfc6b2" stroke={O} strokeWidth={6} />
        <rect x={1680} y={-40} width={400} height={1160} fill="#0d0f12" />
        <StoneFloor y={880} fill="#8f8570" lit={0.15} />
        {/* blue sleeve elbow */}
        <g transform={`translate(${700 - lf * 4} 620)`}>
          <path d="M -260 200 C -220 -40, -40 -120, 170 -40 L 190 180 C -20 110, -200 180, -260 340 Z" fill={BLUE} stroke={O} strokeWidth={7} />
          <path d="M -220 210 C -160 60, -30 0, 130 40" stroke="#3a588c" strokeWidth={14} fill="none" strokeLinecap="round" />
        </g>
        {/* guard's tan palm pushing the elbow */}
        <g transform={`translate(${920 + lf * 2} 560)`}>
          <ellipse cx={0} cy={0} rx={78} ry={96} fill={SKIN_TAN} stroke={O} strokeWidth={6} transform="rotate(18)" />
          <path d="M -40 -70 L -50 -150 M -10 -74 L -8 -156 M 22 -70 L 30 -148 M 48 -54 L 66 -126" stroke={O} strokeWidth={10} strokeLinecap="round" />
        </g>
        {/* paired steady footsteps beneath */}
        <g opacity={0.5}>
          <Boot x={330} y={1000} s={1.2} cuff={BLUE} />
          <Boot x={470} y={1000} s={1.2} flip cuff="#3a4048" />
        </g>
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 115 — White Snap #1 in Wing C */
const Shot115: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={297.0} b={300.3} bg={BLACK} grade="dark" vig={0.46} from={[960, 600, 1.1]} to={[960, 560, 1.2]} shake={1}>
    {({ lf }) => {
      const snapOn = lf >= 18;
      const flash = interpolate(lf, [17, 20, 34], [0, 0.7, 0], clamp);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill={BLACK} />
          <path d="M 420 1080 L 420 360 C 420 160, 1500 160, 1500 360 L 1500 1080 Z" fill="#030405" stroke="#20262c" strokeWidth={5} />
          <StoneFloor y={900} fill="#4a463d" lit={snapOn ? 0.5 : 0} />
          <BasaltPillar x={620} y={1020} s={1.2} lit={snapOn ? 1 : 0} />
          <BasaltPillar x={1380} y={1020} s={1.2} lit={snapOn ? 1 : 0} />
          <Sarcophagus x={980} y={1020} s={1.2} lit={snapOn ? 0.8 : 0} />
          {/* Row 1 ceiling spotlights */}
          <CeilingSpotlight x={660} y={40} on={snapOn ? 1 : 0} poolY={960} />
          <CeilingSpotlight x={960} y={40} on={snapOn ? 1 : 0} poolY={960} />
          <CeilingSpotlight x={1260} y={40} on={snapOn ? 1 : 0} poolY={960} />
          {snapOn && (
            <g style={{ mixBlendMode: "screen" }} opacity={0.95}>
              <path d="M 880 40 L 1040 40 L 1320 960 L 600 960 Z" fill="#fff3cf" opacity={0.16} />
              <ellipse cx={960} cy={960} rx={320} ry={74} fill="#fff8e6" opacity={0.36} />
            </g>
          )}
          <rect x={0} y={0} width={1920} height={1080} fill="#fff8e6" opacity={flash} style={{ mixBlendMode: "screen" }} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 116 — lit Wing C reveal, nobody underneath */
const Shot116: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={300.3} b={302.42} bg={BLACK} grade="dark" vig={0.44} from={[960, 620, 1.15]} to={[960, 600, 1.24]}>
    {({ lf }) => {
      const settle = 0.85 + Math.sin(lf / 6) * 0.04;
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill={BLACK} />
          <path d="M 380 1080 L 380 340 C 380 150, 1540 150, 1540 340 L 1540 1080 Z" fill="#040507" stroke="#242a30" strokeWidth={5} />
          <StoneFloor y={880} fill="#5d584d" lit={0.4} />
          <CeilingSpotlight x={960} y={30} on={1} poolY={940} />
          <BasaltPillar x={600} y={1000} s={1.3} lit={1} />
          <BasaltPillar x={1360} y={1000} s={1.3} lit={1} />
          <Sarcophagus x={980} y={1010} s={1.45} lit={1} />
          <ellipse cx={980} cy={1010} rx={360} ry={54} fill="#0b0d10" opacity={0.5} />
          {/* clean, empty light pool — no figure */}
          <g style={{ mixBlendMode: "screen" }} opacity={settle}>
            <path d="M 900 -20 L 1020 -20 L 1300 900 L 620 900 Z" fill="#fff4d8" opacity={0.18} />
            <ellipse cx={960} cy={930} rx={300} ry={72} fill="#fff8e6" opacity={0.38} />
          </g>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 117 — wide beam check, zero shadow */
const Shot117: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={302.42} b={304.6} bg={BLACK} grade="dark" vig={0.46} from={[960, 580, 1.08]} to={[1000, 580, 1.16]}>
    {({ lf }) => (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill={BLACK} />
        <rect x={-300} y={0} width={2520} height={820} fill="#0a0c10" />
        <path d="M 300 1080 L 300 380 C 300 200, 1620 200, 1620 380 L 1620 1080 Z" fill="#050608" stroke="#1d242a" strokeWidth={5} />
        <StoneFloor y={820} fill="#4a463d" lit={0.35} />
        <Pedestal x={420} y={960} s={1.2} op={0.5} />
        <Pedestal x={1500} y={960} s={1.2} op={0.5} />
        <CeilingSpotlight x={960} y={30} on={1} poolY={900} />
        <path d="M 880 -20 L 1040 -20 L 1260 900 L 660 900 Z" fill="#fff3cf" opacity={0.15} style={{ mixBlendMode: "screen" }} />
        <ellipse cx={960} cy={900} rx={240} ry={54} fill="#fff1c8" opacity={0.32} style={{ mixBlendMode: "screen" }} />
        {/* empty cone, not a single shadow */}
        <ellipse cx={960} cy={900} rx={150} ry={30} fill="#fff8e6" opacity={0.12 + Math.sin(lf / 9) * 0.03} style={{ mixBlendMode: "screen" }} />
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 118 — macro stone floor, undisturbed */
const Shot118: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={304.6} b={307.48} bg="#3a3a36" grade="dark" vig={0.42} from={[960, 700, 1.6]} to={[980, 700, 1.7]}>
    {({ lf }) => (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill="#3a3a36" />
        {/* top-down stone tiles under the new light */}
        {[0, 1, 2, 3].map((r) =>
          [0, 1, 2, 3].map((c) => (
            <rect
              key={`${r}-${c}`}
              x={-200 + c * 560}
              y={-160 + r * 330}
              width={540}
              height={310}
              fill={r === 1 && c === 1 ? "#b7b2a4" : "#6f6a5e"}
              stroke="#3a3a36"
              strokeWidth={8}
            />
          )),
        )}
        <ellipse cx={960} cy={540} rx={640} ry={420} fill="#fff1c8" opacity={0.16 + Math.sin(lf / 22) * 0.03} style={{ mixBlendMode: "screen" }} />
        {/* pristine: one faint sheen line, no scuffs, no dust */}
        <path d="M 600 360 L 1200 300" stroke="#fff" strokeWidth={4} opacity={0.12} style={{ mixBlendMode: "screen" }} />
        <rect x={0} y={0} width={1920} height={1080} fill="#06070a" opacity={0.28} />
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 119 — rapid 3-cut tension */
const Shot119: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={307.48} b={309.6} bg={BLACK} grade="dark" vig={0.42} from={[960, 560, 1.15]} to={[960, 540, 1.2]} shake={1}>
    {({ lf, dur }) => {
      const third = dur / 3;
      const phase = lf < third ? 0 : lf < third * 2 ? 1 : 2;
      return (
        <g>
          {phase === 0 && (
            <g>
              <rect x={0} y={0} width={1920} height={1080} fill="#2c2d31" />
              <StoneFloor y={470} fill="#8a8068" lit={0.2} />
              <g transform={`translate(${700 + lf * 14} 980)`}>
                <Boot x={0} y={0} s={1.9} cuff={BLUE} />
                <Boot x={224} y={0} s={1.9} flip cuff={BLUE} />
              </g>
            </g>
          )}
          {phase === 1 && (
            <g>
              <rect x={0} y={0} width={1920} height={1080} fill="#20242b" />
              <g transform="translate(960 1350) scale(2.6)">
                <Guy {...GUARD} id="s119-guard" f={lf} x={0} y={0} s={1} still mouth="flat" brows="down" stressed look={0.15} armL={-16} armR={-16} />
              </g>
              <rect x={0} y={0} width={1920} height={1080} fill={AMBER} opacity={0.04} style={{ mixBlendMode: "screen" }} />
            </g>
          )}
          {phase === 2 && (
            <g>
              <rect x={0} y={0} width={1920} height={1080} fill={BLACK} />
              <path d="M 420 1080 L 420 360 C 420 170, 1500 170, 1500 360 L 1500 1080 Z" fill="#030405" stroke="#22282e" strokeWidth={5} />
              <StoneFloor y={900} fill="#4a463d" lit={0.1} />
              <line x1={520} y1={900} x2={1400} y2={900} stroke="#8a929a" strokeWidth={2} opacity={0.3} />
            </g>
          )}
          {/* snap flashes at the cuts */}
          <rect x={0} y={0} width={1920} height={1080} fill="#fff" opacity={Math.abs(lf - third) < 2 || Math.abs(lf - third * 2) < 2 ? 0.18 : 0} style={{ mixBlendMode: "screen" }} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 120 — White Snap #2 at the red velvet rope */
const Shot120: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={309.6} b={311.3} bg={BLACK} grade="dark" vig={0.44} from={[1260, 620, 1.14]} to={[1260, 600, 1.22]} shake={1}>
    {({ lf }) => {
      const click = lf >= 10;
      const flash = interpolate(lf, [9, 12, 24], [0, 0.8, 0], clamp);
      const lights = click ? 1 : interpolate(lf, [0, 9], [0.15, 0.55], clamp);
      return (
        <g>
          <AntiquitiesWingSet camX={0} lights={lights}>
            <CeilingSpotlight x={1260} y={40} on={click ? 1 : 0} poolY={900} />
          </AntiquitiesWingSet>
          {/* explicitly bring the red velvet rope to the mouth of Wing C */}
          <g transform="translate(0 40)">
            <VelvetRopeRow from={900} to={1560} y={980} count={4} />
          </g>
          <ellipse cx={1230} cy={880} rx={380} ry={74} fill="#fff8e6" opacity={click ? 0.4 : 0.12} style={{ mixBlendMode: "screen" }} />
          <rect x={0} y={0} width={1920} height={1080} fill="#fff8e6" opacity={flash} style={{ mixBlendMode: "screen" }} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 121 — ceiling grid update: MOTION DETECTED */
const Shot121: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={311.3} b={314.1} bg="#070a0d" grade="day" grain={false} vig={0.34} from={[960, 540, 1.0]} to={[960, 540, 1.05]}>
    {({ lf }) => {
      const litRows = Math.min(6, Math.floor(lf / 6));
      const detected = lf >= 24;
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#070a0d" />
          <g transform="translate(960 540)">
            <rect x={-620} y={-340} width={1240} height={680} rx={8} fill="#0b0f13" stroke="#2a333c" strokeWidth={4} />
            {/* other zones, dim */}
            <rect x={-560} y={-280} width={330} height={210} fill="rgba(180,210,220,0.06)" stroke="#4a5a64" strokeWidth={2.5} />
            <rect x={-200} y={-280} width={330} height={210} fill="rgba(180,210,220,0.06)" stroke="#4a5a64" strokeWidth={2.5} />
            <text x={-395} y={-160} textAnchor="middle" fontFamily={mono} fontSize={24} fill="#7a858c">
              ZONE 1
            </text>
            <text x={-35} y={-160} textAnchor="middle" fontFamily={mono} fontSize={24} fill="#7a858c">
              ZONE 2
            </text>
            {/* Zone 3 lights row by row to the doorway line */}
            <rect x={180} y={-280} width={420} height={560} fill="#04060a" stroke="#20262c" strokeWidth={3} />
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const on = i < litRows;
              const ry = 240 - i * 82;
              return (
                <g key={i}>
                  <rect x={210} y={ry} width={360} height={56} fill={on ? "rgba(210,230,235,0.16)" : "#05070a"} stroke={on ? "#b9c6cc" : "#151b20"} strokeWidth={2} />
                  {on && <ellipse cx={390} cy={ry + 28} rx={150} ry={18} fill="#fff1c8" opacity={0.16} style={{ mixBlendMode: "screen" }} />}
                </g>
              );
            })}
            <text x={390} y={-236} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={28} fill="#8a929a">
              ZONE 3 · WING C
            </text>
            {detected && (
              <g>
                <text x={390} y={300} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={32} fill={WHITE} letterSpacing="0.08em">
                  MOTION DETECTED
                </text>
                <circle cx={390} cy={40} r={16 + ((lf % 30) / 30) * 40} fill="none" stroke={WHITE} strokeWidth={2.5} opacity={Math.max(0, 1 - ((lf % 30) / 30)) * 0.7} />
              </g>
            )}
            <text x={-580} y={-352} fontFamily={mono} fontWeight={700} fontSize={26} fill="#c9d2d8" letterSpacing="0.1em">
              CEILING SENSOR GRID
            </text>
          </g>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 122 — ECU ceiling sensor over empty stone */
const Shot122: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={314.1} b={316.6} bg={NEAR} grade="dark" vig={0.44} from={[960, 460, 1.6]} to={[960, 440, 1.72]}>
    {({ lf }) => {
      const active = ease(lf, 4, 18);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill={NEAR} />
          <rect x={-300} y={0} width={2520} height={620} fill="#15181d" />
          <SensorDome x={960} y={300} s={1.9} active={active} lf={lf} />
          {/* empty stone below */}
          <rect x={-300} y={620} width={2520} height={460} fill="#0b0d10" />
          <StoneFloor y={760} fill="#3a3a36" lit={0.15} />
          <ellipse cx={960} cy={300} rx={360} ry={150} fill={GREEN} opacity={active * 0.06} style={{ mixBlendMode: "screen" }} />
          <text x={960} y={940} textAnchor="middle" fontFamily={mono} fontSize={22} fill="#4a565e" letterSpacing="0.14em">
            SENSOR 3-A
          </text>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 123 — close chest & lanyard, hand over the warm box */
const Shot123: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={316.6} b={318.2} bg="#1a1c22" grade="corridor" vig={0.4} from={[960, 600, 1.7]} to={[960, 600, 1.8]}>
    {({ lf }) => {
      const glow = 0.5 + 0.5 * Math.sin(lf / 10);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#1a1c22" />
          <g transform="translate(960 1280) scale(2.15)">
            <Guy
              {...PROTAGONIST}
              id="s123-you"
              f={lf}
              x={0}
              y={0}
              s={1}
              still
              lookY={0.25}
              mouth="flat"
              armL={-14}
              armR={-78}
              armLenR={74}
              front={
                <g>
                  <AudioGuideLanyard y={-150} />
                  <circle cx={0} cy={-126} r={5} fill={GREEN} opacity={0.85} />
                  <circle cx={0} cy={-126} r={10 + glow * 6} fill={GREEN} opacity={0.18} />
                </g>
              }
            />
          </g>
          <ellipse cx={960} cy={640} rx={260} ry={160} fill={AMBER} opacity={0.05 + glow * 0.03} style={{ mixBlendMode: "screen" }} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 124 — low tracking boots, two pairs, tempo */
const Shot124: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={318.2} b={319.28} bg="#2c2d31" grade="corridor" vig={0.4} from={[960, 860, 1.5]} to={[1180, 850, 1.6]} shake={1}>
    {({ lf }) => {
      const step = Math.sin(lf * 0.5) * 10;
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#2c2d31" />
          <StoneFloor y={470} fill="#8a8068" lit={0.25} />
          <g transform={`translate(${600 + lf * 10} 980)`}>
            <Boot x={0} y={step} s={1.7} cuff={BLUE} />
            <Boot x={190} y={-step} s={1.7} flip cuff={BLUE} />
          </g>
          <g transform={`translate(${1080 + lf * 10} 960)`}>
            <Boot x={0} y={-step} s={1.6} cuff="#3a4048" />
            <Boot x={180} y={step} s={1.6} flip cuff="#3a4048" />
          </g>
          <ellipse cx={960 + lf * 10} cy={1004} rx={560} ry={34} fill="rgba(0,0,0,0.14)" />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 125 — OTS past Wing C, empty cones over rope */
const Shot125: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={319.28} b={320.16} bg={BLACK} grade="dark" vig={0.46} from={[960, 600, 1.1]} to={[1000, 600, 1.16]}>
    {({ lf }) => (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill={BLACK} />
        <rect x={-300} y={0} width={2520} height={820} fill="#0a0c10" />
        <path d="M 980 1080 L 980 380 C 980 220, 1620 220, 1620 380 L 1620 1080 Z" fill="#030405" stroke="#20262c" strokeWidth={5} />
        <StoneFloor y={840} fill="#4a463d" lit={0.25} />
        <CeilingSpotlight x={1180} y={40} on={1} poolY={920} />
        <CeilingSpotlight x={1420} y={40} on={0.8} poolY={920} />
        {/* unmanned rope at the arch mouth — charcoal in shadow, not red */}
        <path d="M 1040 700 Q 1210 760 1380 700" fill="none" stroke="#2a2622" strokeWidth={16} strokeLinecap="round" />
        <g opacity={0.5}>
          <rect x={1030} y={700} width={14} height={160} fill="#2a2622" />
          <rect x={1370} y={700} width={14} height={160} fill="#2a2622" />
        </g>
        {/* OTS foreground shoulder */}
        <OtsShoulder x={-40} y={560} opacity={0.95} />
        <ellipse cx={1260} cy={900} rx={220} ry={40} fill="#fff1c8" opacity={0.2} style={{ mixBlendMode: "screen" }} />
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 126 — tight crop dark edge, watching silhouettes */
const Shot126: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={320.16} b={321.34} bg={BLACK} grade="dark" vig={0.5} from={[1180, 600, 1.5]} to={[1240, 600, 1.62]}>
    {({ lf }) => {
      const sway = Math.sin(lf / 30) * 3;
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill={BLACK} />
          {/* edge of the white cone on the left */}
          <path d="M -200 260 L 420 360 L 360 1080 L -200 1080 Z" fill="#0a0c10" />
          <path d="M -200 260 L 420 360 L 360 1080 L -200 1080 Z" fill="#fff1c8" opacity={0.06} style={{ mixBlendMode: "screen" }} />
          {/* crowd of motionless silhouettes in the dark */}
          {[
            [720, 860, 1.0],
            [880, 840, 1.1],
            [1040, 862, 1.0],
            [1200, 838, 1.15],
            [1360, 860, 1.0],
            [1520, 846, 1.1],
          ].map(([x, y, s], i) => (
            <g key={i} transform={`translate(${x + sway * (i % 2 ? 1 : -1)} ${y}) scale(${s})`}>
              <circle cx={0} cy={-150} r={40} fill="#07090b" />
              <path d="M -70 -110 C -50 -20, -56 50, -46 120 L 46 120 C 56 50, 50 -20, 70 -110 Z" fill="#07090b" />
              <path d="M -50 -150 Q 0 -176 50 -150" fill="none" stroke="#3a444c" strokeWidth={3} opacity={0.5} />
            </g>
          ))}
          {/* a sliver of light catches the nearest rim */}
          <path d="M 660 710 Q 720 700 740 760" fill="none" stroke="#8a929a" strokeWidth={3} opacity={0.35} />
          <rect x={0} y={0} width={1920} height={1080} fill="#000" opacity={0.2} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 127 — wide steel door, EMPLOYEES ONLY */
const Shot127: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={321.34} b={324.0} bg="#15181c" grade="corridor" vig={0.42} from={[960, 580, 1.06]} to={[960, 560, 1.14]}>
    {({ lf }) => {
      const push = ease(lf, 6, 24);
      const spill = 0.35 + push * 0.65;
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#15181c" />
          <rect x={-300} y={0} width={2520} height={820} fill="#22262b" />
          <StoneFloor y={820} fill="#6f6a5e" lit={0.2} />
          {/* heavy steel door + frame */}
          <g transform="translate(1060 300)">
            <rect x={-240} y={0} width={480} height={560} fill="#0d0f12" stroke="#0d0f12" strokeWidth={6} />
            <g transform={`translate(${-230 - push * 40} 0) rotate(${-push * 12} 0 560)`}>
              <rect x={0} y={0} width={460} height={560} rx={4} fill="#5b6a70" stroke={O} strokeWidth={6} />
              <rect x={18} y={18} width={424} height={524} rx={3} fill="none" stroke="#3f4a4f" strokeWidth={3} />
              <rect x={-4} y={190} width={28} height={70} rx={6} fill="#c9d0d4" stroke={O} strokeWidth={3} />
              <rect x={-4} y={300} width={28} height={70} rx={6} fill="#c9d0d4" stroke={O} strokeWidth={3} />
              <g transform="translate(230 130)">
                <rect x={-150} y={-48} width={300} height={96} rx={6} fill="#1d2327" stroke={O} strokeWidth={4} />
                <text x={0} y={-8} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={30} fill="#e8eef0">
                  EMPLOYEES
                </text>
                <text x={0} y={30} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={26} fill="#e8eef0">
                  ONLY
                </text>
              </g>
              <rect x={230} y={390} width={150} height={22} rx={11} fill="#c9d0d4" stroke={O} strokeWidth={3} />
            </g>
            {/* harsh white fluorescent spill through the opening */}
            <path d={`M 10 20 L ${60 + push * 120} 20 L ${260 + push * 240} 700 L 10 700 Z`} fill="#f4f8f8" opacity={spill * 0.6} style={{ mixBlendMode: "screen" }} />
            <ellipse cx={push * 140} cy={620} rx={260} ry={90} fill="#eaf4f4" opacity={spill * 0.18} style={{ mixBlendMode: "screen" }} />
          </g>
          <Guy {...GUARD} id="s127-guard" f={lf} x={980} y={1010} s={1.05} walk={lf * 0.4} back mouth="flat" armL={-16} armR={78} />
          <Guy {...PROTAGONIST} id="s127-you" f={lf} x={800} y={1010} s={0.98} walk={lf * 0.4} back mouth="flat" armL={-16} armR={-20} />
          <rect x={0} y={0} width={1920} height={1080} fill="#f4f8f8" opacity={interpolate(lf, [0, 34], [0, 0.06], clamp)} style={{ mixBlendMode: "screen" }} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- SFX (cut-synced, ~0.5s J-cut lead) */
const SFX: { at: number; name: string; vol: number }[] = [
  { at: 253.6, name: "tick", vol: 0.34 },
  { at: 254.8, name: "riser", vol: 0.3 },
  { at: 257.3, name: "tick", vol: 0.24 },
  { at: 260.34, name: "sparkle", vol: 0.22 },
  { at: 262.62, name: "tick", vol: 0.3 },
  { at: 265.68, name: "tick", vol: 0.26 },
  { at: 268.56, name: "pop", vol: 0.2 },
  { at: 270.76, name: "tick", vol: 0.28 },
  { at: 272.5, name: "thud", vol: 0.22 },
  { at: 274.66, name: "sparkle", vol: 0.18 },
  { at: 277.76, name: "tick", vol: 0.2 },
  { at: 280.3, name: "tick", vol: 0.42 },
  { at: 283.14, name: "tick", vol: 0.5 },
  { at: 285.3, name: "pop", vol: 0.34 },
  { at: 287.7, name: "thud", vol: 0.3 },
  { at: 290.02, name: "tick", vol: 0.36 },
  { at: 291.0, name: "pop", vol: 0.3 },
  { at: 292.18, name: "thud", vol: 0.3 },
  { at: 294.3, name: "tick", vol: 0.28 },
  { at: 297.0, name: "boom", vol: 0.5 },
  { at: 300.3, name: "sparkle", vol: 0.34 },
  { at: 302.42, name: "tick", vol: 0.24 },
  { at: 304.6, name: "tick", vol: 0.2 },
  { at: 307.48, name: "tick", vol: 0.34 },
  { at: 309.6, name: "boom", vol: 0.55 },
  { at: 311.3, name: "tick", vol: 0.36 },
  { at: 314.1, name: "pop", vol: 0.26 },
  { at: 316.6, name: "sparkle", vol: 0.2 },
  { at: 318.2, name: "tick", vol: 0.26 },
  { at: 319.28, name: "riser", vol: 0.26 },
  { at: 320.16, name: "boom", vol: 0.3 },
  { at: 321.34, name: "thud", vol: 0.42 },
];

/* --------------------------------------------------------------- Compose */
export const Rule3Video: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = storyFrame(frame, fps);
  return (
    <AbsoluteFill style={{ background: "#06070a" }}>
      <Shot96 f={f} />
      <Shot97 f={f} />
      <Shot98 f={f} />
      <Shot99 f={f} />
      <Shot100 f={f} />
      <Shot101 f={f} />
      <Shot102 f={f} />
      <Shot103 f={f} />
      <Shot104 f={f} />
      <Shot105 f={f} />
      <Shot106 f={f} />
      <Shot107 f={f} />
      <Shot108 f={f} />
      <Shot109 f={f} />
      <Shot110 f={f} />
      <Shot111 f={f} />
      <Shot112 f={f} />
      <Shot113 f={f} />
      <Shot114 f={f} />
      <Shot115 f={f} />
      <Shot116 f={f} />
      <Shot117 f={f} />
      <Shot118 f={f} />
      <Shot119 f={f} />
      <Shot120 f={f} />
      <Shot121 f={f} />
      <Shot122 f={f} />
      <Shot123 f={f} />
      <Shot124 f={f} />
      <Shot125 f={f} />
      <Shot126 f={f} />
      <Shot127 f={f} />
      {SFX.map((s, i) => (
        <Sequence key={i} from={toReal(Math.max(0, L(s.at) - 15), fps)} durationInFrames={Math.round(1.6 * fps)}>
          <Audio src={staticFile(`museum/sfx/${s.name}.wav`)} volume={s.vol} />
        </Sequence>
      ))}
      <Audio src={staticFile("museum/voice.wav")} trimBefore={Math.round(253.6*fps)} trimAfter={Math.round(324.0*fps)} />
    </AbsoluteFill>
  );
};