import React from "react";
import { BeverageCart, CabinAisle } from "./cabinSets";
import { ATTENDANT, BIZ_17C, PROTAGONIST, SILHOUETTE } from "./cast";
import { Guy } from "./guy";
import { Cam, ease, O, on2s, pop, sans, Stage } from "./kit";
import { CabinSeatMapUI } from "./rule1Sets";
import { CrackedSmartphoneUI, InfiniteJetBridge, JetBridgeBlueprint } from "./rule2Sets";
import { S } from "./timing";

type ShotProps = { v: number };
const win = (v: number, r: readonly [number, number]) => v >= r[0] && v < r[1];
const durOf = (r: readonly [number, number]) => r[1] - r[0];

/** 75 (193.06-193.84): Black marker card — Seat marker 2 illuminates cyan beside RULE 2. */
export const Shot75: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s75)) return null;
  const t = v - S.s75[0];
  const sc = 0.92 + pop(t, 0, 8) * 0.08;
  return (
    <Cam t={t} dur={durOf(S.s75)} from={[960, 540, 1.0]} drift={0} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#000" />
        <g transform={`translate(760 540) scale(${sc})`}>
          <rect x={-90} y={-115} width={180} height={230} rx={18} fill="#0e2942" stroke="#38bdf8" strokeWidth={6} />
          <rect x={-32} y={-80} width={64} height={26} rx={4} fill="none" stroke="#38bdf8" strokeWidth={3.5} />
          <text x={0} y={60} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={96} fill="#e0f2fe">
            2
          </text>
        </g>
        <text x={930} y={562} fontFamily={sans} fontWeight={800} fontSize={72} fill="#f6f3ec" letterSpacing="0.06em">
          RULE 2
        </text>
      </Stage>
    </Cam>
  );
};

/** 76 (193.84-197.74): Open front door silhouette + chalk-style eye icon crossed out. */
export const Shot76: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s76)) return null;
  const t = v - S.s76[0];
  const eyeIn = ease(t, 6, 14);
  const slash = ease(t, 28, 16);
  return (
    <Cam t={t} dur={durOf(S.s76)} from={[862, 520, 1.45]} to={[862, 520, 1.56]} f={v}>
      <Stage>
        <CabinAisle f={v} />
        <g transform="translate(862 520)" opacity={eyeIn}>
          <path d="M -110 0 Q 0 -75 110 0 Q 0 75 -110 0 Z" fill="none" stroke="#f8fafc" strokeWidth={10} />
          <circle cx={0} cy={0} r={28} fill="none" stroke="#38bdf8" strokeWidth={8} />
          <circle cx={0} cy={0} r={10} fill="#38bdf8" />
        </g>
        {slash > 0 && (
          <line
            x1={730}
            y1={620}
            x2={730 + 264 * slash}
            y2={620 - 200 * slash}
            stroke="#f8fafc"
            strokeWidth={14}
            strokeLinecap="round"
          />
        )}
      </Stage>
    </Cam>
  );
};

/** 77 (197.74-200.28): Wide aisle, slow push-in, front hatch open, galley curtain swaying slightly. */
export const Shot77: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s77)) return null;
  const t = v - S.s77[0];
  const sway = Math.sin(t / 14) * 10;
  return (
    <Cam t={t} dur={durOf(S.s77)} from={[960, 540, 1.0]} to={[940, 530, 1.12]} f={v}>
      <Stage>
        <CabinAisle f={v}>
          {/* Navy galley curtain */}
          <path d={`M 730 310 H 855 L ${845 + sway} 735 H 730 Z`} fill="#10213b" stroke={O} strokeWidth={5} />
        </CabinAisle>
      </Stage>
    </Cam>
  );
};

/** 78 (200.28-202.96): Tighter POV drift forward down center carpet toward curtain. */
export const Shot78: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s78)) return null;
  const t = v - S.s78[0];
  return (
    <Cam t={t} dur={durOf(S.s78)} from={[920, 530, 1.25]} to={[880, 520, 1.48]} f={v}>
      <Stage>
        <CabinAisle f={v}>
          <path d="M 730 310 H 850 L 840 735 H 730 Z" fill="#10213b" stroke={O} strokeWidth={5} />
        </CabinAisle>
      </Stage>
    </Cam>
  );
};

/** 79 (202.96-205.20): ECU curtain gap — dark gap waiting for movement. */
export const Shot79: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s79)) return null;
  const t = v - S.s79[0];
  return (
    <Cam t={t} dur={durOf(S.s79)} from={[862, 520, 1.75]} to={[862, 520, 1.92]} f={v}>
      <Stage>
        <CabinAisle f={v}>
          <path d="M 730 310 H 845 L 835 735 H 730 Z" fill="#10213b" stroke={O} strokeWidth={5} />
        </CabinAisle>
      </Stage>
    </Cam>
  );
};

