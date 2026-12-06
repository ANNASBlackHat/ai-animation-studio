import React from "react";
import { interpolate } from "remotion";
import {
  BeverageCart,
  CabinAisle,
  CockpitDoor,
  GateB12Sign,
  JetBridgeTunnel,
  NightPlaneExterior,
  OvalWindow,
  RuleRowCard,
} from "./cabinSets";
import { ATTENDANT, BIZ_17C, COUPLE_19D_A, COUPLE_19D_B, KID_21B, PROTAGONIST, SILHOUETTE } from "./cast";
import { Guy } from "./guy";
import { Cam, clamp, ease, O, on2s, rnd, sans, sign, Stage } from "./kit";
import { S, T } from "./timing";

type ShotProps = { v: number };

const win = (v: number, r: readonly [number, number]) => v >= r[0] && v < r[1];
const durOf = (r: readonly [number, number]) => r[1] - r[0];

/** 1 (0.00-1.90): Wide cabin rear view, slow push-in. Front rows stand silently in dark silhouettes. */
export const Shot01: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s01)) return null;
  const t = v - S.s01[0];
  return (
    <Cam t={t} dur={durOf(S.s01)} from={[960, 520, 1.0]} to={[960, 510, 1.08]} f={v}>
      <Stage>
        <CabinAisle f={v}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Guy
              key={i}
              {...SILHOUETTE}
              f={v}
              id={`s01-${i}`}
              x={810 + (i % 2) * 300}
              y={715 - Math.floor(i / 2) * 35}
              s={0.55 - Math.floor(i / 2) * 0.06}
              back
            />
          ))}
        </CabinAisle>
      </Stage>
    </Cam>
  );
};

/** 2 (1.90-4.22): POV from aisle seat. Faceless silhouettes file smoothly out the open front door into black mist. */
export const Shot02: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s02)) return null;
  const t = v - S.s02[0];
  const step = on2s(t);
  return (
    <Cam t={t} dur={durOf(S.s02)} from={[890, 520, 1.32]} to={[865, 515, 1.44]} f={v}>
      <Stage>
        <CabinAisle f={v}>
          {[0, 1, 2, 3].map((i) => {
            const p = Math.min(1, (t + i * 16) / 80);
            const x = 960 - p * 98;
            const y = 780 - p * 120;
            const s = 0.65 - p * 0.25;
            return (
              <g key={i} opacity={1 - Math.max(0, (p - 0.78) * 4.5)}>
                <Guy {...SILHOUETTE} f={v} id={`s02-${i}`} x={x} y={y} s={s} back walk={step + i * 5} />
              </g>
            );
          })}
        </CabinAisle>
      </Stage>
    </Cam>
  );
};

/** 3 (4.22-5.74): Tight low angle on Seat 18A. Hands gripping armrests, seatbelt still buckled. */
export const Shot03: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s03)) return null;
  const t = v - S.s03[0];
  return (
    <Cam t={t} dur={durOf(S.s03)} from={[960, 620, 1.15]} to={[960, 595, 1.24]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#0e192b" />
        {/* Seat 18A backrest */}
        <rect x={540} y={140} width={840} height={940} rx={60} fill="#1b2d48" stroke={O} strokeWidth={7} />
        <Guy {...PROTAGONIST} f={v} id="s03-pax" x={960} y={880} s={1.55} seated armL={-25} armR={-25} />
        {/* Armrests & gripping hands */}
        <rect x={580} y={710} width={220} height={58} rx={18} fill="#253b5c" stroke={O} strokeWidth={6} />
        <rect x={1120} y={710} width={220} height={58} rx={18} fill="#253b5c" stroke={O} strokeWidth={6} />
        {/* Buckled lap belt */}
        <rect x={760} y={745} width={400} height={42} rx={8} fill="#141e2e" stroke={O} strokeWidth={5} />
        <rect x={905} y={732} width={110} height={68} rx={8} fill="#8ea0b5" stroke={O} strokeWidth={5} />
      </Stage>
    </Cam>
  );
};

