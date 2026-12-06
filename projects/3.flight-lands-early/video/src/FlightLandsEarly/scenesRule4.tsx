import React from "react";
import { BeverageCart, CabinAisle, CockpitDoor } from "./cabinSets";
import { ATTENDANT, COUPLE_19D_A, COUPLE_19D_B, PROTAGONIST, SILHOUETTE } from "./cast";
import { Guy } from "./guy";
import { Cam, ease, O, on2s, pop, rnd, sans, Stage } from "./kit";
import { CabinSeatMapUI } from "./rule1Sets";
import { OverheadCallButton, PAStatusBox, WarmFantasyGate, WarmFantasyStairs, WaveformView } from "./rule4Sets";
import { S } from "./timing";

type ShotProps = { v: number };
const win = (v: number, r: readonly [number, number]) => v >= r[0] && v < r[1];
const durOf = (r: readonly [number, number]) => r[1] - r[0];

/** 145 (369.86-370.94): Black marker card — Seat marker 4 pulses bright cyan beside RULE 4. */
export const Shot145: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s145)) return null;
  const t = v - S.s145[0];
  const pulse = 1 + Math.sin(t * 0.5) * 0.06;
  return (
    <Cam t={t} dur={durOf(S.s145)} from={[960, 540, 1.0]} drift={0} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#000" />
        <g transform={`translate(760 540) scale(${pulse})`}>
          <rect x={-90} y={-115} width={180} height={230} rx={18} fill="#0e2942" stroke="#38bdf8" strokeWidth={7} />
          <rect x={-32} y={-80} width={64} height={26} rx={4} fill="none" stroke="#38bdf8" strokeWidth={3.5} />
          <text x={0} y={60} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={96} fill="#e0f2fe">
            4
          </text>
        </g>
        <text x={930} y={562} fontFamily={sans} fontWeight={800} fontSize={72} fill="#f6f3ec" letterSpacing="0.06em">
          RULE 4
        </text>
      </Stage>
    </Cam>
  );
};

/** 146 (370.94-373.64): ECU ceiling PA grille — faint static noise lines jitter across holes. */
export const Shot146: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s146)) return null;
  const t = v - S.s146[0];
  return (
    <Cam t={t} dur={durOf(S.s146)} from={[960, 540, 1.0]} to={[960, 540, 1.12]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#111d30" />
        <rect x={440} y={200} width={1040} height={680} rx={36} fill="#1d2f4a" stroke={O} strokeWidth={8} />
        <circle cx={960} cy={540} r={240} fill="#0e1826" stroke={O} strokeWidth={6} />
        {[-150, -90, -30, 30, 90, 150].map((dy, i) => (
          <line key={i} x1={770} y1={540 + dy} x2={1150} y2={540 + dy} stroke="#2a3e5c" strokeWidth={12} strokeLinecap="round" />
        ))}
        {/* Faint static jitter */}
        {[-80, 0, 80].map((dy, i) => (
          <line
            key={i}
            x1={790 + (rnd(`st-${i}-${Math.floor(v)}`) - 0.5) * 40}
            y1={540 + dy}
            x2={1130 + (rnd(`st2-${i}-${Math.floor(v)}`) - 0.5) * 40}
            y2={540 + dy}
            stroke="#7dd3fc"
            strokeWidth={3}
            opacity={0.45}
          />
        ))}
      </Stage>
    </Cam>
  );
};

/** 147 (373.64-375.96): ECU overhead call button with crisp white chalk slash. */
export const Shot147: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s147)) return null;
  const t = v - S.s147[0];
  return (
    <Cam t={t} dur={durOf(S.s147)} from={[960, 540, 1.0]} to={[960, 540, 1.1]} f={v}>
      <Stage>
        <OverheadCallButton f={v} slash={ease(t, 12, 16)} />
      </Stage>
    </Cam>
  );
};