/** 80 (205.20-206.24): Hard cut to Seat 18A — protagonist snaps eyes shut/down toward knees. */
export const Shot80: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s80)) return null;
  const t = v - S.s80[0];
  return (
    <Cam t={t} dur={durOf(S.s80)} from={[960, 510, 1.25]} to={[960, 530, 1.32]} drift={0} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#0e1828" />
        <Guy {...PROTAGONIST} f={v} id="s80-pax" x={960} y={1020} s={1.8} seated eyes="closed" brows="worried" mouth="flat" />
      </Stage>
    </Cam>
  );
};

/** 81 (206.24-210.62): Low cart impact + shake — 17C shoves steel beverage cart sideways. */
export const Shot81: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s81)) return null;
  const t = v - S.s81[0];
  const shove = ease(t, 8, 28) * 340;
  const sk = t >= 10 && t < 34 ? 16 : 0;
  return (
    <Cam t={t} dur={durOf(S.s81)} from={[960, 660, 1.08]} to={[960, 640, 1.15]} shake={sk} f={v}>
      <Stage>
        <CabinAisle f={v}>
          <BeverageCart x={960 - shove} y={760} scale={1.1} />
          <Guy {...BIZ_17C} f={v} id="s81-17c" x={1180 - shove * 0.6} y={890} s={0.95} armL={70} brows="down" />
        </CabinAisle>
      </Stage>
    </Cam>
  );
};

/** 82 (210.62-213.80): ECU coat sleeve — attendant's fingers clamp onto 17C's wool coat sleeve. */
export const Shot82: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s82)) return null;
  const t = v - S.s82[0];
  const tug = Math.sin(on2s(t) * 0.8) * 10;
  return (
    <Cam t={t} dur={durOf(S.s82)} from={[960, 540, 1.05]} to={[960, 540, 1.16]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#101c2e" />
        {/* 17C wool coat sleeve */}
        <path d={`M 180 680 L 1460 ${440 + tug} L 1540 ${680 + tug} L 240 940 Z`} fill="#2b303a" stroke={O} strokeWidth={8} />
        {/* Attendant hand clamping onto sleeve */}
        <rect x={820} y={470 + tug} width={230} height={190} rx={44} fill={ATTENDANT.skin} stroke={O} strokeWidth={7} />
        {[0, 1, 2].map((k) => (
          <line key={k} x1={875 + k * 52} y1={485 + tug} x2={875 + k * 52} y2={640 + tug} stroke={O} strokeWidth={5} />
        ))}
      </Stage>
    </Cam>
  );
};

/** 83 (213.80-215.58): Tight 2-shot, Row 10 — she mouths "sit down", wide-eyed; 17C glares past her. */
export const Shot83: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s83)) return null;
  const t = v - S.s83[0];
  return (
    <Cam t={t} dur={durOf(S.s83)} from={[960, 500, 1.15]} to={[960, 490, 1.26]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#101c2e" />
        <Guy {...ATTENDANT} f={v} id="s83-fa" x={760} y={1020} s={1.6} eyes="wide" brows="worried" mouth="o" talk />
        <Guy {...BIZ_17C} f={v} id="s83-17c" x={1180} y={1000} s={1.6} flip eyes="dot" brows="down" mouth="frown" />
      </Stage>
    </Cam>
  );
};

/** 84 (215.58-218.12): Medium, handheld — he wrenches arm loose and swings briefcase onto shoulder. */
export const Shot84: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s84)) return null;
  const t = v - S.s84[0];
  const swing = ease(t, 6, 18);
  return (
    <Cam t={t} dur={durOf(S.s84)} from={[960, 540, 1.05]} to={[960, 520, 1.15]} shake={5} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#101c2e" />
        <Guy {...BIZ_17C} f={v} id="s84-17c" x={960} y={980} s={1.5} armR={80 + swing * 65} brows="down" mouth="flat" />
        {/* Briefcase slung over shoulder */}
        <rect x={1060} y={640 - swing * 90} width={230} height={165} rx={16} fill="#3d2b1f" stroke={O} strokeWidth={6} />
      </Stage>
    </Cam>
  );
};

