import React from "react";
import { CabinAisle, GateB12Sign, OvalWindow } from "./cabinSets";
import { ATTENDANT, PROTAGONIST, SILHOUETTE } from "./cast";
import { AbandonedRunwayStrip, DawnTerminalHorizon, DaylightPhoneBanner, MaintenanceShack } from "./endingSets";
import { Guy } from "./guy";
import { Cam, ease, O, on2s, Stage } from "./kit";
import { OverwingHatchHandle } from "./rule5Sets";
import { S } from "./timing";

type ShotProps = { v: number };
const win = (v: number, r: readonly [number, number]) => v >= r[0] && v < r[1];
const durOf = (r: readonly [number, number]) => r[1] - r[0];

/** 216 (561.74-565.90): Interior cabin, rotating amber tug beacon slices across Seat 18A. */
export const Shot216: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s216)) return null;
  const t = v - S.s216[0];
  const sweep = (t % 24) / 24;
  return (
    <Cam t={t} dur={durOf(S.s216)} from={[960, 520, 1.05]} to={[960, 510, 1.12]} f={v}>
      <Stage>
        <OvalWindow f={v} exterior={<rect width={1920} height={1080} fill="#1e293b" />} />
        <polygon
          points={`${200 + sweep * 1400},0 ${500 + sweep * 1400},0 ${100 + sweep * 1400},1080 ${-200 + sweep * 1400},1080`}
          fill="#f59e0b"
          opacity={0.28}
        />
      </Stage>
    </Cam>
  );
};

/** 217 (565.90-567.70): ECU red manual handle — snaps dead still, shake stops instantly. */
export const Shot217: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s217)) return null;
  const t = v - S.s217[0];
  return (
    <Cam t={t} dur={durOf(S.s217)} from={[960, 480, 1.25]} drift={0} f={v}>
      <Stage>
        <OverwingHatchHandle rattle={0} />
      </Stage>
    </Cam>
  );
};

/** 218 (567.70-573.16): Exterior runway wide — twin white runway floodlights flare across wet concrete. */
export const Shot218: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s218)) return null;
  const t = v - S.s218[0];
  const flare = ease(t, 6, 36);
  return (
    <Cam t={t} dur={durOf(S.s218)} from={[960, 540, 1.0]} to={[960, 520, 1.1]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#2a394a" />
        <rect y={640} width={1920} height={440} fill="#3f4752" />
        {/* Twin white runway floodlight beams */}
        <polygon points={`200,400 ${1920 * flare},740 ${1920 * flare},1020 200,480`} fill="#ffffff" opacity={0.35} />
        <polygon points={`1720,400 ${1920 * (1 - flare)},740 ${1920 * (1 - flare)},1020 1720,480`} fill="#ffffff" opacity={0.35} />
      </Stage>
    </Cam>
  );
};

/** 219 (573.16-577.10): Wide tarmac sky — real distant jet climbs in upper mist. */
export const Shot219: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s219)) return null;
  const t = v - S.s219[0];
  const p = ease(t, 0, durOf(S.s219));
  return (
    <Cam t={t} dur={durOf(S.s219)} from={[960, 540, 1.0]} to={[960, 480, 1.08]} f={v}>
      <Stage>
        <DawnTerminalHorizon />
        <g transform={`translate(${420 + p * 980} ${360 - p * 180}) rotate(-14) scale(0.45)`}>
          <path d="M 0 0 L 220 0 L 260 22 L 0 22 Z" fill="#f8fafc" stroke={O} strokeWidth={5} />
          <polygon points="40,0 10,-55 55,-55 85,0" fill="#cbd5e1" stroke={O} strokeWidth={4} />
        </g>
      </Stage>
    </Cam>
  );
};

/** 220 (577.10-581.14): Close, Seat 18A — protagonist lifts head off chest in morning light. */
export const Shot220: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s220)) return null;
  const t = v - S.s220[0];
  const lift = ease(t, 12, 42) * 38;
  return (
    <Cam t={t} dur={durOf(S.s220)} from={[960, 500, 1.3]} to={[960, 470, 1.4]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#4a637d" />
        <Guy {...PROTAGONIST} f={v} id="s220-pax" x={960} y={1060 - lift} s={1.9} seated eyes="wide" brows="up" mouth="flat" />
      </Stage>
    </Cam>
  );
};