/** 148 (375.96-378.38): Wide locked cabin, cold blue — blue breath mist hangs in chilly cabin air. */
export const Shot148: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s148)) return null;
  const t = v - S.s148[0];
  return (
    <Cam t={t} dur={durOf(S.s148)} from={[960, 540, 1.0]} drift={0} f={v}>
      <Stage>
        <CabinAisle f={v}>
          <BeverageCart x={960} y={730} scale={0.78} />
          <Guy {...PROTAGONIST} f={v} id="s148-18a" x={580} y={880} s={0.72} seated />
          <Guy {...COUPLE_19D_A} f={v} id="s148-19a" x={1230} y={960} s={0.78} seated />
          <Guy {...COUPLE_19D_B} f={v} id="s148-19b" x={1410} y={960} s={0.78} seated />
          <ellipse cx={600} cy={720} rx={85} ry={34} fill="#93c5fd" opacity={0.22} />
          <ellipse cx={1310} cy={790} rx={110} ry={38} fill="#93c5fd" opacity={0.22} />
        </CabinAisle>
      </Stage>
    </Cam>
  );
};

/** 149 (378.38-381.60): Close, Seat 18A — tired eyes half-closing against headrest. */
export const Shot149: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s149)) return null;
  const t = v - S.s149[0];
  return (
    <Cam t={t} dur={durOf(S.s149)} from={[960, 480, 1.35]} to={[960, 490, 1.44]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#0e1828" />
        <Guy {...PROTAGONIST} f={v} id="s149-pax" x={960} y={1020} s={1.9} seated eyes={t > 35 ? "closed" : "dot"} brows="worried" mouth="flat" />
      </Stage>
    </Cam>
  );
};

/** 150 (381.60-383.32): Macro ceiling speaker — sharp electrical crackle + static burst. */
export const Shot150: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s150)) return null;
  const t = v - S.s150[0];
  return (
    <Cam t={t} dur={durOf(S.s150)} from={[960, 540, 1.25]} to={[960, 540, 1.36]} shake={6} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#111d30" />
        <rect x={440} y={200} width={1040} height={680} rx={36} fill="#1d2f4a" stroke={O} strokeWidth={8} />
        <circle cx={960} cy={540} r={240} fill="#0e1826" stroke={O} strokeWidth={6} />
        {[0, 1, 2, 3, 4].map((i) => (
          <line
            key={i}
            x1={760}
            y1={420 + i * 60}
            x2={1160}
            y2={420 + i * 60 + (rnd(`sp-${i}-${Math.floor(v)}`) - 0.5) * 45}
            stroke="#f8fafc"
            strokeWidth={6}
            opacity={0.75}
          />
        ))}
      </Stage>
    </Cam>
  );
};

/** 151 (383.32-384.84): Waveform on black — jagged static snaps into smooth steady curve. */
export const Shot151: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s151)) return null;
  const t = v - S.s151[0];
  return (
    <Cam t={t} dur={durOf(S.s151)} from={[960, 540, 1.0]} drift={0} f={v}>
      <Stage>
        <WaveformView f={v} mode={t < 18 ? "static" : "smoothWhite"} />
      </Stage>
    </Cam>
  );
};

/** 152 (384.84-387.08): Same waveform, shifting warm golden-amber. */
export const Shot152: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s152)) return null;
  const t = v - S.s152[0];
  return (
    <Cam t={t} dur={durOf(S.s152)} from={[960, 540, 1.0]} to={[960, 540, 1.08]} drift={0} f={v}>
      <Stage>
        <WaveformView f={v} mode="amber" />
      </Stage>
    </Cam>
  );
};

/** 153 (387.08-390.28): Medium, Seat 18A (amber wash) — protagonist's shoulders relax. */
export const Shot153: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s153)) return null;
  const t = v - S.s153[0];
  return (
    <Cam t={t} dur={durOf(S.s153)} from={[960, 540, 1.08]} to={[960, 520, 1.15]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#1f1a14" />
        <rect x={460} y={140} width={1000} height={940} rx={50} fill="#362c20" stroke={O} strokeWidth={7} />
        <Guy {...PROTAGONIST} f={v} id="s153-pax" x={960} y={930} s={1.45} seated eyes="dot" brows="flat" mouth="smile" />
      </Stage>
    </Cam>
  );
};

