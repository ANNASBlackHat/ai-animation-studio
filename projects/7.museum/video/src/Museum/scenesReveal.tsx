import React from "react";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import {
  Cam,
  ColorGrade,
  DustMotes,
  Finish,
  O,
  Stage,
  hand,
  mono,
  storyFrame,
  toReal,
} from "./kit";
import type { CamK, GradeMode } from "./kit";
import { chDur, chEndAbs, chStartAbs, chWin, inWin } from "./timing";
import { Guy } from "./guy";
import type { GuyProps } from "./guy";
import { GUARD, PROTAGONIST } from "./cast";
import { AcquisitionLedger, AudioGuideLanyard, ExhibitCard, FrozenVisitorRow, VelvetRopeRow } from "./props";
import { ExteriorStreet } from "./sets";

/* ==================================================================== Chapter 7
 * Reveal, Sting & Title Line (VO-relative 487.9 -> 585.01s, shots 185..204).
 * Rendered on its OWN chapter-local timeline: local frame 0 == chapter start.
 * Every shot window is chapter-local via chWin("reveal", a, b); a,b are the REAL
 * narration times (VO-relative seconds). Story clock 30/s, render 60fps.
 * COLOUR SCRIPT: Sunlit Saturday Warmth outside; RED appears ONLY on the velvet
 * ropes (final red velvet-rope callback images). Document Mode for the 1978
 * Ledger shots (188-189): flat warm aged paper, zero grain, zero drift.
 * No CSS filter: blur().
 * ================================================================== */

export const REVEAL_DURATION = chDur("reveal");

/** VO-relative second -> chapter-local story frame. */
const L = (a: number) => chWin("reveal", a, a)[0];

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
  const win = chWin("reveal", a, b);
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

/* ------------------------------------------------------- factory + draw type */
type Draw = (ctx: ShotArgs) => React.ReactNode;
type ShotOpts = {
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
};

const mk = (name: string, a: number, b: number, o: ShotOpts, draw: Draw): React.FC<{ f: number }> => {
  const C: React.FC<{ f: number }> = ({ f }) => (
    <Shot
      f={f}
      a={a}
      b={b}
      bg={o.bg}
      grade={o.grade}
      vig={o.vig}
      grain={o.grain}
      from={o.from}
      to={o.to}
      shake={o.shake}
      drift={o.drift}
      rot={o.rot}
      snap={o.snap}
      dust={o.dust}
    >
      {(ctx) => draw(ctx)}
    </Shot>
  );
  void name;
  return C;
};

/* --------------------------------------------------------------- shared art */
const youGuy = (id: string, lf: number, x: number, y: number, s: number, extra?: Partial<GuyProps>) => (
  <Guy {...PROTAGONIST} id={id} f={lf} x={x} y={y} s={s} mouth="flat" back {...extra} />
);

const guardGuy = (id: string, lf: number, x: number, y: number, s: number, extra?: Partial<GuyProps>) => (
  <Guy {...GUARD} id={id} f={lf} x={x} y={y} s={s} mouth="flat" brows="down" {...extra} />
);

/** Document Mode sheet: aged warm paper, AcquisitionLedger + #44 / BLUE JACKET / margin line. */
const LedgerDoc: Draw = ({ lf }) => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#e4d6b6" />
    <AcquisitionLedger x={900} y={520} s={1.5} rot={-4} />
    <text x={900} y={330} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={26} fill="#6a5a34">
      1978 ACQUISITION LEDGER
    </text>
    <text x={900} y={700} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={24} fill="#6a5a34">
      BLUE JACKET
    </text>
    <text x={1180} y={560} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={22} fill="#6a5a34">
      #44
    </text>
    <text x={1180} y={610} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={22} fill="#6a5a34">
      SHIPPING INVOICE: NONE
    </text>
  </g>
);

/** Final title-line black card (shot 204) — fades to black on "behind the rope.". */
const BlackCard: Draw = () => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#000" />
  </g>
);

/** End disclaimer card (584.7 -> 585.01). */
const Disclaimer: Draw = () => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#000" />
    <text x={960} y={540} textAnchor="middle" fontFamily={hand} fontSize={44} fill="#e8e4da">
      A work of fiction.
    </text>
  </g>
);

/* --------------------------------------------------------------- shot list */
const DEF_O: ShotOpts = { from: [960, 540, 1.15], to: [960, 540, 1.15] };
const DOC_O: ShotOpts = { from: [960, 540, 1.0], to: [960, 540, 1.0], grade: "doc", grain: false, vig: 0.1, drift: 0 };

