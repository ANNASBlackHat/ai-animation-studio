import React from "react";
import { interpolate } from "remotion";
import { CabinAisle, NightPlaneExterior, OvalWindow } from "./cabinSets";
import { PROTAGONIST } from "./cast";
import { Guy } from "./guy";
import { Cam, clamp, ease, O, on2s, pop, sans, Stage } from "./kit";
import { SafetyCardFront } from "./rule1Sets";
import { EmergencyFloorStrip, LatchPinMacro, OverwingHatchHandle, TarmacRampFigure, WingTarmacExterior } from "./rule5Sets";
import { S } from "./timing";

type ShotProps = { v: number };
const win = (v: number, r: readonly [number, number]) => v >= r[0] && v < r[1];
const durOf = (r: readonly [number, number]) => r[1] - r[0];

/** 181 (461.22-462.26): Black marker card — Seat marker 5 illuminates cyan beside RULE 5. */
export const Shot181: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s181)) return null;
  const t = v - S.s181[0];
  const sc = 0.92 + pop(t, 0, 8) * 0.08;
  return (
    <Cam t={t} dur={durOf(S.s181)} from={[960, 540, 1.0]} drift={0} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#000" />
        <g transform={`translate(760 540) scale(${sc})`}>
          <rect x={-90} y={-115} width={180} height={230} rx={18} fill="#0e2942" stroke="#38bdf8" strokeWidth={6} />
          <rect x={-32} y={-80} width={64} height={26} rx={4} fill="none" stroke="#38bdf8" strokeWidth={3.5} />
          <text x={0} y={60} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={96} fill="#e0f2fe">
            5
          </text>
        </g>
        <text x={930} y={562} fontFamily={sans} fontWeight={800} fontSize={72} fill="#f6f3ec" letterSpacing="0.06em">
          RULE 5
        </text>
      </Stage>
    </Cam>
  );
};

/** 182 (462.26-466.12): Wide cabin, blue ceiling lights flickering as green floor arrows glow. */
export const Shot182: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s182)) return null;
  const t = v - S.s182[0];
  const flick = Math.floor(t / 4) % 3 === 0 ? 0.35 : 0.95;
  return (
    <Cam t={t} dur={durOf(S.s182)} from={[960, 540, 1.0]} to={[960, 560, 1.08]} f={v}>
      <Stage>
        <g opacity={flick}>
          <CabinAisle f={v} />
        </g>
        <EmergencyFloorStrip f={v} />
      </Stage>
    </Cam>
  );
};

/** 183 (466.12-468.18): ECU overwing handle + white chalk slash. */
export const Shot183: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s183)) return null;
  const t = v - S.s183[0];
  return (
    <Cam t={t} dur={durOf(S.s183)} from={[960, 500, 1.08]} to={[960, 490, 1.18]} f={v}>
      <Stage>
        <OverwingHatchHandle slash={ease(t, 12, 16)} />
      </Stage>
    </Cam>
  );
};

/** 184 (468.18-471.64): Safety Card callback (Doc Mode flash) showing green arrows toward wing hatch. */
export const Shot184: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s184)) return null;
  const t = v - S.s184[0];
  return (
    <Cam t={t} dur={durOf(S.s184)} from={[960, 540, 1.0]} to={[960, 540, 1.08]} drift={0} f={v}>
      <Stage>
        <SafetyCardFront />
        {/* Green safety arrows overlay */}
        <path d="M 650 690 H 1270" fill="none" stroke="#22c55e" strokeWidth={14} strokeDasharray="24 16" />
        <path d="M 1220 655 L 1280 690 L 1220 725" fill="none" stroke="#22c55e" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
      </Stage>
    </Cam>
  );
};

/** 185 (471.64-473.86): Low floor carpet POV — emerald green LED path arrows pulsing. */
export const Shot185: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s185)) return null;
  const t = v - S.s185[0];
  return (
    <Cam t={t} dur={durOf(S.s185)} from={[960, 820, 1.25]} to={[960, 760, 1.4]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#050910" />
        <EmergencyFloorStrip f={v} />
      </Stage>
    </Cam>
  );
};