/** 154 (390.28-393.50): J-cut, speaker + warm cabin — amber glow + clean waveform behind panel. */
export const Shot154: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s154)) return null;
  const t = v - S.s154[0];
  return (
    <Cam t={t} dur={durOf(S.s154)} from={[960, 540, 1.0]} to={[960, 540, 1.1]} f={v}>
      <Stage>
        <WaveformView f={v} mode="amber" />
        <rect x={440} y={200} width={1040} height={680} rx={36} fill="rgba(42,32,22,0.55)" stroke={O} strokeWidth={8} />
      </Stage>
    </Cam>
  );
};

/** 155 (393.50-395.24): Warm fantasy insert #1 — sunlit airport tarmac & rolling boarding stairs. */
export const Shot155: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s155)) return null;
  const t = v - S.s155[0];
  return (
    <Cam t={t} dur={durOf(S.s155)} from={[960, 540, 1.0]} to={[960, 520, 1.08]} f={v}>
      <Stage>
        <WarmFantasyStairs />
      </Stage>
    </Cam>
  );
};

/** 156 (395.24-397.44): Close-up, 18A eyes brightening — amber light reflecting warm. */
export const Shot156: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s156)) return null;
  const t = v - S.s156[0];
  return (
    <Cam t={t} dur={durOf(S.s156)} from={[960, 450, 1.45]} to={[960, 440, 1.56]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#241c14" />
        <Guy {...PROTAGONIST} f={v} id="s156-pax" x={960} y={1080} s={2.2} eyes="wide" brows="up" mouth="smile" />
      </Stage>
    </Cam>
  );
};

/** 157 (397.44-399.52): Warm fantasy insert #2 — bright airport gate doorway with waiting travelers. */
export const Shot157: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s157)) return null;
  const t = v - S.s157[0];
  return (
    <Cam t={t} dur={durOf(S.s157)} from={[960, 540, 1.0]} to={[960, 540, 1.1]} f={v}>
      <Stage>
        <WarmFantasyGate />
      </Stage>
    </Cam>
  );
};

/** 158 (399.52-401.58): ECU overhead call button — 2.06s dramatic pause, pulsing warmly. */
export const Shot158: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s158)) return null;
  const t = v - S.s158[0];
  return (
    <Cam t={t} dur={durOf(S.s158)} from={[960, 540, 1.05]} to={[960, 540, 1.18]} f={v}>
      <Stage>
        <OverheadCallButton f={v} pulse />
      </Stage>
    </Cam>
  );
};

/** 159 (401.58-404.74): Close, chest / deep breath — protagonist exhales in relief, hand lifts. */
export const Shot159: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s159)) return null;
  const t = v - S.s159[0];
  return (
    <Cam t={t} dur={durOf(S.s159)} from={[960, 580, 1.15]} to={[960, 540, 1.24]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#241c14" />
        <Guy {...PROTAGONIST} f={v} id="s159-pax" x={960} y={1020} s={1.65} seated armR={115} eyes="dot" mouth="smile" />
      </Stage>
    </Cam>
  );
};

/** 160 (404.74-408.94): Macro thumb & orange icon — thumb hovers 1 inch away. */
export const Shot160: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s160)) return null;
  const t = v - S.s160[0];
  const lift = ease(t, 0, 55) * 180;
  return (
    <Cam t={t} dur={durOf(S.s160)} from={[960, 540, 1.0]} to={[960, 540, 1.14]} f={v}>
      <Stage>
        <OverheadCallButton f={v} pulse />
        {/* Thumb rising toward button */}
        <g transform={`translate(980 ${940 - lift}) rotate(-18)`}>
          <rect x={-48} y={0} width={96} height={360} rx={48} fill={PROTAGONIST.skin} stroke={O} strokeWidth={7} />
        </g>
      </Stage>
    </Cam>
  );
};