const SHOTS: { name: string; a: number; b: number; o: ShotOpts; draw: Draw }[] = [
  /* 185 — Exterior wide, concrete steps (487.9 -> 490.9) */
  {
    name: "Shot185", a: 487.9, b: 490.9, o: DEF_O,
    draw: ({ lf }) => (
      <g>
        <ExteriorStreet lf={lf} />
        {youGuy("r185-you", lf, 960, 900, 1.05, { walk: lf * 0.4 })}
      </g>
    ),
  },
  /* 185a — steps (490.9 -> 493.2) */
  {
    name: "Shot185a", a: 490.9, b: 493.2, o: DEF_O,
    draw: ({ lf }) => (
      <g>
        <ExteriorStreet lf={lf} />
        {youGuy("r185a-you", lf, 940, 880, 1.0, { walk: lf * 0.4 })}
        {guardGuy("r185a-guard", lf, 1100, 700, 0.85, {})}
      </g>
    ),
  },
  /* 186 — Medium, doorway frame: guard pulls the heavy door shut, binder slides out (493.2 -> 496.7) */
  {
    name: "Shot186", a: 493.2, b: 496.7, o: DEF_O,
    draw: ({ lf }) => (
      <g>
        <rect x={560} y={120} width={800} height={580} fill="#c7dcdf" opacity={0.16} stroke={O} strokeWidth={4} />
        <rect x={960} y={320} width={120} height={360} fill="#8a929a" stroke={O} strokeWidth={4} />
        {guardGuy("r186-guard", lf, 990, 600, 0.95, {})}
        <rect x={1060} y={430} width={130} height={64} fill="#5a3a2a" stroke={O} strokeWidth={3} />
      </g>
    ),
  },
  /* 186a — door shut, binder slid out (496.7 -> 500.2) */
  {
    name: "Shot186a", a: 496.7, b: 500.2, o: DEF_O,
    draw: ({ lf }) => (
      <g>
        <rect x={560} y={120} width={800} height={580} fill="#c7dcdf" opacity={0.16} stroke={O} strokeWidth={4} />
        <rect x={960} y={320} width={120} height={360} fill="#8a929a" stroke={O} strokeWidth={4} />
        {guardGuy("r186a-guard", lf, 990, 600, 0.95, {})}
        <rect x={1060} y={430} width={130} height={64} fill="#5a3a2a" stroke={O} strokeWidth={3} />
      </g>
    ),
  },
  /* 187 — ECU binder spine: 1978 ACQUISITION LEDGER (500.2 -> 503.7) */
  {
    name: "Shot187", a: 500.2, b: 503.7, o: DEF_O,
    draw: ({ lf }) => (
      <g>
        <rect x={760} y={380} width={400} height={300} rx={8} fill="#efe7d2" stroke={O} strokeWidth={3} />
        <rect x={760} y={380} width={26} height={300} fill="#5a3a2a" />
        <text x={960} y={440} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={28} fill="#7a3a2a">
          1978 ACQUISITION LEDGER
        </text>
      </g>
    ),
  },
  /* 187a — ledger spine (503.7 -> 505.2) */
  {
    name: "Shot187a", a: 503.7, b: 505.2, o: DEF_O,
    draw: ({ lf }) => (
      <g>
        <rect x={760} y={380} width={400} height={300} rx={8} fill="#efe7d2" stroke={O} strokeWidth={3} />
        <text x={960} y={440} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={26} fill="#6a5a34">
          1978 ACQUISITION LEDGER
        </text>
        <text x={960} y={500} textAnchor="middle" fontFamily={mono} fontSize={20} fill="#6a5a34">
          SPINE
        </text>
      </g>
    ),
  },
  /* 188 — Document Mode: Ledger p.1 (505.2 -> 507.2) */
  {
    name: "Shot188", a: 505.2, b: 507.2, o: DOC_O,
    draw: LedgerDoc,
  },
  /* 189 — Document Mode: Margin crop (507.2 -> 510.7) */
  {
    name: "Shot189", a: 507.2, b: 510.7, o: DOC_O,
    draw: ({ lf }) => (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill="#e4d6b6" />
        <AcquisitionLedger x={700} y={520} s={1.4} rot={-4} />
        <text x={1250} y={560} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={22} fill="#6a5a34">
          SHIPPING INVOICE: NONE
        </text>
      </g>
    ),
  },
  /* 189a — doc (510.7 -> 512.4) */
  {
    name: "Shot189a", a: 510.7, b: 512.4, o: DOC_O,
    draw: ({ lf }) => (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill="#e4d6b6" />
        <AcquisitionLedger x={900} y={520} s={1.5} rot={-4} />
        <text x={900} y={700} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={24} fill="#6a5a34">
          BLUE JACKET
        </text>
        <text x={1180} y={560} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={22} fill="#6a5a34">
          #44
        </text>
      </g>
    ),
  },
  /* 190 — Rapid reframe callback #1 (512.4 -> 515.9) */
  {
    name: "Shot190", a: 512.4, b: 515.9, o: DEF_O,
    draw: ({ lf }) => (
      <g>
        <ExteriorStreet lf={lf} />
        <FrozenVisitorRow x={700} y={1000} s={1.05} track={0} count={4} spacing={220} idBase="r190" />
        <ExhibitCard x={1220} y={900} s={0.85} rot={-3} k1={1} k2={1} k3={0} />
      </g>
    ),
  },
  /* 190a — three quiet seconds (515.9 -> 518.9) */
  {
    name: "Shot190a", a: 515.9, b: 518.9, o: DEF_O,
    draw: ({ lf }) => (
      <g>
        <ExteriorStreet lf={lf} />
        <FrozenVisitorRow x={700} y={1000} s={1.0} track={0} count={4} spacing={220} idBase="r190a" />
      </g>
    ),
  },
  /* 191 — three quiet seconds (518.9 -> 522.4) */
  {
    name: "Shot191", a: 518.9, b: 522.4, o: DEF_O,
    draw: ({ lf }) => (
      <g>
        <ExteriorStreet lf={lf} />
        {youGuy("r191-you", lf, 960, 1000, 1.0, { still: true })}
      </g>
    ),
  },
  /* 191a — the guard wasn't keeping you trapped inside (522.4 -> 523.2) */
  {
    name: "Shot191a", a: 522.4, b: 523.2, o: DEF_O,
    draw: ({ lf }) => (
      <g>
        <ExteriorStreet lf={lf} />
        {youGuy("r191a-you", lf, 960, 1000, 1.0, { still: true })}
        {guardGuy("r191a-guard", lf, 700, 1000, 0.9, { still: true })}
      </g>
    ),
  },
  /* 192 — he knew the doors wouldn't release early (523.2 -> 526.7) */
  {
    name: "Shot192", a: 523.2, b: 526.7, o: DEF_O,
    draw: ({ lf }) => (
      <g>
        <ExteriorStreet lf={lf} />
        {guardGuy("r192-guard", lf, 700, 1000, 0.9, { still: true })}
        {youGuy("r192-you", lf, 960, 1000, 1.0, { still: true })}
      </g>
    ),
  },
  /* 192a — the only way to survive was never to match their stillness (526.7 -> 527.2) */
  {
    name: "Shot192a", a: 526.7, b: 527.2, o: DEF_O,
    draw: ({ lf }) => (
      <g>
        <ExteriorStreet lf={lf} />
        {youGuy("r192a-you", lf, 960, 1000, 1.0, { still: true })}
      </g>
    ),
  },
  /* 193 — stillness (527.2 -> 529.2) */
  {
    name: "Shot193", a: 527.2, b: 529.2, o: DEF_O,
    draw: ({ lf }) => (
      <g>
        <ExteriorStreet lf={lf} />
        {youGuy("r193-you", lf, 960, 1000, 1.0, { still: true })}
      </g>
    ),
  },
  /* 194 — stillness (529.2 -> 532.7) */
  {
    name: "Shot194", a: 529.2, b: 532.7, o: DEF_O,
    draw: ({ lf }) => (
      <g>
        <ExteriorStreet lf={lf} />
        {youGuy("r194-you", lf, 960, 1000, 1.0, { still: true })}
      </g>
    ),
  },
  /* 194a — stillness (532.7 -> 536.2) */
  {
    name: "Shot194a", a: 532.7, b: 536.2, o: DEF_O,
    draw: ({ lf }) => (
      <g>
        <ExteriorStreet lf={lf} />
        {youGuy("r194a-you", lf, 960, 1000, 1.0, { still: true })}
      </g>
    ),
  },
  /* 195 — bus stop, knees lock, stand still in the warm sun (536.2 -> 539.7) */
  {
    name: "Shot195", a: 536.2, b: 539.7, o: DEF_O,
    draw: ({ lf }) => (
      <g>
        <ExteriorStreet lf={lf} />
        {youGuy("r195-you", lf, 960, 1000, 1.0, { still: true })}
      </g>
    ),
  },
  /* 195a — bus stop (539.7 -> 542.6) */
  {
    name: "Shot195a", a: 539.7, b: 542.6, o: DEF_O,
    draw: ({ lf }) => (
      <g>
        <ExteriorStreet lf={lf} />
        {youGuy("r195a-you", lf, 960, 1000, 1.0, { still: true })}
      </g>
    ),
  },
  /* 196 — sweat cools on your neck (542.6 -> 544.3) */
  {
    name: "Shot196", a: 542.6, b: 544.3, o: DEF_O,
    draw: ({ lf }) => (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill="#efe7d2" />
        {youGuy("r196-you", lf, 960, 540, 2.2, { still: true })}
      </g>
    ),
  },
  /* 197 — the lanyard box taps softly (544.3 -> 547.6) */
  {
    name: "Shot197", a: 544.3, b: 547.6, o: DEF_O,
    draw: ({ lf }) => (
      <g>
        <ExteriorStreet lf={lf} />
        {youGuy("r197-you", lf, 960, 1000, 1.0, { still: true, front: <AudioGuideLanyard y={-150} /> })}
      </g>
    ),
  },
  /* 197a — lanyard box (547.6 -> 548.9) */
  {
    name: "Shot197a", a: 547.6, b: 548.9, o: DEF_O,
    draw: ({ lf }) => (
      <g>
        <ExteriorStreet lf={lf} />
        {youGuy("r197a-you", lf, 960, 1000, 1.0, { still: true, front: <AudioGuideLanyard y={-150} /> })}
      </g>
    ),
  },
  /* 198 — One (548.9 -> 550.1) */
  {
    name: "Shot198", a: 548.9, b: 550.1, o: DEF_O,
    draw: ({ lf }) => (
      <g>
        <ExteriorStreet lf={lf} />
        {youGuy("r198-you", lf, 960, 1000, 1.0, { still: true, front: <AudioGuideLanyard y={-150} /> })}
      </g>
    ),
  },
  /* 199 — two (550.1 -> 551.8) */
  {
    name: "Shot199", a: 550.1, b: 551.8, o: DEF_O,
    draw: ({ lf }) => (
      <g>
        <ExteriorStreet lf={lf} />
        {youGuy("r199-you", lf, 960, 1000, 1.0, { still: true, front: <AudioGuideLanyard y={-150} /> })}
      </g>
    ),
  },
  /* 200 — yank the cord over the head, fling it to the curb (551.8 -> 554.6) */
  {
    name: "Shot200", a: 551.8, b: 554.6, o: DEF_O,
    draw: ({ lf }) => (
      <g>
        <ExteriorStreet lf={lf} />
        {youGuy("r200-you", lf, 960, 1000, 1.0, { still: true, armL: -40, armR: 40 })}
      </g>
    ),
  },
  /* 200a — box hits concrete (554.6 -> 557.2) */
  {
    name: "Shot200a", a: 554.6, b: 557.2, o: DEF_O,
    draw: ({ lf }) => (
      <g>
        <ExteriorStreet lf={lf} />
        <rect x={380} y={960} width={60} height={40} rx={6} fill="#b9bec6" stroke={O} strokeWidth={3} />
      </g>
    ),
  },
  /* 201 — frozen visitors shifted flush against the front windows; shade pull (557.2 -> 560.7) */
  {
    name: "Shot201", a: 557.2, b: 560.7, o: DEF_O,
    draw: ({ lf }) => (
      <g>
        <ExteriorStreet lf={lf} />
        <FrozenVisitorRow x={620} y={700} s={1.0} track={0} count={4} spacing={200} idBase="r201" />
      </g>
    ),
  },
  /* 201a — (560.7 -> 564.2) */
  {
    name: "Shot201a", a: 560.7, b: 564.2, o: DEF_O,
    draw: ({ lf }) => (
      <g>
        <ExteriorStreet lf={lf} />
        <FrozenVisitorRow x={620} y={700} s={1.0} track={0} count={4} spacing={200} idBase="r201a" />
      </g>
    ),
  },
  /* 201b — (564.2 -> 567.7) */
  {
    name: "Shot201b", a: 564.2, b: 567.7, o: DEF_O,
    draw: ({ lf }) => (
      <g>
        <ExteriorStreet lf={lf} />
        <FrozenVisitorRow x={620} y={700} s={1.0} track={0} count={4} spacing={200} idBase="r201b" />
      </g>
    ),
  },
  /* 201c — (567.7 -> 571.2) */
  {
    name: "Shot201c", a: 567.7, b: 571.2, o: DEF_O,
    draw: ({ lf }) => (
      <g>
        <ExteriorStreet lf={lf} />
        <FrozenVisitorRow x={620} y={700} s={1.0} track={0} count={4} spacing={200} idBase="r201c" />
      </g>
    ),
  },
  /* 201d — (571.2 -> 573.3) */
  {
    name: "Shot201d", a: 571.2, b: 573.3, o: DEF_O,
    draw: ({ lf }) => (
      <g>
        <ExteriorStreet lf={lf} />
        <FrozenVisitorRow x={620} y={700} s={1.0} track={0} count={4} spacing={200} idBase="r201d" />
      </g>
    ),
  },
  /* 202 — if everyone in a museum ever steps inside the velvet ropes and freezes (573.3 -> 576.8) */
  {
    name: "Shot202", a: 573.3, b: 576.8, o: DEF_O,
    draw: ({ lf }) => (
      <g>
        <ExteriorStreet lf={lf} />
        <VelvetRopeRow from={430} to={820} y={860} count={3} />
      </g>
    ),
  },
  /* 202a — (576.8 -> 578.0) */
  {
    name: "Shot202a", a: 576.8, b: 578.0, o: DEF_O,
    draw: ({ lf }) => (
      <g>
        <ExteriorStreet lf={lf} />
        <VelvetRopeRow from={430} to={820} y={860} count={3} />
        <VelvetRopeRow from={1180} to={1560} y={860} count={3} />
      </g>
    ),
  },
  /* 203 — don't stand still — they aren't looking at the art (578.0 -> 581.1) */
  {
    name: "Shot203", a: 578.0, b: 581.1, o: DEF_O,
    draw: ({ lf }) => (
      <g>
        <ExteriorStreet lf={lf} />
        <FrozenVisitorRow x={700} y={1000} s={1.0} track={0} count={4} spacing={220} idBase="r203" />
      </g>
    ),
  },
  /* 203a — they're waiting to see who belongs behind the rope (581.1 -> 582.1) */
  {
    name: "Shot203a", a: 581.1, b: 582.1, o: DEF_O,
    draw: ({ lf }) => (
      <g>
        <ExteriorStreet lf={lf} />
      </g>
    ),
  },
  /* 204 — title-line black card, fades to black on "behind the rope." (582.1 -> 584.7) */
  {
    name: "Shot204", a: 582.1, b: 584.7, o: DEF_O,
    draw: BlackCard,
  },
  /* 204b — end disclaimer card (584.7 -> 585.01) */
  {
    name: "Shot204b", a: 584.7, b: 585.01, o: DEF_O,
    draw: Disclaimer,
  },
];