/** 85 (218.12-220.06): Low behind 17C, tracking — suit back receding fast toward open front doorway. */
export const Shot85: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s85)) return null;
  const t = v - S.s85[0];
  const p = ease(t, 0, durOf(S.s85));
  const step = on2s(t);
  return (
    <Cam t={t} dur={durOf(S.s85)} from={[960, 560, 1.1]} to={[880, 520, 1.38]} f={v}>
      <Stage>
        <CabinAisle f={v}>
          <Guy {...BIZ_17C} f={v} id="s85-17c" x={960 - p * 85} y={880 - p * 145} s={0.85 - p * 0.3} back walk={step * 1.4} />
        </CabinAisle>
      </Stage>
    </Cam>
  );
};

/** 86 (220.06-225.06): Low peek from Seat 18A — navy curtain swings across frame before closing. */
export const Shot86: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s86)) return null;
  const t = v - S.s86[0];
  const close = ease(t, 36, 38);
  return (
    <Cam t={t} dur={durOf(S.s86)} from={[862, 520, 1.35]} to={[862, 520, 1.48]} f={v}>
      <Stage>
        <CabinAisle f={v}>
          {/* Curtain swinging shut over open front doorway */}
          <path d={`M 730 310 H ${775 + close * 175} L ${770 + close * 175} 735 H 730 Z`} fill="#10213b" stroke={O} strokeWidth={5} />
        </CabinAisle>
      </Stage>
    </Cam>
  );
};

/** 87 (225.06-229.32): Top-down blueprint diagram — normal angled bridge vs straight infinite line. */
export const Shot87: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s87)) return null;
  const t = v - S.s87[0];
  const p = ease(t, 16, 48);
  return (
    <Cam t={t} dur={durOf(S.s87)} from={[960, 540, 1.0]} to={[1020, 540, 1.08]} drift={0} f={v}>
      <Stage>
        <JetBridgeBlueprint straightProgress={p} />
      </Stage>
    </Cam>
  );
};

/** 88 (229.32-234.18): Jet bridge POV, slow zoom — ribbed accordion tunnel stretching dead straight. */
export const Shot88: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s88)) return null;
  const t = v - S.s88[0];
  return (
    <Cam t={t} dur={durOf(S.s88)} from={[960, 540, 1.0]} to={[960, 540, 1.24]} f={v}>
      <Stage>
        <InfiniteJetBridge f={v} signsCount={1} />
      </Stage>
    </Cam>
  );
};

/** 89 (234.18-236.94): Tunnel POV, rhythmic push — first glowing cyan GATE B-12 sign overhead. */
export const Shot89: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s89)) return null;
  const t = v - S.s89[0];
  return (
    <Cam t={t} dur={durOf(S.s89)} from={[960, 500, 1.15]} to={[960, 520, 1.32]} f={v}>
      <Stage>
        <InfiniteJetBridge f={v} signsCount={2} />
      </Stage>
    </Cam>
  );
};

/** 90 (236.94-239.48): Tunnel POV, faster push — second and third GATE B-12 signs in perspective. */
export const Shot90: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s90)) return null;
  const t = v - S.s90[0];
  return (
    <Cam t={t} dur={durOf(S.s90)} from={[960, 520, 1.28]} to={[960, 530, 1.5]} f={v}>
      <Stage>
        <InfiniteJetBridge f={v} signsCount={3} />
      </Stage>
    </Cam>
  );
};

/** 91 (239.48-243.14): Tunnel deep crop — signs repeat smaller into thick black mist. */
export const Shot91: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s91)) return null;
  const t = v - S.s91[0];
  return (
    <Cam t={t} dur={durOf(S.s91)} from={[960, 530, 1.45]} to={[960, 540, 1.72]} f={v}>
      <Stage>
        <InfiniteJetBridge f={v} signsCount={5} />
      </Stage>
    </Cam>
  );
};

/** 92 (243.14-246.54): ECU metal threshold — 17C's polished dress shoe steps across silver plate. */
export const Shot92: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s92)) return null;
  const t = v - S.s92[0];
  const step = ease(t, 10, 26);
  return (
    <Cam t={t} dur={durOf(S.s92)} from={[960, 620, 1.05]} to={[960, 580, 1.18]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#080e18" />
        {/* Ribbed silver door threshold plate */}
        <rect x={0} y={660} width={1920} height={160} fill="#7d8fa3" stroke={O} strokeWidth={7} />
        {[0, 1, 2, 3].map((r) => (
          <line key={r} x1={0} y1={695 + r * 30} x2={1920} y2={695 + r * 30} stroke="#506073" strokeWidth={5} />
        ))}
        {/* Dark bridge floor beyond */}
        <rect x={0} y={820} width={1920} height={260} fill="#0b111c" />
        {/* Polished dress shoe stepping over plate */}
        <g transform={`translate(${540 + step * 520} ${480 + Math.sin(step * Math.PI) * -90})`}>
          <rect x={40} y={-220} width={150} height={260} fill="#2b303a" stroke={O} strokeWidth={7} />
          <path d="M 30 30 H 290 Q 340 30 340 85 H 20 Z" fill="#18181b" stroke={O} strokeWidth={7} />
        </g>
      </Stage>
    </Cam>
  );
};