/** 186 (473.86-476.04): Hard cut, Seat 18A — protagonist stares straight ahead, jaw locked. */
export const Shot186: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s186)) return null;
  const t = v - S.s186[0];
  return (
    <Cam t={t} dur={durOf(S.s186)} from={[960, 500, 1.25]} drift={0} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#0a121f" />
        <Guy {...PROTAGONIST} f={v} id="s186-pax" x={960} y={1020} s={1.8} seated eyes="wide" brows="down" mouth="flat" />
      </Stage>
    </Cam>
  );
};

/** 187 (476.04-477.88): ECU watch / phone lock — 4:50 AM. */
export const Shot187: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s187)) return null;
  const t = v - S.s187[0];
  return (
    <Cam t={t} dur={durOf(S.s187)} from={[960, 540, 1.0]} to={[960, 540, 1.08]} drift={0} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#060b12" />
        <rect x={680} y={150} width={560} height={780} rx={52} fill="#182232" stroke={O} strokeWidth={8} />
        <rect x={710} y={185} width={500} height={710} rx={36} fill="#060d18" stroke="#2d4363" strokeWidth={4} />
        <text x={960} y={450} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={112} fill="#7dd3fc">
          4:50
        </text>
        <text x={960} y={530} textAnchor="middle" fontFamily={sans} fontWeight={700} fontSize={44} fill="#38bdf8" letterSpacing="0.14em">
          AM
        </text>
      </Stage>
    </Cam>
  );
};

/** 188 (477.88-482.42): Wide cabin, power-down — blue ceiling lights dim smoothly to total black. */
export const Shot188: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s188)) return null;
  const t = v - S.s188[0];
  const dim = Math.max(0.05, 1 - ease(t, 12, 65));
  return (
    <Cam t={t} dur={durOf(S.s188)} from={[960, 540, 1.0]} to={[960, 540, 1.06]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#000" />
        <g opacity={dim}>
          <CabinAisle f={v} />
        </g>
      </Stage>
    </Cam>
  );
};

/** 189 (482.42-486.76): Low floor, blackout + green — emergency strip pulses alive in pure black cabin. */
export const Shot189: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s189)) return null;
  const t = v - S.s189[0];
  return (
    <Cam t={t} dur={durOf(S.s189)} from={[960, 740, 1.1]} to={[960, 680, 1.24]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#020508" />
        <g opacity={0.18}>
          <CabinAisle f={v} />
        </g>
        <EmergencyFloorStrip f={v} />
      </Stage>
    </Cam>
  );
};

/** 190 (486.76-490.94): Tilt up to Seat 18A shoulder — green floor arrows point directly at overwing hatch. */
export const Shot190: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s190)) return null;
  const t = v - S.s190[0];
  return (
    <Cam t={t} dur={durOf(S.s190)} from={[960, 720, 1.08]} to={[960, 440, 1.2]} f={v}>
      <Stage>
        <OverwingHatchHandle />
        <g transform="translate(0 -120)">
          <EmergencyFloorStrip f={v} />
        </g>
      </Stage>
    </Cam>
  );
};

/** 191 (490.94-493.64): Oval window POV, wing view into swirling gray tarmac mist. */
export const Shot191: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s191)) return null;
  const t = v - S.s191[0];
  return (
    <Cam t={t} dur={durOf(S.s191)} from={[960, 510, 1.12]} to={[960, 510, 1.22]} f={v}>
      <Stage>
        <OvalWindow f={v} exterior={<WingTarmacExterior f={v} />} />
      </Stage>
    </Cam>
  );
};

/** 192 (493.64-496.66): Wing wide, slow push-in — dark silhouette steps out of mist beside wing. */
export const Shot192: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s192)) return null;
  const t = v - S.s192[0];
  const emerge = ease(t, 0, durOf(S.s192));
  return (
    <Cam t={t} dur={durOf(S.s192)} from={[960, 540, 1.0]} to={[960, 520, 1.14]} f={v}>
      <Stage>
        <WingTarmacExterior f={v}>
          <g opacity={0.25 + emerge * 0.75}>
            <TarmacRampFigure x={1220 - emerge * 80} y={820} scale={0.78} />
          </g>
        </WingTarmacExterior>
      </Stage>
    </Cam>
  );
};

