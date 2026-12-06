import React from "react";
import { CabinAisle } from "./cabinSets";
import { ATTENDANT, COUPLE_19D_A, COUPLE_19D_B, KID_21B, PROTAGONIST, SILHOUETTE } from "./cast";
import { Guy } from "./guy";
import { Cam, ease, O, on2s, pop, sans, Stage } from "./kit";
import { CabinSeatMapUI } from "./rule1Sets";
import { AerialStripDoc, ATCRadarUI, Empty42BeltsDoc, NTSBBulletinDoc, PhoneLockscreenUI, RearGalley } from "./rule3Sets";
import { S } from "./timing";

type ShotProps = { v: number };
const win = (v: number, r: readonly [number, number]) => v >= r[0] && v < r[1];
const durOf = (r: readonly [number, number]) => r[1] - r[0];

/** 109 (278.22-279.26): Black marker card — Seat marker 3 lights cyan beside RULE 3. */
export const Shot109: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s109)) return null;
  const t = v - S.s109[0];
  const sc = 0.92 + pop(t, 0, 8) * 0.08;
  return (
    <Cam t={t} dur={durOf(S.s109)} from={[960, 540, 1.0]} drift={0} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#000" />
        <g transform={`translate(760 540) scale(${sc})`}>
          <rect x={-90} y={-115} width={180} height={230} rx={18} fill="#0e2942" stroke="#38bdf8" strokeWidth={6} />
          <rect x={-32} y={-80} width={64} height={26} rx={4} fill="none" stroke="#38bdf8" strokeWidth={3.5} />
          <text x={0} y={60} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={96} fill="#e0f2fe">
            3
          </text>
        </g>
        <text x={930} y={562} fontFamily={sans} fontWeight={800} fontSize={72} fill="#f6f3ec" letterSpacing="0.06em">
          RULE 3
        </text>
      </Stage>
    </Cam>
  );
};

/** 110 (279.26-282.24): Black + chalk icon — glowing Wi-Fi fan icon slashed out in white. */
export const Shot110: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s110)) return null;
  const t = v - S.s110[0];
  const slash = ease(t, 24, 14);
  return (
    <Cam t={t} dur={durOf(S.s110)} from={[960, 540, 1.0]} drift={0} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#000" />
        <g transform="translate(960 580)" fill="none" stroke="#38bdf8" strokeWidth={16} strokeLinecap="round">
          <path d="M -210 -130 Q 0 -290 210 -130" />
          <path d="M -140 -60 Q 0 -175 140 -60" />
          <path d="M -70 10 Q 0 -60 70 10" />
          <circle cx={0} cy={65} r={18} fill="#38bdf8" stroke="none" />
        </g>
        {slash > 0 && (
          <line
            x1={730}
            y1={720}
            x2={730 + 460 * slash}
            y2={720 - 380 * slash}
            stroke="#f8fafc"
            strokeWidth={22}
            strokeLinecap="round"
          />
        )}
      </Stage>
    </Cam>
  );
};

/** 111 (282.24-285.00): Split icon flash — Left: ear icon slashed. Right: closed galley door latch. */
export const Shot111: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s111)) return null;
  const t = v - S.s111[0];
  return (
    <Cam t={t} dur={durOf(S.s111)} from={[960, 540, 1.0]} drift={0} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#050910" />
        <line x1={960} y1={120} x2={960} y2={960} stroke="#1e293b" strokeWidth={6} />
        {/* Left: ear icon slashed */}
        <g transform="translate(480 540)">
          <path d="M -30 -90 C 60 -130, 110 -20, 50 50 C 10 90, 20 130, -30 110" fill="none" stroke="#38bdf8" strokeWidth={14} strokeLinecap="round" />
          <line x1={-120} y1={140} x2={120} y2={-140} stroke="#f8fafc" strokeWidth={18} strokeLinecap="round" />
        </g>
        {/* Right: closed galley door latch */}
        <g transform="translate(1440 540)">
          <rect x={-160} y={-110} width={320} height={220} rx={18} fill="#36485e" stroke={O} strokeWidth={7} />
          <rect x={-25} y={-28} width={155} height={56} rx={12} fill="#9eb0c2" stroke={O} strokeWidth={5} />
        </g>
      </Stage>
    </Cam>
  );
};