/* --------------------------------------------------------------- compose */
const shotComps = SHOTS.map((s) => ({ name: s.name, C: mk(s.name, s.a, s.b, s.o, s.draw) }));

/* cut-synced SFX: the two lanyard BEEPs (548.9 / 550.1) = tick; box-hits-concrete
 * (554.6) = thud; shade pull (557.2) = thud. The third tone never comes (silence);
 * the title-line black card (582.1) goes to silence. */
const SFX: { at: number; name: string; vol: number }[] = [
  { at: 548.9, name: "tick", vol: 0.4 },
  { at: 550.1, name: "tick", vol: 0.4 },
  { at: 554.6, name: "thud", vol: 0.5 },
  { at: 557.2, name: "thud", vol: 0.5 },
];

export const RevealVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = storyFrame(frame, fps);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {shotComps.map((s) => (
        <s.C key={s.name} f={f} />
      ))}
      {SFX.map((s, i) => (
        <Sequence key={i} from={toReal(Math.max(0, L(s.at) - 15), fps)} durationInFrames={Math.round(1.6 * fps)}>
          <Audio src={staticFile(`museum/sfx/${s.name}.wav`)} volume={s.vol} />
        </Sequence>
      ))}
      <Audio src={staticFile("museum/voice.wav")} trimBefore={Math.round(487.9*fps)} trimAfter={Math.round(585.01*fps)} />
    </AbsoluteFill>
  );
};