/** 193 (496.66-500.86): Medium exterior, silhouette — dark navy ramp coveralls with faded reflective stripes. */
export const Shot193: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s193)) return null;
  const t = v - S.s193[0];
  return (
    <Cam t={t} dur={durOf(S.s193)} from={[1060, 520, 1.28]} to={[1060, 480, 1.38]} f={v}>
      <Stage>
        <WingTarmacExterior f={v}>
          <TarmacRampFigure x={1060} y={850} scale={0.95} />
        </WingTarmacExterior>
      </Stage>
    </Cam>
  );
};

/** 194 (500.86-503.88): ECU hands & batons — two matte-black signal batons, completely dead and unlit. */
export const Shot194: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s194)) return null;
  const t = v - S.s194[0];
  return (
    <Cam t={t} dur={durOf(S.s194)} from={[960, 540, 1.0]} to={[960, 540, 1.12]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#09101c" />
        {[-1, 1].map((side) => (
          <g key={side} transform={`translate(${960 + side * 260} 540) rotate(${side * 12})`}>
            <rect x={-35} y={-280} width={70} height={360} rx={14} fill="#06090f" stroke={O} strokeWidth={7} />
            <rect x={-22} y={-260} width={44} height={200} rx={8} fill="#141a24" />
            <rect x={-65} y={60} width={130} height={140} rx={36} fill="#111c2e" stroke={O} strokeWidth={7} />
          </g>
        ))}
      </Stage>
    </Cam>
  );
};

/** 195 (503.88-505.76): Wing wide, medium — both arms lift steadily outward at 12fps. */
export const Shot195: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s195)) return null;
  const t = v - S.s195[0];
  const lift = interpolate(on2s(t), [0, 48], [25, 115], clamp);
  return (
    <Cam t={t} dur={durOf(S.s195)} from={[1040, 500, 1.1]} to={[1040, 480, 1.18]} f={v}>
      <Stage>
        <WingTarmacExterior f={v}>
          <TarmacRampFigure x={1040} y={840} scale={0.95} armAngle={lift} />
        </WingTarmacExterior>
      </Stage>
    </Cam>
  );
};

/** 196 (505.76-509.00): OTS oval window — batons motion smoothly toward red emergency hatch. */
export const Shot196: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s196)) return null;
  const t = v - S.s196[0];
  const wave = 110 + Math.sin(on2s(t) * 0.3) * 20;
  return (
    <Cam t={t} dur={durOf(S.s196)} from={[960, 510, 1.05]} to={[960, 510, 1.16]} f={v}>
      <Stage>
        <OvalWindow
          f={v}
          exterior={
            <WingTarmacExterior f={v}>
              <TarmacRampFigure x={960} y={880} scale={0.85} armAngle={wave} />
            </WingTarmacExterior>
          }
        />
      </Stage>
    </Cam>
  );
};

/** 197 (509.00-513.68): Wide wing + fog parting around upper torso; camera tilts slightly up. */
export const Shot197: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s197)) return null;
  const t = v - S.s197[0];
  const part = ease(t, 12, 60) * 260;
  return (
    <Cam t={t} dur={durOf(S.s197)} from={[960, 580, 1.05]} to={[960, 420, 1.12]} f={v}>
      <Stage>
        <WingTarmacExterior f={v}>
          <TarmacRampFigure x={960} y={960} scale={1.35} armAngle={115} />
          <ellipse cx={620 - part} cy={420} rx={360} ry={160} fill="#33445c" opacity={0.45} />
          <ellipse cx={1300 + part} cy={420} rx={360} ry={160} fill="#33445c" opacity={0.45} />
        </WingTarmacExterior>
      </Stage>
    </Cam>
  );
};

/** 198 (513.68-516.24): Low exterior wide, scale reveal — shoulders & hood tower ABOVE upturned wingtip. */
export const Shot198: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s198)) return null;
  const t = v - S.s198[0];
  return (
    <Cam t={t} dur={durOf(S.s198)} from={[960, 520, 1.0]} to={[960, 460, 1.06]} f={v}>
      <Stage>
        <WingTarmacExterior f={v}>
          <TarmacRampFigure x={1180} y={1060} scale={1.55} armAngle={110} armLen={260} />
        </WingTarmacExterior>
      </Stage>
    </Cam>
  );
};

