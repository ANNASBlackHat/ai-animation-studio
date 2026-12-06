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
import { chDur, chEndAbs, chStartAbs, chWin, inWin, isSpeaking } from "./timing";
import { Guy, SKIN } from "./guy";
import type { GuyProps } from "./guy";
import { FROZEN, GUARD, PROTAGONIST, TOURIST } from "./cast";
import {
  AudioGuideLanyard,
  DSLR,
  DslrViewfinder,
  DotMapOverlay,
  ExhibitPlaque,
  Plinth,
  VelvetRopeRow,
} from "./props";
import { LobbySet, PortraitGallerySet } from "./sets";

/* ==================================================================== Chapter 2
 * Rule 1 — The Camera Tourist (VO-relative 107.1 -> 176.2s, shots 38..65).
 * Rendered on its OWN chapter-local timeline: local frame 0 == chapter start.
 * Every shot window is chapter-local via chWin("rule1", a, b); a,b are the REAL
 * narration times (VO-relative seconds). Story clock 30/s. No CSS blur, no red UI
 * (red = velvet ropes only). One <Guy> id per on-screen Guy.
 * ================================================================== */

const CH0 = chStartAbs("rule1");
/** local story frame -> absolute story frame (for isSpeaking). */
const ABS = (lf: number) => lf + CH0;
/** VO-relative second -> chapter-local story frame. */
const L = (a: number) => chWin("rule1", a, a)[0];

export const RULE1_DURATION = chDur("rule1");

const INK = "#2b2622";
const BLUE = "#26406e";
const PAPER = "#efe7d2";
const BRASS = "#e0b24c";
const GREEN = "#5aa85a";
const AMBER = "#d98a2b";
const SLATE = "#2b3138";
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

const Shot: React.FC<ShotProps> = ({ f, a, b, bg, grade = "day", vig, grain, from, to, shake, drift, rot, snap, dust, children }) => {
  const win = chWin("rule1", a, b);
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
const FrozenGuy: React.FC<{ i: number; f: number; x: number; y: number; s?: number; id: string; flip?: boolean }> = ({ i, f, x, y, s = 0.9, id, flip }) => (
  <Guy {...FROZEN[i % FROZEN.length]} id={id} f={f} x={x} y={y} s={s} flip={flip} still eyes="blank" mouth="flat" />
);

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
  </g>
);

/** The kid's low dark sneaker (no red). */
const Sneaker: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip = false }) => (
  <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
    <path
      d="M -46 8 C -50 -14, -22 -22, -4 -24 C 26 -27, 44 -14, 50 6 C 52 14, 46 20, 38 20 L -38 20 C -46 20, -46 14, -46 8 Z"
      fill="#20242c"
      stroke={O}
      strokeWidth={3.5}
      strokeLinejoin="round"
    />
    <line x1={-40} y1={20} x2={42} y2={20} stroke="#0f1114" strokeWidth={5} />
    <path d="M -4 -24 C 0 -8, 8 -6, 16 -6" stroke="#0f1114" strokeWidth={3} fill="none" />
  </g>
);

/** Fluted Roman column (frozen woman stands beside it). */
const Column: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-46} y={-420} width={92} height={420} fill="#e7dcc4" stroke={O} strokeWidth={5} />
    {[-380, -300, -220, -140, -60].map((yy) => (
      <rect key={yy} x={-58} y={yy} width={116} height={22} rx={4} fill="#d8cdb4" stroke={O} strokeWidth={3} />
    ))}
    <rect x={-64} y={-440} width={128} height={26} rx={5} fill="#d8cdb4" stroke={O} strokeWidth={4} />
    <rect x={-64} y={-6} width={128} height={20} rx={4} fill="#d8cdb4" stroke={O} strokeWidth={4} />
  </g>
);