/** 161 (408.94-411.54): Hard grab + instant cold drain — attendant clamps wrist! */
export const Shot161: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s161)) return null;
  const t = v - S.s161[0];
  const grabShake = t < 16 ? 16 : 0;
  return (
    <Cam t={t} dur={durOf(S.s161)} from={[960, 540, 1.1]} to={[960, 540, 1.2]} shake={grabShake} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#0e1828" />
        {/* Protagonist forearm */}
        <rect x={890} y={240} width={140} height={840} rx={50} fill={PROTAGONIST.skin} stroke={O} strokeWidth={7} />
        {/* Attendant hand clamping wrist */}
        <rect x={760} y={460} width={380} height={175} rx={44} fill={ATTENDANT.skin} stroke={O} strokeWidth={8} />
      </Stage>
    </Cam>
  );
};

/** 162 (411.54-414.50): OTS pointing down aisle toward cockpit bulkhead. */
export const Shot162: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s162)) return null;
  const t = v - S.s162[0];
  return (
    <Cam t={t} dur={durOf(S.s162)} from={[960, 540, 1.05]} to={[990, 520, 1.24]} f={v}>
      <Stage>
        <CabinAisle f={v}>
          <Guy {...ATTENDANT} f={v} id="s162-fa" x={760} y={890} s={0.95} armL={90} eyes="wide" brows="worried" />
        </CabinAisle>
      </Stage>
    </Cam>
  );
};

/** 163 (414.50-416.40): Medium, cockpit door — reinforced steel cockpit door. */
export const Shot163: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s163)) return null;
  const t = v - S.s163[0];
  return (
    <Cam t={t} dur={durOf(S.s163)} from={[960, 540, 1.0]} to={[960, 520, 1.12]} f={v}>
      <Stage>
        <CockpitDoor />
      </Stage>
    </Cam>
  );
};

/** 164 (416.40-418.28): ECU cockpit keypad — completely dead, zero LEDs. */
export const Shot164: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s164)) return null;
  const t = v - S.s164[0];
  return (
    <Cam t={t} dur={durOf(S.s164)} from={[770, 515, 2.2]} to={[770, 515, 2.35]} drift={0} f={v}>
      <Stage>
        <CockpitDoor />
      </Stage>
    </Cam>
  );
};

/** 165 (418.28-421.96): ECU mechanical deadbolt — heavy brushed-steel bolt locked solid. */
export const Shot165: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s165)) return null;
  const t = v - S.s165[0];
  return (
    <Cam t={t} dur={durOf(S.s165)} from={[1060, 670, 1.85]} to={[1160, 670, 2.05]} drift={0} f={v}>
      <Stage>
        <CockpitDoor />
      </Stage>
    </Cam>
  );
};

/** 166 (421.96-425.70): Pan to forward jumpseat wall — mounted steel box labeled PA STATUS. */
export const Shot166: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s166)) return null;
  const t = v - S.s166[0];
  return (
    <Cam t={t} dur={durOf(S.s166)} from={[880, 540, 1.05]} to={[960, 540, 1.25]} f={v}>
      <Stage>
        <PAStatusBox />
      </Stage>
    </Cam>
  );
};

/** 167 (425.70-428.36): Macro PA indicator LED — glass diode dead black. */
export const Shot167: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s167)) return null;
  const t = v - S.s167[0];
  return (
    <Cam t={t} dur={durOf(S.s167)} from={[960, 585, 1.9]} to={[960, 585, 2.05]} drift={0} f={v}>
      <Stage>
        <PAStatusBox />
      </Stage>
    </Cam>
  );
};

/** 168 (428.36-430.90): Ceiling wiring cutaway — dead silent wires, zero signal pulse. */
export const Shot168: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s168)) return null;
  const t = v - S.s168[0];
  return (
    <Cam t={t} dur={durOf(S.s168)} from={[960, 540, 1.0]} to={[1040, 540, 1.1]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#0c1524" />
        <rect x={160} y={240} width={1600} height={600} rx={24} fill="#142238" stroke={O} strokeWidth={7} />
        {[-120, -40, 40, 120].map((dy, i) => (
          <line key={i} x1={220} y1={540 + dy} x2={1700} y2={540 + dy} stroke="#2a3a52" strokeWidth={18} strokeLinecap="round" />
        ))}
      </Stage>
    </Cam>
  );
};