/** 112 (285.00-288.34): ECU hand in dark jacket gripping dark phone face-down in lap pocket. */
export const Shot112: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s112)) return null;
  const t = v - S.s112[0];
  return (
    <Cam t={t} dur={durOf(S.s112)} from={[960, 540, 1.0]} to={[960, 540, 1.1]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#0c1524" />
        {/* Dark jacket lap pocket */}
        <rect x={420} y={240} width={1080} height={840} rx={48} fill="#1f2c3d" stroke={O} strokeWidth={7} />
        <rect x={680} y={320} width={440} height={620} rx={36} fill="#0b1018" stroke={O} strokeWidth={7} />
        {/* Fingers gripping edge */}
        <rect x={990} y={420} width={220} height={180} rx={40} fill={PROTAGONIST.skin} stroke={O} strokeWidth={7} />
      </Stage>
    </Cam>
  );
};

/** 113 (288.34-291.94): Close, Seat 18A eyes blinking slowly in dark blue shadow. */
export const Shot113: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s113)) return null;
  const t = v - S.s113[0];
  const blink = t >= 18 && t < 28 ? "closed" : "wide";
  return (
    <Cam t={t} dur={durOf(S.s113)} from={[960, 440, 1.45]} to={[960, 440, 1.56]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#08101c" />
        <Guy {...PROTAGONIST} f={v} id="s113-pax" x={960} y={1080} s={2.2} eyes={blink} brows="worried" mouth="flat" />
      </Stage>
    </Cam>
  );
};

/** 114 (291.94-294.12): Exterior tunnel crop — distant view of quiet dark front galley doorway. */
export const Shot114: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s114)) return null;
  const t = v - S.s114[0];
  return (
    <Cam t={t} dur={durOf(S.s114)} from={[862, 520, 1.45]} to={[862, 520, 1.52]} f={v}>
      <Stage>
        <CabinAisle f={v} />
      </Stage>
    </Cam>
  );
};

/** 115 (294.12-297.74): Rear aisle wide, low tracking — attendant waves 4 remaining silhouettes toward rear galley. */
export const Shot115: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s115)) return null;
  const t = v - S.s115[0];
  const wave = Math.sin(on2s(t) * 0.6) * 20;
  return (
    <Cam t={t} dur={durOf(S.s115)} from={[960, 560, 1.0]} to={[960, 530, 1.14]} f={v}>
      <Stage>
        <CabinAisle f={v} openFrontDoor={false}>
          <Guy {...ATTENDANT} f={v} id="s115-fa" x={960} y={760} s={0.72} armR={115 + wave} eyes="wide" brows="worried" />
          <Guy {...PROTAGONIST} f={v} id="s115-18a" x={760} y={880} s={0.85} back walk={on2s(t)} />
          <Guy {...COUPLE_19D_A} f={v} id="s115-19a" x={1120} y={870} s={0.82} back walk={on2s(t) + 3} />
          <Guy {...COUPLE_19D_B} f={v} id="s115-19b" x={1220} y={910} s={0.86} back walk={on2s(t) + 5} />
          <Guy {...KID_21B} f={v} id="s115-21b" x={840} y={950} s={0.9} back walk={on2s(t) + 7} />
        </CabinAisle>
      </Stage>
    </Cam>
  );
};

/** 116 (297.74-300.96): ECU metal stowage latch above coffee warmers. */
export const Shot116: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s116)) return null;
  const t = v - S.s116[0];
  const turn = ease(t, 28, 16) * 90;
  return (
    <Cam t={t} dur={durOf(S.s116)} from={[500, 320, 1.65]} to={[500, 320, 1.78]} f={v}>
      <Stage>
        <RearGalley latchAngle={0}>
          <g transform={`translate(522 334) rotate(${turn})`}>
            <rect x={-32} y={-16} width={64} height={32} rx={5} fill="#cbd5e1" stroke={O} strokeWidth={4} />
          </g>
        </RearGalley>
      </Stage>
    </Cam>
  );
};