/** 93-96 (246.54-250.70): 4-step rhythmic cuts down the tunnel as 17C dissolves into mist. */
export const Shot93: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s93)) return null;
  const t = v - S.s93[0];
  return (
    <Cam t={t} dur={durOf(S.s93)} from={[960, 540, 1.0]} to={[960, 540, 1.06]} drift={0} f={v}>
      <Stage>
        <InfiniteJetBridge f={v} signsCount={4}>
          <Guy {...SILHOUETTE} f={v} id="s93-17c" x={960} y={830} s={0.78} back walk={on2s(t)} />
        </InfiniteJetBridge>
      </Stage>
    </Cam>
  );
};

export const Shot94: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s94)) return null;
  const t = v - S.s94[0];
  return (
    <Cam t={t} dur={durOf(S.s94)} from={[960, 540, 1.24]} to={[960, 540, 1.32]} drift={0} f={v}>
      <Stage>
        <InfiniteJetBridge f={v} signsCount={4}>
          <g opacity={0.78}>
            <Guy {...SILHOUETTE} f={v} id="s94-17c" x={960} y={760} s={0.58} back walk={on2s(t) + 4} />
          </g>
        </InfiniteJetBridge>
      </Stage>
    </Cam>
  );
};

export const Shot95: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s95)) return null;
  const t = v - S.s95[0];
  return (
    <Cam t={t} dur={durOf(S.s95)} from={[960, 540, 1.48]} to={[960, 540, 1.56]} drift={0} f={v}>
      <Stage>
        <InfiniteJetBridge f={v} signsCount={4}>
          <g opacity={0.45}>
            <Guy {...SILHOUETTE} f={v} id="s95-17c" x={960} y={705} s={0.44} back walk={on2s(t) + 8} />
          </g>
        </InfiniteJetBridge>
      </Stage>
    </Cam>
  );
};

export const Shot96: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s96)) return null;
  const t = v - S.s96[0];
  return (
    <Cam t={t} dur={durOf(S.s96)} from={[960, 540, 1.72]} to={[960, 540, 1.82]} drift={0} f={v}>
      <Stage>
        <InfiniteJetBridge f={v} signsCount={4}>
          <g opacity={0.18}>
            <Guy {...SILHOUETTE} f={v} id="s96-17c" x={960} y={670} s={0.34} back />
          </g>
        </InfiniteJetBridge>
      </Stage>
    </Cam>
  );
};

/** 97 (250.70-252.52): Empty mist, locked frame — silhouette is gone. */
export const Shot97: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s97)) return null;
  const t = v - S.s97[0];
  return (
    <Cam t={t} dur={durOf(S.s97)} from={[960, 540, 1.82]} drift={0} f={v}>
      <Stage>
        <InfiniteJetBridge f={v} signsCount={4} />
      </Stage>
    </Cam>
  );
};

/** 98 (252.52-254.62): Galley curtain, dead still — not a single fabric ripple. */
export const Shot98: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s98)) return null;
  const t = v - S.s98[0];
  return (
    <Cam t={t} dur={durOf(S.s98)} from={[820, 520, 1.45]} drift={0} f={v}>
      <Stage>
        <CabinAisle f={v}>
          <path d="M 730 310 H 950 L 945 735 H 730 Z" fill="#10213b" stroke={O} strokeWidth={5} />
        </CabinAisle>
      </Stage>
    </Cam>
  );
};

/** 99 (254.62-255.36): Black tunnel mouth. */
export const Shot99: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s99)) return null;
  const t = v - S.s99[0];
  return (
    <Cam t={t} dur={durOf(S.s99)} from={[862, 520, 1.85]} drift={0} f={v}>
      <Stage>
        <CabinAisle f={v} />
      </Stage>
    </Cam>
  );
};

/** 100 (255.36-256.02): Low threshold plate — empty silver bridge lip. */
export const Shot100: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s100)) return null;
  const t = v - S.s100[0];
  return (
    <Cam t={t} dur={durOf(S.s100)} from={[960, 720, 1.15]} drift={0} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#080e18" />
        <rect x={0} y={660} width={1920} height={160} fill="#7d8fa3" stroke={O} strokeWidth={7} />
        <rect x={0} y={820} width={1920} height={260} fill="#0b111c" />
      </Stage>
    </Cam>
  );
};