/** 4 (5.74-7.02): ECU seatbelt buckle. Silver latch centered. */
export const Shot04: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s04)) return null;
  const t = v - S.s04[0];
  return (
    <Cam t={t} dur={durOf(S.s04)} from={[960, 540, 1.0]} to={[960, 540, 1.12]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#152338" />
        {/* Nylon belt straps */}
        <rect x={0} y={450} width={760} height={180} fill="#0e1624" stroke={O} strokeWidth={7} />
        <rect x={1160} y={450} width={760} height={180} fill="#0e1624" stroke={O} strokeWidth={7} />
        {/* Brushed silver metal latch */}
        <rect x={720} y={390} width={480} height={300} rx={22} fill="#8b9db0" stroke={O} strokeWidth={8} />
        <rect x={760} y={425} width={220} height={230} rx={12} fill="#a8b8c9" stroke={O} strokeWidth={5} />
        <path d="M 810 540 H 930" stroke="#5b6d80" strokeWidth={8} strokeLinecap="round" />
        {/* Blue reflection sheen */}
        <path d="M 750 410 L 820 410 L 760 670 L 735 670 Z" fill="#cde3fa" opacity={0.25} />
      </Stage>
    </Cam>
  );
};

/** 5 (7.02-8.48): Tilt up to overhead bin. Latch stays shut; cold blue light across plastic. */
export const Shot05: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s05)) return null;
  const t = v - S.s05[0];
  return (
    <Cam t={t} dur={durOf(S.s05)} from={[960, 650, 1.05]} to={[960, 440, 1.12]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#111d30" />
        {/* Overhead bin doors */}
        <rect x={120} y={140} width={1680} height={540} rx={28} fill="#1f3352" stroke={O} strokeWidth={7} />
        <line x1={960} y1={140} x2={960} y2={680} stroke={O} strokeWidth={6} />
        {/* Closed latches */}
        <rect x={480} y={580} width={140} height={52} rx={8} fill="#4a607d" stroke={O} strokeWidth={5} />
        <rect x={1300} y={580} width={140} height={52} rx={8} fill="#4a607d" stroke={O} strokeWidth={5} />
        {/* Cold blue strip light underneath */}
        <rect x={140} y={705} width={1640} height={24} rx={8} fill="#38bdf8" opacity={0.45} />
      </Stage>
    </Cam>
  );
};

/** 6 (8.48-11.46): Dutch tilt down jet bridge. Accordion tunnel stretching into fog; no terminal lights. */
export const Shot06: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s06)) return null;
  const t = v - S.s06[0];
  return (
    <Cam t={t} dur={durOf(S.s06)} from={[960, 540, 1.05]} to={[960, 540, 1.24]} rot={-7} f={v}>
      <Stage>
        <JetBridgeTunnel f={v} />
      </Stage>
    </Cam>
  );
};

/** 7 (11.46-12.46): Smash to black card (TextCard rendered in FlightLandsEarly.tsx). */
export const Shot07: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s07)) return null;
  return null;
};

/** 8 (12.46-15.10): Oval window exterior crop. Dark tarmac and dead terminal floodlight poles in gray mist. */
export const Shot08: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s08)) return null;
  const t = v - S.s08[0];
  return (
    <Cam t={t} dur={durOf(S.s08)} from={[960, 520, 1.15]} to={[960, 505, 1.22]} f={v}>
      <Stage>
        <OvalWindow
          f={v}
          exterior={
            <g>
              <rect width={1920} height={1080} fill="#0c1522" />
              <rect x={0} y={620} width={1920} height={460} fill="#141d29" />
              {/* Dead floodlight poles */}
              {[760, 1080, 1280].map((px, i) => (
                <g key={i}>
                  <rect x={px} y={280 + i * 30} width={14} height={350} fill="#253244" stroke={O} strokeWidth={3} />
                  <rect x={px - 22} y={270 + i * 30} width={58} height={22} rx={4} fill="#1a2433" stroke={O} strokeWidth={3} />
                </g>
              ))}
              {/* Gray mist */}
              <ellipse cx={960} cy={610} rx={520} ry={120} fill="#4a5d75" opacity={0.28} />
            </g>
          }
        />
      </Stage>
    </Cam>
  );
};

/** 9 (15.10-18.16): Slow pull-back through window. Reflection ghosted on dark glass as cabin blue deepens. */
export const Shot09: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s09)) return null;
  const t = v - S.s09[0];
  const refl = interpolate(t, [0, 30], [0.18, 0.52], clamp);
  return (
    <Cam t={t} dur={durOf(S.s09)} from={[960, 510, 1.32]} to={[960, 520, 1.0]} f={v}>
      <Stage>
        <OvalWindow
          f={v}
          reflectionOpacity={refl}
          exterior={
            <g>
              <rect width={1920} height={1080} fill="#070d17" />
              <rect x={0} y={620} width={1920} height={460} fill="#0d1420" />
              <ellipse cx={960} cy={600} rx={500} ry={130} fill="#364a63" opacity={0.22} />
            </g>
          }
        />
      </Stage>
    </Cam>
  );
};