/** 117 (300.96-303.12): Medium, rear galley — attendant pulls out scuffed navy crew binder. */
export const Shot117: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s117)) return null;
  const t = v - S.s117[0];
  return (
    <Cam t={t} dur={durOf(S.s117)} from={[540, 520, 1.1]} to={[520, 540, 1.2]} f={v}>
      <Stage>
        <RearGalley>
          <Guy {...ATTENDANT} f={v} id="s117-fa" x={760} y={920} s={1.05} flip armL={60} eyes="wide" brows="worried" />
          {/* Scuffed navy crew binder on counter */}
          <rect x={380} y={530} width={250} height={60} rx={8} fill="#172554" stroke={O} strokeWidth={6} />
          <text x={505} y={570} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={22} fill="#93c5fd">
            CREW MANUAL
          </text>
        </RearGalley>
      </Stage>
    </Cam>
  );
};

/** 118 (303.12-306.70): Document Mode (no grain/drift) — folded NTSB incident bulletin tucked inside. */
export const Shot118: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s118)) return null;
  const t = v - S.s118[0];
  return (
    <Cam t={t} dur={durOf(S.s118)} from={[960, 420, 1.0]} to={[960, 360, 1.08]} drift={0} f={v}>
      <Stage>
        <NTSBBulletinDoc showStamp={false} underlineFlight={false} />
      </Stage>
    </Cam>
  );
};

/** 119 (306.70-308.08): ECU document header — NOVEMBER 2013 stamp thumps into view. */
export const Shot119: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s119)) return null;
  const t = v - S.s119[0];
  return (
    <Cam t={t} dur={durOf(S.s119)} from={[1240, 210, 1.65]} to={[1240, 210, 1.75]} drift={0} f={v}>
      <Stage>
        <NTSBBulletinDoc showStamp underlineFlight={false} />
      </Stage>
    </Cam>
  );
};

/** 120 (308.08-309.88): ECU flight number — FLIGHT 209 underlined in orange-amber ink. */
export const Shot120: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s120)) return null;
  const t = v - S.s120[0];
  return (
    <Cam t={t} dur={durOf(S.s120)} from={[650, 340, 1.75]} to={[650, 340, 1.88]} drift={0} f={v}>
      <Stage>
        <NTSBBulletinDoc showStamp underlineFlight />
      </Stage>
    </Cam>
  );
};

/** 121 (309.88-313.50): Animated radar UI insert (inside Doc Mode) — plane blip crosses early (-80 MIN). */
export const Shot121: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s121)) return null;
  const t = v - S.s121[0];
  const p = ease(t, 0, durOf(S.s121));
  return (
    <Cam t={t} dur={durOf(S.s121)} from={[960, 540, 1.0]} to={[960, 540, 1.08]} drift={0} f={v}>
      <Stage>
        <ATCRadarUI f={v} blipProgress={p} />
      </Stage>
    </Cam>
  );
};

/** 122 (313.50-315.90): Radar screen, flatline — blip vanished until sunrise. */
export const Shot122: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s122)) return null;
  const t = v - S.s122[0];
  return (
    <Cam t={t} dur={durOf(S.s122)} from={[960, 540, 1.08]} to={[960, 540, 1.15]} drift={0} f={v}>
      <Stage>
        <ATCRadarUI f={v} blipProgress={1} vanished />
      </Stage>
    </Cam>
  );
};

/** 123 (315.90-318.74): Aerial tarmac photo (Doc Mode) — empty plane parked on unused strip. */
export const Shot123: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s123)) return null;
  const t = v - S.s123[0];
  return (
    <Cam t={t} dur={durOf(S.s123)} from={[960, 540, 1.0]} to={[960, 540, 1.1]} drift={0} f={v}>
      <Stage>
        <AerialStripDoc />
      </Stage>
    </Cam>
  );
};

/** 124 (318.74-321.38): Top-down cabin diagram (Doc Mode) — 42 unbuckled belts, 0 passengers. */
export const Shot124: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s124)) return null;
  const t = v - S.s124[0];
  return (
    <Cam t={t} dur={durOf(S.s124)} from={[960, 540, 1.0]} to={[960, 540, 1.08]} drift={0} f={v}>
      <Stage>
        <Empty42BeltsDoc />
      </Stage>
    </Cam>
  );
};