/** 221 (581.14-584.26): Oval window POV, mist clearing in crisp dawn clarity. */
export const Shot221: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s221)) return null;
  const t = v - S.s221[0];
  return (
    <Cam t={t} dur={durOf(S.s221)} from={[960, 510, 1.1]} to={[960, 510, 1.2]} f={v}>
      <Stage>
        <OvalWindow f={v} exterior={<DawnTerminalHorizon />} />
      </Stage>
    </Cam>
  );
};

/** 222 (584.26-588.08): Wide through oval window — wet grass field + real glass terminal a mile away. */
export const Shot222: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s222)) return null;
  const t = v - S.s222[0];
  return (
    <Cam t={t} dur={durOf(S.s222)} from={[960, 540, 1.0]} to={[960, 540, 1.15]} f={v}>
      <Stage>
        <DawnTerminalHorizon />
      </Stage>
    </Cam>
  );
};

/** 223 (588.08-591.10): Telephoto crop on terminal — warm golden concourse windows behind parked jets. */
export const Shot223: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s223)) return null;
  const t = v - S.s223[0];
  return (
    <Cam t={t} dur={durOf(S.s223)} from={[960, 560, 1.65]} to={[960, 560, 1.8]} f={v}>
      <Stage>
        <DawnTerminalHorizon />
      </Stage>
    </Cam>
  );
};

/** 224 (591.10-593.48): High exterior wide — lone aircraft sitting completely isolated. */
export const Shot224: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s224)) return null;
  const t = v - S.s224[0];
  return (
    <Cam t={t} dur={durOf(S.s224)} from={[960, 520, 1.15]} to={[960, 540, 1.0]} f={v}>
      <Stage>
        <AbandonedRunwayStrip />
      </Stage>
    </Cam>
  );
};

/** 225 (593.48-597.76): Ground wide, runway edge — cracked asphalt & rusted perimeter fence. */
export const Shot225: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s225)) return null;
  const t = v - S.s225[0];
  return (
    <Cam t={t} dur={durOf(S.s225)} from={[680, 620, 1.25]} to={[560, 640, 1.32]} f={v}>
      <Stage>
        <AbandonedRunwayStrip />
      </Stage>
    </Cam>
  );
};

/** 226 (597.76-602.58): Exterior side crop, forward L1 door — no jet bridge, just open air. */
export const Shot226: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s226)) return null;
  const t = v - S.s226[0];
  return (
    <Cam t={t} dur={durOf(S.s226)} from={[1380, 520, 1.85]} to={[1380, 520, 1.98]} f={v}>
      <Stage>
        <AbandonedRunwayStrip />
      </Stage>
    </Cam>
  );
};

/** 227 (602.58-607.76): Tilt down from open doorway — empty wet black asphalt stretching into weeds. */
export const Shot227: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s227)) return null;
  const t = v - S.s227[0];
  return (
    <Cam t={t} dur={durOf(S.s227)} from={[1380, 520, 1.8]} to={[1380, 740, 1.65]} f={v}>
      <Stage>
        <AbandonedRunwayStrip />
      </Stage>
    </Cam>
  );
};

/** 228 (607.76-612.28): Exterior wide, morning daylight — mechanics wheel mobile stairs up to wing. */
export const Shot228: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s228)) return null;
  const t = v - S.s228[0];
  const roll = ease(t, 0, 55) * 180;
  return (
    <Cam t={t} dur={durOf(S.s228)} from={[960, 540, 1.0]} to={[960, 540, 1.08]} f={v}>
      <Stage>
        <AbandonedRunwayStrip>
          {/* Mobile air-stairs rolling in */}
        </AbandonedRunwayStrip>
        <g transform={`translate(${1260 - roll} 510)`}>
          <polygon points="0,180 180,0 240,0 240,180" fill="#f8fafc" stroke={O} strokeWidth={5} />
          <circle cx={40} cy={195} r={18} fill="#1e293b" />
          <circle cx={210} cy={195} r={18} fill="#1e293b" />
        </g>
        <Guy f={v} id="s228-mech" x={1520 - roll} y={710} s={0.55} outfit="jacket" color="#f59e0b" />
      </Stage>
    </Cam>
  );
};