/** 199 (516.24-520.28): Medium, stretching arms — arms elongate impossibly far, sweeping batons across fog. */
export const Shot199: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s199)) return null;
  const t = v - S.s199[0];
  const len = 240 + ease(t, 0, durOf(S.s199)) * 220;
  return (
    <Cam t={t} dur={durOf(S.s199)} from={[960, 480, 1.05]} to={[960, 480, 1.14]} f={v}>
      <Stage>
        <WingTarmacExterior f={v}>
          <TarmacRampFigure x={960} y={1020} scale={1.2} armAngle={95} armLen={len} bonelessBend={35} />
        </WingTarmacExterior>
      </Stage>
    </Cam>
  );
};

/** 200 (520.28-523.98): ECU bending elbow — sleeve curves into a boneless S-bend. */
export const Shot200: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s200)) return null;
  const t = v - S.s200[0];
  const bend = Math.sin(on2s(t) * 0.25) * 65 + 45;
  return (
    <Cam t={t} dur={durOf(S.s200)} from={[1240, 460, 1.55]} to={[1280, 460, 1.65]} f={v}>
      <Stage>
        <WingTarmacExterior f={v}>
          <TarmacRampFigure x={960} y={1020} scale={1.25} armAngle={90} armLen={420} bonelessBend={bend} />
        </WingTarmacExterior>
      </Stage>
    </Cam>
  );
};

/** 201 (523.98-526.60): Low wing surface — dead quiet, dark boots/legs fold effortlessly onto silver wing ribs. */
export const Shot201: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s201)) return null;
  const t = v - S.s201[0];
  const fold = ease(t, 6, 48);
  return (
    <Cam t={t} dur={durOf(S.s201)} from={[960, 660, 1.1]} to={[920, 640, 1.2]} f={v}>
      <Stage>
        <WingTarmacExterior f={v}>
          <g transform={`translate(${1150 - fold * 220} ${920 - fold * 140}) rotate(${-fold * 65})`}>
            <TarmacRampFigure x={0} y={0} scale={0.95} armAngle={40} />
          </g>
        </WingTarmacExterior>
      </Stage>
    </Cam>
  );
};

/** 202 (526.60-528.80): Exterior wing crawl — silhouette glides flat across wing surface toward Seat 18A's pane. */
export const Shot202: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s202)) return null;
  const t = v - S.s202[0];
  const crawl = ease(t, 0, durOf(S.s202));
  return (
    <Cam t={t} dur={durOf(S.s202)} from={[760, 640, 1.2]} to={[560, 620, 1.38]} f={v}>
      <Stage>
        <WingTarmacExterior f={v}>
          <g transform={`translate(${940 - crawl * 380} ${740 - crawl * 40}) rotate(-82)`}>
            <TarmacRampFigure x={0} y={0} scale={0.9} armAngle={30} />
          </g>
        </WingTarmacExterior>
      </Stage>
    </Cam>
  );
};

/** 203 (528.80-531.72): Interior oval window SMASH — silhouette presses flat against outside glass. */
export const Shot203: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s203)) return null;
  const t = v - S.s203[0];
  const thudShake = t >= 4 && t < 16 ? 12 : 0;
  return (
    <Cam t={t} dur={durOf(S.s203)} from={[960, 510, 1.05]} to={[960, 510, 1.2]} shake={thudShake} f={v}>
      <Stage>
        <OvalWindow
          f={v}
          exterior={
            <g>
              <rect width={1920} height={1080} fill="#04070d" />
              <ellipse cx={960} cy={510} rx={220} ry={290} fill="#0b121e" stroke={O} strokeWidth={7} />
              <ellipse cx={960} cy={490} rx={120} ry={150} fill="#020306" />
            </g>
          }
        />
      </Stage>
    </Cam>
  );
};