/** 169 (430.90-434.18): Low floor tracking — distorted sound ripples creep up cabin floor from front door! */
export const Shot169: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s169)) return null;
  const t = v - S.s169[0];
  const wave = (t % 24) / 24;
  return (
    <Cam t={t} dur={durOf(S.s169)} from={[960, 760, 1.15]} to={[960, 720, 1.28]} f={v}>
      <Stage>
        <CabinAisle f={v}>
          {[0, 1, 2].map((i) => {
            const p = (wave + i * 0.33) % 1;
            return (
              <ellipse
                key={i}
                cx={890}
                cy={740 + p * 300}
                rx={110 + p * 260}
                ry={22 + p * 40}
                fill="none"
                stroke="#f59e0b"
                strokeWidth={7}
                opacity={(1 - p) * 0.55}
              />
            );
          })}
        </CabinAisle>
      </Stage>
    </Cam>
  );
};

/** 170 (434.18-437.60): Close, Row 19 couple — trembling, eyes glistening with tears. */
export const Shot170: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s170)) return null;
  const t = v - S.s170[0];
  return (
    <Cam t={t} dur={durOf(S.s170)} from={[960, 520, 1.1]} to={[960, 500, 1.2]} shake={2.5} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#101c2e" />
        <Guy {...COUPLE_19D_A} f={v} id="s170-19a" x={760} y={980} s={1.5} seated eyes="wide" brows="worried" mouth="frown" />
        <Guy {...COUPLE_19D_B} f={v} id="s170-19b" x={1160} y={960} s={1.55} seated flip eyes="wide" brows="worried" mouth="frown" />
      </Stage>
    </Cam>
  );
};

/** 171 (437.60-441.34): ECU hand slamming orange call button (440.66s). */
export const Shot171: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s171)) return null;
  const t = v - S.s171[0];
  const slam = ease(t, 45, 18) * 280;
  return (
    <Cam t={t} dur={durOf(S.s171)} from={[960, 540, 1.05]} to={[960, 540, 1.18]} shake={t >= 60 ? 14 : 0} f={v}>
      <Stage>
        <OverheadCallButton f={v} pulse />
        <g transform={`translate(960 ${980 - slam})`}>
          <rect x={-70} y={0} width={140} height={380} rx={60} fill={COUPLE_19D_A.skin} stroke={O} strokeWidth={7} />
        </g>
      </Stage>
    </Cam>
  );
};

/** 172 (441.34-443.08): Hard cut, Row 19 overhead — Ding-dong, orange button flashes wildly. */
export const Shot172: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s172)) return null;
  const t = v - S.s172[0];
  return (
    <Cam t={t} dur={durOf(S.s172)} from={[960, 540, 1.25]} to={[960, 540, 1.32]} drift={0} f={v}>
      <Stage>
        <OverheadCallButton f={v} flashFast />
      </Stage>
    </Cam>
  );
};

/** 173 (443.08-445.62): Row 19 ceiling bulbs pop black one after another (TINK-TINK). */
export const Shot173: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s173)) return null;
  const t = v - S.s173[0];
  const bulb1Off = t >= 16;
  const bulb2Off = t >= 34;
  return (
    <Cam t={t} dur={durOf(S.s173)} from={[960, 540, 1.05]} to={[960, 540, 1.14]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#0c1524" />
        <rect x={280} y={240} width={1360} height={600} rx={36} fill="#18273e" stroke={O} strokeWidth={7} />
        <circle cx={680} cy={540} r={120} fill={bulb1Off ? "#090d14" : "#bae6fd"} stroke={O} strokeWidth={7} />
        <circle cx={1240} cy={540} r={120} fill={bulb2Off ? "#090d14" : "#bae6fd"} stroke={O} strokeWidth={7} />
      </Stage>
    </Cam>
  );
};