/** 10 (18.16-20.48): Exterior side profile, slow drift. Plane slicing through night clouds. */
export const Shot10: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s10)) return null;
  const t = v - S.s10[0];
  return (
    <Cam t={t} dur={durOf(S.s10)} from={[920, 540, 1.0]} to={[1000, 540, 1.06]} f={v}>
      <Stage>
        <NightPlaneExterior f={v} />
      </Stage>
    </Cam>
  );
};

/** 11 (20.48-22.64): Medium profile, Seat 18A. Protagonist slumped against window plastic, eyes half-shut. */
export const Shot11: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s11)) return null;
  const t = v - S.s11[0];
  return (
    <Cam t={t} dur={durOf(S.s11)} from={[960, 540, 1.0]} to={[980, 525, 1.08]} f={v}>
      <Stage>
        <OvalWindow
          f={v}
          cx={620}
          cy={470}
          rx={210}
          ry={280}
          exterior={<rect width={1920} height={1080} fill="#060c16" />}
        />
        <rect x={850} y={240} width={420} height={840} rx={50} fill="#1d304d" stroke={O} strokeWidth={7} />
        <Guy {...PROTAGONIST} f={v} id="s11-pax" x={950} y={960} s={1.45} seated eyes="closed" mouth="flat" />
      </Stage>
    </Cam>
  );
};

/** 12 (22.64-25.30): ECU cheek against plastic. Condensation frost ring on the oval window edge. */
export const Shot12: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s12)) return null;
  const t = v - S.s12[0];
  return (
    <Cam t={t} dur={durOf(S.s12)} from={[860, 480, 1.38]} to={[820, 470, 1.48]} f={v}>
      <Stage>
        <OvalWindow f={v} cx={760} cy={490} rx={270} ry={350} frost exterior={<rect width={1920} height={1080} fill="#050a12" />} />
        <Guy {...PROTAGONIST} f={v} id="s12-pax" x={1110} y={1080} s={2.1} seated eyes="closed" mouth="flat" />
      </Stage>
    </Cam>
  );
};

/** 13 (25.30-28.42): Insert tray table. Small clear cup of water trembling slightly on the tray. */
export const Shot13: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s13)) return null;
  const t = v - S.s13[0];
  const ripple = Math.sin(v * 0.9) * 3;
  return (
    <Cam t={t} dur={durOf(S.s13)} from={[960, 540, 1.0]} to={[960, 540, 1.09]} f={v} shake={2.5}>
      <Stage>
        <rect width={1920} height={1080} fill="#121f33" />
        {/* Seatback in front */}
        <rect x={280} y={0} width={1360} height={680} fill="#182942" stroke={O} strokeWidth={6} />
        {/* Folded-down tray table */}
        <polygon points="360,640 1560,640 1720,960 200,960" fill="#2a3d59" stroke={O} strokeWidth={7} />
        {/* Cup of water */}
        <path d="M 865 480 H 1055 L 1030 740 H 890 Z" fill="rgba(165, 210, 245, 0.28)" stroke={O} strokeWidth={6} />
        <path d={`M 880 ${575 + ripple} Q 960 ${568 - ripple} 1040 ${575 + ripple} L 1028 732 H 892 Z`} fill="#5ca4d6" opacity={0.65} />
        <ellipse cx={960} cy={480} rx={95} ry={16} fill="none" stroke={O} strokeWidth={6} />
      </Stage>
    </Cam>
  );
};

/** 14 (28.42-30.28): Low ground-level landing gear. Wheels hit tarmac; tiny camera thud. */
export const Shot14: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s14)) return null;
  const t = v - S.s14[0];
  const drop = Math.max(0, 1 - ease(t, 0, 12)) * 95;
  const hitShake = t >= 10 && t < 20 ? 12 : 0;
  return (
    <Cam t={t} dur={durOf(S.s14)} from={[960, 540, 1.05]} to={[960, 540, 1.12]} shake={hitShake} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#080f1a" />
        {/* Runway tarmac */}
        <rect x={0} y={760} width={1920} height={320} fill="#161c24" stroke={O} strokeWidth={6} />
        {/* Landing gear strut & tires */}
        <g transform={`translate(0 ${-drop})`}>
          <rect x={925} y={140} width={70} height={470} fill="#4b5a6e" stroke={O} strokeWidth={6} />
          <circle cx={850} cy={650} r={115} fill="#1e242e" stroke={O} strokeWidth={7} />
          <circle cx={850} cy={650} r={52} fill="#5e6e82" stroke={O} strokeWidth={5} />
          <circle cx={1070} cy={650} r={115} fill="#1e242e" stroke={O} strokeWidth={7} />
          <circle cx={1070} cy={650} r={52} fill="#5e6e82" stroke={O} strokeWidth={5} />
        </g>
        {/* Tire smoke puffs on impact */}
        {t >= 10 && (
          <g opacity={Math.max(0, 1 - (t - 10) / 35) * 0.5}>
            <ellipse cx={740} cy={755} rx={110} ry={34} fill="#8ea3bd" />
            <ellipse cx={1180} cy={755} rx={110} ry={34} fill="#8ea3bd" />
          </g>
        )}
      </Stage>
    </Cam>
  );
};

