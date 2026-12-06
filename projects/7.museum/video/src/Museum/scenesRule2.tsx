import React from "react";
import { AbsoluteFill, interpolate, random, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import {
  Cam,
  ColorGrade,
  DustMotes,
  Finish,
  O,
  SkylightBeam,
  Stage,
  clamp,
  ease,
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
import {
  CoatRack,
  DocumentSheet,
  DotMapOverlay,
  GlassExitDoor,
  MarbleBust,
  Plinth,
  VisitorCounter,
} from "./props";
import { PortraitGallerySet } from "./sets";

/* ==================================================================== Chapter 3
 * Rule 2 — The Glass Cases & The 1994 File (VO-relative 176.2 -> 253.6s, shots 66..95).
 * Rendered on its OWN chapter-local timeline: local frame 0 == chapter start.
 * Every shot window is chapter-local via chWin("rule2", a, b); a,b are the REAL
 * narration times (VO-relative seconds). Story clock 30/s, render 60fps.
 * Colour script: Cold Fluorescent + Document Mode. No red UI (red = velvet ropes
 * only); the glass/reflection stays cold slate. No CSS filter: blur().
 * ================================================================== */

const CH0 = chStartAbs("rule2");
/** VO-relative second -> chapter-local story frame. */
const L = (a: number) => chWin("rule2", a, a)[0];

export const RULE2_DURATION = chDur("rule2");

const INK = "#2b2622";
const BLUE = "#26406e";
const SLATE = "#2b3138";
const BRASS = "#b8934a";
const AMBER = "#b8862b";
const GREEN = "#7dff6a";
const SKIN_L = SKIN.light;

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
  const win = chWin("rule2", a, b);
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
/** Boot / low shoe; blue cuff = protagonist, dark cuff = guard. */
const Boot: React.FC<{ x: number; y: number; s?: number; flip?: boolean; cuff?: string }> = ({ x, y, s = 1, flip = false, cuff = BLUE }) => (
  <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
    <path
      d="M -30 -156 C -30 -116, -42 -68, -62 -34 C -72 -16, -66 0, -44 2 L 40 2 C 60 2, 64 -12, 56 -28 C 42 -58, 38 -108, 40 -156 Z"
      fill="#20242c"
      stroke={O}
      strokeWidth={6}
      strokeLinejoin="round"
    />
    <rect x={-36} y={-176} width={80} height={42} rx={10} fill={cuff} stroke={O} strokeWidth={5} />
    <rect x={-36} y={-176} width={80} height={14} rx={7} fill="#3a4d74" />
    <path d="M -52 2 H 46" stroke="#0f1114" strokeWidth={9} strokeLinecap="round" />
    <path d="M -14 -120 L 8 -120 M -18 -84 L 12 -84" stroke="#0f1114" strokeWidth={4} strokeLinecap="round" />
  </g>
);

/** Carpet stripes + perspective seams for the gallery floor. */
const Carpet: React.FC<{ y?: number; fill?: string }> = ({ y = 480, fill = "#cbbd9f" }) => (
  <g>
    <rect x={-300} y={y} width={2520} height={1080 - y} fill={fill} />
    {[-120, 240, 600, 960, 1320, 1680, 2040].map((lx) => (
      <line key={lx} x1={lx} y1={y} x2={lx - 70} y2={1080} stroke="#b8ab8e" strokeWidth={3} />
    ))}
    <line x1={-300} y1={y} x2={2220} y2={y} stroke="#a99c80" strokeWidth={4} />
  </g>
);

/**
 * The lagging blue-jacket reflection in a dark cabinet pane. The real actor walks
 * in the foreground; this cold-tinted twin stays stiff, arms clamped at its sides.
 */
const ReflectionGene: React.FC<{ lf: number; glassX: number; glassY: number; glassW: number; glassH: number; realX: number; realY: number; reflX: number; reflY: number; s?: number; frozen?: boolean; idA: string; idB: string }> = ({
  lf,
  glassX,
  glassY,
  glassW,
  glassH,
  realX,
  realY,
  reflX,
  reflY,
  s = 1.1,
  frozen = false,
  idA,
  idB,
}) => (
  <g>
    {/* dark glass pane */}
    <rect x={glassX} y={glassY} width={glassW} height={glassH} rx={10} fill="#2b333a" stroke={O} strokeWidth={8} />
    <rect x={glassX + 14} y={glassY + 14} width={glassW - 28} height={glassH - 28} rx={6} fill="#313a42" />
    {/* cold, frozen twin behind the glass */}
    <g opacity={0.55}>
      <Guy {...PROTAGONIST} id={idA} f={frozen ? 0 : lf} x={reflX} y={reflY} s={s} still color="#33465f" eyes="wide" mouth="flat" armL={0} armR={0} />
    </g>
    {/* real body on top, walking past the frame */}
    <Guy {...PROTAGONIST} id={idB} f={lf} x={realX} y={realY} s={s} walk={lf * 0.9} armL={-16} armR={-20} mouth="flat" />
    {/* glass sheen + cold wash */}
    <path d={`M ${glassX + 40} ${glassY + 40} L ${glassX + glassW - 120} ${glassY + glassH - 40}`} stroke="rgba(255,255,255,0.12)" strokeWidth={34} strokeLinecap="round" />
    <rect x={glassX} y={glassY} width={glassW} height={glassH} rx={10} fill="#5a7a8e" opacity={0.08} />
    <rect x={glassX} y={glassY} width={glassW} height={glassH} rx={10} fill="none" stroke="rgba(180,205,220,0.35)" strokeWidth={2.5} />
  </g>
);

/* --------------------------------------------------------------- Shot 66 — RULE 02 card */
const Shot66: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={176.2} b={177.2} bg={SLATE} grade="day" grain={false} vig={0.35} from={[960, 540, 1.0]} to={[960, 540, 1.06]}>
    {({ lf }) => {
      const t = ease(lf, 1, 12);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill={SLATE} />
          <g transform="translate(960 540)" opacity={t}>
            <rect x={-430} y={-260} width={860} height={520} rx={16} fill="#20242b" stroke="#3a414a" strokeWidth={4} />
            <text x={0} y={-150} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={72} fill="#f4f1ea" letterSpacing="0.12em">
              RULE 02
            </text>
            <g transform="translate(0 -6)">
              <rect x={-118} y={-66} width={236} height={132} rx={16} fill="none" stroke="#f4f1ea" strokeWidth={9} />
              <circle cx={-42} cy={0} r={26} fill="none" stroke="#f4f1ea" strokeWidth={8} />
              <circle cx={42} cy={0} r={26} fill="none" stroke="#f4f1ea" strokeWidth={8} />
              <path d="M -16 8 C 0 0, 16 0, 16 8" fill="none" stroke="#f4f1ea" strokeWidth={6} strokeLinecap="round" />
              <line x1={-156} y1={-96} x2={156} y2={96} stroke="#8fd88f" strokeWidth={15} strokeLinecap="round" />
            </g>
            <text x={0} y={205} textAnchor="middle" fontFamily={hand} fontSize={54} fill="#c9c2b4">
              never check your reflection
            </text>
          </g>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 67 — shoes, exact step */
const Shot67: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={177.2} b={179.4} bg="#b9ad93" grade="corridor" from={[960, 800, 1.5]} to={[1140, 790, 1.6]} shake={1}>
    {({ lf }) => {
      const step = Math.sin(lf * 0.32);
      return (
        <g>
          <Carpet y={500} fill="#c7b99b" />
          <g transform={`translate(${700 + lf * 4} 940)`}>
            <Boot x={0} y={0} s={1.75} cuff={BLUE} />
            <Boot x={164} y={step * 12} s={1.75} flip cuff={BLUE} />
          </g>
          <g transform={`translate(${1170 + lf * 4} 900)`}>
            <Boot x={0} y={0} s={1.65} cuff="#3a4048" />
            <Boot x={150} y={-step * 12} s={1.65} flip cuff="#3a4048" />
          </g>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 68 — wide tracking, long room */
const Shot68: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={179.4} b={181.3} bg="#ded2b8" grade="corridor" from={[960, 540, 1.05]} to={[960, 540, 1.12]} dust={10}>
    {({ lf }) => (
      <PortraitGallerySet camX={interpolate(lf, [0, 60], [0, 74], clamp)}>
        <Guy {...GUARD} id="s68-guard" f={lf} x={820} y={905} s={0.9} walk={-lf} back mouth="flat" armL={-16} armR={-20} />
        <Guy {...PROTAGONIST} id="s68-you" f={lf} x={1080} y={905} s={0.9} walk={-lf} back mouth="flat" armL={-16} armR={-20} />
      </PortraitGallerySet>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 69 — portraits + glass cabinets */
const Shot69: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={181.3} b={183.9} bg="#ded2b8" grade="corridor" from={[1040, 540, 1.22]} to={[900, 540, 1.3]} dust={14}>
    {({ lf }) => (
      <PortraitGallerySet camX={interpolate(lf, [0, 78], [-50, 50], clamp)}>
        <Guy {...GUARD} id="s69-guard" f={lf} x={780} y={908} s={0.92} walk={-lf * 0.9} back mouth="flat" armL={-16} armR={-20} />
        <Guy {...PROTAGONIST} id="s69-you" f={lf} x={1040} y={908} s={0.92} walk={-lf * 0.9} back mouth="flat" armL={-16} armR={-20} />
      </PortraitGallerySet>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 70 — macro inside the case */
const Shot70: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={183.9} b={186.2} bg="#1d2329" grade="corridor" from={[960, 600, 1.75]} to={[980, 610, 1.9]}>
    {({ lf }) => {
      const glint = 0.5 + 0.5 * Math.sin(lf / 6);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#161b20" />
          <rect x={330} y={120} width={1260} height={820} rx={22} fill="#242c33" stroke={O} strokeWidth={7} />
          <rect x={368} y={162} width={1184} height={736} rx={12} fill="#2c353d" />
          {/* spot pools */}
          <ellipse cx={640} cy={560} rx={210} ry={150} fill="#fff0c8" opacity={0.12} />
          <ellipse cx={1240} cy={620} rx={230} ry={150} fill="#fff0c8" opacity={0.1} />
          {/* brass pocket watches with chains */}
          {[
            [600, 470],
            [760, 540],
            [880, 450],
          ].map(([wx, wy], i) => (
            <g key={i} transform={`translate(${wx} ${wy})`}>
              <ellipse cx={0} cy={4} rx={44} ry={9} fill="rgba(0,0,0,0.3)" />
              <circle cx={0} cy={-30} r={40} fill="#c9a45a" stroke={O} strokeWidth={4} />
              <circle cx={0} cy={-30} r={30} fill="#efe7cf" stroke={O} strokeWidth={3} />
              <line x1={0} y1={-30} x2={0} y2={-48} stroke={O} strokeWidth={4} strokeLinecap="round" />
              <line x1={0} y1={-30} x2={16} y2={-22} stroke={O} strokeWidth={3} strokeLinecap="round" />
              <path d="M -30 -62 q 30 -22 64 -6" fill="none" stroke="#a9863f" strokeWidth={4} />
              <circle cx={0} cy={-72} r={5} fill="#c9a45a" stroke={O} strokeWidth={2} />
            </g>
          ))}
          {/* tarnished silver bowls */}
          <g transform="translate(1240 640)">
            <ellipse cx={0} cy={30} rx={140} ry={26} fill="rgba(0,0,0,0.3)" />
            <path d="M -130 -10 C -110 70, 110 70, 130 -10 C 90 20, -90 20, -130 -10 Z" fill="#b9bec2" stroke={O} strokeWidth={5} />
            <ellipse cx={0} cy={-10} rx={130} ry={26} fill="#d3d8da" stroke={O} strokeWidth={4} />
            <ellipse cx={-30} cy={-14} rx={60} ry={10} fill="#fff" opacity={0.25} />
          </g>
          {/* faint reflected world on the glass top */}
          <rect x={368} y={162} width={1184} height={40} fill="#9fb6bb" opacity={0.12} />
          <path d="M 420 880 L 720 210" stroke="rgba(255,255,255,0.08)" strokeWidth={40} strokeLinecap="round" />
          <circle cx={1080} cy={360} r={8} fill="#fff" opacity={glint * 0.5} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 71 — chin twitch left */
const Shot71: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={186.2} b={189.0} bg="#d3c5aa" grade="corridor" from={[960, 560, 2.0]} to={[980, 560, 2.15]}>
    {({ lf }) => {
      const tw = ease(lf, 6, 10) * (1 - ease(lf, 52, 12));
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#d3c5aa" />
          <g transform="translate(960 1240) scale(2.5)">
            <Guy {...PROTAGONIST} id="s71-you" f={lf} x={0} y={0} s={1} tilt={-4.5 * tw} look={-0.6 * tw} lookY={0.15} mouth="flat" armL={-14} armR={-14} />
          </g>
          {/* dark reflective case edge beside his hip (cold slate, no red) */}
          <rect x={0} y={930} width={1920} height={150} fill="#2b3138" opacity={0.85} />
          <rect x={0} y={930} width={1920} height={12} fill="#4a5a64" opacity={0.5} />
          <path d="M 200 1080 L 560 940" stroke="rgba(190,210,220,0.16)" strokeWidth={26} strokeLinecap="round" />
          <text x={960} y={1010} textAnchor="middle" fontFamily={mono} fontSize={26} fill="#8a939a" letterSpacing="0.2em" opacity={0.5}>
            GLASS
          </text>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 72 — OTS glance back */
const Shot72: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={189.0} b={191.0} bg="#c7baa0" grade="corridor" from={[960, 560, 1.42]} to={[960, 552, 1.52]}>
    {({ lf }) => (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill="#c7baa0" />
        <Carpet y={640} fill="#b9ac90" />
        {/* empty Sculpture Hall archway */}
        <g transform="translate(1120 620)">
          <path d="M -230 0 L -230 -240 C -230 -360, 230 -360, 230 -240 L 230 0 Z" fill="#9aa2a4" stroke={O} strokeWidth={6} />
          <path d="M -186 0 L -186 -236 C -186 -330, 186 -330, 186 -236 L 186 0 Z" fill="#232a30" />
          {/* dead air light spill */}
          <ellipse cx={0} cy={-20} rx={150} ry={60} fill="#e8eef0" opacity={0.08} />
          <path d="M -186 -120 L 186 -120" stroke="#7f8b90" strokeWidth={3} opacity={0.5} />
        </g>
        <text x={1120} y={330} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={30} fill="#4a4a44" opacity={0.6}>
          SCULPTURE HALL
        </text>
        {/* protagonist foreground shoulder + turning head */}
        <g transform="translate(430 1180) scale(2.1)">
          <Guy {...PROTAGONIST} id="s72-you" f={lf} x={0} y={0} s={1} back tilt={4} mouth="flat" armL={-14} armR={-14} />
        </g>
        <path d="M 0 1080 C 120 720, 420 640, 720 1080 Z" fill="#1b1918" opacity={0.92} />
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 73 — top-down dot map */
const Shot73: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={191.0} b={193.6} bg="#efe7d2" grade="day" grain={false} from={[960, 540, 1.05]} to={[960, 540, 1.12]}>
    {({ lf }) => <DotMapOverlay lf={lf} movers={2} frozen={44} label="ZONE 2 · PORTRAIT GALLERY" />}
  </Shot>
);

/* --------------------------------------------------------------- Shot 74 — arch tilt to green sign */
const Shot74: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={193.6} b={196.1} bg="#20252b" grade="corridor" from={[960, 830, 1.34]} to={[960, 470, 1.2]} dust={8}>
    {({ lf }) => {
      const buzz = 0.7 + Math.sin(lf / 3.5) * 0.12;
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#20252b" />
          {/* doorway arch that the camera tilts up into */}
          <path d="M 520 1080 L 520 420 C 520 210, 1400 210, 1400 420 L 1400 1080 Z" fill="#2a3037" stroke={O} strokeWidth={6} />
          <path d="M 570 1080 L 570 430 C 570 250, 1350 250, 1350 430 L 1350 1080 Z" fill="#1b2026" />
          {/* green sign */}
          <g transform="translate(960 300)" opacity={buzz}>
            <rect x={-210} y={-40} width={420} height={80} rx={8} fill="#10140f" stroke={O} strokeWidth={4} />
            <text x={0} y={10} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={34} fill={GREEN} letterSpacing="0.1em">
              LOBBY · VISITORS
            </text>
          </g>
          <ellipse cx={960} cy={300} rx={250} ry={90} fill={GREEN} opacity={0.08} />
          {/* floor receding */}
          {[-120, 240, 600, 960, 1320, 1680, 2040].map((lx) => (
            <line key={lx} x1={lx} y1={1080} x2={960 + (lx - 960) * 0.28} y2={760} stroke="#343b42" strokeWidth={3} />
          ))}
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 75 — counter insert 42 */
const Shot75: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={196.1} b={199.0} bg="#20242b" grade="corridor" from={[960, 470, 1.6]} to={[960, 470, 1.7]}>
    {({ lf }) => {
      const pulse = 0.06 + (0.5 + 0.5 * Math.sin(lf / 18)) * 0.06;
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#20242b" />
          <rect x={-40} y={0} width={2000} height={240} fill="#262c33" stroke={O} strokeWidth={3} />
          <ellipse cx={960} cy={470} rx={330} ry={150} fill={GREEN} opacity={pulse} />
          <VisitorCounter x={960} y={470} f={lf} startF={0} dur={1} from={42} to={42} s={1.6} label="VISITORS INSIDE" />
          <rect x={620} y={600} width={680} height={10} rx={5} fill="#3a4148" />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 76 — wide under the arch */
const Shot76: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={199.0} b={201.4} bg="#ded2b8" grade="corridor" from={[960, 540, 1.05]} to={[960, 540, 1.12]} dust={12}>
    {({ lf }) => (
      <g>
        <PortraitGallerySet camX={interpolate(lf, [0, 64], [0, 64], clamp)}>
          <Guy {...GUARD} id="s76-guard" f={lf} x={840} y={905} s={0.92} walk={-lf} back mouth="flat" armL={-16} armR={-20} />
          <Guy {...PROTAGONIST} id="s76-you" f={lf} x={1120} y={905} s={0.92} walk={-lf} back mouth="flat" armL={-16} armR={-20} />
        </PortraitGallerySet>
        <g transform="translate(960 178)">
          <VisitorCounter x={0} y={0} f={lf} startF={0} dur={1} from={42} to={42} s={0.9} label="VISITORS INSIDE" />
          <ellipse cx={0} cy={0} rx={220} ry={90} fill={GREEN} opacity={0.07} />
        </g>
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 77 — ECU 42 */
const Shot77: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={201.4} b={203.3} bg="#0f1310" grade="corridor" from={[960, 540, 2.0]} to={[960, 540, 2.08]}>
    {({ lf }) => {
      const pulse = 0.5 + 0.5 * Math.sin(lf / 9);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#0f1310" />
          <ellipse cx={960} cy={540} rx={420} ry={220} fill={GREEN} opacity={0.06 + pulse * 0.05} />
          <VisitorCounter x={960} y={540} f={lf} startF={0} dur={1} from={42} to={42} s={2.3} label="VISITORS INSIDE" />
          <rect x={420} y={660} width={1080} height={8} rx={4} fill="#1d241d" />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 78 — flicker 42 -> 11 */
const Shot78: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={203.3} b={206.8} bg="#0f1310" grade="corridor" from={[960, 540, 2.0]} to={[960, 540, 2.05]}>
    {({ lf }) => {
      const flick = lf < 8;
      const showEleven = lf >= 8 || Math.floor(lf) % 2 === 1;
      const dx = flick ? (random(`r2fx${Math.floor(lf)}`) - 0.5) * 16 : 0;
      const dy = flick ? (random(`r2fy${Math.floor(lf)}`) - 0.5) * 12 : 0;
      const settled = lf >= 8 ? ease(lf, 8, 10) : 0;
      const val = showEleven ? 11 : 42;
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#0f1310" />
          <g transform={`translate(${dx} ${dy})`}>
            <ellipse cx={960} cy={540} rx={420} ry={220} fill={GREEN} opacity={0.05 + settled * 0.05} />
            <VisitorCounter x={960} y={540} f={0} startF={0} dur={1} from={val} to={val} s={2.3} label="VISITORS INSIDE" />
          </g>
          {settled > 0.05 && <rect x={0} y={0} width={1920} height={1080} fill={GREEN} opacity={settled * 0.03} />}
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 79 — lobby doors, 31 gone */
const Shot79: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={206.8} b={210.3} bg="#c9d2d2" grade="corridor" from={[960, 540, 1.12]} to={[960, 540, 1.2]}>
    {({ lf }) => (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill="#c9d2d2" />
        {/* street + sky beyond the glass */}
        <rect x={0} y={300} width={1920} height={260} fill="#a9cdda" />
        <rect x={0} y={560} width={1920} height={520} fill="#aca185" />
        <GlassExitDoor x={960} y={900} s={1.5} locked={false} pushBar />
        {/* cool slate lock plate (no red) */}
        <g transform="translate(960 610)">
          <rect x={-92} y={-22} width={184} height={44} rx={6} fill="#3a4148" stroke={O} strokeWidth={3} />
          <text x={0} y={7} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={20} fill="#c9d0d4" letterSpacing="0.14em">
            LOCKED
          </text>
        </g>
        <ellipse cx={960} cy={700} rx={360} ry={220} fill="#eaf0f2" opacity={0.08} />
        <g transform="translate(270 230)">
          <VisitorCounter x={0} y={0} f={lf} startF={0} dur={1} from={11} to={11} s={0.56} label="INSIDE" />
        </g>
        <text x={1650} y={1000} textAnchor="middle" fontFamily={hand} fontSize={64} fill="#3a4048" opacity={0.5}>
          31 gone
        </text>
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 80 — eyes slip down */
const Shot80: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={210.3} b={212.2} bg="#d0c2a8" grade="corridor" from={[960, 540, 2.0]} to={[960, 560, 2.1]}>
    {({ lf }) => {
      const down = ease(lf, 2, 16);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#d0c2a8" />
          <g transform="translate(960 1260) scale(2.55)">
            <Guy {...PROTAGONIST} id="s80-you" f={lf} x={0} y={0} s={1} lookY={0.2 + down * 1.1} look={0.1} mouth="flat" armL={-14} armR={-14} />
          </g>
          <rect x={0} y={944} width={1920} height={136} fill="#2b3138" opacity={0.9} />
          <rect x={0} y={944} width={1920} height={10} fill="#586a76" opacity={0.4} />
          <path d="M 240 1080 L 600 954" stroke="rgba(190,210,220,0.14)" strokeWidth={22} strokeLinecap="round" />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 81 — POV cabinet glass, portraits still */
const Shot81: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={212.2} b={214.8} bg="#252c32" grade="corridor" vig={0.36} from={[960, 560, 1.5]} to={[960, 560, 1.5]} drift={0}>
    {() => (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill="#252c32" />
        <rect x={300} y={110} width={1320} height={880} rx={12} fill="#2c343b" stroke={O} strokeWidth={8} />
        <rect x={318} y={128} width={1284} height={844} rx={8} fill="#313a42" />
        {/* reflected oil portraits on the opposite wall — mirrored and dead still */}
        {[520, 850, 1180, 1510].map((px, i) => (
          <g key={px} opacity={0.5}>
            <rect x={px} y={300} width={200} height={300} rx={6} fill="#8a6a3a" stroke={O} strokeWidth={4} />
            <rect x={px + 14} y={314} width={172} height={272} fill={["#6b7a8f", "#8a6a5a", "#5a6b6a", "#7a6a8a"][i % 4]} stroke={O} strokeWidth={2.5} />
            <ellipse cx={px + 100} cy={430} rx={42} ry={50} fill="#e8cdb0" stroke={O} strokeWidth={2.5} />
            <path d={`M ${px + 58} 570 C ${px + 66} 500, ${px + 134} 500, ${px + 142} 570 Z`} fill="#3a3a44" stroke={O} strokeWidth={2.5} />
          </g>
        ))}
        {/* cold glass sheen */}
        <path d="M 360 180 L 720 900" stroke="rgba(255,255,255,0.1)" strokeWidth={44} strokeLinecap="round" />
        <path d="M 1180 180 L 1420 620" stroke="rgba(255,255,255,0.06)" strokeWidth={26} strokeLinecap="round" />
        <rect x={300} y={110} width={1320} height={880} rx={12} fill="none" stroke="rgba(180,205,220,0.32)" strokeWidth={2.5} />
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 82 — reflection lags half a step */
const Shot82: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={214.8} b={216.6} bg="#252c32" grade="corridor" from={[900, 600, 1.55]} to={[1120, 600, 1.55]}>
    {({ lf }) => (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill="#252c32" />
        <ReflectionGene
          lf={lf}
          glassX={200}
          glassY={90}
          glassW={1520}
          glassH={900}
          realX={1040 + lf * 2.2}
          realY={980}
          reflX={760 - lf * 1.3}
          reflY={900}
          s={1.2}
          idA="s82-refl"
          idB="s82-you"
        />
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 83 — split motion in glass */
const Shot83: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={216.6} b={218.1} bg="#252c32" grade="corridor" from={[960, 560, 1.6]} to={[980, 560, 1.65]}>
    {({ lf, dur }) => {
      const px = lerp(-260, 1180, Math.min(1, lf / Math.max(1, dur)));
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#252c32" />
          <rect x={240} y={100} width={1440} height={880} rx={12} fill="#2c343b" stroke={O} strokeWidth={8} />
          <rect x={258} y={118} width={1404} height={844} rx={8} fill="#313a42" />
          {/* frozen reflection, staring straight out */}
          <g opacity={0.6}>
            <Guy {...PROTAGONIST} id="s83-refl" f={0} x={980} y={900} s={1.55} still color="#33465f" eyes="wide" mouth="flat" armL={0} armR={0} />
          </g>
          {/* real blue sleeve crossing the foreground edge */}
          <g transform={`translate(${px} 660)`}>
            <path d="M -300 200 C -180 60, 60 20, 300 60 L 300 260 C 60 220, -180 260, -300 360 Z" fill={BLUE} stroke={O} strokeWidth={7} />
            <path d="M -240 210 C -120 120, 60 96, 240 120" stroke="rgba(255,255,255,0.16)" strokeWidth={14} fill="none" strokeLinecap="round" />
          </g>
          <path d="M 300 180 L 700 900" stroke="rgba(255,255,255,0.1)" strokeWidth={40} strokeLinecap="round" />
          <rect x={240} y={100} width={1440} height={880} rx={12} fill="#5a7a8e" opacity={0.08} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 84 — ECU reflection eyes */
const Shot84: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={218.1} b={220.9} bg="#2b3640" grade="corridor" vig={0.4} from={[960, 540, 2.2]} to={[960, 540, 2.3]}>
    {({ lf }) => (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill="#2b3640" />
        <rect x={140} y={80} width={1640} height={920} rx={14} fill="#313a42" stroke={O} strokeWidth={8} />
        <g transform="translate(960 1330) scale(2.85)">
          <Guy {...PROTAGONIST} id="s84-refl" f={0} x={0} y={0} s={1} still color="#33465f" eyes="wide" mouth="flat" brows="flat" armL={0} armR={0} />
        </g>
        {/* glass seam + cold sheen */}
        <line x1={960} y1={80} x2={960} y2={1000} stroke="rgba(180,205,220,0.22)" strokeWidth={3} />
        <path d="M 300 160 L 620 960" stroke="rgba(255,255,255,0.08)" strokeWidth={36} strokeLinecap="round" />
        <rect x={140} y={80} width={1640} height={920} rx={14} fill="#5a7a8e" opacity={0.1} />
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 85 — carpet & boots */
const Shot85: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={220.9} b={223.6} bg="#b9ad93" grade="corridor" from={[960, 800, 1.6]} to={[1140, 780, 1.7]} shake={1}>
    {({ lf }) => (
      <g>
        <Carpet y={470} fill="#c7b99b" />
        <g transform={`translate(${520 + lf * 16} 1000)`}>
          <Boot x={0} y={0} s={1.9} cuff={BLUE} />
          <Boot x={224} y={0} s={1.9} flip cuff={BLUE} />
        </g>
        <ellipse cx={760 + lf * 16} cy={1010} rx={300} ry={40} fill="rgba(0,0,0,0.12)" />
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 86 — controlled exhale */
const Shot86: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={223.6} b={226.4} bg="#d3c5aa" grade="corridor" from={[960, 600, 1.5]} to={[980, 600, 1.6]}>
    {({ lf }) => {
      const drop = ease(lf, 4, 20);
      return (
        <PortraitGallerySet camX={interpolate(lf, [0, 60], [40, 10], clamp)}>
          <Guy {...PROTAGONIST} id="s86-you" f={lf} x={960} y={1080} s={1.42} still look={0.15} lookY={-0.1} mouth="flat" armL={-14 + drop * 7} armR={-16 + drop * 7} />
          <ellipse cx={960} cy={1110} rx={260} ry={26} fill="rgba(0,0,0,0.1)" />
        </PortraitGallerySet>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 87 — clipboard flip */
const Shot87: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={226.4} b={228.6} bg="#3a3a36" grade="corridor" vig={0.36} from={[960, 540, 1.7]} to={[960, 540, 1.8]}>
    {({ lf }) => {
      const flip = ease(lf, 5, 12);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#3a3a36" />
          <g transform="translate(960 570) rotate(-6)">
            <rect x={-270} y={-340} width={540} height={690} rx={12} fill="#6b5636" stroke={O} strokeWidth={10} />
            <rect x={-238} y={-306} width={476} height={620} rx={6} fill="#efe7d2" stroke={O} strokeWidth={4} opacity={0.4} />
            {/* brass lever clip */}
            <rect x={-70} y={-364} width={140} height={64} rx={12} fill={BRASS} stroke={O} strokeWidth={6} />
            <rect x={-18} y={-350} width={36} height={36} rx={8} fill="#8a6a2f" stroke={O} strokeWidth={3} />
            {/* creased yellow sheet flipping up */}
            <g transform={`translate(0 ${-306}) rotate(${flip * -26})`} opacity={0.5 + flip * 0.5}>
              <rect x={-220} y={-8} width={440} height={600} rx={4} fill="#e9d98a" stroke={O} strokeWidth={4} />
              <text x={-196} y={44} fontFamily={mono} fontWeight={700} fontSize={22} fill="#4a4030">
                MUSEUM INCIDENT LOG
              </text>
              <text x={-196} y={80} fontFamily={mono} fontSize={17} fill="#5a5038">
                OCT 1994
              </text>
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <line key={i} x1={-196} y1={130 + i * 40} x2={-196 + 300 - (i % 3) * 40} y2={130 + i * 40} stroke="#a89a6a" strokeWidth={4} />
              ))}
              <rect x={70} y={430} width={150} height={104} fill="none" stroke={AMBER} strokeWidth={3} />
            </g>
          </g>
          {/* guard's thumb on the clip */}
          <circle cx={912} cy={214} r={38} fill={SKIN.tan} stroke={O} strokeWidth={5} />
          <path d="M 884 232 C 866 206, 878 176, 906 176" stroke={O} strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 88 — Document wide */
const Shot88: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={228.6} b={231.9} bg="#e4d6b6" grade="doc" grain={false} vig={0.14} drift={0} from={[960, 540, 1.15]} to={[960, 540, 1.15]}>
    {({ lf, dur }) => {
      const bar = lerp(160, 1500, Math.min(1, lf / Math.max(1, dur)));
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#e4d6b6" />
          <DocumentSheet
            x={960}
            y={548}
            s={1.9}
            rot={-2}
            title="MUSEUM INCIDENT LOG // OCT 1994"
            lines={["COAT CHECK AUDIT:", "3 WINTER COATS UNCLAIMED", "ZERO EXITS LOGGED"]}
            accent={BRASS}
          />
          {/* warm skylight bar sliding diagonally across the page */}
          <g style={{ mixBlendMode: "screen" }} opacity={0.45}>
            <g transform={`translate(${bar} 0) rotate(20 0 0)`}>
              <rect x={-110} y={-500} width={220} height={2100} fill="#fff1c8" opacity={0.32} />
            </g>
          </g>
          <text x={1500} y={980} textAnchor="middle" fontFamily={mono} fontSize={22} fill="#8a7a52" opacity={0.8}>
            ARCHIVE-09
          </text>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 89 — close typed text */
const Shot89: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={231.9} b={235.3} bg="#e4d6b6" grade="doc" grain={false} vig={0.12} drift={0} from={[960, 540, 1.0]} to={[960, 540, 1.0]}>
    {({ lf }) => {
      const u1 = ease(lf, 6, 16);
      const u2 = ease(lf, 24, 16);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#e4d6b6" />
          <g transform="translate(960 540)">
            {/* faint page rules */}
            {new Array(9).fill(0).map((_, i) => (
              <line key={i} x1={-660} y1={-330 + i * 82} x2={660} y2={-330 + i * 82} stroke="#d3c39e" strokeWidth={2} />
            ))}
            <text x={-620} y={-320} fontFamily={mono} fontWeight={700} fontSize={30} fill="#6a5a34" letterSpacing="0.1em">
              MUSEUM INCIDENT LOG // OCT 1994
            </text>
            <line x1={-620} y1={-296} x2={620} y2={-296} stroke="#8a7648" strokeWidth={4} />
            <text x={-620} y={-180} fontFamily={mono} fontWeight={700} fontSize={62} fill="#3a3428">
              COAT CHECK AUDIT:
            </text>
            <text x={-620} y={-70} fontFamily={mono} fontWeight={700} fontSize={58} fill="#3a3428">
              3 WINTER COATS UNCLAIMED
            </text>
            <rect x={-620} y={-44} width={u1 * 760} height={8} fill={AMBER} opacity={0.75} />
            <text x={-620} y={70} fontFamily={mono} fontWeight={700} fontSize={58} fill="#3a3428">
              — ZERO EXITS LOGGED.
            </text>
            <rect x={-620} y={96} width={u2 * 700} height={8} fill={AMBER} opacity={0.75} />
            <text x={-620} y={230} fontFamily={mono} fontSize={26} fill="#6a5a3a">
              Filed by: B.P.C. — Wing B
            </text>
          </g>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 90 — coat-check rack (doc inset) */
const Shot90: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={235.3} b={238.3} bg="#e4d6b6" grade="doc" grain={false} vig={0.1} drift={0} from={[960, 540, 1.0]} to={[960, 540, 1.0]}>
    {() => (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill="#e4d6b6" />
        <g transform="translate(960 540)">
          <text x={0} y={-410} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={32} fill="#6a5a34" letterSpacing="0.12em">
            ATTACHMENT C — COAT CHECK
          </text>
          {/* clipped-in photograph of the dim closet */}
          <g transform="rotate(-1.5)">
            <rect x={-470} y={-350} width={940} height={700} fill="#d8d2c0" stroke={O} strokeWidth={4} />
            <rect x={-440} y={-320} width={880} height={600} fill="#2a2f36" stroke="#5a5a54" strokeWidth={3} />
            {/* dim closet back wall panelling */}
            {[-300, -100, 100, 300].map((x) => (
              <line key={x} x1={x} y1={-320} x2={x} y2={280} stroke="#31373e" strokeWidth={3} />
            ))}
            <ellipse cx={0} cy={-40} rx={400} ry={240} fill="#fff0c8" opacity={0.06} />
            <CoatRack x={0} y={40} s={1.45} />
            <rect x={-440} y={-320} width={880} height={600} fill="none" stroke="#5a5a54" strokeWidth={3} />
            {/* photo corner clips */}
            <path d="M -470 -350 l 70 0 l 0 18 l -70 0 Z" fill="#e8dfc6" opacity={0.8} />
            <path d="M 470 -350 l -70 0 l 0 18 l 70 0 Z" fill="#e8dfc6" opacity={0.8} />
          </g>
          <text x={0} y={322} textAnchor="middle" fontFamily={mono} fontSize={24} fill="#6a5a3a">
            COAT CHECK — HOOKS 17–19 · THREE UNCLAIMED
          </text>
        </g>
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 91 — doc CCTV stills */
const Shot91: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={238.3} b={241.3} bg="#e4d6b6" grade="doc" grain={false} vig={0.12} drift={0} from={[960, 540, 1.0]} to={[960, 540, 1.0]}>
    {() => (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill="#e4d6b6" />
        <g transform="translate(960 540)">
          <text x={0} y={-360} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={36} fill="#6a5a34" letterSpacing="0.12em">
            EVIDENCE — WING B // CCTV OCT 1994
          </text>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${-430 + i * 430} 30) rotate(${i === 1 ? 1.5 : -2})`}>
              {/* taped photo */}
              <rect x={-182} y={-222} width={364} height={420} fill="#d8d2c0" stroke={O} strokeWidth={3} />
              <rect x={-160} y={-200} width={320} height={330} fill="#8a8a84" stroke="#5a5a54" strokeWidth={3} />
              {/* bronze busts */}
              <g transform="translate(-108 60)">
                <path d="M -34 0 C -34 -26, -16 -40, 0 -40 C 16 -40, 34 -26, 34 0 Z" fill="#c2bdb0" stroke="#5a5a54" strokeWidth={2.5} />
                <circle cx={0} cy={-76} r={30} fill="#cdc8ba" stroke="#5a5a54" strokeWidth={2.5} />
              </g>
              <g transform="translate(108 60)">
                <path d="M -34 0 C -34 -26, -16 -40, 0 -40 C 16 -40, 34 -26, 34 0 Z" fill="#b8b3a6" stroke="#5a5a54" strokeWidth={2.5} />
                <circle cx={0} cy={-76} r={30} fill="#c8c3b5" stroke="#5a5a54" strokeWidth={2.5} />
              </g>
              {/* rigid weekend guest between the busts */}
              <g transform="translate(0 80)" fill="#3a3a38">
                <circle cx={0} cy={-96} r={26} />
                <path d="M -34 -60 C -34 -20, -40 90, -30 130 L 30 130 C 40 90, 34 -20, 34 -60 C 18 -76, -18 -76, -34 -60 Z" />
              </g>
              {/* deterministic CCTV noise */}
              {new Array(26).fill(0).map((_, j) => (
                <rect
                  key={j}
                  x={-160 + random(`cctvx${i}${j}`) * 320}
                  y={-200 + random(`cctvy${i}${j}`) * 330}
                  width={2.5}
                  height={2.5}
                  fill="#e8e6de"
                  opacity={0.45}
                />
              ))}
              <text x={-148} y={-176} fontFamily={mono} fontSize={18} fill="#e8e6de">
                WING B
              </text>
              <text x={148} y={116} textAnchor="end" fontFamily={mono} fontSize={16} fill="#cfcabd">
                1994-10-0{i + 1}
              </text>
              {/* tape strips */}
              <rect x={-196} y={-236} width={70} height={26} fill="#e8dfc6" opacity={0.7} transform="rotate(-8 -196 -236)" />
              <rect x={126} y={-236} width={70} height={26} fill="#e8dfc6" opacity={0.7} transform="rotate(8 126 -236)" />
            </g>
          ))}
          <text x={0} y={330} textAnchor="middle" fontFamily={mono} fontSize={24} fill="#6a5a3a">
            THREE WEEKEND GUESTS — LAST RECORDED POSITIONS
          </text>
        </g>
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 92 — B.P.C. margin crop */
const Shot92: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={241.3} b={244.0} bg="#e4d6b6" grade="doc" grain={false} vig={0.1} drift={0} from={[960, 540, 1.0]} to={[960, 540, 1.0]}>
    {() => (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill="#e4d6b6" />
        {/* margin rules of the 1994 sheet */}
        <line x1={240} y1={0} x2={240} y2={1080} stroke="#cdbc95" strokeWidth={3} />
        <line x1={1680} y1={0} x2={1680} y2={1080} stroke="#cdbc95" strokeWidth={3} />
        <text x={266} y={120} fontFamily={mono} fontSize={24} fill="#8a7a52" opacity={0.7}>
          ARCHIVE-09 // RECORD 1994-10
        </text>
        <g transform="translate(960 560)">
          {/* square icon with two parallel vertical bars [ || ] */}
          <g transform="translate(-330 -40)">
            <rect x={-92} y={-92} width={184} height={184} fill="none" stroke="#6a5a32" strokeWidth={6} />
            <line x1={-26} y1={-62} x2={-26} y2={62} stroke="#6a5a32" strokeWidth={12} strokeLinecap="round" />
            <line x1={26} y1={-62} x2={26} y2={62} stroke="#6a5a32" strokeWidth={12} strokeLinecap="round" />
            <text x={0} y={128} textAnchor="middle" fontFamily={mono} fontSize={18} fill="#7a6a42">
              B.P.C.
            </text>
          </g>
          {/* ink stamp box */}
          <g transform="translate(300 -40) rotate(-4)">
            <rect x={-330} y={-84} width={660} height={168} fill="none" stroke="#7a5a2a" strokeWidth={5} />
            <text x={0} y={-18} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={40} fill="#6a4a20" letterSpacing="0.06em">
              B.P.C. // EXEMPT
            </text>
            <text x={0} y={42} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={26} fill="#7a5a2a">
              DIRECTIVE: KEEP OPEN | ARCHIVE-09
            </text>
          </g>
          <text x={0} y={210} textAnchor="middle" fontFamily={mono} fontSize={22} fill="#8a7a52">
            DO NOT DUPLICATE — MUSEUM ARCHIVE
          </text>
        </g>
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 93 — grain returns, clip page */
const Shot93: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={244.0} b={247.2} bg="#d3c5aa" grade="corridor" from={[960, 560, 1.5]} to={[980, 560, 1.6]}>
    {({ lf }) => {
      const clip = ease(lf, 6, 14);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#d3c5aa" />
          <Carpet y={640} fill="#c2b498" />
          <g transform={`translate(${900 - lf * 3} 1010) scale(1.4)`}>
            <Guy {...GUARD} id="s93-guard" f={lf} x={0} y={0} s={1} walk={lf * 0.5} mouth="flat" armL={-18} armR={-44} tilt={-3} />
            {/* clipboard held at chest */}
            <g transform={`translate(64 ${-206}) rotate(${8 + clip * 10})`}>
              <rect x={-34} y={-48} width={68} height={96} rx={4} fill="#6b5636" stroke={O} strokeWidth={4} />
              <rect x={-26} y={-40} width={52} height={80} rx={2} fill="#e9d98a" stroke={O} strokeWidth={2.5} />
              <rect x={-16} y={-54} width={32} height={16} rx={4} fill={BRASS} stroke={O} strokeWidth={2.5} />
              {[0, 1, 2].map((i) => (
                <line key={i} x1={-20} y1={-22 + i * 18} x2={20} y2={-22 + i * 18} stroke="#a89a6a" strokeWidth={3} />
              ))}
            </g>
          </g>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 94 — CCTV ghost over corridor */
const Shot94: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={247.2} b={250.4} bg="#d3c5aa" grade="corridor" from={[960, 600, 1.5]} to={[980, 600, 1.6]} dust={8}>
    {({ lf }) => (
      <g>
        <PortraitGallerySet camX={interpolate(lf, [0, 70], [20, 70], clamp)}>
          <Guy {...PROTAGONIST} id="s94-you" f={lf} x={980} y={1050} s={1.38} walk={lf * 0.6} look={-0.35} mouth="flat" armL={-16} armR={-20} />
        </PortraitGallerySet>
        {/* grainy Wing B CCTV image ghosting at 15% over the corridor ahead */}
        <g opacity={0.15} transform="translate(1320 500) rotate(-2)">
          <rect x={-190} y={-150} width={380} height={300} fill="#8a8a84" stroke="#3a3a36" strokeWidth={4} />
          <g>
            <circle cx={-70} cy={40} r={24} fill="#c2bdb0" />
            <circle cx={70} cy={40} r={24} fill="#b8b3a6" />
            <circle cx={0} cy={20} r={22} fill="#26262a" />
            <path d="M -30 50 C -30 90, -36 150, -28 150 L 28 150 C 36 150, 30 90, 30 50 C 16 36, -16 36, -30 50 Z" fill="#26262a" />
          </g>
          <text x={0} y={-120} textAnchor="middle" fontFamily={mono} fontSize={16} fill="#e8e6de">
            WING B
          </text>
        </g>
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 95 — WING C threshold */
const Shot95: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={250.4} b={253.6} bg="#0b0c10" grade="dark" from={[960, 760, 1.1]} to={[960, 720, 1.16]} dust={6} shake={1}>
    {({ lf }) => (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill="#0b0c10" />
        {/* carpet ends into stone tile */}
        <Carpet y={720} fill="#9a8f76" />
        <rect x={0} y={960} width={1920} height={120} fill="#6f6a5e" />
        {/* pitch-black marble archway */}
        <path d="M 560 1080 L 560 400 C 560 200, 1360 200, 1360 400 L 1360 1080 Z" fill="#050608" stroke="#1a1d22" strokeWidth={8} />
        <path d="M 610 1080 L 610 416 C 610 240, 1310 240, 1310 416 L 1310 1080 Z" fill="#020304" />
        {/* WING C sign */}
        <g transform="translate(960 300)">
          <rect x={-150} y={-34} width={300} height={68} rx={6} fill="#14171b" stroke="#2a2f34" strokeWidth={3} />
          <text x={0} y={10} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={38} fill="#7a8088" letterSpacing="0.16em">
            WING C
          </text>
        </g>
        {/* cool rim light off the stone jamb */}
        <path d="M 560 400 C 560 200, 1360 200, 1360 400" fill="none" stroke="#3a4750" strokeWidth={6} opacity={0.5} />
        {/* both figures approaching, small against the dark */}
        <g opacity={0.55}>
          <Guy {...GUARD} id="s95-guard" f={lf} x={880} y={1010} s={0.8} walk={lf * 0.7} back mouth="flat" armL={-16} armR={-20} />
          <Guy {...PROTAGONIST} id="s95-you" f={lf} x={1040} y={1010} s={0.8} walk={lf * 0.7} back mouth="flat" armL={-16} armR={-20} />
        </g>
        <ellipse cx={960} cy={980} rx={520} ry={80} fill="#000" opacity={0.5} />
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- SFX (cut-synced, ~0.5s J-cut lead) */
const SFX: { at: number; name: string; vol: number }[] = [
  { at: 176.2, name: "tick", vol: 0.42 },
  { at: 177.2, name: "thud", vol: 0.2 },
  { at: 179.4, name: "tick", vol: 0.22 },
  { at: 181.3, name: "tick", vol: 0.24 },
  { at: 183.9, name: "tick", vol: 0.26 },
  { at: 186.2, name: "pop", vol: 0.2 },
  { at: 189.0, name: "tick", vol: 0.34 },
  { at: 191.0, name: "pop", vol: 0.32 },
  { at: 193.6, name: "riser", vol: 0.32 },
  { at: 196.1, name: "tick", vol: 0.4 },
  { at: 199.0, name: "thud", vol: 0.24 },
  { at: 201.4, name: "tick", vol: 0.42 },
  { at: 203.3, name: "thud", vol: 0.5 },
  { at: 206.8, name: "tick", vol: 0.3 },
  { at: 210.3, name: "riser", vol: 0.3 },
  { at: 212.2, name: "tick", vol: 0.28 },
  { at: 214.8, name: "pop", vol: 0.3 },
  { at: 216.6, name: "riser", vol: 0.4 },
  { at: 218.1, name: "tick", vol: 0.36 },
  { at: 220.9, name: "thud", vol: 0.3 },
  { at: 223.6, name: "pop", vol: 0.2 },
  { at: 226.4, name: "tick", vol: 0.38 },
  { at: 228.6, name: "tick", vol: 0.3 },
  { at: 231.9, name: "tick", vol: 0.28 },
  { at: 235.3, name: "thud", vol: 0.24 },
  { at: 238.3, name: "tick", vol: 0.34 },
  { at: 241.3, name: "boom", vol: 0.35 },
  { at: 244.0, name: "tick", vol: 0.4 },
  { at: 247.2, name: "thud", vol: 0.3 },
  { at: 250.4, name: "riser", vol: 0.36 },
];

/* --------------------------------------------------------------- Compose */
export const Rule2Video: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = storyFrame(frame, fps);
  return (
    <AbsoluteFill style={{ background: "#0b0b0d" }}>
      <Shot66 f={f} />
      <Shot67 f={f} />
      <Shot68 f={f} />
      <Shot69 f={f} />
      <Shot70 f={f} />
      <Shot71 f={f} />
      <Shot72 f={f} />
      <Shot73 f={f} />
      <Shot74 f={f} />
      <Shot75 f={f} />
      <Shot76 f={f} />
      <Shot77 f={f} />
      <Shot78 f={f} />
      <Shot79 f={f} />
      <Shot80 f={f} />
      <Shot81 f={f} />
      <Shot82 f={f} />
      <Shot83 f={f} />
      <Shot84 f={f} />
      <Shot85 f={f} />
      <Shot86 f={f} />
      <Shot87 f={f} />
      <Shot88 f={f} />
      <Shot89 f={f} />
      <Shot90 f={f} />
      <Shot91 f={f} />
      <Shot92 f={f} />
      <Shot93 f={f} />
      <Shot94 f={f} />
      <Shot95 f={f} />
      {SFX.map((s, i) => (
        <Sequence key={i} from={toReal(Math.max(0, L(s.at) - 15), fps)} durationInFrames={Math.round(1.6 * fps)}>
          <Audio src={staticFile(`museum/sfx/${s.name}.wav`)} volume={s.vol} />
        </Sequence>
      ))}
      <Audio src={staticFile("museum/voice.wav")} trimBefore={Math.round(176.2*fps)} trimAfter={Math.round(253.6*fps)} />
    </AbsoluteFill>
  );
};