/** 229 (612.28-615.18): Front aisle silhouette — mechanic steps inside with bright white LED flashlight. */
export const Shot229: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s229)) return null;
  const t = v - S.s229[0];
  return (
    <Cam t={t} dur={durOf(S.s229)} from={[960, 540, 1.15]} to={[960, 520, 1.25]} f={v}>
      <Stage>
        <CabinAisle f={v}>
          <Guy f={v} id="s229-mech" x={862} y={760} s={0.72} outfit="jacket" color="#f59e0b" armR={90} />
          <polygon points="900,660 1420,460 1420,860" fill="#ffffff" opacity={0.32} />
        </CabinAisle>
      </Stage>
    </Cam>
  );
};

/** 230 (615.18-619.72): High wide from front galley — 40 empty rows, just 2 people left strapped in. */
export const Shot230: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s230)) return null;
  const t = v - S.s230[0];
  return (
    <Cam t={t} dur={durOf(S.s230)} from={[960, 540, 1.0]} to={[960, 560, 1.08]} f={v}>
      <Stage>
        <CabinAisle f={v}>
          <Guy {...PROTAGONIST} f={v} id="s230-18a" x={580} y={880} s={0.72} seated eyes="wide" />
          <Guy {...ATTENDANT} f={v} id="s230-fa" x={1340} y={880} s={0.72} seated eyes="wide" />
        </CabinAisle>
      </Stage>
    </Cam>
  );
};

/** 231 (619.72-623.54): Side profile, mobile stairs — walking down toward glowing airport shuttle bus. */
export const Shot231: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s231)) return null;
  const t = v - S.s231[0];
  const p = ease(t, 0, durOf(S.s231));
  return (
    <Cam t={t} dur={durOf(S.s231)} from={[960, 540, 1.0]} to={[1040, 540, 1.1]} f={v}>
      <Stage>
        <DawnTerminalHorizon />
        {/* Mobile stairs & shuttle bus */}
        <polygon points="320,760 720,420 820,420 820,760" fill="#f8fafc" stroke={O} strokeWidth={6} />
        <rect x={1180} y={540} width={520} height={240} rx={24} fill="#e2e8f0" stroke={O} strokeWidth={6} />
        <rect x={1220} y={580} width={420} height={95} rx={10} fill="#fef08a" stroke={O} strokeWidth={4} />
        <Guy {...PROTAGONIST} f={v} id="s231-18a" x={680 + p * 380} y={520 + p * 260} s={0.68} walk={on2s(t)} />
        <Guy {...ATTENDANT} f={v} id="s231-fa" x={580 + p * 360} y={480 + p * 260} s={0.68} walk={on2s(t) + 3} />
      </Stage>
    </Cam>
  );
};

/** 232 (623.54-627.98): ECU phone in hand (daylight) — signal locks full 5G, welcome push notification. */
export const Shot232: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s232)) return null;
  const t = v - S.s232[0];
  return (
    <Cam t={t} dur={durOf(S.s232)} from={[960, 540, 1.0]} to={[960, 520, 1.1]} drift={0} f={v}>
      <Stage>
        <DaylightPhoneBanner />
      </Stage>
    </Cam>
  );
};

/** 233 (627.98-630.32): Tight phone UI banner — Welcome. Proceed to baggage claim. */
export const Shot233: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s233)) return null;
  const t = v - S.s233[0];
  return (
    <Cam t={t} dur={durOf(S.s233)} from={[960, 500, 1.75]} to={[960, 500, 1.88]} drift={0} f={v}>
      <Stage>
        <DaylightPhoneBanner />
      </Stage>
    </Cam>
  );
};