/** 125 (321.38-323.28): ECU bottom paragraph — finger slides down toward blurred final lines. */
export const Shot125: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s125)) return null;
  const t = v - S.s125[0];
  return (
    <Cam t={t} dur={durOf(S.s125)} from={[960, 680, 1.25]} to={[960, 860, 1.38]} drift={0} f={v}>
      <Stage>
        <NTSBBulletinDoc scrollY={120} />
      </Stage>
    </Cam>
  );
};

/** 126 (323.28-325.22): ECU phone in palm + buzz shake. */
export const Shot126: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s126)) return null;
  const t = v - S.s126[0];
  const buzz = t >= 8 && t < 24 ? 14 : 0;
  return (
    <Cam t={t} dur={durOf(S.s126)} from={[960, 540, 1.0]} to={[960, 540, 1.08]} shake={buzz} f={v}>
      <Stage>
        <PhoneLockscreenUI showModal={false} showMom={false} />
      </Stage>
    </Cam>
  );
};

/** 127 (325.22-327.22): Phone UI screen — iOS-style system modal pops open. */
export const Shot127: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s127)) return null;
  const t = v - S.s127[0];
  return (
    <Cam t={t} dur={durOf(S.s127)} from={[960, 500, 1.05]} to={[960, 440, 1.18]} drift={0} f={v}>
      <Stage>
        <PhoneLockscreenUI showModal showMom={false} />
      </Stage>
    </Cam>
  );
};

/** 128 (327.22-329.82): ECU Wi-Fi modal — FREE_AIRPORT_B-12 pulses cyan. */
export const Shot128: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s128)) return null;
  const t = v - S.s128[0];
  return (
    <Cam t={t} dur={durOf(S.s128)} from={[960, 410, 1.65]} to={[960, 410, 1.75]} drift={0} f={v}>
      <Stage>
        <PhoneLockscreenUI showModal showMom={false} />
      </Stage>
    </Cam>
  );
};

/** 129 (329.82-332.66): Lockscreen tilt down — notification banner MOM. */
export const Shot129: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s129)) return null;
  const t = v - S.s129[0];
  return (
    <Cam t={t} dur={durOf(S.s129)} from={[960, 460, 1.25]} to={[960, 640, 1.4]} drift={0} f={v}>
      <Stage>
        <PhoneLockscreenUI showModal showMom />
      </Stage>
    </Cam>
  );
};

/** 130 (332.66-333.98): ECU text bubble — Are you off the plane yet? */
export const Shot130: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s130)) return null;
  const t = v - S.s130[0];
  return (
    <Cam t={t} dur={durOf(S.s130)} from={[960, 650, 1.75]} to={[960, 650, 1.85]} drift={0} f={v}>
      <Stage>
        <PhoneLockscreenUI showModal showMom />
      </Stage>
    </Cam>
  );
};

/** 131 (333.98-335.84): Quick crop, sent log — empty dark thread above. */
export const Shot131: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s131)) return null;
  const t = v - S.s131[0];
  return (
    <Cam t={t} dur={durOf(S.s131)} from={[960, 500, 1.4]} to={[960, 480, 1.48]} drift={0} f={v}>
      <Stage>
        <PhoneLockscreenUI emptyThread />
      </Stage>
    </Cam>
  );
};

/** 132 (335.84-339.20): ECU lockscreen clock — frozen 2:14 AM pulsing faintly. */
export const Shot132: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s132)) return null;
  const t = v - S.s132[0];
  return (
    <Cam t={t} dur={durOf(S.s132)} from={[960, 240, 1.7]} to={[960, 240, 1.82]} drift={0} f={v}>
      <Stage>
        <PhoneLockscreenUI showModal showMom />
      </Stage>
    </Cam>
  );
};

/** 133 (339.20-341.86): Hard whip to rear service door with frosted porthole glass. */
export const Shot133: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s133)) return null;
  const t = v - S.s133[0];
  return (
    <Cam t={t} dur={durOf(S.s133)} from={[1220, 480, 1.05]} to={[1380, 380, 1.24]} f={v}>
      <Stage>
        <RearGalley />
      </Stage>
    </Cam>
  );
};

