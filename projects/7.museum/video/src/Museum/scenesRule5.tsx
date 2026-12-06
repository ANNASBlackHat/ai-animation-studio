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
  hand,
  mono,
  storyFrame,
  toReal,
} from "./kit";
import type { CamK, GradeMode } from "./kit";
import { chDur, chEndAbs, chStartAbs, chWin, inWin } from "./timing";
import { Guy, SKIN } from "./guy";
import { GUARD, MANNEQUIN, PANIC_A, PANIC_B, PROTAGONIST } from "./cast";
import { FrozenVisitorRow, GlassExitDoor, MagLock, MugShelf, MuseumClock, PostcardRack, VelvetRopeRow } from "./props";
import { GiftShopSet } from "./sets";

/* ==================================================================== Chapter 6
 * Rule 5 — The Gift Shop Circle (VO-relative 406.8 -> 487.9s, shots 161..184).
 * Rendered on its OWN chapter-local timeline: local frame 0 == chapter start.
 * Every shot window is chapter-local via chWin("rule5", a, b); a,b are the REAL
 * narration times (VO-relative seconds). Story clock 30/s, render 60fps.
 * COLOUR SCRIPT: Sunlit Saturday Warmth (limestone, skylight gold, carpet) with the
 * protagonist's blue jacket as anchor. RED appears ONLY on the velvet ropes.
 * The mag-lock LED runs AMBER -> GREEN; clock / UI are white / brass.
 * No CSS filter: blur().
 * ================================================================== */

/** VO-relative second -> chapter-local story frame. */
const L = (a: number) => chWin("rule5", a, a)[0];

export const RULE5_DURATION = chDur("rule5");

const WALL = "#e7dcc4";
const WALL_D = "#dbcdae";
const CARPET = "#cfc2a6";
const CARPET_D = "#b9a986";
const GLASS = "#c7dcdf";
const SKY = "#a9cdda";
const STREET = "#aca185";
const BRASS = "#d9b23a";
const GOLD = "#e0b24c";
const AMBER = "#d9a13a";
const GREEN = "#7dff6a";
const BLUE = "#26406e";
const WARM = "#ffe6b8";
const SLATE_D = "#15171a";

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