/** 234 (630.32-633.74): Shuttle window POV — looking backward across empty strip behind lonely jet. */
export const Shot234: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s234)) return null;
  const t = v - S.s234[0];
  return (
    <Cam t={t} dur={durOf(S.s234)} from={[960, 540, 1.0]} to={[960, 540, 1.1]} f={v}>
      <Stage>
        <AbandonedRunwayStrip />
        {/* Shuttle window frame */}
        <path d="M 0 0 H 1920 V 1080 H 0 Z M 180 140 H 1740 V 940 H 180 Z" fill="#1e293b" fillRule="evenodd" stroke={O} strokeWidth={8} />
      </Stage>
    </Cam>
  );
};

/** 235 (633.74-638.58): Slow push-in across strip toward weathered maintenance shack in mist. */
export const Shot235: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s235)) return null;
  const t = v - S.s235[0];
  return (
    <Cam t={t} dur={durOf(S.s235)} from={[960, 540, 1.0]} to={[960, 440, 1.32]} f={v}>
      <Stage>
        <MaintenanceShack f={v} />
      </Stage>
    </Cam>
  );
};

/** 236 (638.58-641.02): ECU shack sign STING — cyan LED box flickers violently alive: GATE B-12. */
export const Shot236: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s236)) return null;
  const t = v - S.s236[0];
  return (
    <Cam t={t} dur={durOf(S.s236)} from={[960, 540, 1.05]} to={[960, 540, 1.2]} drift={0} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#182230" />
        <GateB12Sign f={v} x={960} y={540} scale={2.1} />
      </Stage>
    </Cam>
  );
};

/** 237 (641.02-643.40): Echo of Shot 2 — dark silhouettes walking out forward door cross-fading with drop. */
export const Shot237: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s237)) return null;
  const t = v - S.s237[0];
  return (
    <Cam t={t} dur={durOf(S.s237)} from={[890, 520, 1.32]} to={[865, 515, 1.44]} f={v}>
      <Stage>
        <CabinAisle f={v}>
          {[0, 1, 2].map((i) => {
            const p = Math.min(1, (t + i * 16) / 70);
            return <Guy key={i} {...SILHOUETTE} f={v} id={`s237-${i}`} x={960 - p * 98} y={780 - p * 120} s={0.65 - p * 0.25} back walk={on2s(t) + i * 5} />;
          })}
        </CabinAisle>
      </Stage>
    </Cam>
  );
};

/** 238 (643.40-645.10): Echo of Shot 3/4 — Seat 18A buckled tight, both hands gripping armrests. */
export const Shot238: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s238)) return null;
  const t = v - S.s238[0];
  return (
    <Cam t={t} dur={durOf(S.s238)} from={[960, 620, 1.15]} to={[960, 595, 1.24]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#0e192b" />
        <rect x={540} y={140} width={840} height={940} rx={60} fill="#1b2d48" stroke={O} strokeWidth={7} />
        <Guy {...PROTAGONIST} f={v} id="s238-pax" x={960} y={880} s={1.55} seated armL={-25} armR={-25} />
        <rect x={760} y={745} width={400} height={42} rx={8} fill="#141e2e" stroke={O} strokeWidth={5} />
        <rect x={905} y={732} width={110} height={68} rx={8} fill="#8ea0b5" stroke={O} strokeWidth={5} />
      </Stage>
    </Cam>
  );
};

/** 239 (645.10-646.50): Hard black card — STAY IN YOUR SEAT. (TextCard in FlightLandsEarly.tsx). */
export const Shot239: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s239)) return null;
  return null;
};

/** 240 (646.50-648.30): Wide tarmac hold — lonely jet parked on dead runway strip. */
export const Shot240: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s240)) return null;
  const t = v - S.s240[0];
  return (
    <Cam t={t} dur={durOf(S.s240)} from={[960, 540, 1.0]} to={[960, 540, 1.08]} f={v}>
      <Stage>
        <AbandonedRunwayStrip />
      </Stage>
    </Cam>
  );
};

/** 241 (648.30-650.50): Black tail + optional fiction card (TextCard in FlightLandsEarly.tsx). */
export const Shot241: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s241)) return null;
  return (
    <Stage>
      <rect width={1920} height={1080} fill="#000" />
    </Stage>
  );
};