/** 15 (30.28-33.38): ECU digital watch / phone lock. 2:14 AM glows cold blue as cabin rattles lightly. */
export const Shot15: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s15)) return null;
  const t = v - S.s15[0];
  return (
    <Cam t={t} dur={durOf(S.s15)} from={[960, 540, 1.0]} to={[960, 540, 1.1]} drift={0} shake={3.5} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#09111e" />
        <rect x={680} y={150} width={560} height={780} rx={52} fill="#182232" stroke={O} strokeWidth={8} />
        <rect x={710} y={185} width={500} height={710} rx={36} fill="#060d18" stroke="#2d4363" strokeWidth={4} />
        <text x={960} y={450} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={112} fill="#7dd3fc">
          2:14
        </text>
        <text x={960} y={530} textAnchor="middle" fontFamily={sans} fontWeight={700} fontSize={44} fill="#38bdf8" letterSpacing="0.14em">
          AM
        </text>
        <text x={960} y={670} textAnchor="middle" fontFamily={sans} fontWeight={600} fontSize={28} fill="#64748b">
          NO SERVICE
        </text>
      </Stage>
    </Cam>
  );
};

/** 16 (33.38-35.76): Seatback screen crop. ETA bar flashes -75 MIN EARLY in cyan. */
export const Shot16: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s16)) return null;
  const t = v - S.s16[0];
  const flash = Math.floor(t / 6) % 2 === 0 ? 1 : 0.45;
  return (
    <Cam t={t} dur={durOf(S.s16)} from={[960, 540, 1.0]} to={[960, 540, 1.08]} drift={0} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#132136" />
        {/* Seatback screen bezel */}
        <rect x={310} y={180} width={1300} height={720} rx={32} fill="#0b121e" stroke={O} strokeWidth={8} />
        <rect x={360} y={230} width={1200} height={620} rx={16} fill="#07111f" stroke="#233a59" strokeWidth={4} />
        {/* Progress bar */}
        <rect x={460} y={430} width={1000} height={24} rx={12} fill="#162842" />
        <rect x={460} y={430} width={1000} height={24} rx={12} fill="#38bdf8" />
        {/* Flashing -75 MIN EARLY badge */}
        <rect x={630} y={530} width={660} height={120} rx={14} fill="#0d2a45" stroke="#38bdf8" strokeWidth={4} opacity={flash} />
        <text x={960} y={608} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={54} fill="#38bdf8" opacity={flash}>
          -75 MIN EARLY
        </text>
      </Stage>
    </Cam>
  );
};

/** 17 (35.76-38.96): Wide aisle, locked frame. Rows of still heads. Nobody turns, no screens lit. */
export const Shot17: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s17)) return null;
  const t = v - S.s17[0];
  return (
    <Cam t={t} dur={durOf(S.s17)} from={[960, 540, 1.0]} drift={0} f={v}>
      <Stage>
        <CabinAisle f={v} openFrontDoor={false}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Guy key={i} {...SILHOUETTE} f={v} id={`s17-${i}`} x={780 + (i % 2) * 360} y={725 - Math.floor(i / 2) * 30} s={0.58} seated back />
          ))}
        </CabinAisle>
      </Stage>
    </Cam>
  );
};

/** 18 (38.96-43.56): Tilt up to overhead panel. Blue wash over seats; camera tilts to ceiling seatbelt icon. */
export const Shot18: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s18)) return null;
  const t = v - S.s18[0];
  return (
    <Cam t={t} dur={durOf(S.s18)} from={[960, 740, 1.1]} to={[960, 320, 1.25]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#101d30" />
        {/* Ceiling panel */}
        <rect x={420} y={140} width={1080} height={360} rx={24} fill="#1b2d47" stroke={O} strokeWidth={7} />
        <rect x={800} y={220} width={320} height={180} rx={16} fill="#0c1524" stroke={O} strokeWidth={5} />
        {/* Lit orange seatbelt icon */}
        <rect x={855} y={280} width={210} height={60} rx={10} fill="#f59e0b" stroke={O} strokeWidth={4} />
        <line x1={960} y1={272} x2={960} y2={348} stroke="#0c1524" strokeWidth={10} />
      </Stage>
    </Cam>
  );
};