/** 134 (341.86-345.32): ECU porthole glass, exterior edge — blank white ID badge taps twice. */
export const Shot134: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s134)) return null;
  const t = v - S.s134[0];
  const tap = t < 24 || (t >= 34 && t < 48) ? 14 : 0;
  return (
    <Cam t={t} dur={durOf(S.s134)} from={[1390, 370, 1.9]} to={[1390, 370, 2.0]} f={v}>
      <Stage>
        <RearGalley>
          {/* Blank white plastic ID badge edge behind frosted glass */}
          <rect x={1355 + tap} y={335} width={85} height={115} rx={6} fill="#e2e8f0" opacity={0.72} stroke={O} strokeWidth={4} />
        </RearGalley>
      </Stage>
    </Cam>
  );
};

/** 135 (345.32-347.40): Macro steel door seam — faint sound ripples bleed around rubber seal. */
export const Shot135: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s135)) return null;
  const t = v - S.s135[0];
  const r = (t % 20) * 14;
  return (
    <Cam t={t} dur={durOf(S.s135)} from={[1060, 540, 1.85]} to={[1060, 540, 1.95]} f={v}>
      <Stage>
        <RearGalley>
          <circle cx={1060} cy={540} r={r} fill="none" stroke="#38bdf8" strokeWidth={6} opacity={1 - r / 300} />
        </RearGalley>
      </Stage>
    </Cam>
  );
};

/** 136 (347.40-350.58): Galley group wide — remaining 4 passengers freeze, staring at steel door. */
export const Shot136: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s136)) return null;
  const t = v - S.s136[0];
  return (
    <Cam t={t} dur={durOf(S.s136)} from={[960, 540, 1.0]} to={[980, 530, 1.08]} f={v}>
      <Stage>
        <RearGalley>
          <Guy {...ATTENDANT} f={v} id="s136-fa" x={920} y={890} s={0.95} eyes="wide" brows="worried" />
          <Guy {...PROTAGONIST} f={v} id="s136-18a" x={460} y={960} s={0.95} eyes="wide" />
          <Guy {...COUPLE_19D_A} f={v} id="s136-19a" x={620} y={950} s={0.92} eyes="wide" />
          <Guy {...COUPLE_19D_B} f={v} id="s136-19b" x={740} y={970} s={0.95} eyes="wide" />
          <Guy {...KID_21B} f={v} id="s136-21b" x={1080} y={980} s={1.0} eyes="wide" />
        </RearGalley>
      </Stage>
    </Cam>
  );
};

/** 137 (350.58-351.80): ECU porthole glass — Ding dong rings inches behind frosted glass. */
export const Shot137: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s137)) return null;
  const t = v - S.s137[0];
  const r = ease(t, 0, 26) * 180;
  return (
    <Cam t={t} dur={durOf(S.s137)} from={[1390, 370, 2.0]} to={[1390, 370, 2.12]} f={v}>
      <Stage>
        <RearGalley>
          <circle cx={1390} cy={370} r={r} fill="none" stroke="#38bdf8" strokeWidth={8} opacity={1 - r / 200} />
        </RearGalley>
      </Stage>
    </Cam>
  );
};

/** 138 (351.80-354.62): Fast tracking, Row 21 kid lunges past protagonist toward rear door. */
export const Shot138: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s138)) return null;
  const t = v - S.s138[0];
  const p = ease(t, 0, durOf(S.s138));
  return (
    <Cam t={t} dur={durOf(S.s138)} from={[900, 560, 1.08]} to={[1200, 540, 1.24]} shake={8} f={v}>
      <Stage>
        <RearGalley>
          <Guy {...KID_21B} f={v} id="s138-21b" x={680 + p * 460} y={960} s={1.05} walk={on2s(t) * 1.8} armL={85} />
        </RearGalley>
      </Stage>
    </Cam>
  );
};