/* --------------------------------------------------------------- Shot 38 — RULE 01 card */
const Shot38: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={107.1} b={110.0} bg={SLATE} grade="day" grain={false} vig={0.35} from={[960, 540, 1.0]} to={[960, 540, 1.06]}>
    {({ lf }) => {
      const t = ease(lf, 6, 20);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill={SLATE} />
          <g transform="translate(960 540)" opacity={t}>
            <rect x={-430} y={-260} width={860} height={520} rx={16} fill="#20242b" stroke="#3a414a" strokeWidth={4} />
            <text x={0} y={-150} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={72} fill="#f4f1ea" letterSpacing="0.12em">
              RULE 01
            </text>
            <g transform="translate(0 -10)">
              <rect x={-110} y={-70} width={220} height={140} rx={18} fill="none" stroke="#f4f1ea" strokeWidth={9} />
              <circle cx={0} cy={0} r={48} fill="none" stroke="#f4f1ea" strokeWidth={9} />
              <circle cx={0} cy={0} r={20} fill="none" stroke="#f4f1ea" strokeWidth={7} />
              <rect x={-40} y={-88} width={80} height={26} rx={6} fill="none" stroke="#f4f1ea" strokeWidth={8} />
              <line x1={-150} y1={-110} x2={150} y2={110} stroke="#8fd88f" strokeWidth={16} strokeLinecap="round" />
            </g>
            <text x={0} y={205} textAnchor="middle" fontFamily={hand} fontSize={54} fill="#c9c2b4">
              never stop to film
            </text>
          </g>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 39 — hand twitch */
const Shot39: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={110.0} b={112.2} bg="#d9c7ab" grade="sun" from={[960, 700, 1.85]} to={[980, 720, 1.98]}>
    {({ lf }) => {
      const tw = ease(lf, 4, 10) * (1 - ease(lf, 32, 14));
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#d9c7ab" />
          <path d="M 320 1080 C 560 300, 1360 300, 1600 1080 Z" fill={BLUE} stroke={O} strokeWidth={8} />
          <path d="M 960 420 V 1080" stroke="#1c3157" strokeWidth={9} />
          <rect x={706} y={648} width={250} height={116} rx={12} fill="#1c3157" stroke={O} strokeWidth={5} />
          <path d={`M 520 520 C 620 600, 700 660, ${800 - tw * 34} ${684 - tw * 44}`} stroke={O} strokeWidth={46} fill="none" strokeLinecap="round" />
          <circle cx={800 - tw * 34} cy={684 - tw * 44} r={44} fill={SKIN_L} stroke={O} strokeWidth={6} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 40 — wide rear, kid lags */
const Shot40: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={112.2} b={115.2} bg="#efe9dc" grade="sun" from={[960, 540, 1.02]} to={[960, 540, 1.12]} dust={16}>
    {({ lf }) => (
      <>
        <SkylightBeam x={700} w={460} lean={150} opacity={0.26} />
        <LobbySet camX={interpolate(lf, [0, 60], [0, 70], clamp)}>
          <FrozenGuy i={1} f={lf} x={420} y={902} s={0.9} id="s40-a" />
          <FrozenGuy i={3} f={lf} x={600} y={905} s={0.94} id="s40-b" />
          <Guy
            {...TOURIST}
            id="s40-kid"
            f={lf}
            x={760}
            y={905}
            s={0.86}
            walk={-lf * 0.9}
            mouth="flat"
            armL={-16}
            armR={-20}
            front={<g transform="translate(0 -150)"><DSLR x={0} y={0} s={0.5} rot={-24} /></g>}
          />
          <Guy {...PROTAGONIST} id="s40-you" f={lf} x={1120} y={905} s={0.92} walk={-lf} back armL={-18} armR={-24} />
        </LobbySet>
      </>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 41 — NO PROOF phone */
const Shot41: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={115.2} b={116.4} bg="#15171a" grade="day" vig={0.4} from={[960, 560, 1.5]}>
    {({ lf }) => {
      const slash = ease(lf, 6, 10);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#15171a" />
          <rect x={620} y={300} width={680} height={480} rx={40} fill="#20242c" stroke={O} strokeWidth={12} />
          <rect x={652} y={336} width={616} height={408} rx={18} fill="#2f3a44" />
          <circle cx={960} cy={520} r={96} fill="#15171a" stroke="#5a5e64" strokeWidth={6} />
          <rect x={652} y={300} width={616} height={64} rx={20} fill="#0d0f12" />
          <circle cx={960} cy={332} r={10} fill="#3a3d42" />
          <g opacity={slash}>
            <line x1={700} y1={720} x2={1220} y2={320} stroke="#f6f3ec" strokeWidth={22} strokeLinecap="round" />
            <line x1={700} y1={720} x2={1220} y2={320} stroke={AMBER} strokeWidth={9} strokeLinecap="round" />
          </g>
          <text x={960} y={900} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={54} fill="#f6f3ec" opacity={slash}>
            NO PROOF
          </text>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 42 — kid smirks / laughs */
const Shot42: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={116.4} b={121.6} bg="#e7dcc4" grade="sun" from={[900, 620, 1.7]} to={[980, 600, 1.86]}>
    {({ lf }) => {
      const laugh = lf > 62;
      return (
        <LobbySet camX={20}>
          <Plinth x={520} y={884} s={1.0} />
          <Plinth x={1460} y={884} s={1.05} />
          <FrozenGuy i={0} f={lf} x={520} y={884} s={0.86} id="s42-a" />
          <FrozenGuy i={2} f={lf} x={1460} y={884} s={0.9} id="s42-b" />
          <Guy
            {...TOURIST}
            id="s42-kid"
            f={lf}
            x={900}
            y={980}
            s={1.5}
            mouth={laugh ? "open" : "smile"}
            look={Math.sin(lf / 30) * 0.6}
            armL={-30}
            armR={-40}
            handR={<DSLR x={20} y={8} s={0.7} rot={22} />}
          />
        </LobbySet>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 43 — "Nice stunt." */
const Shot43: React.FC<{ f: number }> = ({ f }) => {
  const speaking = isSpeaking(ABS(f), "tourist");
  return (
    <Shot f={f} a={121.6} b={124.4} bg="#d9c7ab" grade="sun" from={[960, 560, 2.2]} to={[960, 580, 2.4]}>
      {({ lf }) => (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#dcc9a8" />
          <g transform="translate(960 1378) scale(3.2)">
            <Guy {...TOURIST} id="s43-kid" f={lf} x={0} y={0} s={1} talk={speaking} mouth="open" />
          </g>
          <text x={960} y={980} textAnchor="middle" fontFamily={hand} fontSize={68} fill={INK} opacity={speaking ? 1 : 0.22}>
            “Nice stunt.”
          </text>
        </g>
      )}
    </Shot>
  );
};

/* --------------------------------------------------------------- Shot 44 — sneakers plant */
const Shot44: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={124.4} b={127.2} bg="#cfc2a6" grade="sun" from={[960, 780, 1.5]} to={[1120, 780, 1.6]} shake={1}>
    {({ lf }) => (
      <>
        <rect x={-100} y={520} width={2120} height={560} fill="#d6c8ad" stroke={O} strokeWidth={4} />
        {[-120, 240, 600, 960, 1320, 1680, 2040].map((lx) => (
          <line key={lx} x1={lx} y1={520} x2={lx - 80} y2={1080} stroke="#c1b090" strokeWidth={3} />
        ))}
        <g transform="translate(1180 860)">
          <Sneaker x={-80} y={0} s={1.6} />
          <Sneaker x={100} y={0} s={1.6} flip />
        </g>
        <g transform={`translate(${560 + lf * 14} 0)`}>
          <Boot x={0} y={1000} s={1.9} />
          <Boot x={220} y={1000} s={1.9} flip />
        </g>
      </>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 45 — OTS lifts DSLR */
const Shot45: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={127.2} b={130.0} bg="#e6dcc4" grade="sun" from={[960, 560, 1.5]} to={[980, 560, 1.62]}>
    {({ lf }) => {
      const lift = ease(lf, 6, 18);
      return (
        <PortraitGallerySet camX={20}>
          <Column x={1180} y={900} s={1.0} />
          <Guy {...FROZEN[0]} id="s45-woman" f={lf} x={1180} y={900} s={1.0} still eyes="blank" mouth="flat" />
          <Guy
            {...TOURIST}
            id="s45-kid"
            f={lf}
            x={720}
            y={960}
            s={1.35}
            tilt={lerp(0, -6, lift)}
            back
            armL={-30}
            armR={-70 - lift * 40}
            handR={<DSLR x={-6} y={-6} s={0.8} rot={-20} />}
          />
        </PortraitGallerySet>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 46 — DSLR viewfinder */
const Shot46: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={130.0} b={132.7} bg="#2b3138" grade="day" vig={0.3} from={[960, 540, 1.0]} to={[960, 540, 1.06]}>
    {({ lf }) => {
      const focus = ease(lf, 6, 26);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#3a3f46" />
          <g transform="translate(960 700) scale(1.5)">
            <Guy {...FROZEN[0]} id="s46-woman" f={lf} x={0} y={0} s={1} still eyes="blank" mouth="flat" />
          </g>
          <DslrViewfinder f={lf} focus={focus} shutter="1/125" aperture="f/2.8" />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 47 — audio-guide LED amber */
const Shot47: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={132.7} b={136.0} bg="#d9c7ab" grade="sun" from={[960, 760, 2.0]} to={[960, 780, 2.12]}>
    {({ lf }) => {
      const flip = lf > 40;
      const pulse = 0.24 + (lf % 20) / 20 * 0.25;
      return (
        <LobbySet camX={0}>
          <Guy
            {...PROTAGONIST}
            id="s47-you"
            f={lf}
            x={960}
            y={1180}
            s={1.5}
            still
            mouth="flat"
            armL={-14}
            armR={-14}
            front={
              <g>
                <AudioGuideLanyard y={-150} chiming={false} />
                <circle cx={0} cy={-126} r={7} fill={flip ? AMBER : GREEN} stroke={O} strokeWidth={1.8} />
                <circle cx={0} cy={-126} r={18} fill={flip ? AMBER : GREEN} opacity={pulse} />
              </g>
            }
          />
        </LobbySet>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 48 — ear + earpiece, Tone 1 */
const Shot48: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={136.0} b={139.4} bg="#d9c7ab" grade="sun" from={[960, 540, 1.6]} to={[960, 560, 1.7]}>
    {({ lf }) => (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill="#e0ceac" />
        <g transform="translate(820 560)">
          <circle cx={0} cy={0} r={210} fill={SKIN_L} stroke={O} strokeWidth={8} />
          <path d="M -210 -40 C -150 -230, 150 -230, 210 -40 C 150 -150, -150 -150, -210 -40 Z" fill="#3a2b1e" stroke={O} strokeWidth={6} />
          <ellipse cx={120} cy={10} rx={46} ry={64} fill={SKIN_L} stroke={O} strokeWidth={6} />
          <path d="M 108 -30 C 88 0, 88 30, 112 54" fill="none" stroke={O} strokeWidth={5} />
          <rect x={96} y={-6} width={54} height={38} rx={10} fill="#8a8f96" stroke={O} strokeWidth={4} />
          {[0, 1, 2].map((i) => {
            const t = lf - (6 + i * 10);
            const p = c01(t / 18);
            if (t <= 0 || p >= 1) return null;
            return <path key={i} d={`M 170 ${10 + (i - 1) * 30} q 44 ${(i - 1) * 12} 76 0`} fill="none" stroke={GREEN} strokeWidth={6 * (1 - p)} opacity={0.7 * (1 - p)} />;
          })}
        </g>
        <text x={960} y={850} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={46} fill="#3a3428">
          TONE 1
        </text>
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 49 — viewfinder 0:02 */
const Shot49: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={139.4} b={141.0} bg="#2b3138" grade="day" vig={0.3} from={[960, 540, 1.0]} to={[960, 540, 1.03]}>
    {({ lf }) => (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill="#3a3f46" />
        <g transform="translate(960 700) scale(1.4)">
          <Guy {...FROZEN[0]} id="s49-woman" f={lf} x={0} y={0} s={1} still eyes="blank" mouth="flat" />
        </g>
        <DslrViewfinder f={lf} focus={1} timer="0:02" shutter="1/125" aperture="f/2.8" />
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 50 — shutter half-press */
const Shot50: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={141.0} b={141.7} bg="#2b3138" grade="day" vig={0.35} from={[960, 540, 2.4]} to={[960, 540, 2.55]}>
    {({ lf }) => {
      const press = ease(lf, 2, 7);
      const green = lf > 12 ? 1 : 0;
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#26282c" />
          <rect x={520} y={360} width={880} height={360} rx={30} fill="#2f3237" stroke={O} strokeWidth={10} />
          <circle cx={1240} cy={540} r={120} fill="#3a3d42" stroke={O} strokeWidth={9} />
          <circle cx={1240} cy={540} r={70} fill="#15171a" stroke="#5a5e64" strokeWidth={6} />
          <circle cx={760} cy={430} r={46 - press * 6} fill={green > 0 ? "#4a8a4a" : "#6f757d"} stroke={O} strokeWidth={7} />
          <g transform={`translate(760 ${360 + press * 18})`}>
            <path d="M 0 0 C 20 30, 20 70, 0 108" stroke={SKIN_L} strokeWidth={54} fill="none" strokeLinecap="round" />
            <circle cx={0} cy={128} r={40} fill={SKIN_L} stroke={O} strokeWidth={6} />
          </g>
          {green > 0 && <rect x={420} y={260} width={680} height={520} fill="none" stroke="#7dff6a" strokeWidth={8} />}
          <text x={960} y={740} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={44} fill="#f6f3ec">
            AF · f/2.8
          </text>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 51 — rafters latch */
const Shot51: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={141.7} b={146.5} bg="#cfe0e4" grade="day" from={[960, 300, 1.2]} to={[960, 340, 1.35]} dust={18}>
    {({ lf }) => {
      const shift = ease(lf, 40, 20);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#d7e6e9" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={i * 384} y={0} width={300} height={200} fill="#f3f1eb" opacity={0.5} stroke="#a9c2c8" strokeWidth={3} />
          ))}
          {[240, 560, 880, 1200, 1520, 1840].map((x) => (
            <line key={x} x1={x} y1={0} x2={x - 160} y2={1080} stroke="#9aa6aa" strokeWidth={10} />
          ))}
          <line x1={0} y1={300} x2={1920} y2={220} stroke="#8f9a9e" strokeWidth={16} />
          <g transform={`translate(${1180 + shift * 10} ${300 - shift * 6}) rotate(${shift * 8})`}>
            <rect x={-34} y={-16} width={68} height={32} rx={5} fill="#5a6169" stroke={O} strokeWidth={4} />
            <rect x={-10} y={-26} width={20} height={22} rx={3} fill="#8a8f96" stroke={O} strokeWidth={3} />
          </g>
          <ellipse cx={1180} cy={300} rx={90} ry={30} fill="none" stroke="#f6f3ec" strokeWidth={3} opacity={0.5} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 52 — shutter flash */
const Shot52: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={146.5} b={148.4} bg="#d9c7ab" grade="sun" from={[960, 600, 1.3]} to={[960, 600, 1.45]} shake={2}>
    {({ lf }) => {
      const flash = lf < 5 ? 1 : 0;
      const walk = lf > 4;
      return (
        <g>
          {walk && (
            <LobbySet camX={interpolate(lf, [0, 48], [0, 60], clamp)}>
              <Guy {...PROTAGONIST} id="s52-you" f={lf} x={960} y={905} s={0.92} walk={-lf} mouth="flat" armL={-18} armR={-22} />
            </LobbySet>
          )}
          <circle cx={1200} cy={430} r={120 + flash * 260} fill="#fffbe8" opacity={flash * 0.9} />
          {flash > 0 && <rect x={0} y={0} width={1920} height={1080} fill="#ffffff" opacity={0.92} />}
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 53 — shoulder shove */
const Shot53: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={148.4} b={151.3} bg="#e7dcc4" grade="sun" from={[960, 620, 1.7]} to={[960, 620, 1.8]} shake={3}>
    {({ lf }) => {
      const shove = pop(lf, 4, 10);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#e7dcc4" />
          <path d="M 360 1080 C 500 470, 1220 450, 1560 1080 Z" fill={BLUE} stroke={O} strokeWidth={8} />
          <path d="M 900 520 C 960 620, 980 720, 980 820" stroke="#1c3157" strokeWidth={10} fill="none" />
          <g transform={`translate(${lerp(780, 880, shove)} 560) rotate(-18)`}>
            <path d="M -40 -30 C 0 -40, 40 -30, 80 0 C 92 10, 84 26, 66 20 C 30 6, -10 -10, -40 -30 Z" fill={SKIN.tan} stroke={O} strokeWidth={6} />
            <path d="M -180 -60 C -100 -40, 20 -10, 60 20" stroke={O} strokeWidth={42} fill="none" strokeLinecap="round" />
          </g>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 54 — guard "Eyes forward." */
const Shot54: React.FC<{ f: number }> = ({ f }) => {
  const speaking = isSpeaking(ABS(f), "guard");
  return (
    <Shot f={f} a={151.3} b={153.2} bg="#e7dcc4" grade="sun" from={[960, 560, 1.8]} to={[980, 560, 1.9]}>
      {({ lf }) => (
        <LobbySet camX={20}>
          <Guy {...GUARD} id="s54-guard" f={lf} x={900} y={1000} s={1.6} still talk={speaking} mouth={speaking ? "open" : "flat"} armL={-14} armR={-14} />
          <text x={900} y={880} textAnchor="middle" fontFamily={hand} fontSize={60} fill={INK} opacity={speaking ? 1 : 0.3}>
            “Eyes forward.”
          </text>
        </LobbySet>
      )}
    </Shot>
  );
};

/* --------------------------------------------------------------- Shot 55 — "Don't look back." */
const Shot55: React.FC<{ f: number }> = ({ f }) => {
  const speaking = isSpeaking(ABS(f), "guard");
  return (
    <Shot f={f} a={153.2} b={154.7} bg="#e7dcc4" grade="sun" from={[960, 560, 2.0]} to={[960, 560, 2.1]}>
      {({ lf }) => (
        <LobbySet camX={0}>
          <Guy
            {...PROTAGONIST}
            id="s55-you"
            f={lf}
            x={960}
            y={1080}
            s={1.5}
            still
            talk={speaking}
            mouth={speaking ? "open" : "flat"}
            look={Math.sin(lf / 12) * 0.7}
            armL={-14}
            armR={-14}
          />
        </LobbySet>
      )}
    </Shot>
  );
};

/* --------------------------------------------------------------- Shot 56 — threshold to carpet */
const Shot56: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={154.7} b={157.2} bg="#cfc2a6" grade="sun" from={[960, 800, 1.4]} to={[900, 760, 1.5]} shake={1}>
    {({ lf }) => {
      const step = ease(lf, 4, 30);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={540} fill="#c9b48c" />
          <rect x={0} y={540} width={1920} height={540} fill="#8a7f6a" />
          {[-120, 240, 600, 960, 1320, 1680, 2040].map((lx) => (
            <line key={lx} x1={lx} y1={0} x2={lx - 40} y2={540} stroke="#b9a882" strokeWidth={3} />
          ))}
          <g transform={`translate(${lerp(760, 700, step)} 560)`}>
            <Boot x={-90} y={-30 + step * 24} s={1.5} />
            <Boot x={90} y={-30 + step * 24} s={1.5} flip />
          </g>
          <g transform={`translate(${lerp(1120, 1060, step)} ${580 + step * 30})`}>
            <Boot x={-90} y={0} s={1.5} cuff="#3a4048" />
            <Boot x={90} y={0} s={1.5} flip cuff="#3a4048" />
          </g>
          <line x1={0} y1={560} x2={1920} y2={560} stroke="#7a715e" strokeWidth={5} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 57 — glass door at edge */
const Shot57: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={157.2} b={159.8} bg="#d9c7ab" grade="sun" from={[900, 540, 1.2]} to={[1150, 540, 1.2]}>
    {({ lf }) => (
      <PortraitGallerySet camX={interpolate(lf, [0, 60], [0, 80], clamp)}>
        <g transform="translate(1400 700)">
          <rect x={-160} y={-540} width={320} height={540} rx={6} fill="#cfe0e4" opacity={0.42} stroke={O} strokeWidth={5} />
          <rect x={-146} y={-526} width={292} height={512} fill="none" stroke="#a9c2c8" strokeWidth={2.5} />
          <path d="M -146 -520 L 40 -140" stroke="rgba(255,255,255,0.55)" strokeWidth={12} strokeLinecap="round" />
          <path d="M 20 -520 L 120 -300" stroke="rgba(255,255,255,0.4)" strokeWidth={8} strokeLinecap="round" />
        </g>
        <Guy {...PROTAGONIST} id="s57-you" f={lf} x={760} y={1000} s={1.2} still look={0.8} mouth="flat" armL={-14} armR={-18} />
      </PortraitGallerySet>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 58 — rope now in front */
const Shot58: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={159.8} b={162.4} bg="#cfe0e4" grade="day" from={[960, 540, 1.3]} to={[960, 540, 1.42]}>
    {({ lf }) => (
      <g>
        <rect x={560} y={0} width={800} height={1080} fill="#bcd4d8" opacity={0.5} stroke={O} strokeWidth={5} />
        <rect x={560} y={0} width={800} height={1080} fill="#f3f1eb" opacity={0.16} />
        <rect x={580} y={620} width={760} height={200} fill="#d6c8ad" />
        <Guy {...TOURIST} id="s58-kid" f={lf} x={960} y={820} s={1.0} still eyes="wide" mouth="flat" armL={-30} armR={-120} handR={<DSLR x={-4} y={-4} s={0.6} rot={-40} />} />
        <VelvetRopeRow from={700} to={1220} y={900} count={3} />
        <path d="M 620 0 L 700 200" stroke="rgba(255,255,255,0.5)" strokeWidth={10} strokeLinecap="round" />
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 59 — rigid kid in reflection */
const Shot59: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={162.4} b={165.9} bg="#cfe0e4" grade="day" from={[960, 560, 1.9]} to={[980, 560, 2.05]}>
    {({ lf }) => (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill="#a9c6cb" />
        <Guy {...TOURIST} id="s59-kid" f={lf} x={960} y={1120} s={1.9} still eyes="wide" mouth="flat" armL={-30} armR={-140} handR={<DSLR x={0} y={-2} s={0.7} rot={-50} />} />
        <VelvetRopeRow from={420} to={1500} y={980} count={3} />
        <path d="M 200 0 L 380 400" stroke="rgba(255,255,255,0.4)" strokeWidth={18} strokeLinecap="round" />
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 60 — exhibition card on tile */
const Shot60: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={165.9} b={167.9} bg="#c9bfa4" grade="sun" from={[960, 880, 1.8]} to={[960, 860, 1.95]}>
    {({ lf }) => {
      const drop = pop(lf, 4, 10);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#d6c8ad" />
          {[-120, 240, 600, 960, 1320, 1680, 2040].map((lx) => (
            <line key={lx} x1={lx} y1={0} x2={lx - 60} y2={1080} stroke="#c1b090" strokeWidth={3} />
          ))}
          <Sneaker x={1080} y={760} s={2.4} />
          <g transform={`translate(760 ${640 + drop * 40}) rotate(-3)`} opacity={0.4 + drop * 0.6}>
            <ExhibitPlaque x={0} y={0} s={1.6} rot={0} />
          </g>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- Shot 61 — swallow, shoulders loose */
const Shot61: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={167.9} b={169.9} bg="#e7dcc4" grade="sun" from={[960, 640, 1.9]} to={[980, 640, 2.0]}>
    {({ lf }) => (
      <PortraitGallerySet camX={interpolate(lf, [0, 40], [60, 20], clamp)}>
        <Guy {...PROTAGONIST} id="s61-you" f={lf} x={960} y={1080} s={1.45} still mouth="flat" armL={-16} armR={-20} />
      </PortraitGallerySet>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 62 — wide Portrait Gallery */
const Shot62: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={169.9} b={171.9} bg="#e6dcc4" grade="corridor" from={[960, 540, 1.0]} to={[960, 540, 1.08]}>
    {({ lf }) => (
      <PortraitGallerySet camX={interpolate(lf, [0, 48], [0, 60], clamp)}>
        <FrozenGuy i={0} f={lf} x={380} y={900} s={0.9} id="s62-a" />
        <FrozenGuy i={2} f={lf} x={700} y={905} s={0.9} id="s62-b" />
        <FrozenGuy i={4} f={lf} x={1240} y={902} s={0.94} id="s62-c" />
        <Guy {...PROTAGONIST} id="s62-you" f={lf} x={1020} y={908} s={0.9} walk={lf * 0.5} back armL={-16} armR={-20} />
      </PortraitGallerySet>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 63 — top-down dot map */
const Shot63: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={171.9} b={173.4} bg={PAPER} grade="day" grain={false} from={[960, 540, 1.05]} to={[960, 540, 1.12]}>
    {({ lf }) => <DotMapOverlay lf={lf} movers={2} frozen={44} label="NOBODY RUNS IN A MUSEUM" />}
  </Shot>
);

/* --------------------------------------------------------------- Shot 64 — boots past display case */
const Shot64: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={173.4} b={174.9} bg="#cfc2a6" grade="sun" from={[960, 800, 1.5]} to={[1160, 780, 1.6]}>
    {({ lf }) => (
      <>
        <rect x={0} y={480} width={1920} height={600} fill="#d6c8ad" stroke={O} strokeWidth={4} />
        {[-120, 240, 600, 960, 1320, 1680, 2040].map((lx) => (
          <line key={lx} x1={lx} y1={480} x2={lx - 70} y2={1080} stroke="#c1b090" strokeWidth={3} />
        ))}
        <rect x={1260} y={520} width={420} height={320} rx={6} fill="#2f3338" opacity={0.92} stroke={O} strokeWidth={5} />
        <rect x={1276} y={536} width={388} height={288} rx={4} fill="#3a3f46" opacity={0.7} />
        <g transform={`translate(${500 + lf * 20} 0)`}>
          <Boot x={0} y={1000} s={1.9} />
          <Boot x={220} y={1000} s={1.9} flip />
        </g>
      </>
    )}
  </Shot>
);

/* --------------------------------------------------------------- Shot 65 — KEEP MOVING */
const Shot65: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={174.9} b={176.2} bg="#e7dcc4" grade="sun" from={[960, 540, 1.12]} to={[960, 540, 1.04]}>
    {({ lf }) => {
      const a = interpolate(lf, [4, 18], [0, 1], clamp);
      return (
        <PortraitGallerySet camX={interpolate(lf, [0, 40], [20, 70], clamp)}>
          <Guy {...PROTAGONIST} id="s65-you" f={lf} x={960} y={905} s={0.9} walk={lf * 0.6} back armL={-16} armR={-20} />
          <g opacity={a}>
            <rect x={1240} y={900} width={500} height={96} rx={10} fill="#10140f" opacity={0.82} stroke={O} strokeWidth={4} />
            <text x={1490} y={962} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={44} fill="#f6f3ec" letterSpacing="0.06em">
              KEEP MOVING
            </text>
          </g>
        </PortraitGallerySet>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- SFX (cut-synced, ~0.5s J-cut lead) */
const SFX: { at: number; name: string; vol: number }[] = [
  { at: 107.1, name: "tick", vol: 0.42 },
  { at: 110.0, name: "thud", vol: 0.18 },
  { at: 112.2, name: "boom", vol: 0.3 },
  { at: 115.2, name: "pop", vol: 0.28 },
  { at: 116.4, name: "tick", vol: 0.2 },
  { at: 121.6, name: "pop", vol: 0.32 },
  { at: 124.4, name: "thud", vol: 0.4 },
  { at: 127.2, name: "tick", vol: 0.25 },
  { at: 130.0, name: "tick", vol: 0.28 },
  { at: 132.7, name: "riser", vol: 0.34 },
  { at: 136.0, name: "tick", vol: 0.3 },
  { at: 139.4, name: "tick", vol: 0.32 },
  { at: 141.0, name: "tick", vol: 0.4 },
  { at: 141.7, name: "tick", vol: 0.36 },
  { at: 146.5, name: "sparkle", vol: 0.42 },
  { at: 148.4, name: "thud", vol: 0.45 },
  { at: 151.3, name: "pop", vol: 0.2 },
  { at: 153.2, name: "pop", vol: 0.18 },
  { at: 154.7, name: "riser", vol: 0.36 },
  { at: 159.8, name: "tick", vol: 0.22 },
  { at: 165.9, name: "tick", vol: 0.36 },
  { at: 171.9, name: "boom", vol: 0.35 },
  { at: 174.9, name: "thud", vol: 0.3 },
];

/* --------------------------------------------------------------- Compose */
export const Rule1Video: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = storyFrame(frame, fps);
  return (
    <AbsoluteFill style={{ background: "#0b0b0d" }}>
      <Shot38 f={f} />
      <Shot39 f={f} />
      <Shot40 f={f} />
      <Shot41 f={f} />
      <Shot42 f={f} />
      <Shot43 f={f} />
      <Shot44 f={f} />
      <Shot45 f={f} />
      <Shot46 f={f} />
      <Shot47 f={f} />
      <Shot48 f={f} />
      <Shot49 f={f} />
      <Shot50 f={f} />
      <Shot51 f={f} />
      <Shot52 f={f} />
      <Shot53 f={f} />
      <Shot54 f={f} />
      <Shot55 f={f} />
      <Shot56 f={f} />
      <Shot57 f={f} />
      <Shot58 f={f} />
      <Shot59 f={f} />
      <Shot60 f={f} />
      <Shot61 f={f} />
      <Shot62 f={f} />
      <Shot63 f={f} />
      <Shot64 f={f} />
      <Shot65 f={f} />
      {SFX.map((s, i) => (
        <Sequence key={i} from={toReal(Math.max(0, L(s.at) - 15), fps)} durationInFrames={Math.round(1.6 * fps)}>
          <Audio src={staticFile(`museum/sfx/${s.name}.wav`)} volume={s.vol} />
        </Sequence>
      ))}
      <Audio src={staticFile("museum/voice.wav")} trimBefore={Math.round(107.1*fps)} trimAfter={Math.round(176.2*fps)} />
    </AbsoluteFill>
  );
};