/** 19 (43.56-45.60): ECU seatbelt light. Orange icon snaps OFF to dark on Ding dong (44.00s). */
export const Shot19: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s19)) return null;
  const t = v - S.s19[0];
  const isOn = v < T(44.0);
  return (
    <Cam t={t} dur={durOf(S.s19)} from={[960, 540, 1.15]} to={[960, 540, 1.26]} drift={0} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#0c1524" />
        <rect x={540} y={270} width={840} height={540} rx={36} fill="#16243b" stroke={O} strokeWidth={8} />
        <rect x={630} y={350} width={660} height={380} rx={22} fill="#09101c" stroke={O} strokeWidth={5} />
        <rect x={735} y={460} width={450} height={150} rx={18} fill={isOn ? "#f59e0b" : "#1c2838"} stroke={O} strokeWidth={6} />
        <line x1={960} y1={445} x2={960} y2={625} stroke="#09101c" strokeWidth={16} />
      </Stage>
    </Cam>
  );
};

/** 20 (45.60-49.58): Wide aisle, slow push-in. Rows 1-9 rise together at identical 12fps timing—eerily synced. */
export const Shot20: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s20)) return null;
  const t = v - S.s20[0];
  const step = on2s(t);
  const rise = interpolate(step, [10, 42], [65, 0], clamp);
  return (
    <Cam t={t} dur={durOf(S.s20)} from={[960, 540, 1.0]} to={[960, 520, 1.14]} f={v}>
      <Stage>
        <CabinAisle f={v}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Guy
              key={i}
              {...SILHOUETTE}
              f={v}
              id={`s20-${i}`}
              x={785 + (i % 2) * 350}
              y={715 - Math.floor(i / 2) * 32 + rise}
              s={0.56 - Math.floor(i / 2) * 0.05}
              back
            />
          ))}
        </CabinAisle>
      </Stage>
    </Cam>
  );
};

/** 21 (49.58-51.48): Tilt crop on overhead bins. Bins remain untouched, latches flush. */
export const Shot21: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s21)) return null;
  const t = v - S.s21[0];
  return (
    <Cam t={t} dur={durOf(S.s21)} from={[900, 460, 1.18]} to={[1020, 440, 1.24]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#111d30" />
        <rect x={80} y={180} width={1760} height={500} rx={26} fill="#1f3352" stroke={O} strokeWidth={7} />
        <line x1={660} y1={180} x2={660} y2={680} stroke={O} strokeWidth={6} />
        <line x1={1260} y1={180} x2={1260} y2={680} stroke={O} strokeWidth={6} />
        {[340, 960, 1540].map((lx, i) => (
          <rect key={i} x={lx - 55} y={585} width={110} height={42} rx={7} fill="#465b78" stroke={O} strokeWidth={5} />
        ))}
      </Stage>
    </Cam>
  );
};

/** 22 (51.48-53.36): Low floor aisle crop. Empty aisle carpet; zero rolling luggage wheels. */
export const Shot22: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s22)) return null;
  const t = v - S.s22[0];
  return (
    <Cam t={t} dur={durOf(S.s22)} from={[960, 820, 1.2]} to={[960, 760, 1.28]} f={v}>
      <Stage>
        <CabinAisle f={v} />
      </Stage>
    </Cam>
  );
};

/** 23 (53.36-56.80): Tracking along seatbacks. Faceless passengers glide evenly down the center carpet. */
export const Shot23: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s23)) return null;
  const t = v - S.s23[0];
  const step = on2s(t);
  return (
    <Cam t={t} dur={durOf(S.s23)} from={[960, 560, 1.1]} to={[960, 520, 1.22]} f={v}>
      <Stage>
        <CabinAisle f={v}>
          {[0, 1, 2, 3].map((i) => {
            const p = (t + i * 20) / 110;
            return <Guy key={i} {...SILHOUETTE} f={v} id={`s23-${i}`} x={960 - p * 40} y={840 - p * 180} s={0.72 - p * 0.25} back walk={step + i * 3} />;
          })}
        </CabinAisle>
      </Stage>
    </Cam>
  );
};

