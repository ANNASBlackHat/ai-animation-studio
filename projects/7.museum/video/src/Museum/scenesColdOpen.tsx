import React from "react";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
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
  storyFrame,
  toReal,
} from "./kit";
import type { CamK, GradeMode } from "./kit";
import { T, inWin, isSpeaking, w } from "./timing";
import { Guy, SKIN } from "./guy";
import type { GuyProps } from "./guy";
import { FROZEN, GUARD, PROTAGONIST } from "./cast";
import {
  AudioGuideLanyard,
  ChildSneaker,
  CoatTag,
  ExhibitPlaque,
  GuardBadge,
  MarbleBust,
  MuseumClock,
  Plinth,
  WalkieTalkie,
  VelvetRopeRow,
} from "./props";
import { LobbySet, PortraitGallerySet } from "./sets";

/* ==================================================================== Chapter 1
 * Cold Open, Scene & Rules Promise — 37 shots, VO-relative 0.00 -> 107.10s.
 * Story clock 30/s; every component gated by w(a,b) and returns null outside it.
 * Colour script: Sunlit Saturday Warmth + bright RED velvet ropes (sets), blue
 * jacket protagonist. No red UI. No CSS blur.
 * ================================================================== */

export const COLDOPEN_DURATION = 3243;

const INK = "#2b2622";
const BLUE = "#26406e";
const PAPER = "#efe7d2";
const BRASS = "#e0b24c";
const GREEN = "#5aa85a";
const AMBER = "#d98a2b";
const SKIN_L = SKIN.light;

const c01 = (x: number) => Math.max(0, Math.min(1, x));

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

const Shot: React.FC<ShotProps> = ({
  f,
  a,
  b,
  bg,
  grade = "day",
  vig,
  grain,
  from,
  to,
  shake,
  drift,
  rot,
  snap,
  dust,
  children,
}) => {
  const win = w(a, b);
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
const FrozenGuy: React.FC<{ i: number; f: number; x: number; y: number; s?: number; id: string; flip?: boolean }> = ({
  i,
  f,
  x,
  y,
  s = 0.9,
  id,
  flip,
}) => <Guy {...FROZEN[i % FROZEN.length]} id={id} f={f} x={x} y={y} s={s} flip={flip} still eyes="blank" mouth="flat" />;

/** Boot for low / walking shots. */
const Boot: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip = false }) => (
  <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
    <path
      d="M -30 -156 C -30 -116, -42 -68, -62 -34 C -72 -16, -66 0, -44 2 L 40 2 C 60 2, 64 -12, 56 -28 C 42 -58, 38 -108, 40 -156 Z"
      fill="#20242c"
      stroke={O}
      strokeWidth={6}
      strokeLinejoin="round"
    />
    <rect x={-36} y={-176} width={80} height={42} rx={10} fill={BLUE} stroke={O} strokeWidth={5} />
    <rect x={-36} y={-176} width={80} height={14} rx={7} fill="#3a4d74" />
    <path d="M -52 2 H 46" stroke="#0f1114" strokeWidth={9} strokeLinecap="round" />
    <path d="M -14 -120 L 8 -120 M -18 -84 L 12 -84" stroke="#0f1114" strokeWidth={4} strokeLinecap="round" />
  </g>
);