/** 174 (445.62-450.02): Waveform stretches & darkens — bruised copper-gray pitch drop. */
export const Shot174: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s174)) return null;
  const t = v - S.s174[0];
  return (
    <Cam t={t} dur={durOf(S.s174)} from={[960, 540, 1.0]} to={[960, 540, 1.1]} drift={0} f={v}>
      <Stage>
        <WaveformView f={v} mode="pitchDrop" />
      </Stage>
    </Cam>
  );
};

/** 175 (450.02-451.86): Front galley shadow crop — pure black void inside forward doorway. */
export const Shot175: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s175)) return null;
  const t = v - S.s175[0];
  return (
    <Cam t={t} dur={durOf(S.s175)} from={[862, 540, 1.65]} to={[862, 540, 1.82]} f={v}>
      <Stage>
        <CabinAisle f={v} />
      </Stage>
    </Cam>
  );
};

/** 176 (451.86-453.78): Fast push-in down empty aisle toward black front mouth. */
export const Shot176: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s176)) return null;
  const t = v - S.s176[0];
  return (
    <Cam t={t} dur={durOf(S.s176)} from={[960, 540, 1.05]} to={[862, 520, 1.55]} f={v}>
      <Stage>
        <CabinAisle f={v} />
      </Stage>
    </Cam>
  );
};

/** 177 (453.78-455.38): ECU dual buckles — two silver latches click open at once (CLACK-CLACK). */
export const Shot177: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s177)) return null;
  const t = v - S.s177[0];
  const gap = t >= 12 ? 70 : 0;
  return (
    <Cam t={t} dur={durOf(S.s177)} from={[960, 540, 1.0]} to={[960, 540, 1.1]} shake={t >= 12 && t < 22 ? 10 : 0} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#121e30" />
        {[340, 700].map((yy, i) => (
          <g key={i}>
            <rect x={0} y={yy - 55} width={760 - gap} height={110} fill="#0b111c" stroke={O} strokeWidth={6} />
            <rect x={1160 + gap} y={yy - 55} width={760 - gap} height={110} fill="#0b111c" stroke={O} strokeWidth={6} />
            <rect x={720 - gap} y={yy - 75} width={250} height={150} rx={12} fill="#8b9db0" stroke={O} strokeWidth={7} />
            <rect x={970 + gap} y={yy - 75} width={220} height={150} rx={12} fill="#a8b8c9" stroke={O} strokeWidth={7} />
          </g>
        ))}
      </Stage>
    </Cam>
  );
};

/** 178 (455.38-457.66): Wide aisle, silhouettes sprint through swaying galley curtain into mist. */
export const Shot178: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s178)) return null;
  const t = v - S.s178[0];
  const p = ease(t, 0, durOf(S.s178));
  return (
    <Cam t={t} dur={durOf(S.s178)} from={[960, 540, 1.0]} to={[880, 520, 1.24]} f={v}>
      <Stage>
        <CabinAisle f={v}>
          <Guy {...SILHOUETTE} f={v} id="s178-a" x={920 - p * 60} y={880 - p * 180} s={0.85 - p * 0.35} back walk={on2s(t) * 1.6} />
          <Guy {...SILHOUETTE} f={v} id="s178-b" x={1020 - p * 120} y={910 - p * 200} s={0.88 - p * 0.38} back walk={on2s(t) * 1.6 + 4} />
        </CabinAisle>
      </Stage>
    </Cam>
  );
};

/** 179 (457.66-459.68): Seatback map UI (3 -> 1) — one lone white dot (18A) remains blinking. */
export const Shot179: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s179)) return null;
  const t = v - S.s179[0];
  const drop = t >= 20 ? 1 : 3;
  return (
    <Cam t={t} dur={durOf(S.s179)} from={[1200, 540, 1.38]} to={[1200, 540, 1.48]} drift={0} f={v}>
      <Stage>
        <CabinSeatMapUI activeDots={drop} f={v} />
      </Stage>
    </Cam>
  );
};

/** 180 (459.68-461.22): Black transition (1.54s). */
export const Shot180: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s180)) return null;
  return (
    <Stage>
      <rect width={1920} height={1080} fill="#000" />
    </Stage>
  );
};