/** 24 (56.80-60.68): Front galley POV. They vanish one by one into the pitch-black boarding tunnel. */
export const Shot24: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s24)) return null;
  const t = v - S.s24[0];
  const step = on2s(t);
  return (
    <Cam t={t} dur={durOf(S.s24)} from={[862, 520, 1.5]} to={[862, 520, 1.68]} f={v}>
      <Stage>
        <CabinAisle f={v}>
          {[0, 1, 2].map((i) => {
            const p = Math.min(1, (t + i * 26) / 90);
            const op = 1 - Math.max(0, (p - 0.65) * 2.8);
            return (
              <g key={i} opacity={op}>
                <Guy {...SILHOUETTE} f={v} id={`s24-${i}`} x={862} y={735 - p * 45} s={0.48 - p * 0.08} back walk={step + i * 4} />
              </g>
            );
          })}
        </CabinAisle>
      </Stage>
    </Cam>
  );
};

/** 25 (60.68-63.96): Medium across aisle, 17C. Suit-wearing businessman leans down, fingers gripping his buckle. */
export const Shot25: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s25)) return null;
  const t = v - S.s25[0];
  return (
    <Cam t={t} dur={durOf(S.s25)} from={[1120, 560, 1.15]} to={[1160, 580, 1.28]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#101c2e" />
        <rect x={820} y={240} width={680} height={840} rx={50} fill="#1d304d" stroke={O} strokeWidth={7} />
        <Guy {...BIZ_17C} f={v} id="s25-17c" x={1160} y={960} s={1.45} seated armL={-35} armR={-35} eyes="dot" />
        <rect x={980} y={760} width={360} height={38} rx={6} fill="#0e1624" stroke={O} strokeWidth={4} />
        <rect x={1115} y={750} width={90} height={58} rx={6} fill="#8ea0b5" stroke={O} strokeWidth={4} />
      </Stage>
    </Cam>
  );
};

/** 26 (63.96-67.76): Whip tracking down aisle. Lead flight attendant sprints forward. */
export const Shot26: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s26)) return null;
  const t = v - S.s26[0];
  const step = on2s(t);
  const p = ease(t, 0, durOf(S.s26));
  return (
    <Cam t={t} dur={durOf(S.s26)} from={[1080, 540, 1.18]} to={[880, 530, 1.28]} f={v}>
      <Stage>
        <CabinAisle f={v}>
          <Guy {...ATTENDANT} f={v} id="s26-fa" x={1020 - p * 90} y={900 - p * 180} s={0.9 - p * 0.25} walk={step * 1.6} eyes="wide" />
        </CabinAisle>
      </Stage>
    </Cam>
  );
};

/** 27 (67.76-71.94): Low impact shot + heavy shake. Steel beverage cart SLAMS sideways across Row 10. */
export const Shot27: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s27)) return null;
  const t = v - S.s27[0];
  const slam = ease(t, 0, 12);
  const cartX = 1580 - slam * 620;
  const impactShake = t >= 10 && t < 28 ? 22 : 0;
  return (
    <Cam t={t} dur={durOf(S.s27)} from={[960, 680, 1.05]} to={[960, 660, 1.14]} shake={impactShake} f={v}>
      <Stage>
        <CabinAisle f={v}>
          <BeverageCart x={cartX} y={770} scale={1.18} />
        </CabinAisle>
      </Stage>
    </Cam>
  );
};

/** 28 (71.94-75.36): ECU hands on cart bar. White-knuckled grip trembling on brushed steel. */
export const Shot28: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s28)) return null;
  const t = v - S.s28[0];
  return (
    <Cam t={t} dur={durOf(S.s28)} from={[960, 540, 1.05]} to={[960, 540, 1.16]} shake={3} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#101b2c" />
        {/* Brushed steel cart top bar */}
        <rect x={160} y={450} width={1600} height={120} rx={24} fill="#8ea0b2" stroke={O} strokeWidth={8} />
        {/* White-knuckled gripping hands */}
        <rect x={540} y={420} width={220} height={170} rx={42} fill="#e8c8b5" stroke={O} strokeWidth={7} />
        <rect x={1160} y={420} width={220} height={170} rx={42} fill="#e8c8b5" stroke={O} strokeWidth={7} />
        {[0, 1, 2, 3].map((k) => (
          <g key={k}>
            <line x1={590 + k * 42} y1={430} x2={590 + k * 42} y2={580} stroke={O} strokeWidth={4} />
            <line x1={1210 + k * 42} y1={430} x2={1210 + k * 42} y2={580} stroke={O} strokeWidth={4} />
          </g>
        ))}
      </Stage>
    </Cam>
  );
};