/* --------------------------------------------------------------- Shot 01 */
type Crowd = Partial<GuyProps> & { x: number; y: number };
const CROWD1: Crowd[] = [
  { x: 520, y: 905, s: 0.84, outfit: "sweater", color: "#7a5a72", hair: "bob", skin: SKIN.light },
  { x: 720, y: 908, s: 0.8, outfit: "tee", color: "#556b52", hair: "curly", skin: SKIN.brown },
  { x: 1500, y: 905, s: 0.86, outfit: "shirt", color: "#4a5a78", hair: "slick", skin: SKIN.dark },
  { x: 1700, y: 908, s: 0.82, outfit: "jacket", color: "#5b4632", hair: "short", skin: SKIN.tan },
  { x: 380, y: 910, s: 0.78, outfit: "suit", color: "#3d3a44", hair: "bob", skin: SKIN.light },
  { x: 1610, y: 884, s: 0.7, outfit: "tee", color: "#8a4b3a", hair: "messy", skin: SKIN.brown },
];
const Shot01: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={0.00} b={4.80} bg="#efe9dc" grade="sun" from={[960, 600, 1.0]} to={[960, 560, 1.12]} dust={18}>
    {({ lf }) => (
      <>
        <SkylightBeam x={640} w={420} lean={170} opacity={0.26} />
        <SkylightBeam x={1300} w={380} lean={150} opacity={0.2} />
        <LobbySet camX={interpolate(lf, [0, 72], [0, 80], clamp)}>
          {CROWD1.map((p, i) => (
            <Guy key={i} {...p} id={`s01-c${i}`} f={lf} walk={-(lf * 0.5) + i * 3} armL={-16} armR={-20} mouth="smile" />
          ))}
          <Guy {...PROTAGONIST} id="s01-you" f={lf} x={1180} y={905} s={0.9} walk={-lf} mouth="flat" armL={-16} armR={-22} />
        </LobbySet>
      </>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 02 */
const Shot02: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={4.80} b={8.26} bg="#efe9dc" grade="sun" from={[960, 600, 1.04]} to={[960, 580, 1.1]} shake={2}>
    {({ lf }) => (
      <>
        <LobbySet camX={60}>
          {CROWD1.map((p, i) => (
            <Guy key={i} {...p} id={`s02-c${i}`} f={lf} walk={0.6 + i * 0.5} still armL={-18} armR={-30} mouth="open" look={i % 2 ? -0.3 : 0.3} />
          ))}
          <Guy {...PROTAGONIST} id="s02-you" f={lf} x={1180} y={905} s={0.9} walk={0.9} still mouth="o" armL={-18} armR={-24} />
        </LobbySet>
      </>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 03 */
const Shot03: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={8.26} b={9.48} bg="#efe9dc" grade="sun" from={[960, 580, 1.02]} snap={{ at: 6, dur: 12, zoom: 1.85, cx: 1180, cy: 560 }} shake={3}>
    {({ lf }) => (
      <>
        <LobbySet camX={70}>
          {CROWD1.map((p, i) => (
            <FrozenGuy key={i} i={i} f={lf} x={p.x ?? 0} y={p.y ?? 905} s={p.s} id={`s03-c${i}`} />
          ))}
          <Guy {...PROTAGONIST} id="s03-you" f={lf} x={1180} y={905} s={0.9} still mouth="flat" eyes="wide" armL={-40} armR={-44} />
        </LobbySet>
      </>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 04 */
const Shot04: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={9.48} b={10.54} bg="#15171a" grade="day" vig={0.4} from={[960, 560, 1.45]}>
    {({ lf }) => {
      const pull = ease(lf, 0, 24);
      const slash = ease(lf, 30, 8);
      const y = lerp(120, -30, pull);
      return (
        <g>
          <ellipse cx={960} cy={980} rx={900} ry={240} fill="#1d2026" />
          <path d={`M 560 1080 C 700 780, 820 560, 900 ${560 + y * 0.4}`} stroke={BLUE} strokeWidth={120} fill="none" strokeLinecap="round" />
          <path d={`M 580 1040 C 720 780, 840 580, 908 640`} stroke="rgba(255,255,255,0.16)" strokeWidth={22} fill="none" strokeLinecap="round" />
          <circle cx={922} cy={560 + y} r={64} fill={SKIN_L} stroke={O} strokeWidth={8} />
          <g transform={`rotate(-9 960 ${470 + y})`}>
            <rect x={896} y={410 + y} width={132} height={230} rx={18} fill="#15171a" stroke={O} strokeWidth={8} />
            <rect x={912} y={432 + y} width={100} height={176} rx={10} fill="#2f3a44" />
            <rect x={936} y={620 + y} width={54} height={7} rx={3} fill="#5a616a" />
          </g>
          <g opacity={slash}>
            <line x1={820} y1={720} x2={1180} y2={300} stroke="#f6f3ec" strokeWidth={20} strokeLinecap="round" />
            <line x1={820} y1={720} x2={1180} y2={300} stroke={BRASS} strokeWidth={7} strokeLinecap="round" />
          </g>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 05 */
const Shot05: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={10.54} b={12.58} bg="#cfe0e4" grade="day" from={[960, 620, 1.35]}>
    {({ lf }) => {
      const approach = ease(lf, 0, 22);
      const retreat = ease(lf, 44, 14);
      const gap = lerp(150, 24, approach) + retreat * 150;
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#d7e6e9" />
          <rect x={1180} y={0} width={26} height={1080} fill="#a9c2c8" stroke={O} strokeWidth={3} />
          <rect x={0} y={0} width={1180} height={1080} fill="#ffffff" opacity={0.18} />
          <path d="M 0 220 L 520 620" stroke="rgba(255,255,255,0.5)" strokeWidth={26} strokeLinecap="round" />
          <path d={`M 300 1080 C 620 860, 900 640, ${1140 - gap} 560`} stroke={BLUE} strokeWidth={110} fill="none" strokeLinecap="round" />
          <circle cx={1176 - gap} cy={556} r={58} fill={SKIN_L} stroke={O} strokeWidth={7} />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={1160 - gap + i * 22} y={516} width={13} height={78} rx={6} fill={SKIN_L} stroke={O} strokeWidth={3.5} />
          ))}
          <g opacity={0.4}>
            <circle cx={1180} cy={556} r={120} fill="none" stroke="#9fb6bb" strokeWidth={3} />
          </g>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 06 */
const Shot06: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={12.58} b={15.62} bg="#d9c7ab" grade="sun" from={[720, 720, 2.7]} snap={{ at: 4, dur: 14, zoom: 3.3, cx: 720, cy: 700 }} shake={1}>
    {({ lf }) => (
      <LobbySet camX={40}>
        <Guy {...FROZEN[0]} id="s06-eye" f={lf} x={720} y={1030} s={1.0} still eyes="blank" mouth="flat" brows="up" />
      </LobbySet>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 07 */
const Shot07: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={15.62} b={19.18} bg="#e6dcc4" grade="sun" from={[520, 560, 1.12]} to={[1380, 560, 1.12]}>
    {({ lf }) => (
      <LobbySet camX={interpolate(lf, [0, 75], [-60, 60], clamp)}>
        <FrozenGuy i={0} f={lf} x={380} y={900} s={0.9} id="s07-a" />
        <FrozenGuy i={1} f={lf} x={700} y={905} s={0.94} id="s07-b" />
        <FrozenGuy i={2} f={lf} x={1040} y={900} s={0.88} id="s07-c" />
        <FrozenGuy i={3} f={lf} x={1420} y={905} s={0.96} id="s07-d" />
      </LobbySet>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 08 */
const Shot08: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={19.18} b={20.94} bg="#d9c7ab" grade="sun" from={[960, 700, 2.35]}>
    {({ lf }) => (
      <LobbySet camX={0}>
        <Guy {...FROZEN[1]} id="s08-chest" f={lf} x={960} y={1120} s={1.15} still eyes="blank" mouth="flat" />
        <g opacity={0.85}>
          <rect x={640} y={182} width={640} height={70} rx={12} fill="#0d0f12" opacity={0.7} />
          <line x1={700} y1={218} x2={1220} y2={218} stroke="#7dff6a" strokeWidth={4} />
          <text x={1236} y={232} fontFamily={mono} fontSize={26} fill="#7dff6a">
            0
          </text>
        </g>
      </LobbySet>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 09 */
const Shot09: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={20.94} b={24.20} bg="#d9c7ab" grade="sun" from={[980, 560, 1.9]} to={[960, 620, 2.1]}>
    {({ lf }) => {
      const beat = lf > 30 && lf < 40 ? 1 : 0;
      return (
        <LobbySet camX={0}>
          <Guy {...FROZEN[2]} id="s09-chest" f={lf} x={980} y={1080} s={1.35} still eyes="blank" mouth="flat" />
          <g transform={`translate(960 980) scale(${1 + beat * 0.05})`}>
            <path d="M -70 0 C -30 -18, 30 -18, 70 0" stroke={AMBER} strokeWidth={7} fill="none" strokeLinecap="round" />
          </g>
        </LobbySet>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 10 */
const CROWD10: Crowd[] = [
  { x: 300, y: 890, s: 0.72 },
  { x: 500, y: 900, s: 0.78 },
  { x: 700, y: 892, s: 0.74 },
  { x: 900, y: 902, s: 0.8 },
  { x: 1100, y: 892, s: 0.76 },
  { x: 1300, y: 900, s: 0.78 },
  { x: 1520, y: 890, s: 0.72 },
  { x: 1720, y: 900, s: 0.76 },
  { x: 400, y: 950, s: 0.66 },
  { x: 820, y: 958, s: 0.68 },
  { x: 1240, y: 952, s: 0.66 },
  { x: 1620, y: 956, s: 0.68 },
];
const Shot10: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={24.20} b={26.28} bg="#efe9dc" grade="sun" from={[960, 540, 1.24]} to={[960, 540, 1.0]} dust={20}>
    {({ lf }) => (
      <>
        <SkylightBeam x={800} w={500} lean={140} opacity={0.24} />
        <LobbySet camX={interpolate(lf, [0, 78], [70, 0], clamp)}>
          {CROWD10.map((p, i) => (
            <FrozenGuy key={i} i={i} f={lf} x={p.x ?? 0} y={p.y ?? 900} s={p.s} id={`s10-${i}`} />
          ))}
        </LobbySet>
      </>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 11 */
const Shot11: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={26.28} b={28.80} bg="#efe9dc" grade="sun" from={[960, 560, 1.02]} to={[980, 545, 1.1]} dust={22}>
    {({ lf }) => (
      <>
        <SkylightBeam x={700} w={460} lean={160} opacity={0.3} />
        <SkylightBeam x={1350} w={420} lean={140} opacity={0.24} />
        <LobbySet camX={interpolate(lf, [0, 72], [0, 60], clamp)} wallSign="MAIN HALL">
          {CROWD1.slice(0, 4).map((p, i) => (
            <Guy key={i} {...p} id={`s11-c${i}`} f={lf} walk={-(lf * 0.4) + i * 4} armL={-16} armR={-20} mouth="smile" />
          ))}
        </LobbySet>
        <text x={1700} y={150} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={44} fill="#3a3428" opacity={pop(lf, 8, 12)}>
          2:14 PM
        </text>
      </>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 12 */
const Shot12: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={28.80} b={34.10} bg="#e7dcc4" grade="sun" from={[980, 700, 1.28]} to={[960, 700, 1.16]}>
    {({ lf }) => {
      const pass = ease(lf, 6, 26);
      return (
        <>
          <LobbySet camX={40}>
            <Guy {...PROTAGONIST} id="s12-you" f={lf} x={900} y={960} s={1.0} still mouth="flat" armL={-40} armR={-96} />
            <Guy {...FROZEN[4]} id="s12-clerk" f={lf} x={1180} y={940} s={0.98} still eyes="dot" mouth="smile" armL={126} armR={-118} />
            <g transform={`translate(${lerp(1180, 960, pass)} ${lerp(840, 900, pass)})`}>
              <CoatTag x={0} y={0} s={0.9} rot={-10} n="44" />
            </g>
          </LobbySet>
        </>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 13 */
const Shot13: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={34.10} b={36.52} bg="#d9c7ab" grade="sun" from={[960, 600, 2.3]} to={[960, 640, 2.5]}>
    {({ lf }) => {
      const led = lf > 24;
      return (
        <LobbySet camX={0}>
          <Guy
            {...PROTAGONIST}
            id="s13-you"
            f={lf}
            x={960}
            y={1120}
            s={1.25}
            still
            mouth="flat"
            armL={-14}
            armR={-14}
            front={
              <g>
                <AudioGuideLanyard y={-150} chiming={false} />
                <circle cx={0} cy={-126} r={5} fill={led ? GREEN : "#6f757d"} stroke={O} strokeWidth={1.5} />
                {led && <circle cx={0} cy={-126} r={14} fill={GREEN} opacity={0.25} />}
              </g>
            }
          />
        </LobbySet>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 14 */
const Shot14: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={36.52} b={42.68} bg="#efe9dc" grade="sun" from={[520, 620, 1.1]} to={[820, 600, 1.16]}>
    {({ lf }) => (
      <LobbySet camX={interpolate(lf, [0, 78], [0, 150], clamp)}>
        <Guy id="s14-kid" f={lf} x={720} y={912} s={0.62} walk={-lf} outfit="tee" color="#8a4b3a" hair="messy" skin={SKIN.brown} mouth="frown" armL={-40} armR={-14} />
        <Guy id="s14-parent" f={lf} x={900} y={906} s={0.92} walk={-lf} outfit="sweater" color="#556b52" hair="bob" skin={SKIN.light} mouth="flat" armR={60} />
        <g transform={`translate(${820 + (lf % 8)} 806) rotate(-16)`}>
          <rect x={-30} y={-22} width={60} height={44} fill="#f4f1ea" stroke={O} strokeWidth={3} />
          <line x1={-20} y1={0} x2={20} y2={0} stroke="#bdb6a8" strokeWidth={2} />
        </g>
      </LobbySet>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 15 */
const Shot15: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={42.68} b={46.28} bg="#e6dcc4" grade="sun" from={[720, 720, 1.9]} to={[760, 700, 2.05]}>
    {({ lf }) => (
      <PortraitGallerySet camX={30}>
        <Plinth x={680} y={980} s={1.4} />
        <MarbleBust x={680} y={830} s={1.5} />
        <ExhibitPlaque x={980} y={760} s={1.7} rot={-2} lines={["ROMAN BUST", "C. 140 CE", "MARBLE · LOAN"]} />
        <g transform={`translate(${300 + lf * 3} 900)`}>
          <Guy id="s15-pass" f={lf} x={0} y={0} s={0.8} walk={-lf} outfit="jacket" color="#3d3a44" hair="short" skin={SKIN.tan} mouth="flat" />
        </g>
      </PortraitGallerySet>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 16 */
const Arch: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} 0)`} opacity={0.96}>
    <rect x={-230} y={0} width={78} height={560} fill="#d8cdb4" stroke={O} strokeWidth={4} />
    <rect x={152} y={0} width={78} height={560} fill="#d8cdb4" stroke={O} strokeWidth={4} />
    <path d="M -230 300 C -230 120, 230 120, 230 300" fill="none" stroke="#d8cdb4" strokeWidth={70} />
    <path d="M -230 300 C -230 120, 230 120, 230 300" fill="none" stroke={O} strokeWidth={5} />
  </g>
);
const Shot16: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={46.28} b={48.08} bg="#efe9dc" grade="sun" from={[960, 560, 1.02]} to={[960, 560, 1.14]} dust={16}>
    {({ lf }) => (
      <>
        <SkylightBeam x={960} w={520} lean={120} opacity={0.28} />
        <LobbySet camX={interpolate(lf, [0, 72], [0, 90], clamp)}>
          <Guy {...PROTAGONIST} id="s16-you" f={lf} x={960} y={908} s={0.92} walk={-lf} mouth="flat" armL={-18} armR={-24} />
        </LobbySet>
        <Arch x={960} />
      </>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 17 */
const Shot17: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={48.08} b={53.38} bg="#efe9dc" grade="sun" from={[960, 560, 1.06]} shake={2}>
    {({ lf }) => (
      <LobbySet camX={70}>
        {CROWD1.map((p, i) => (
          <Guy key={i} {...p} id={`s17-c${i}`} f={lf} walk={0.5 + i * 0.6} still armL={-18} armR={-22} mouth="o" />
        ))}
        <Guy {...PROTAGONIST} id="s17-you" f={lf} x={1180} y={905} s={0.9} walk={0.8} still mouth="flat" />
        <g opacity={pop(lf, 0, 6)}>
          <line x1={1180} y1={700} x2={1180} y2={840} stroke={BRASS} strokeWidth={4} />
        </g>
      </LobbySet>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 18 */
const Shot18: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={53.38} b={56.10} bg="#15171a" grade="day" vig={0.4} from={[960, 540, 1.3]}>
    {({ lf }) => {
      const which = lf < 21 ? 0 : lf < 42 ? 1 : 2;
      if (which === 0)
        return (
          <g>
            <rect x={0} y={0} width={1920} height={1080} fill="#d9c7ab" />
            <path d="M 700 470 Q 960 560 1220 470" stroke={O} strokeWidth={26} fill="none" strokeLinecap="round" />
            <ellipse cx={960} cy={600} rx={70} ry={54} fill="#5a2a24" stroke={O} strokeWidth={12} />
            <path d="M 910 560 Q 960 530 1010 560" stroke="#e07a6e" strokeWidth={8} fill="none" />
            <path d="M 820 420 Q 960 360 1100 420" stroke={O} strokeWidth={14} fill="none" strokeLinecap="round" />
          </g>
        );
      if (which === 1)
        return (
          <g>
            <rect x={0} y={0} width={1920} height={1080} fill="#e6dcc4" />
            <g transform="translate(960 560) rotate(-24)">
              <rect x={-220} y={-150} width={440} height={300} fill="#f4f1ea" stroke={O} strokeWidth={5} />
              {[0, 1, 2, 3].map((i) => (
                <line key={i} x1={-190} y1={-100 + i * 50} x2={190} y2={-100 + i * 50} stroke="#bdb6a8" strokeWidth={3} />
              ))}
              <rect x={-190} y={-120} width={180} height={90} fill="#cfe0e4" opacity={0.6} />
            </g>
          </g>
        );
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#d9c7ab" />
          <path d="M 720 520 H 1200 L 1150 560 H 770 Z" fill="#8a6a42" stroke={O} strokeWidth={6} />
          <rect x={720} y={470} width={480} height={60} rx={14} fill="#f4f1ea" stroke={O} strokeWidth={6} />
          <path d="M 1210 560 C 1280 560, 1280 700, 1210 700" fill="none" stroke={O} strokeWidth={8} />
          <ellipse cx={960} cy={470} rx={240} ry={40} fill="#6f4a2a" />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 19 */
const Shot19: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={56.10} b={62.18} bg="#efe9dc" grade="sun" from={[560, 570, 1.1]} to={[1320, 570, 1.1]}>
    {({ lf }) => {
      const stepping = lf < 56;
      return (
        <LobbySet camX={interpolate(lf, [0, 87], [-50, 50], clamp)}>
          {CROWD1.map((p, i) => (
            <Guy
              key={i}
              {...p}
              id={`s19-c${i}`}
              f={lf}
              walk={stepping ? lf * 0.5 + i * 3 : 10 + i * 3}
              still={!stepping}
              look={0.4}
              armL={-16}
              armR={-20}
              mouth={stepping ? "o" : "flat"}
            />
          ))}
          <Guy {...PROTAGONIST} id="s19-you" f={lf} x={1300} y={905} s={0.9} still mouth="flat" look={0.4} />
        </LobbySet>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 20 */
const Shot20: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={62.18} b={65.72} bg="#d9c7ab" grade="sun" from={[900, 760, 1.9]} to={[980, 740, 2.05]}>
    {({ lf }) => (
      <LobbySet camX={0}>
        <Guy {...FROZEN[3]} id="s20-coat" f={lf} x={960} y={1220} s={1.5} still mouth="flat" tilt={7} />
        <g opacity={0.5}>
          <line x1={700} y1={300} x2={1220} y2={330} stroke="#b9b19d" strokeWidth={3} />
        </g>
      </LobbySet>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 21 */
const Shot21: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={65.72} b={71.02} bg="#e6dcc4" grade="sun" from={[700, 620, 2.2]} to={[760, 640, 2.4]}>
    {({ lf }) => (
      <PortraitGallerySet camX={20}>
        <MarbleBust x={1180} y={900} s={1.3} />
        <Guy {...FROZEN[0]} id="s21-eye" f={lf} x={700} y={1100} s={1.25} still eyes="closed" mouth="o" brows="up" />
      </PortraitGallerySet>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 22 */
const Shot22: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={71.02} b={73.20} bg="#cfc2a6" grade="sun" from={[960, 780, 1.5]} to={[960, 760, 1.62]} shake={1}>
    {({ lf }) => (
      <>
        <rect x={0} y={520} width={1920} height={560} fill="#d6c8ad" stroke={O} strokeWidth={4} />
        {[-120, 240, 600, 960, 1320, 1680, 2040].map((lx) => (
          <line key={lx} x1={lx} y1={520} x2={lx - 80} y2={1080} stroke="#c1b090" strokeWidth={3} />
        ))}
        <Boot x={880} y={920} s={1.35} />
        <Boot x={1080} y={920} s={1.35} flip />
        <g opacity={pop(lf, 20, 8)}>
          <ellipse cx={980} cy={930} rx={260} ry={40} fill="none" stroke={BRASS} strokeWidth={4} />
        </g>
      </>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 23 */
const Shot23: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={73.20} b={75.08} bg="#d6c8ad" grade="sun" from={[960, 540, 1.15]}>
    {({ lf }) => (
      <g transform="translate(960 540)">
        <rect x={-340} y={-200} width={680} height={400} fill="#e7d9bd" stroke={O} strokeWidth={5} opacity={0.55} />
        {[0, 1, 2].map((i) => {
          const t = lf - (8 + i * 14);
          const p = c01(t / 18);
          if (t <= 0 || p >= 1) return null;
          return <ellipse key={i} cx={0} cy={20} rx={70 + p * 240} ry={(70 + p * 240) * 0.42} fill="none" stroke={BRASS} strokeWidth={7 * (1 - p)} opacity={0.65 * (1 - p)} />;
        })}
        {[-50, 50].map((bx) => (
          <rect key={bx} x={bx - 32} y={-96} width={64} height={192} rx={18} fill="#20242c" stroke={O} strokeWidth={7} />
        ))}
        {[0, 1, 2].map((i) => {
          const t = lf - (8 + i * 14);
          if (t < 0) return null;
          return (
            <text key={i} x={250} y={-120 + i * 52} fontFamily={mono} fontWeight={700} fontSize={36} fill={BRASS} opacity={c01(1 - t / 34)}>
              {i + 1}
            </text>
          );
        })}
        <circle cx={0} cy={20} r={10} fill={INK} />
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 24 */
const Shot24: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={75.08} b={78.84} bg="#15171a" grade="day" vig={0.42} from={[960, 540, 1.25]} shake={3}>
    {({ lf }) => {
      const yank = ease(lf, 10, 18);
      const x = lerp(620, 300, yank);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#1a1c22" />
          <path d={`M 260 1080 C 520 780, 780 560, ${840 + x * 0.2} 500`} stroke={BLUE} strokeWidth={150} fill="none" strokeLinecap="round" />
          <path d={`M 300 1040 C 560 780, 800 580, ${860 + x * 0.2} 560`} stroke="rgba(255,255,255,0.14)" strokeWidth={26} fill="none" strokeLinecap="round" />
          <g transform={`translate(${x} 470) rotate(-12)`}>
            <path d="M -120 -30 C -60 -60, 60 -60, 120 -20 C 150 0, 150 40, 120 60 C 60 90, -60 90, -120 60 C -150 40, -150 0, -120 -30 Z" fill={SKIN.tan} stroke={O} strokeWidth={7} />
            {[-70, -30, 10, 50].map((fx) => (
              <path key={fx} d={`M ${fx} -40 C ${fx + 8} -10, ${fx + 8} 30, ${fx} 58`} stroke={O} strokeWidth={6} fill="none" />
            ))}
          </g>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 25 */
const Shot25: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={78.84} b={83.00} bg="#e7dcc4" grade="sun" from={[820, 600, 1.12]} to={[1120, 590, 1.2]} dust={10}>
    {({ lf }) => (
      <LobbySet camX={interpolate(lf, [0, 78], [40, 130], clamp)}>
        <Guy
          {...GUARD}
          id="s25-guard"
          f={lf}
          x={700}
          y={908}
          s={0.96}
          walk={-lf}
          armR={40}
          front={<g transform="rotate(20 0 -150)"><GuardBadge x={40} y={-150} s={1.1} /></g>}
        />
        <Guy {...PROTAGONIST} id="s25-you" f={lf} x={880} y={908} s={0.92} walk={-lf} mouth="flat" armL={-18} armR={-22} />
      </LobbySet>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 26 */
const Shot26: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={83.00} b={86.52} bg="#3a4048" grade="corridor" vig={0.4} from={[760, 660, 2.0]} to={[820, 650, 2.15]}>
    {({ lf }) => (
      <g>
        <rect x={-100} y={0} width={2120} height={1080} fill="#3a4048" />
        <rect x={420} y={460} width={1280} height={150} fill="#2c3138" stroke={O} strokeWidth={5} />
        <rect x={440} y={500} width={140} height={90} rx={8} fill="#b8b2a5" stroke={O} strokeWidth={4} />
        <WalkieTalkie x={940} y={640} s={1.7} />
        <circle cx={940} cy={600} r={16} fill="#20242c" stroke={O} strokeWidth={4} />
        <line x1={940} y1={600} x2={956} y2={586} stroke={O} strokeWidth={5} strokeLinecap="round" />
        <text x={1010} y={620} fontFamily={mono} fontWeight={700} fontSize={34} fill="#c9c2b4" opacity={pop(lf, 16, 10)}>
          OFF
        </text>
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 27 */
const Shot27: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={86.52} b={88.60} bg="#e7dcc4" grade="sun" from={[760, 600, 1.14]} to={[1150, 590, 1.14]}>
    {({ lf, f: ff }) => (
      <LobbySet camX={interpolate(lf, [0, 84], [0, 120], clamp)}>
        <Guy {...GUARD} id="s27-guard" f={lf} x={820} y={908} s={0.98} walk={-lf} flip mouth="flat" talk={isSpeaking(ff, "guard")} armR={46} />
        <Guy {...PROTAGONIST} id="s27-you" f={lf} x={680} y={908} s={0.94} walk={-lf} mouth="flat" armL={-18} armR={-22} />
      </LobbySet>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 28 */
const Shot28: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={88.60} b={89.84} bg="#d6c8ad" grade="sun" from={[960, 940, 1.35]} to={[960, 720, 1.18]}>
    {({ lf }) => (
      <>
        <rect x={-200} y={380} width={2320} height={700} fill="#d6c8ad" stroke={O} strokeWidth={4} />
        {[-120, 240, 600, 960, 1320, 1680, 2040].map((lx) => (
          <g key={lx} transform={`translate(${lx} 0)`}>
            <line x1={0} y1={380} x2={-90 - lf * 2} y2={1080} stroke="#c1b090" strokeWidth={4} />
          </g>
        ))}
        <g opacity={0.5}>
          <FrozenGuy i={1} f={lf} x={420} y={640} s={1.05} id="s28-a" />
          <FrozenGuy i={3} f={lf} x={1480} y={640} s={1.05} id="s28-b" />
          <VelvetRopeRow from={200} to={700} y={700} count={3} />
          <VelvetRopeRow from={1220} to={1720} y={700} count={3} />
        </g>
        <rect x={0} y={0} width={1920} height={1080} fill="rgba(255,247,230,0.12)" />
      </>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 29 */
const Shot29: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={89.84} b={90.60} bg="#e7dcc4" grade="sun" from={[960, 600, 1.95]} to={[980, 620, 2.1]}>
    {({ lf }) => (
      <LobbySet camX={0}>
        <Guy
          {...PROTAGONIST}
          id="s29-you"
          f={lf}
          x={960}
          y={1180}
          s={1.35}
          still
          mouth="flat"
          squash={0.04}
          look={-0.4 + 0.8 * c01(lf / 60)}
          armL={-14}
          armR={-14}
        />
      </LobbySet>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 30 */
const Shot30: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={90.60} b={91.90} bg="#e7dcc4" grade="sun" from={[900, 580, 1.15]} to={[980, 570, 1.24]}>
    {({ lf, f: ff }) => (
      <LobbySet camX={interpolate(lf, [0, 90], [40, 150], clamp)}>
        <Guy {...PROTAGONIST} id="s30-you" f={lf} x={1120} y={908} s={0.92} walk={-lf} back mouth="flat" armL={-18} armR={-22} />
        <g transform="translate(560 460)">
          <Guy {...GUARD} id="s30-guard" f={lf} x={0} y={0} s={1.5} back mouth="flat" />
        </g>
        <g opacity={0.6}>
          <text x={1160} y={430} fontFamily={hand} fontSize={46} fill={INK} opacity={isSpeaking(ff, "guard") ? 1 : 0}>
            “Act like you’re browsing.”
          </text>
        </g>
      </LobbySet>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 31 */
const Shot31: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={91.90} b={92.60} bg="#d6c8ad" grade="sun" from={[900, 780, 1.28]} to={[1080, 770, 1.3]}>
    {({ lf }) => (
      <>
        <rect x={-100} y={440} width={2120} height={640} fill="#d6c8ad" stroke={O} strokeWidth={4} />
        <Plinth x={1500} y={840} s={1.2} />
        <g transform="translate(900 0)">
          <Boot x={-90} y={940} s={1.15} />
          <Boot x={70} y={940} s={1.15} flip />
        </g>
        <g transform="translate(1120 0)">
          <Boot x={-60} y={950} s={1.05} />
          <Boot x={80} y={950} s={1.05} flip />
        </g>
      </>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 32 */
const Shot32: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={92.60} b={93.20} bg="#e6dcc4" grade="sun" from={[960, 540, 1.18]} to={[960, 560, 1.0]} dust={16}>
    {({ lf }) => (
      <>
        <SkylightBeam x={960} w={520} lean={140} opacity={0.22} />
        <PortraitGallerySet camX={interpolate(lf, [0, 102], [60, 0], clamp)}>
          <FrozenGuy i={0} f={lf} x={420} y={900} s={0.92} id="s32-a" />
          <FrozenGuy i={2} f={lf} x={700} y={905} s={0.9} id="s32-b" />
          <FrozenGuy i={4} f={lf} x={1240} y={902} s={0.94} id="s32-c" />
          <FrozenGuy i={1} f={lf} x={1520} y={905} s={0.9} id="s32-d" />
          <Guy {...GUARD} id="s32-guard" f={lf} x={900} y={908} s={0.92} walk={lf * 0.6} back armR={40} />
          <Guy {...PROTAGONIST} id="s32-you" f={lf} x={1020} y={908} s={0.9} walk={lf * 0.6} back mouth="flat" armL={-16} armR={-20} />
        </PortraitGallerySet>
      </>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 33 */
const Shot33: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={93.20} b={97.44} bg="#e7dcc4" grade="sun" from={[960, 540, 1.35]} to={[980, 540, 1.5]}>
    {({ lf }) => {
      const arc = ease(lf, 16, 14);
      const a0 = -Math.PI / 2 + ((2.25 / 12) * Math.PI * 2);
      const a1 = -Math.PI / 2 + ((5 / 12) * Math.PI * 2);
      const ecx = 960;
      const ecy = 500;
      const R = 210;
      const sx = ecx + Math.cos(a0) * R;
      const sy = ecy + Math.sin(a0) * R;
      const ex = ecx + Math.cos(a1) * R;
      const ey = ecy + Math.sin(a1) * R;
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#cfc5ad" />
          <MuseumClock x={960} y={500} s={2.4} time="2:15" />
          <path d={`M ${sx} ${sy} A ${R} ${R} 0 0 1 ${ex} ${ey}`} fill="none" stroke={BRASS} strokeWidth={10} strokeLinecap="round" opacity={arc} />
          <circle cx={ex} cy={ey} r={14} fill={BRASS} opacity={arc} />
          <text x={960} y={880} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={40} fill="#3a3428" opacity={arc}>
            5:00 PM · UNLOCK
          </text>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 34/35 map */
const ZONES = [
  { x: -420, y: -120, w: 260, h: 170, color: "#7a5a72", label: "ATRIUM" },
  { x: -130, y: -120, w: 260, h: 170, color: "#556b52", label: "GALLERY" },
  { x: 160, y: -120, w: 260, h: 170, color: "#4a5a78", label: "ANTIQ." },
  { x: -130, y: 90, w: 260, h: 170, color: "#8a6a5a", label: "STAFF" },
  { x: 160, y: 90, w: 260, h: 170, color: "#6b7a52", label: "EXIT" },
];
const FloorMap: React.FC<{ lf: number; zone4Pulse?: boolean }> = ({ lf, zone4Pulse }) => (
  <g transform="translate(960 540)">
    <rect x={-480} y={-180} width={960} height={480} rx={10} fill="#f4f1ea" stroke={O} strokeWidth={6} />
    {ZONES.map((z, i) => {
      const lit = c01((lf - i * 16) / 10);
      const pulse = zone4Pulse && i === 3 ? 0.5 + 0.5 * Math.abs(Math.sin(lf / 6)) : 0;
      const fill = zone4Pulse && i === 3 ? AMBER : z.color;
      return (
        <g key={i}>
          <rect x={z.x} y={z.y} width={z.w} height={z.h} rx={6} fill={fill} opacity={0.25 + lit * 0.6} stroke={O} strokeWidth={4} />
          {lit > 0.9 && (zone4Pulse ? i === 3 : true) && (
            <circle cx={z.x + z.w / 2} cy={z.y + z.h / 2} r={10} fill={zone4Pulse && i === 3 ? AMBER : GREEN} opacity={zone4Pulse ? pulse : 1} />
          )}
          <text x={z.x + z.w / 2} y={z.y + z.h / 2 + 8} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={22} fill="#f4f1ea" opacity={lit}>
            {z.label}
          </text>
        </g>
      );
    })}
    <text x={0} y={-210} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={34} fill="#3a3428">
      FLOORPLAN · 5 ZONES
    </text>
  </g>
);
const Shot34: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={97.44} b={101.16} bg="#efe7d2" grade="sun" grain={false} from={[960, 540, 1.1]} to={[960, 540, 1.18]}>
    {({ lf }) => <FloorMap lf={lf} />}
  </Shot>
);
const Shot35: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={101.16} b={102.28} bg="#efe7d2" grade="sun" grain={false} from={[820, 620, 1.15]} to={[1180, 640, 1.3]}>
    {({ lf }) => <FloorMap lf={999} zone4Pulse />}
  </Shot>
);

/* --------------------------------------------------------------- Shot 36 */
const Shot36: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={102.28} b={105.24} bg="#cfc2a6" grade="corridor" vig={0.4} from={[960, 760, 1.45]} shake={1}>
    {({ lf }) => {
      const sx = interpolate(lf, [0, 70], [560, 300], clamp);
      const gone = lf > 70;
      return (
        <>
          <rect x={0} y={480} width={1920} height={600} fill="#b6bbb0" stroke={O} strokeWidth={4} />
          <Boot x={980} y={900} s={1.5} />
          <Boot x={1180} y={900} s={1.5} flip />
          {!gone && (
            <g>
              <ellipse cx={sx} cy={880} rx={70} ry={34} fill="#3a3d42" opacity={0.85} />
              <ellipse cx={sx - 20} cy={866} rx={40} ry={20} fill="#15171a" />
            </g>
          )}
          {lf > 66 && lf < 78 && (
            <rect x={0} y={0} width={1920} height={1080} fill={`rgba(0,0,0,${c01((lf - 66) / 12)})`} />
          )}
        </>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 37 */
const Shot37: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={105.24} b={107.10} bg="#cfc2a6" grade="day" vig={0.35} from={[960, 700, 1.35]} to={[960, 680, 1.2]}>
    {({ lf }) => {
      const slam = pop(lf, 0, 9);
      const cardY = lerp(360, 760, c01(slam));
      const bridge = lf > 108;
      const fill = ease(lf, 120, 20);
      const black = interpolate(lf, [386, 411], [0, 1], clamp);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#cfc2a6" />
          {[-120, 240, 600, 960, 1320, 1680, 2040].map((lx) => (
            <line key={lx} x1={lx} y1={0} x2={lx - 70} y2={1080} stroke="#c1b090" strokeWidth={3} />
          ))}
          <Boot x={760} y={940} s={1.7} />
          <Boot x={1180} y={940} s={1.7} flip />
          <g transform={`translate(960 ${cardY}) rotate(-1.5)`} opacity={0.4 + slam * 0.6}>
            <rect x={-210} y={-140} width={420} height={280} rx={5} fill={PAPER} stroke={O} strokeWidth={5} />
            <rect x={-190} y={-120} width={380} height={240} rx={2} fill="none" stroke="#c9c2b4" strokeWidth={2} />
            {bridge ? (
              <g opacity={fill}>
                <text x={0} y={-60} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={40} fill="#3a3428">
                  FIVE RULES
                </text>
                <text x={0} y={-4} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={22} fill="#6f6a60">
                  TO MAKE IT OUT ALIVE
                </text>
                <g transform="translate(0 40)">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <circle key={i} cx={-96 + i * 48} cy={0} r={16} fill={i === 3 ? AMBER : "#cfcabc"} stroke={O} strokeWidth={3} />
                  ))}
                  <text x={48} y={8} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={20} fill={AMBER}>
                    4th
                  </text>
                </g>
              </g>
            ) : (
              <line x1={-120} y1={0} x2={120} y2={0} stroke="#bdb6a8" strokeWidth={3} />
            )}
          </g>
          <rect x={0} y={0} width={1920} height={1080} fill={`rgba(0,0,0,${black})`} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- FICTION card */
const FictionCard: React.FC<{ f: number }> = ({ f }) => {
  const a = interpolate(f, [0, 6, 24, 29], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: "#000", alignItems: "center", justifyContent: "center", opacity: a }}>
      <div style={{ fontFamily: hand, fontSize: 128, color: "#f6f3ec", letterSpacing: "0.06em" }}>FICTION</div>
    </AbsoluteFill>
  );
};

/* --------------------------------------------------------------- SFX */
const SFX: { at: number; name: string; vol: number }[] = [
  { at: 0.00, name: "boom", vol: 0.4 },
  { at: 4.80, name: "thud", vol: 0.35 },
  { at: 8.26, name: "sparkle", vol: 0.3 },
  { at: 9.48, name: "thud", vol: 0.4 },
  { at: 10.54, name: "tick", vol: 0.22 },
  { at: 12.58, name: "tick", vol: 0.28 },
  { at: 15.62, name: "thud", vol: 0.15 },
  { at: 19.18, name: "thud", vol: 0.15 },
  { at: 20.94, name: "boom", vol: 0.3 },
  { at: 24.20, name: "riser", vol: 0.35 },
  { at: 26.28, name: "pop", vol: 0.3 },
  { at: 28.80, name: "tick", vol: 0.36 },
  { at: 34.10, name: "tick", vol: 0.3 },
  { at: 36.52, name: "pop", vol: 0.2 },
  { at: 42.68, name: "pop", vol: 0.2 },
  { at: 46.28, name: "tick", vol: 0.25 },
  { at: 48.08, name: "thud", vol: 0.42 },
  { at: 53.38, name: "tick", vol: 0.35 },
  { at: 56.10, name: "thud", vol: 0.3 },
  { at: 62.18, name: "thud", vol: 0.15 },
  { at: 65.72, name: "tick", vol: 0.25 },
  { at: 71.02, name: "thud", vol: 0.4 },
  { at: 73.20, name: "boom", vol: 0.34 },
  { at: 75.08, name: "thud", vol: 0.45 },
  { at: 78.84, name: "tick", vol: 0.25 },
  { at: 83.00, name: "tick", vol: 0.2 },
  { at: 86.52, name: "pop", vol: 0.15 },
  { at: 88.60, name: "tick", vol: 0.2 },
  { at: 89.84, name: "pop", vol: 0.15 },
  { at: 90.60, name: "tick", vol: 0.25 },
  { at: 91.90, name: "tick", vol: 0.2 },
  { at: 92.60, name: "riser", vol: 0.4 },
  { at: 93.20, name: "tick", vol: 0.4 },
  { at: 97.44, name: "pop", vol: 0.3 },
  { at: 101.16, name: "boom", vol: 0.35 },
  { at: 102.28, name: "thud", vol: 0.2 },
  { at: 105.24, name: "tick", vol: 0.45 },
];

/* --------------------------------------------------------------- Compose */
export const ColdOpenVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = storyFrame(frame, fps);
  return (
    <AbsoluteFill style={{ background: "#0b0b0d" }}>
      {f < 30 && <FictionCard f={f} />}
      <Shot01 f={f} />
      <Shot02 f={f} />
      <Shot03 f={f} />
      <Shot04 f={f} />
      <Shot05 f={f} />
      <Shot06 f={f} />
      <Shot07 f={f} />
      <Shot08 f={f} />
      <Shot09 f={f} />
      <Shot10 f={f} />
      <Shot11 f={f} />
      <Shot12 f={f} />
      <Shot13 f={f} />
      <Shot14 f={f} />
      <Shot15 f={f} />
      <Shot16 f={f} />
      <Shot17 f={f} />
      <Shot18 f={f} />
      <Shot19 f={f} />
      <Shot20 f={f} />
      <Shot21 f={f} />
      <Shot22 f={f} />
      <Shot23 f={f} />
      <Shot24 f={f} />
      <Shot25 f={f} />
      <Shot26 f={f} />
      <Shot27 f={f} />
      <Shot28 f={f} />
      <Shot29 f={f} />
      <Shot30 f={f} />
      <Shot31 f={f} />
      <Shot32 f={f} />
      <Shot33 f={f} />
      <Shot34 f={f} />
      <Shot35 f={f} />
      <Shot36 f={f} />
      <Shot37 f={f} />
      {SFX.map((s, i) => (
        <Sequence key={i} from={toReal(T(Math.max(0, s.at - 0.5)), fps)} durationInFrames={Math.round(1.6 * fps)}>
          <Audio src={staticFile(`museum/sfx/${s.name}.wav`)} volume={s.vol} />
        </Sequence>
      ))}
      <Sequence from={toReal(T(0), fps)} durationInFrames={Math.round(107.1 * fps)}>
        <Audio src={staticFile("museum/voice.wav")} />
      </Sequence>
    </AbsoluteFill>
  );
};