/** 204 (531.72-533.70): ECU window hood void — pure black hood opening inches from nose, zero face. */
export const Shot204: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s204)) return null;
  const t = v - S.s204[0];
  return (
    <Cam t={t} dur={durOf(S.s204)} from={[960, 500, 1.65]} to={[960, 500, 1.82]} drift={0} f={v}>
      <Stage>
        <OvalWindow
          f={v}
          exterior={
            <g>
              <rect width={1920} height={1080} fill="#03050a" />
              <ellipse cx={960} cy={500} rx={155} ry={195} fill="#000" stroke="#111c2e" strokeWidth={18} />
            </g>
          }
        />
      </Stage>
    </Cam>
  );
};

/** 205 (533.70-536.26): ECU glass reflection — faint pale reflection of protagonist's wide eyes over hood void. */
export const Shot205: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s205)) return null;
  const t = v - S.s205[0];
  return (
    <Cam t={t} dur={durOf(S.s205)} from={[960, 500, 1.78]} drift={0} f={v}>
      <Stage>
        <OvalWindow
          f={v}
          reflectionOpacity={0.35}
          exterior={
            <g>
              <rect width={1920} height={1080} fill="#020408" />
              <ellipse cx={960} cy={500} rx={155} ry={195} fill="#000" />
            </g>
          }
        />
      </Stage>
    </Cam>
  );
};

/** 206 (536.26-539.78): ECU red manual handle + MAX SHAKE — hatch handle RATTLES VIOLENTLY. */
export const Shot206: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s206)) return null;
  const t = v - S.s206[0];
  const rattle = Math.sin(v * 2.2) * 8;
  return (
    <Cam t={t} dur={durOf(S.s206)} from={[960, 480, 1.25]} to={[960, 480, 1.38]} shake={26} f={v}>
      <Stage>
        <OverwingHatchHandle rattle={rattle} />
      </Stage>
    </Cam>
  );
};

/** 207 (539.78-541.70): Macro internal latch pin straining upward against frame slot, holding fast. */
export const Shot207: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s207)) return null;
  const t = v - S.s207[0];
  const strain = 0.5 + Math.sin(v * 1.4) * 0.45;
  return (
    <Cam t={t} dur={durOf(S.s207)} from={[960, 440, 1.2]} to={[960, 420, 1.3]} shake={12} f={v}>
      <Stage>
        <LatchPinMacro strain={strain} />
      </Stage>
    </Cam>
  );
};

/** 208 (541.70-545.58): ECU red release strap — hanging nylon PULL strap sways slightly, untouched. */
export const Shot208: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s208)) return null;
  const t = v - S.s208[0];
  const sway = Math.sin(v * 0.4) * 5;
  return (
    <Cam t={t} dur={durOf(S.s208)} from={[960, 620, 1.25]} to={[960, 640, 1.36]} f={v}>
      <Stage>
        <OverwingHatchHandle rattle={sway} showStrap />
      </Stage>
    </Cam>
  );
};

/** 209 (545.58-548.76): Tight low shot, armrests — both fists white-knuckled, clamping down on plastic armrests. */
export const Shot209: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s209)) return null;
  const t = v - S.s209[0];
  return (
    <Cam t={t} dur={durOf(S.s209)} from={[960, 650, 1.15]} to={[960, 620, 1.25]} shake={5} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#0a121f" />
        <rect x={540} y={140} width={840} height={940} rx={60} fill="#182942" stroke={O} strokeWidth={7} />
        <Guy {...PROTAGONIST} f={v} id="s209-pax" x={960} y={880} s={1.55} seated armL={-25} armR={-25} eyes="closed" />
        <rect x={580} y={710} width={220} height={58} rx={18} fill="#253b5c" stroke={O} strokeWidth={6} />
        <rect x={1120} y={710} width={220} height={58} rx={18} fill="#253b5c" stroke={O} strokeWidth={6} />
      </Stage>
    </Cam>
  );
};

/** 210 (548.76-550.24): Tight profile, 18A — chin tucked hard against chest, eyes screwed shut. */
export const Shot210: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s210)) return null;
  const t = v - S.s210[0];
  return (
    <Cam t={t} dur={durOf(S.s210)} from={[960, 500, 1.4]} to={[960, 520, 1.5]} shake={4} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#080f1a" />
        <Guy {...PROTAGONIST} f={v} id="s210-pax" x={960} y={1080} s={2.1} seated eyes="closed" brows="down" mouth="frown" />
      </Stage>
    </Cam>
  );
};