/** 29 (75.36-77.32): High angle rear cabin. 5 figures visible behind the cart barricade. */
export const Shot29: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s29)) return null;
  const t = v - S.s29[0];
  return (
    <Cam t={t} dur={durOf(S.s29)} from={[960, 520, 1.0]} to={[960, 540, 1.08]} f={v}>
      <Stage>
        <CabinAisle f={v}>
          <BeverageCart x={960} y={730} scale={0.78} />
          {/* 5 trapped passengers */}
          <Guy {...PROTAGONIST} f={v} id="s29-18a" x={580} y={880} s={0.72} seated />
          <Guy {...BIZ_17C} f={v} id="s29-17c" x={1340} y={860} s={0.72} seated />
          <Guy {...COUPLE_19D_A} f={v} id="s29-19a" x={1230} y={960} s={0.78} seated />
          <Guy {...COUPLE_19D_B} f={v} id="s29-19b" x={1410} y={960} s={0.78} seated />
          <Guy {...KID_21B} f={v} id="s29-21b" x={690} y={1020} s={0.82} seated />
        </CabinAisle>
      </Stage>
    </Cam>
  );
};

/** 30 (77.32-79.88): Crash zoom #1 to attendant face. Wide, glistening eyes locked onto camera. */
export const Shot30: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s30)) return null;
  const t = v - S.s30[0];
  return (
    <Cam t={t} dur={durOf(S.s30)} from={[960, 520, 1.0]} to={[960, 480, 1.12]} snap={{ at: 50, dur: 8, to: [960, 440, 1.78] }} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#101d30" />
        <Guy {...ATTENDANT} f={v} id="s30-fa" x={960} y={980} s={2.1} eyes="wide" brows="worried" mouth="flat" />
      </Stage>
    </Cam>
  );
};

/** 31 (79.88-82.56): ECU mouth + finger. Index finger presses tight against lips. */
export const Shot31: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s31)) return null;
  const t = v - S.s31[0];
  return (
    <Cam t={t} dur={durOf(S.s31)} from={[960, 540, 1.0]} to={[960, 540, 1.08]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#101c2e" />
        <Guy {...ATTENDANT} f={v} id="s31-fa" x={960} y={1360} s={3.6} eyes="wide" brows="worried" mouth="flat" armR={165} />
        {/* Finger over lips */}
        <rect x={934} y={470} width={52} height={240} rx={26} fill={ATTENDANT.skin} stroke={O} strokeWidth={7} />
      </Stage>
    </Cam>
  );
};

/** 32 (82.56-85.28): Oval window POV, pan left. Empty tarmac slab, no carts. */
export const Shot32: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s32)) return null;
  const t = v - S.s32[0];
  return (
    <Cam t={t} dur={durOf(S.s32)} from={[1010, 510, 1.12]} to={[910, 510, 1.16]} f={v}>
      <Stage>
        <OvalWindow
          f={v}
          exterior={
            <g>
              <rect width={1920} height={1080} fill="#0a121f" />
              <rect x={0} y={620} width={1920} height={460} fill="#141c28" />
              <line x1={300} y1={720} x2={1620} y2={720} stroke="#283548" strokeWidth={6} strokeDasharray="32 28" />
            </g>
          }
        />
      </Stage>
    </Cam>
  );
};

/** 33 (85.28-87.70): Oval window POV, pan right. Empty concrete, dark sky, no trucks or terminal glass. */
export const Shot33: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s33)) return null;
  const t = v - S.s33[0];
  return (
    <Cam t={t} dur={durOf(S.s33)} from={[910, 510, 1.12]} to={[1020, 510, 1.18]} f={v}>
      <Stage>
        <OvalWindow
          f={v}
          exterior={
            <g>
              <rect width={1920} height={1080} fill="#09101c" />
              <rect x={0} y={620} width={1920} height={460} fill="#131b26" />
              <ellipse cx={1080} cy={560} rx={420} ry={110} fill="#2d3e54" opacity={0.28} />
            </g>
          }
        />
      </Stage>
    </Cam>
  );
};

/** 34 (87.70-92.54): Slow zoom into exterior fog. Gray mist swirls slowly; faint cyan glow bleeds through. */
export const Shot34: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s34)) return null;
  const t = v - S.s34[0];
  const mist = Math.sin(t / 16) * 24;
  return (
    <Cam t={t} dur={durOf(S.s34)} from={[960, 510, 1.0]} to={[960, 510, 1.32]} f={v}>
      <Stage>
        <OvalWindow
          f={v}
          exterior={
            <g>
              <rect width={1920} height={1080} fill="#080e18" />
              <ellipse cx={960 + mist} cy={520} rx={520} ry={220} fill="#394c66" opacity={0.35} />
              <ellipse cx={960} cy={510} rx={220} ry={90} fill="#38bdf8" opacity={0.18 + Math.sin(t / 5) * 0.08} />
              <GateB12Sign f={v} x={960} y={510} scale={0.58} />
            </g>
          }
        />
      </Stage>
    </Cam>
  );
};