/** 101 (256.02-259.34): Slow pull-back from front door — galley narrows back into darkness. */
export const Shot101: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s101)) return null;
  const t = v - S.s101[0];
  return (
    <Cam t={t} dur={durOf(S.s101)} from={[862, 520, 1.65]} to={[960, 540, 1.05]} f={v}>
      <Stage>
        <CabinAisle f={v} />
      </Stage>
    </Cam>
  );
};

/** 102 (259.34-263.64): Low galley linoleum floor — smartphone skids backward and spins to a stop. */
export const Shot102: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s102)) return null;
  const t = v - S.s102[0];
  const skid = ease(t, 12, 42);
  const py = 120 + skid * 460;
  const rot = -35 + skid * 50;
  return (
    <Cam t={t} dur={durOf(S.s102)} from={[960, 560, 1.0]} to={[960, 580, 1.12]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#141c29" />
        <line x1={0} y1={340} x2={1920} y2={340} stroke="#0c121c" strokeWidth={4} />
        <line x1={0} y1={740} x2={1920} y2={740} stroke="#0c121c" strokeWidth={4} />
        {/* Galley curtain bottom hem */}
        <rect x={280} y={0} width={1360} height={140} fill="#10213b" stroke={O} strokeWidth={6} />
        {/* Sliding phone */}
        <g transform={`translate(960 ${py}) rotate(${rot}) scale(0.38)`}>
          <rect x={-275} y={-420} width={550} height={840} rx={48} fill="#1b2433" stroke={O} strokeWidth={12} />
          <rect x={-245} y={-385} width={490} height={770} rx={34} fill="#0a1220" stroke="#4ade80" strokeWidth={6} />
        </g>
      </Stage>
    </Cam>
  );
};

/** 103 (263.64-265.04): Top-down ECU phone — cracked spiderweb glass glowing coldly. */
export const Shot103: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s103)) return null;
  const t = v - S.s103[0];
  return (
    <Cam t={t} dur={durOf(S.s103)} from={[960, 540, 1.0]} to={[960, 540, 1.12]} drift={0} f={v}>
      <Stage>
        <CrackedSmartphoneUI f={v} />
      </Stage>
    </Cam>
  );
};

/** 104 (265.04-267.48): Tight UI phone screen — airline app open beneath glass fractures. */
export const Shot104: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s104)) return null;
  const t = v - S.s104[0];
  return (
    <Cam t={t} dur={durOf(S.s104)} from={[960, 440, 1.35]} to={[960, 480, 1.48]} drift={0} f={v}>
      <Stage>
        <CrackedSmartphoneUI f={v} />
      </Stage>
    </Cam>
  );
};

/** 105 (267.48-270.96): ECU app status banner — bright green FLIGHT IN PROGRESS pulses. */
export const Shot105: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s105)) return null;
  const t = v - S.s105[0];
  return (
    <Cam t={t} dur={durOf(S.s105)} from={[960, 565, 1.95]} to={[960, 565, 2.08]} drift={0} f={v}>
      <Stage>
        <CrackedSmartphoneUI f={v} pulseBanner />
      </Stage>
    </Cam>
  );
};

/** 106 (270.96-273.24): Seatback screen, Seat 18A — cut back to monitor. */
export const Shot106: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s106)) return null;
  const t = v - S.s106[0];
  return (
    <Cam t={t} dur={durOf(S.s106)} from={[960, 540, 1.0]} to={[1040, 540, 1.14]} drift={0} f={v}>
      <Stage>
        <CabinSeatMapUI activeDots={5} f={v} />
      </Stage>
    </Cam>
  );
};

/** 107 (273.24-277.12): ECU 5-dot seat map — white dot 17C blinks once and extinguishes; counter ticks 5 -> 4. */
export const Shot107: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s107)) return null;
  const t = v - S.s107[0];
  const drop = t >= 34 ? 4 : 5;
  return (
    <Cam t={t} dur={durOf(S.s107)} from={[1200, 480, 1.38]} to={[1220, 460, 1.48]} drift={0} f={v}>
      <Stage>
        <CabinSeatMapUI activeDots={drop} f={v} />
      </Stage>
    </Cam>
  );
};

/** 108 (277.12-278.22): Black transition (1.10s). */
export const Shot108: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s108)) return null;
  return (
    <Stage>
      <rect width={1920} height={1080} fill="#000" />
    </Stage>
  );
};