/** 139 (354.62-356.84): ECU heavy silver handle — hand wrenches lever upright. */
export const Shot139: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s139)) return null;
  const t = v - S.s139[0];
  const ang = -ease(t, 12, 18) * 90;
  return (
    <Cam t={t} dur={durOf(S.s139)} from={[1205, 655, 1.8]} to={[1205, 655, 1.95]} shake={t >= 12 && t < 28 ? 10 : 0} f={v}>
      <Stage>
        <RearGalley latchAngle={ang} />
      </Stage>
    </Cam>
  );
};

/** 140 (356.84-359.28): Low floor, rear doorway — cold white mist pours over sneakers. */
export const Shot140: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s140)) return null;
  const t = v - S.s140[0];
  const mist = ease(t, 0, durOf(S.s140)) * 380;
  return (
    <Cam t={t} dur={durOf(S.s140)} from={[1260, 820, 1.35]} to={[1260, 820, 1.48]} f={v}>
      <Stage>
        <RearGalley doorOpen={0.75}>
          <Guy {...KID_21B} f={v} id="s140-21b" x={1150} y={1020} s={1.05} />
          <ellipse cx={1420 - mist * 0.6} cy={980} rx={240 + mist * 0.5} ry={90} fill="#cbd5e1" opacity={0.42} />
        </RearGalley>
      </Stage>
    </Cam>
  );
};

/** 141 (359.28-361.30): Tight on doorway dark — long shadowy hand shoots out and hooks wrist. */
export const Shot141: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s141)) return null;
  const t = v - S.s141[0];
  const reach = ease(t, 4, 16) * 280;
  return (
    <Cam t={t} dur={durOf(S.s141)} from={[1320, 620, 1.4]} to={[1360, 600, 1.55]} shake={12} f={v}>
      <Stage>
        <RearGalley doorOpen={0.85}>
          <Guy {...KID_21B} f={v} id="s141-21b" x={1160} y={980} s={1.0} eyes="wide" mouth="o" />
          {/* Long shadowy arm shooting out of dark doorway */}
          <path d={`M 1680 560 L ${1460 - reach} 610`} stroke="#090d14" strokeWidth={42} strokeLinecap="round" />
          <circle cx={1460 - reach} cy={610} r={28} fill="#090d14" />
        </RearGalley>
      </Stage>
    </Cam>
  );
};

/** 142 (361.30-364.36): Whip pan, attendant slamming steel door shut (364.36). */
export const Shot142: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s142)) return null;
  const t = v - S.s142[0];
  const close = Math.max(0, 1 - ease(t, 28, 36));
  const slamShake = t >= 62 ? 18 : 0;
  return (
    <Cam t={t} dur={durOf(S.s142)} from={[1220, 560, 1.15]} to={[1320, 560, 1.25]} shake={slamShake} f={v}>
      <Stage>
        <RearGalley doorOpen={close}>
          <Guy {...ATTENDANT} f={v} id="s142-fa" x={1020 + (1 - close) * 110} y={960} s={1.1} armR={95} eyes="wide" brows="down" />
          {close > 0.3 && (
            <g opacity={close}>
              <Guy {...SILHOUETTE} f={v} id="s142-kid" x={1480} y={940} s={0.9} />
            </g>
          )}
        </RearGalley>
      </Stage>
    </Cam>
  );
};

/** 143 (364.36-366.06): Locked on closed steel latch — 1.70s pause. */
export const Shot143: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s143)) return null;
  const t = v - S.s143[0];
  return (
    <Cam t={t} dur={durOf(S.s143)} from={[1205, 655, 1.75]} drift={0} f={v}>
      <Stage>
        <RearGalley doorOpen={0} latchAngle={0} />
      </Stage>
    </Cam>
  );
};

/** 144 (366.06-369.86): Seatback map UI (4 -> 3) — dot 21B blinks and vanishes. */
export const Shot144: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s144)) return null;
  const t = v - S.s144[0];
  const drop = t >= 30 ? 3 : 4;
  return (
    <Cam t={t} dur={durOf(S.s144)} from={[1200, 480, 1.35]} to={[1220, 480, 1.44]} drift={0} f={v}>
      <Stage>
        <CabinSeatMapUI activeDots={drop} f={v} />
      </Stage>
    </Cam>
  );
};