const Shot: React.FC<ShotProps> = ({ f, a, b, bg, grade = "sun", vig, grain, from, to, shake, drift, rot, snap, dust, children }) => {
  const win = chWin("rule5", a, b);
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
/** Warm afternoon veil (screen blend). */
const WarmVeil: React.FC<{ k?: number }> = ({ k = 0.12 }) => (
  <rect x={0} y={0} width={1920} height={1080} fill="#ffeecb" opacity={k} style={{ mixBlendMode: "screen" }} />
);

/** Simple side-view car (never red). */
const Car: React.FC<{ x: number; y: number; c: string; s?: number }> = ({ x, y, c, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -74 0 L -42 -34 L 42 -34 L 74 0 Z" fill={c} stroke={O} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-66} y={-4} width={132} height={28} rx={9} fill={c} stroke={O} strokeWidth={4} />
    <rect x={-26} y={-26} width={24} height={18} rx={3} fill="#cfe0e4" opacity={0.85} />
    <rect x={6} y={-26} width={24} height={18} rx={3} fill="#cfe0e4" opacity={0.85} />
    <circle cx={-38} cy={26} r={13} fill="#20242c" stroke={O} strokeWidth={3} />
    <circle cx={38} cy={26} r={13} fill="#20242c" stroke={O} strokeWidth={3} />
  </g>
);

/** Sunny street beyond the glass: buildings, road, rolling cars. */
const StreetArt: React.FC<{ lf: number }> = ({ lf }) => (
  <g>
    <rect x={-300} y={0} width={2520} height={560} fill={SKY} />
    {[120, 520, 920, 1320, 1720].map((bx) => (
      <rect key={bx} x={bx} y={130} width={240} height={250} fill="#9fc0d4" stroke="#8bb0c4" strokeWidth={3} />
    ))}
    <rect x={-300} y={470} width={2520} height={130} fill={STREET} stroke="#8f8a72" strokeWidth={3} />
    <Car x={((lf * 16) % 2600) - 340} y={520} c="#4a6b8f" />
    <Car x={((lf * 11 + 1300) % 2600) - 340} y={588} c="#5d7a54" s={0.86} />
  </g>
);

/** Plain gift-shop interior backdrop for insert framings (no doors). */
const ShopWall: React.FC = () => (
  <g>
    <rect x={-300} y={0} width={2520} height={720} fill={WALL_D} />
    <rect x={-300} y={0} width={2520} height={120} fill={WALL} stroke={O} strokeWidth={3} />
    <rect x={-300} y={720} width={2520} height={360} fill={CARPET} stroke={O} strokeWidth={4} />
    {[-120, 240, 600, 960, 1320, 1680, 2040].map((lx) => (
      <line key={lx} x1={lx} y1={720} x2={lx - 60} y2={1080} stroke={CARPET_D} strokeWidth={3} opacity={0.6} />
    ))}
  </g>
);

/** Blue-cuffed boot. */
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
    <path d="M -52 2 H 46" stroke="#0f1114" strokeWidth={9} strokeLinecap="round" />
  </g>
);

/** A pair of visitor shoes seen from above. */
const Shoes: React.FC<{ x: number; y: number; c: string }> = ({ x, y, c }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M -66 8 C -70 -12, -40 -24, -10 -26 C 30 -29, 60 -14, 68 8 C 72 20, 60 28, 46 28 L -54 28 C -64 28, -66 16, -66 8 Z" fill={c} stroke={O} strokeWidth={4} />
    <line x1={-58} y1={28} x2={60} y2={28} stroke="#f2ede4" strokeWidth={5} />
  </g>
);

/** Two palms pressed flat against glass. */
const Palms: React.FC<{ x: number; y: number; skin: string; s?: number }> = ({ x, y, skin, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={46} ry={36} fill={skin} stroke={O} strokeWidth={5} />
    <path d="M -26 -22 L -34 -56 M -6 -28 L -8 -64 M 14 -26 L 20 -60 M 34 -16 L 48 -48" stroke={skin} strokeWidth={11} strokeLinecap="round" />
  </g>
);

/* --------------------------------------------------------------- 161 — RULE 05 card */
const Shot161: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={406.8} b={408.08} bg="#12100c" grade="day" grain={false} vig={0.4} from={[960, 540, 1.0]} to={[960, 540, 1.06]}>
    {({ lf }) => {
      const t = ease(lf, 2, 8);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#12100c" />
          <g transform="translate(960 540)" opacity={t}>
            <rect x={-450} y={-262} width={900} height={524} rx={16} fill="#2a2620" stroke="#cbb98f" strokeWidth={4} />
            <rect x={-430} y={-242} width={860} height={504} rx={12} fill="#1c1914" stroke="#8a7c5c" strokeWidth={2} />
            <text x={0} y={-150} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={94} fill={GOLD} letterSpacing="0.14em">
              RULE 05
            </text>
            <g transform="translate(0 30)">
              <rect x={-150} y={-40} width={300} height={80} rx={14} fill="#3a3d42" stroke="#cbb98f" strokeWidth={6} />
              <text x={0} y={12} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={26} fill="#e8eef0" opacity={0.45}>
                PUSH
              </text>
              <line x1={-190} y1={70} x2={190} y2={-70} stroke={GOLD} strokeWidth={14} strokeLinecap="round" />
            </g>
            <text x={0} y={212} textAnchor="middle" fontFamily={hand} fontSize={54} fill="#d9cdb2">
              do not push the locked bar
            </text>
          </g>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- 162 — wide gift shop, locked doors */
const Shot162: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={408.08} b={411.88} bg={WALL_D} grade="sun" vig={0.34} from={[960, 560, 1.02]} to={[1010, 560, 1.08]}>
    {({ lf }) => (
      <g>
        <GiftShopSet camX={lf * 0.8} />
        <WarmVeil k={0.14} />
        <MagLock x={960} y={176} s={1.25} state={0} />
        <text x={960} y={120} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={28} fill={AMBER} letterSpacing="0.16em">
          LOCKED 5:00
        </text>
        <ellipse cx={960} cy={560} rx={560} ry={300} fill={WARM} opacity={0.1} style={{ mixBlendMode: "screen" }} />
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- 163 — circle the racks */
const Shot163: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={411.88} b={415.16} bg={WALL_D} grade="sun" vig={0.32} from={[820, 600, 1.22]} to={[1120, 600, 1.28]}>
    {({ lf }) => (
      <g>
        <ShopWall />
        <PostcardRack x={600} y={980} s={1.5} spin={lf * 0.28} />
        <PostcardRack x={900} y={900} s={1.15} spin={lf * 0.28 + 2} />
        <MugShelf x={1380} y={986} s={1.25} rows={3} />
        <Guy {...GUARD} id="s163-guard" f={lf} x={1120} y={1040} s={1.0} walk={lf * 0.5} back mouth="flat" armL={-16} armR={40} />
        <Guy {...PROTAGONIST} id="s163-you" f={lf} x={980} y={1040} s={0.98} walk={lf * 0.5} back mouth="flat" armL={-16} armR={-20} />
        <WarmVeil k={0.12} />
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- 164 — through the service door */
const Shot164: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={415.16} b={417.5} bg="#2b2620" grade="sun" vig={0.36} from={[900, 560, 1.15]} to={[1060, 560, 1.2]}>
    {({ lf }) => {
      const push = ease(lf, 3, 18);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#2b2620" />
          <rect x={-300} y={0} width={2520} height={760} fill={WALL_D} />
          <rect x={-300} y={760} width={2520} height={320} fill={CARPET} stroke={O} strokeWidth={4} />
          <rect x={1180} y={180} width={420} height={620} fill="#0d0f12" stroke={O} strokeWidth={6} />
          <g transform={`translate(${1180 - push * 40} 180) rotate(${-push * 10} 210 620)`}>
            <rect x={0} y={0} width={400} height={620} rx={4} fill="#4a5560" stroke={O} strokeWidth={6} />
            <rect x={18} y={18} width={364} height={584} rx={3} fill="none" stroke="#65707c" strokeWidth={3} />
          </g>
          <path
            d={`M 100 200 L ${380 + push * 300} 200 L ${620 + push * 420} 900 L -100 900 Z`}
            fill={WARM}
            opacity={0.3 + push * 0.45}
            style={{ mixBlendMode: "screen" }}
          />
          <Guy {...GUARD} id="s164-guard" f={lf} x={980} y={1030} s={1.05} walk={lf * 0.5} back mouth="flat" armL={30} armR={44} />
          <Guy {...PROTAGONIST} id="s164-you" f={lf} x={1190} y={1030} s={1.02} walk={lf * 0.5} back mouth="flat" armL={-16} armR={62} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- 165 — sunlight floods the carpet */
const Shot165: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={417.5} b={421.2} bg={CARPET} grade="sun" vig={0.3} from={[960, 700, 1.1]} to={[960, 680, 1.16]} dust={26}>
    {({ lf }) => {
      const flood = ease(lf, 2, 20);
      return (
        <g>
          <ShopWall />
          <g style={{ mixBlendMode: "screen" }} opacity={flood}>
            <path d="M 680 0 L 1240 0 L 1520 1080 L 400 1080 Z" fill={WARM} opacity={0.42} />
            <ellipse cx={980} cy={980} rx={560} ry={130} fill="#fff2d2" opacity={0.5} />
          </g>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- 166 — POV glass: cars roll past */
const Shot166: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={421.2} b={423.86} bg={SKY} grade="day" vig={0.32} from={[960, 520, 1.05]} to={[1000, 520, 1.12]}>
    {({ lf }) => (
      <g>
        <StreetArt lf={lf} />
        {[560, 960, 1360].map((mx) => (
          <rect key={mx} x={mx - 14} y={0} width={28} height={1080} fill="#b9c6c9" opacity={0.75} stroke={O} strokeWidth={3} />
        ))}
        <path d="M 300 100 L 620 900" stroke="rgba(255,255,255,0.5)" strokeWidth={14} strokeLinecap="round" />
        <rect x={0} y={0} width={1920} height={1080} fill={GLASS} opacity={0.1} />
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- 167 — freedom behind two panes */
const Shot167: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={423.86} b={427.58} bg={SKY} grade="sun" vig={0.34} from={[980, 560, 1.1]} to={[980, 560, 1.16]}>
    {({ lf }) => {
      const drift = Math.sin(lf * 0.08) * 8;
      return (
        <g>
          <StreetArt lf={lf * 0.4} />
          <rect x={120} y={80} width={1680} height={920} fill="none" stroke="#b9c6c9" strokeWidth={10} />
          <rect x={944} y={80} width={32} height={920} fill="#b9c6c9" opacity={0.85} stroke={O} strokeWidth={3} />
          <rect x={120} y={80} width={1680} height={920} fill={GLASS} opacity={0.16} />
          <g transform={`translate(${960 + drift} 1360) scale(2.4)`} opacity={0.22}>
            <Guy {...PROTAGONIST} id="s167-refl" f={lf} x={0} y={0} s={1} still mouth="flat" armL={-14} armR={-14} />
          </g>
          <path d="M 260 160 L 640 940" stroke="rgba(255,255,255,0.4)" strokeWidth={14} strokeLinecap="round" />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- 168 — close protagonist, tense */
const Shot168: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={427.58} b={430.56} bg="#241d14" grade="sun" vig={0.42} from={[960, 560, 2.0]} to={[960, 572, 2.12]}>
    {({ lf }) => (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill="#241d14" />
        <g transform="translate(960 1360) scale(2.5)">
          <Guy {...PROTAGONIST} id="s168-you" f={lf} x={0} y={0} s={1} still eyes="wide" brows="up" look={0.5} lookY={-0.1} mouth="o" armL={-14} armR={-14} />
        </g>
        <WarmVeil k={0.06} />
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- 169 — palms, shove the bar */
const Shot169: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={430.56} b={434.8} bg={WALL_D} grade="sun" vig={0.36} from={[960, 560, 1.3]} to={[960, 560, 1.36]}>
    {({ lf }) => {
      const shove = ease(lf, 18, 22);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill={WALL_D} />
          <rect x={-300} y={760} width={2520} height={320} fill={CARPET} stroke={O} strokeWidth={4} />
          <g transform="translate(960 820)">
            <GlassExitDoor x={0} y={0} s={1.35} locked={false} pushBar />
          </g>
          <MagLock x={960} y={330} s={1.15} state={0} />
          <Palms x={780 + shove * 6} y={590} skin={SKIN.light} />
          <Palms x={1140 + shove * 6} y={590} skin={SKIN.light} />
          {shove > 0.1 && <circle cx={960} cy={600} r={40 + shove * 70} fill="none" stroke="#ffffff" strokeWidth={3} opacity={(1 - shove) * 0.5} />}
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- 170 — two others slam the doors */
const Shot170: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={434.8} b={440.26} bg={WALL_D} grade="sun" vig={0.36} from={[960, 600, 1.12]} to={[1030, 600, 1.18]}>
    {({ lf }) => {
      const slam = Math.sin(lf * 0.5);
      return (
        <g>
          <GiftShopSet camX={lf * 0.6} />
          <Guy {...PANIC_A} id="s170-a" f={lf} x={790} y={1010} s={1.08} tilt={slam * 7} eyes="wide" brows="worried" mouth="o" armL={26} armR={30} />
          <Guy {...PANIC_B} id="s170-b" f={lf} x={1130} y={1010} s={1.08} flip tilt={-slam * 7} eyes="wide" brows="worried" mouth="o" armL={26} armR={30} />
          {Math.abs(slam) > 0.6 && (
            <circle cx={960} cy={560} r={40 + (1 - Math.abs(slam)) * 40} fill="none" stroke="#ffffff" strokeWidth={3} opacity={(1 - Math.abs(slam)) * 0.5} />
          )}
          <WarmVeil k={0.08} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- 171 — ECU magnetic bolt holds */
const Shot171: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={440.26} b={443.52} bg={SLATE_D} grade="day" grain={false} vig={0.4} from={[960, 540, 1.0]} to={[960, 540, 1.06]}>
    {({ lf }) => {
      const rattle = Math.sin(lf * 0.9) * 1.4;
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill={SLATE_D} />
          <g transform={`translate(960 ${540 + rattle}) scale(2.4)`}>
            <MagLock x={0} y={0} s={1} state={0} />
          </g>
          <text x={960} y={960} textAnchor="middle" fontFamily={mono} fontSize={24} fill="#8a929a" letterSpacing="0.14em">
            MAGNETIC BOLT — HOLD
          </text>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- 172 — low angle, momentum dies */
const Shot172: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={443.52} b={445.9} bg={CARPET} grade="sun" vig={0.4} from={[900, 780, 1.6]} to={[1040, 780, 1.66]}>
    {({ lf }) => {
      const slide = Math.max(0, 1 - lf / 22);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill={WALL_D} />
          <rect x={-300} y={520} width={2520} height={560} fill={CARPET} stroke={O} strokeWidth={4} />
          <rect x={-300} y={420} width={2520} height={26} fill="#b9c6c9" stroke={O} strokeWidth={3} />
          <Shoes x={820} y={700} c="#3a4048" />
          <Shoes x={1120} y={700} c="#2f3338" />
          <path d="M 640 726 Q 820 706 1000 726" fill="none" stroke="#cdd2cd" strokeWidth={5} opacity={0.5 * slide} strokeDasharray="16 12" />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- 173 — timer rings, one two three */
const Shot173: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={445.9} b={449.14} bg={CARPET} grade="sun" vig={0.4} from={[960, 700, 1.3]} to={[960, 700, 1.38]}>
    {({ lf, dur }) => {
      const seg = dur / 3;
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill={WALL_D} />
          <rect x={-300} y={560} width={2520} height={520} fill={CARPET} stroke={O} strokeWidth={4} />
          <rect x={-300} y={420} width={2520} height={26} fill="#b9c6c9" stroke={O} strokeWidth={3} />
          {[0, 1, 2].map((i) => {
            const local = lf - i * seg;
            const p = local < 0 ? 0 : Math.max(0, Math.min(1, local / Math.max(1, seg)));
            const on = local >= 0 && p < 1;
            return (
              <g key={i} opacity={on ? 1 : 0}>
                <circle cx={960} cy={560} r={56 + p * 190} fill="none" stroke={GOLD} strokeWidth={4} opacity={1 - p} />
                <text x={960} y={578} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={46} fill={GOLD} opacity={1 - p}>
                  {i + 1}
                </text>
              </g>
            );
          })}
          <text x={960} y={900} textAnchor="middle" fontFamily={mono} fontSize={26} fill="#6b5a3a" letterSpacing="0.16em">
            ONE … TWO … THREE
          </text>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- 174 — guard drags you into the circle */
const Shot174: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={449.14} b={453.86} bg={WALL_D} grade="sun" vig={0.34} from={[760, 600, 1.18]} to={[1160, 600, 1.24]}>
    {({ lf }) => (
      <g>
        <ShopWall />
        <PostcardRack x={520} y={980} s={1.4} spin={lf * 0.3} />
        <MugShelf x={1480} y={986} s={1.25} rows={3} />
        <Guy {...GUARD} id="s174-guard" f={lf} x={840} y={1040} s={1.05} walk={lf * 0.55} armL={-16} armR={58} />
        <Guy {...PROTAGONIST} id="s174-you" f={lf} x={1030} y={1040} s={1.0} walk={lf * 0.55} mouth="frown" armL={-16} armR={-30} />
        <circle cx={1020} cy={934} r={8} fill="none" stroke={GOLD} strokeWidth={3} opacity={0.8} />
        <WarmVeil k={0.1} />
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- 175 — visitors rigid */
const Shot175: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={453.86} b={457.68} bg="#cfd8d8" grade="sun" vig={0.36} from={[960, 600, 1.14]} to={[1080, 600, 1.2]}>
    {({ lf, dur }) => {
      const track = interpolate(lf, [0, dur], [-0.4, 0.4], clamp);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#cfd8d8" />
          <rect x={-300} y={0} width={2520} height={640} fill="#c6cfcf" stroke={O} strokeWidth={3} />
          <rect x={-300} y={640} width={2520} height={440} fill={CARPET} stroke={O} strokeWidth={4} />
          <rect x={-300} y={520} width={2520} height={24} fill="#b9c6c9" stroke={O} strokeWidth={3} />
          <Guy {...PANIC_A} id="s175-a" f={lf} x={820} y={1004} s={1.15} still look={track} lookY={0.05} eyes="wide" brows="worried" mouth="flat" armL={20} armR={20} />
          <Guy {...PANIC_B} id="s175-b" f={lf} x={1220} y={1004} s={1.15} still look={track} lookY={0.05} eyes="wide" brows="worried" mouth="flat" armL={20} armR={20} />
          {[600, 1320].map((mx) => (
            <rect key={mx} x={mx - 12} y={0} width={24} height={1080} fill="#a9c2c8" opacity={0.5} />
          ))}
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- 176 — palms flat on the bar */
const Shot176: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={457.68} b={461.28} bg="#cfd8d8" grade="sun" vig={0.38} from={[980, 600, 1.34]} to={[980, 600, 1.42]}>
    {({ lf }) => (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill="#cfd8d8" />
        <rect x={-300} y={500} width={2520} height={26} fill="#b9c6c9" stroke={O} strokeWidth={3} />
        <rect x={-300} y={526} width={2520} height={554} fill={GLASS} opacity={0.5} stroke={O} strokeWidth={4} />
        <Palms x={700} y={520} skin={SKIN.brown} />
        <Palms x={1220} y={520} skin={SKIN.tan} />
        <text x={960} y={940} textAnchor="middle" fontFamily={mono} fontSize={24} fill="#6b6a60" letterSpacing="0.14em">
          PALMS PRESSED FLAT
        </text>
        <circle cx={700} cy={520} r={60 + (lf % 30)} fill="none" stroke="#ffffff" strokeWidth={2} opacity={0.12} />
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- 177 — faces staring at the lot */
const Shot177: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={461.28} b={464.22} bg="#c6cfcf" grade="sun" vig={0.4} from={[720, 600, 1.3]} to={[1000, 600, 1.36]}>
    {({ lf }) => {
      const track = Math.sin(lf * 0.1) * 0.4;
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#c6cfcf" />
          <g transform="translate(760 1360) scale(2.4)">
            <Guy {...PANIC_B} id="s177-face" f={lf} x={0} y={0} s={1} still look={track} lookY={0.05} eyes="wide" brows="worried" mouth="flat" armL={16} armR={16} />
          </g>
          <g transform="translate(1320 1360) scale(2.35)">
            <Guy {...MANNEQUIN} id="s177-mann" f={lf} x={0} y={0} s={1} still look={track} lookY={0.05} />
          </g>
          <rect x={1010} y={0} width={20} height={1080} fill="#a9c2c8" opacity={0.5} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- 178 — beside two mannequins */
const Shot178: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={464.22} b={467.18} bg={CARPET} grade="sun" vig={0.34} from={[860, 620, 1.18]} to={[1120, 620, 1.24]}>
    {({ lf }) => (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill="#e0d8c8" />
        <rect x={-300} y={560} width={2520} height={520} fill={CARPET} stroke={O} strokeWidth={4} />
        <g transform="translate(800 960)">
          <Guy {...MANNEQUIN} id="s178-m1" f={lf} x={0} y={0} s={1.1} still armL={-15} armR={-15} />
        </g>
        <g transform="translate(1140 960)">
          <Guy {...MANNEQUIN} id="s178-m2" f={lf} x={0} y={0} s={1.1} still armL={-15} armR={-15} />
        </g>
        <Guy {...PANIC_B} id="s178-vis" f={lf} x={970} y={980} s={1.05} still eyes="wide" brows="worried" mouth="flat" armL={18} armR={18} />
        <text x={960} y={1030} textAnchor="middle" fontFamily={mono} fontSize={22} fill="#7a7260" letterSpacing="0.12em">
          STORE MANNEQUINS
        </text>
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- 179 — boots weave the aisles */
const Shot179: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={467.18} b={470.34} bg={CARPET} grade="sun" vig={0.36} from={[900, 820, 1.5]} to={[1000, 815, 1.58]}>
    {({ lf }) => {
      const step = Math.sin(lf * 0.4) * 10;
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill={WALL_D} />
          <rect x={-300} y={520} width={2520} height={560} fill={CARPET} stroke={O} strokeWidth={4} />
          <path d="M 1180 520 L 1520 520 L 1520 900 L 1180 900 Z" fill="#c9b48c" stroke={O} strokeWidth={5} />
          <path d="M 380 520 L 640 520 L 640 900 L 380 900 Z" fill="#c9b48c" stroke={O} strokeWidth={5} />
          <g transform="translate(840 860)">
            <Boot x={-70} y={step} s={1.5} />
            <Boot x={80} y={-step} s={1.5} flip />
          </g>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- 180 — brass clock 4:58 -> 4:59 */
const Shot180: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={470.34} b={472.66} bg={WALL_D} grade="sun" vig={0.34} from={[960, 560, 1.5]} to={[960, 560, 1.58]}>
    {({ lf, dur }) => {
      const second = lf > dur / 2;
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill={WALL_D} />
          <MuseumClock x={960} y={540} s={3.0} time={second ? "4:59" : "4:58"} />
          {second && (
            <text x={960} y={980} textAnchor="middle" fontFamily={mono} fontSize={26} fill="#6b5a3a" letterSpacing="0.16em">
              MINUTE HAND TREMBLES
            </text>
          )}
          <rect x={0} y={0} width={1920} height={1080} fill="#ffffff" opacity={Math.abs(lf - dur / 2) < 2 ? 0.18 : 0} style={{ mixBlendMode: "screen" }} />
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- 181 — empty ropes, crowd closer #1 */
const Shot181: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={472.66} b={477.5} bg={WALL_D} grade="sun" vig={0.34} from={[960, 600, 1.1]} to={[960, 600, 1.16]}>
    {({ lf }) => (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill={WALL_D} />
        <rect x={-300} y={720} width={2520} height={360} fill={CARPET} stroke={O} strokeWidth={4} />
        <path d="M 1080 720 L 1080 300 C 1080 180 1360 180 1360 300 L 1360 720 Z" fill="#0e1116" stroke={O} strokeWidth={5} />
        <VelvetRopeRow from={1080} to={1360} y={760} count={3} />
        <FrozenVisitorRow x={600} y={1004} s={0.95} track={Math.sin(lf * 0.08) * 0.3} count={3} spacing={300} idBase="s181" />
        <text x={960} y={560} textAnchor="middle" fontFamily={mono} fontSize={24} fill="#8a7c5c" letterSpacing="0.14em">
          ROPES — EMPTY
        </text>
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- 182 — crowd two feet closer #2 */
const Shot182: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={477.5} b={482.72} bg={WALL_D} grade="sun" vig={0.36} from={[960, 640, 1.05]} to={[1000, 640, 1.12]}>
    {({ lf }) => (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill={WALL_D} />
        <rect x={-300} y={640} width={2520} height={440} fill={CARPET} stroke={O} strokeWidth={4} />
        <FrozenVisitorRow x={960} y={1014} s={1.3} track={Math.sin(lf * 0.12) * 0.5} count={5} spacing={360} idBase="s182" />
        <text x={960} y={300} textAnchor="middle" fontFamily={mono} fontSize={26} fill="#8a7c5c" letterSpacing="0.16em">
          TWO FEET CLOSER
        </text>
      </g>
    )}
  </Shot>
);

/* --------------------------------------------------------------- 183 — clock strikes five, DING */
const Shot183: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={482.72} b={485.42} bg={WALL_D} grade="sun" vig={0.34} from={[960, 560, 1.45]} to={[960, 540, 1.55]} snap={{ at: 2, zoom: 1.7, dur: 6 }}>
    {({ lf }) => {
      const k = ease(lf, 0, 6);
      const ring = (lf % 20) / 20;
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill={WALL_D} />
          <g transform={`translate(960 540) scale(${1 + k * 0.15})`}>
            <MuseumClock x={0} y={0} s={3.0} time="5:00" />
          </g>
          <circle cx={960} cy={540} r={200 + ring * 260} fill="none" stroke={GOLD} strokeWidth={5} opacity={(1 - ring) * 0.6} />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const a = (i / 8) * Math.PI * 2;
            return (
              <line
                key={i}
                x1={960 + Math.cos(a) * 180}
                y1={540 + Math.sin(a) * 180}
                x2={960 + Math.cos(a) * (240 + ring * 120)}
                y2={540 + Math.sin(a) * (240 + ring * 120)}
                stroke={GOLD}
                strokeWidth={3}
                opacity={(1 - ring) * 0.5}
              />
            );
          })}
          <text x={960} y={980} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={44} fill={BRASS} letterSpacing="0.2em">
            DING
          </text>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- 184 — bolt clear, doors give */
const Shot184: React.FC<{ f: number }> = ({ f }) => (
  <Shot f={f} a={485.42} b={487.9} bg={WALL_D} grade="sun" vig={0.32} from={[960, 560, 1.3]} to={[960, 560, 1.44]}>
    {({ lf }) => {
      const open = ease(lf, 0, 22);
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill={WALL_D} />
          <rect x={-300} y={760} width={2520} height={320} fill={CARPET} stroke={O} strokeWidth={4} />
          <g style={{ mixBlendMode: "screen" }} opacity={0.4 + open * 0.5}>
            <path d={`M 760 120 L 1200 120 L ${1360 + open * 300} 900 L ${560 - open * 300} 900 Z`} fill={WARM} opacity={0.5} />
          </g>
          <g transform={`translate(${700 - open * 60} 820) rotate(${-open * 18} 0 0)`}>
            <GlassExitDoor x={0} y={0} s={1.3} locked={false} pushBar />
          </g>
          <g transform={`translate(${1220 + open * 60} 820) rotate(${open * 18} 0 0)`}>
            <GlassExitDoor x={0} y={0} s={1.3} locked={false} pushBar />
          </g>
          <MagLock x={960} y={330} s={1.15} state={open} />
          <g transform="translate(960 1030)">
            <Guy {...PROTAGONIST} id="s184-you" f={lf} x={0} y={0} s={1.05} walk={lf * 0.6} back mouth="flat" armL={-16} armR={-16} />
          </g>
        </g>
      );
    }}
  </Shot>
);

/* --------------------------------------------------------------- SFX (cut-synced, ~0.5s J-cut lead) */
const SFX: { at: number; name: string; vol: number }[] = [
  { at: 406.8, name: "boom", vol: 0.5 },
  { at: 408.1, name: "tick", vol: 0.3 },
  { at: 409.6, name: "thud", vol: 0.5 },
  { at: 411.9, name: "riser", vol: 0.26 },
  { at: 415.2, name: "riser", vol: 0.24 },
  { at: 417.6, name: "sparkle", vol: 0.24 },
  { at: 421.2, name: "pop", vol: 0.24 },
  { at: 423.9, name: "sparkle", vol: 0.2 },
  { at: 427.6, name: "riser", vol: 0.24 },
  { at: 430.6, name: "thud", vol: 0.46 },
  { at: 434.8, name: "thud", vol: 0.5 },
  { at: 437.6, name: "thud", vol: 0.46 },
  { at: 440.3, name: "tick", vol: 0.4 },
  { at: 443.5, name: "pop", vol: 0.26 },
  { at: 445.9, name: "tick", vol: 0.34 },
  { at: 446.7, name: "tick", vol: 0.32 },
  { at: 447.6, name: "tick", vol: 0.34 },
  { at: 449.1, name: "riser", vol: 0.26 },
  { at: 454.6, name: "tick", vol: 0.26 },
  { at: 457.7, name: "tick", vol: 0.24 },
  { at: 461.3, name: "tick", vol: 0.24 },
  { at: 464.2, name: "pop", vol: 0.24 },
  { at: 467.2, name: "tick", vol: 0.26 },
  { at: 470.3, name: "tick", vol: 0.5 },
  { at: 471.4, name: "tick", vol: 0.56 },
  { at: 472.7, name: "riser", vol: 0.28 },
  { at: 477.5, name: "riser", vol: 0.3 },
  { at: 482.7, name: "sparkle", vol: 0.6 },
  { at: 485.4, name: "thud", vol: 0.6 },
];

/* --------------------------------------------------------------- Compose */
export const Rule5Video: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = storyFrame(frame, fps);
  return (
    <AbsoluteFill style={{ background: "#12100c" }}>
      <Shot161 f={f} />
      <Shot162 f={f} />
      <Shot163 f={f} />
      <Shot164 f={f} />
      <Shot165 f={f} />
      <Shot166 f={f} />
      <Shot167 f={f} />
      <Shot168 f={f} />
      <Shot169 f={f} />
      <Shot170 f={f} />
      <Shot171 f={f} />
      <Shot172 f={f} />
      <Shot173 f={f} />
      <Shot174 f={f} />
      <Shot175 f={f} />
      <Shot176 f={f} />
      <Shot177 f={f} />
      <Shot178 f={f} />
      <Shot179 f={f} />
      <Shot180 f={f} />
      <Shot181 f={f} />
      <Shot182 f={f} />
      <Shot183 f={f} />
      <Shot184 f={f} />
      {SFX.map((s, i) => (
        <Sequence key={i} from={toReal(Math.max(0, L(s.at) - 15), fps)} durationInFrames={Math.round(1.6 * fps)}>
          <Audio src={staticFile(`museum/sfx/${s.name}.wav`)} volume={s.vol} />
        </Sequence>
      ))}
      <Audio src={staticFile("museum/voice.wav")} trimBefore={Math.round(406.8*fps)} trimAfter={Math.round(487.9*fps)} />
    </AbsoluteFill>
  );
};