/** 211 (550.24-552.66): ECU closed seatbelt buckle — both palms shielding locked silver latch. */
export const Shot211: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s211)) return null;
  const t = v - S.s211[0];
  return (
    <Cam t={t} dur={durOf(S.s211)} from={[960, 540, 1.0]} to={[960, 540, 1.1]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#0c1524" />
        <rect x={0} y={450} width={1920} height={180} fill="#0e1624" stroke={O} strokeWidth={7} />
        <rect x={720} y={390} width={480} height={300} rx={22} fill="#8b9db0" stroke={O} strokeWidth={8} />
        {/* Both palms shielding buckle */}
        <rect x={630} y={350} width={220} height={380} rx={50} fill={PROTAGONIST.skin} stroke={O} strokeWidth={7} />
        <rect x={1070} y={350} width={220} height={380} rx={50} fill={PROTAGONIST.skin} stroke={O} strokeWidth={7} />
      </Stage>
    </Cam>
  );
};

/** 212 (552.66-554.30): Interior cabin wide (green/black) — Ding dong, single cyan sound-ring ripples. */
export const Shot212: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s212)) return null;
  const t = v - S.s212[0];
  const r = ease(t, 0, 32) * 520;
  return (
    <Cam t={t} dur={durOf(S.s212)} from={[960, 540, 1.0]} to={[960, 540, 1.08]} f={v}>
      <Stage>
        <rect width={1920} height={1080} fill="#020508" />
        <g opacity={0.18}>
          <CabinAisle f={v} />
        </g>
        <EmergencyFloorStrip f={v} />
        <circle cx={420} cy={540} r={r} fill="none" stroke="#38bdf8" strokeWidth={10} opacity={1 - r / 540} />
      </Stage>
    </Cam>
  );
};

/** 213 (554.30-556.02): Exterior nose & wing — two offset cyan rings pulse from forward door & wing. */
export const Shot213: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s213)) return null;
  const t = v - S.s213[0];
  const r1 = ease(t, 0, 36) * 420;
  const r2 = ease(t, 10, 36) * 420;
  return (
    <Cam t={t} dur={durOf(S.s213)} from={[960, 540, 1.0]} to={[960, 540, 1.08]} f={v}>
      <Stage>
        <NightPlaneExterior f={v} />
        <circle cx={1420} cy={540} r={r1} fill="none" stroke="#38bdf8" strokeWidth={9} opacity={1 - r1 / 440} />
        <circle cx={920} cy={590} r={r2} fill="none" stroke="#7dd3fc" strokeWidth={9} opacity={1 - r2 / 440} />
      </Stage>
    </Cam>
  );
};

/** 214 (556.02-559.58): Exterior wide plane profile — dozens of overlapping cyan sound rings cascade down hull. */
export const Shot214: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s214)) return null;
  const t = v - S.s214[0];
  return (
    <Cam t={t} dur={durOf(S.s214)} from={[960, 540, 1.0]} to={[960, 540, 1.1]} f={v}>
      <Stage>
        <NightPlaneExterior f={v} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const p = ((t + i * 9) % 42) / 42;
          return (
            <circle
              key={i}
              cx={540 + i * 155}
              cy={545}
              r={p * 320}
              fill="none"
              stroke="#38bdf8"
              strokeWidth={7}
              opacity={(1 - p) * 0.75}
            />
          );
        })}
      </Stage>
    </Cam>
  );
};

/** 215 (559.58-561.74): Tight vibrating window + drone peak right to 561.74s before dawn breaks. */
export const Shot215: React.FC<ShotProps> = ({ v }) => {
  if (!win(v, S.s215)) return null;
  const t = v - S.s215[0];
  return (
    <Cam t={t} dur={durOf(S.s215)} from={[960, 510, 1.15]} to={[960, 510, 1.28]} shake={16} f={v}>
      <Stage>
        <OvalWindow f={v} exterior={<rect width={1920} height={1080} fill="#071220" />} />
      </Stage>
    </Cam>
  );
};