/** 35 (92.54-94.76): ECU flickering sign. Cyan LED box buzzes unevenly in the fog: GATE B-12. */
export const Shot35: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s35)) return null;
  const t = v - S.s35[0];
  return (
    <Cam t={t} dur={durOf(S.s35)} from={[960, 540, 1.0]} to={[960, 540, 1.15]} drift={0} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#070d16" />
        <ellipse cx={960} cy={540} rx={520} ry={210} fill="#38bdf8" opacity={rnd(`b12g-${Math.floor(v / 2)}`) > 0.25 ? 0.14 : 0.04} />
        <GateB12Sign f={v} x={960} y={540} scale={2.1} />
      </Stage>
    </Cam>
  );
};

/** 36 (94.76-97.56): Black card + 5 seatbelt row marker icons scratching onto black (1 2 3 4 5). */
export const Shot36: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s36)) return null;
  const t = v - S.s36[0];
  return (
    <Cam t={t} dur={durOf(S.s36)} from={[960, 540, 1.0]} drift={0} f={v}>
      <Stage>
        <RuleRowCard f={v} startF={S.s36[0]} />
      </Stage>
    </Cam>
  );
};

/** 37 (97.56-101.56): Wide locked cabin, slow push-in. Back 5 passengers frozen behind cart; open front door looms. */
export const Shot37: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s37)) return null;
  const t = v - S.s37[0];
  return (
    <Cam t={t} dur={durOf(S.s37)} from={[960, 540, 1.0]} to={[960, 520, 1.14]} f={v}>
      <Stage>
        <CabinAisle f={v}>
          <BeverageCart x={960} y={730} scale={0.78} />
          <Guy {...PROTAGONIST} f={v} id="s37-18a" x={580} y={880} s={0.72} seated />
          <Guy {...BIZ_17C} f={v} id="s37-17c" x={1340} y={860} s={0.72} seated />
          <Guy {...COUPLE_19D_A} f={v} id="s37-19a" x={1230} y={960} s={0.78} seated />
          <Guy {...COUPLE_19D_B} f={v} id="s37-19b" x={1410} y={960} s={0.78} seated />
          <Guy {...KID_21B} f={v} id="s37-21b" x={690} y={1020} s={0.82} seated />
        </CabinAisle>
      </Stage>
    </Cam>
  );
};

/** 38 (101.56-103.46): Same black card, icon 4 pulses bright cyan-white. */
export const Shot38: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s38)) return null;
  const t = v - S.s38[0];
  return (
    <Cam t={t} dur={durOf(S.s38)} from={[960, 540, 1.0]} drift={0} f={v}>
      <Stage>
        <RuleRowCard f={v} startF={S.s36[0]} highlight4 />
      </Stage>
    </Cam>
  );
};

/** 39 (103.46-105.92): ECU ceiling PA grille. Dusty overhead cabin speaker trembling slightly. */
export const Shot39: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s39)) return null;
  const t = v - S.s39[0];
  return (
    <Cam t={t} dur={durOf(S.s39)} from={[960, 540, 1.0]} to={[960, 540, 1.12]} shake={2.5} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#111d30" />
        <rect x={440} y={200} width={1040} height={680} rx={36} fill="#1d2f4a" stroke={O} strokeWidth={8} />
        <circle cx={960} cy={540} r={240} fill="#0e1826" stroke={O} strokeWidth={6} />
        {[-150, -90, -30, 30, 90, 150].map((dy, i) => (
          <line key={i} x1={770} y1={540 + dy} x2={1150} y2={540 + dy} stroke="#2a3e5c" strokeWidth={12} strokeLinecap="round" />
        ))}
      </Stage>
    </Cam>
  );
};

/** 40 (105.92-107.50): Crash zoom #2 to dark cockpit door. Reinforced steel door, dead keypad, locked bar. */
export const Shot40: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s40)) return null;
  const t = v - S.s40[0];
  return (
    <Cam t={t} dur={durOf(S.s40)} from={[960, 540, 1.0]} to={[960, 520, 1.1]} snap={{ at: 32, dur: 7, to: [960, 510, 1.72] }} f={v}>
      <Stage>
        <CockpitDoor />
      </Stage>
    </Cam>
  );
};

/** 41 (107.50-108.26): Smash to black (0.76s). Total silence, then a single muffled metallic latch click. */
export const Shot41: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s41)) return null;
  return (
    <Stage>
      <rect width={1920} height={1080} fill="#000" />
    </Stage>
  );
};
