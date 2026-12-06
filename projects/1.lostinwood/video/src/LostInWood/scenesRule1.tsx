import React from "react";
import { HIKER, SEARCHER } from "./cast";
import { ClenchedFist, DotsGraphic, FlashlightBeam, ForestBackdrop, RangerLogPage, SoundRipple, TrailMap, UprightBoots } from "./forestSets";
import { Guy } from "./guy";
import { Cam, ease, easeIO, hand, lerp, O, on2s, pop, sign, Stage } from "./kit";
import { S } from "./timing";

const SEVEN_XS = [240, 480, 720, 960, 1200, 1440, 1680];

/* ==================== SETUP & THE LIGHTS (83.16 - 118.08s) ==================== */

/** Shot 41 (83.16-85.40s): Black tally card, 1 mark scratches in beside small "RULE 1" */
export const Shot41: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s41;
  if (v < a || v >= b) return null;
  const t = v - a;
  const drawK = ease(t, 8, 14);
  return (
    <Stage bg="#000">
      <g transform="translate(960 540)">
        <text x={0} y={-90} textAnchor="middle" fontFamily={sign} fontSize={28} fontWeight={700} fill="#94a3b8" letterSpacing={4}>
          RULE 1
        </text>
        <line x1={0} y1={-55} x2={0} y2={lerp(-55, 85, drawK)} stroke="#f6f3ec" strokeWidth={10} strokeLinecap="round" />
      </g>
    </Stage>
  );
};

/** Shot 42 (85.40-87.60s): Medium, slow push-in, crouched behind trunk, flickering beams */
export const Shot42: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s42;
  if (v < a || v >= b) return null;
  const t = v - a;
  const flick = 0.16 + 0.14 * Math.abs(Math.sin(v * 0.45));
  return (
    <Cam t={t} dur={b - a} from={[960, 580, 1.05]} to={[960, 560, 1.2]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s42" fogLevel={1.2} darkness={0.38} />
        {SEVEN_XS.map((lx, i) => (
          <FlashlightBeam key={i} x={lx} y={690} angleDeg={90 + Math.sin(v / 18) * 12} len={260} spread={54} opacity={flick} />
        ))}
        {/* Trunk + crouched hiker */}
        <path d="M 800 980 L 814 40 L 882 40 L 896 980 Z" fill="#1c1916" stroke={O} strokeWidth={5} />
        <Guy {...HIKER} id="h42" f={on2s(v)} x={950} y={1020} s={1.08} squash={0.14} eyes="wide" brows="worried" mouth="flat" />
      </Stage>
    </Cam>
  );
};

/** Shot 43 (87.60-89.76s): ECU mouth trembling, inhale */
export const Shot43: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s43;
  if (v < a || v >= b) return null;
  const t = v - a;
  const jx = Math.sin(v * 1.4) * 1.5;
  return (
    <Cam t={t} dur={b - a} from={[960, 495, 1.85]} to={[960, 490, 1.95]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s43" fogLevel={1.2} darkness={0.65} />
        <Guy {...HIKER} id="h43" f={on2s(v)} x={960 + jx} y={1140} s={1.9} eyes="wide" brows="worried" mouth={t > 36 ? "o" : "frown"} />
      </Stage>
    </Cam>
  );
};

/** Shot 44 (89.76-91.16s): Hold ECU mouth open + cold breath puff drifting up */
export const Shot44: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s44;
  if (v < a || v >= b) return null;
  const t = v - a;
  const k = ease(t, 2, b - a - 2);
  return (
    <Cam t={t} dur={1} from={[960, 490, 1.95]} to={[960, 490, 1.95]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s44" fogLevel={1.2} darkness={0.68} />
        <Guy {...HIKER} id="h44" f={on2s(v)} x={960} y={1140} s={1.9} eyes="wide" brows="worried" mouth="open" />
        {/* Cold breath puff (planted for Rule 2) */}
        <g opacity={(1 - k * 0.65) * 0.75} transform={`translate(${960 + k * 36} ${710 - k * 95}) scale(${0.7 + k * 0.8})`}>
          <ellipse cx={0} cy={0} rx={36} ry={22} fill="#dbeafe" />
          <ellipse cx={26} cy={-16} rx={24} ry={16} fill="#e2e8f0" />
        </g>
      </Stage>
    </Cam>
  );
};

/** Shot 45 (91.16-92.70s): Fast push-in, silent scream "HERE. I'M HERE." */
export const Shot45: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s45;
  if (v < a || v >= b) return null;
  const t = v - a;
  return (
    <Cam t={t} dur={b - a} from={[960, 520, 1.25]} to={[960, 500, 1.6]} shake={6} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s45" fogLevel={1.2} darkness={0.72} />
        <Guy {...HIKER} id="h45" f={on2s(v)} x={960} y={1040} s={1.45} eyes="wide" brows="up" mouth="open" />
        <text x={960} y={420} textAnchor="middle" fontFamily={hand} fontSize={92} fill="#f8fafc" opacity={0.92}>
          HERE. I&apos;M HERE.
        </text>
      </Stage>
    </Cam>
  );
};

/** Shot 46 (92.70-94.20s): Insert fist clenched at side, shaking */
export const Shot46: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s46;
  if (v < a || v >= b) return null;
  return (
    <Cam t={v - a} dur={b - a} from={[960, 540, 1.1]} to={[960, 540, 1.18]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s46" fogLevel={1.2} darkness={0.62} />
        <ClenchedFist f={v} x={960} y={650} s={1.35} />
      </Stage>
    </Cam>
  );
};

/** Shot 47 (94.20-95.88s): POV rack focus, branches blur & 7 lights snap sharp */
export const Shot47: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s47;
  if (v < a || v >= b) return null;
  const t = v - a;
  const rack = easeIO(t, 4, b - a - 8);
  const sweep = Math.sin(v / 16) * 14;
  return (
    <Cam t={t} dur={b - a} from={[960, 540, 1.05]} to={[960, 540, 1.12]} f={v}>
      <Stage>
        <g style={{ filter: `blur(${((1 - rack) * 6).toFixed(1)}px)` }}>
          <ForestBackdrop f={v} seed="s47" fogLevel={1.2} darkness={0.25} />
          {SEVEN_XS.map((lx, i) => (
            <FlashlightBeam key={i} x={lx} y={700} angleDeg={90 + sweep} len={290} spread={62} opacity={0.35} />
          ))}
        </g>
        <g style={{ filter: `blur(${(rack * 8).toFixed(1)}px)` }}>
          <path d="M 1220 220 Q 1560 280, 1960 190 L 1960 245 Q 1560 330, 1210 270 Z" fill="#121417" stroke={O} strokeWidth={5} />
        </g>
      </Stage>
    </Cam>
  );
};

/** Shot 48 (95.88-98.84s): Locked wide, numbers 1-7 tick above each light */
export const Shot48: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s48;
  if (v < a || v >= b) return null;
  const t = v - a;
  const sweep = Math.sin(v / 16) * 14;
  return (
    <Cam t={t} dur={1} from={[960, 540, 1.0]} to={[960, 540, 1.0]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s48" fogLevel={1.2} darkness={0.3} />
        {SEVEN_XS.map((lx, i) => {
          const showNum = t >= i * 10;
          return (
            <g key={i}>
              <FlashlightBeam x={lx + sweep * 2.5} y={700} angleDeg={90 + sweep} len={290} spread={62} opacity={0.36} />
              {showNum && (
                <text x={lx + sweep * 2.5} y={645} textAnchor="middle" fontFamily={sign} fontSize={40} fontWeight={700} fill="#fbbf24">
                  {i + 1}
                </text>
              )}
            </g>
          );
        })}
      </Stage>
    </Cam>
  );
};

/** Shot 49 (98.84-100.90s): Wide + thin horizontal line across all 7 (same height) */
export const Shot49: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s49;
  if (v < a || v >= b) return null;
  const t = v - a;
  const lineK = ease(t, 4, 24);
  const sweep = Math.sin(v / 16) * 14;
  return (
    <Cam t={t} dur={b - a} from={[960, 540, 1.0]} to={[960, 540, 1.04]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s49" fogLevel={1.2} darkness={0.32} />
        {SEVEN_XS.map((lx, i) => (
          <FlashlightBeam key={i} x={lx + sweep * 2.5} y={700} angleDeg={90 + sweep} len={290} spread={62} opacity={0.36} />
        ))}
        <line x1={180} y1={700} x2={lerp(180, 1740, lineK)} y2={700} stroke="#fbbf24" strokeWidth={4} strokeDasharray="10 8" />
      </Stage>
    </Cam>
  );
};

/** Shot 50 (100.90-103.00s): Top-down map view, 7 dots sweep in perfect sync */
export const Shot50: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s50;
  if (v < a || v >= b) return null;
  return (
    <Stage>
      <DotsGraphic f={v} mode="sync" />
    </Stage>
  );
};

/** Shot 51 (103.00-105.96s): Wide, faint wire draws through all 7 lights, then fades */
export const Shot51: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s51;
  if (v < a || v >= b) return null;
  const t = v - a;
  const sweep = Math.sin(v / 16) * 14;
  const wireOp = t < 45 ? ease(t, 6, 16) : 1 - ease(t, 45, 25);
  return (
    <Cam t={t} dur={b - a} from={[960, 540, 1.0]} to={[960, 540, 1.04]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s51" fogLevel={1.2} darkness={0.3} />
        {SEVEN_XS.map((lx, i) => (
          <FlashlightBeam key={i} x={lx + sweep * 2.5} y={700} angleDeg={90 + sweep} len={290} spread={62} opacity={0.36} />
        ))}
        <line x1={120} y1={700} x2={1800} y2={700} stroke="#f8fafc" strokeWidth={3} opacity={wireOp * 0.75} />
      </Stage>
    </Cam>
  );
};

/** Shots 52-53 (105.96-110.44s): Split screen — real searchers vs these */
export const Shot52_53: React.FC<{ v: number }> = ({ v }) => {
  const [a] = S.s52;
  const [, b] = S.s53;
  if (v < a || v >= b) return null;
  const argue = v >= S.s53[0];
  return (
    <Stage>
      <DotsGraphic f={v} mode="realVsThese" argue={argue} />
    </Stage>
  );
};

/** Shot 54 (110.44-112.48s): Locked wide hold, sweep continues without cut */
export const Shot54: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s54;
  if (v < a || v >= b) return null;
  const sweep = Math.sin(v / 16) * 14;
  return (
    <Cam t={v - a} dur={1} from={[960, 540, 1.0]} to={[960, 540, 1.0]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s54" fogLevel={1.25} darkness={0.32} />
        {SEVEN_XS.map((lx, i) => (
          <FlashlightBeam key={i} x={lx + sweep * 2.5} y={700} angleDeg={90 + sweep} len={320} spread={70} opacity={0.4} />
        ))}
      </Stage>
    </Cam>
  );
};

/** Shot 55 (112.48-114.90s): OTS from behind trunk, hiker slips behind it */
export const Shot55: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s55;
  if (v < a || v >= b) return null;
  const t = v - a;
  const slip = ease(t, 0, 28);
  return (
    <Cam t={t} dur={b - a} from={[960, 560, 1.15]} to={[940, 550, 1.25]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s55" fogLevel={1.25} darkness={0.35} />
        <Guy {...HIKER} id="h55" f={on2s(v)} x={lerp(1060, 880, slip)} y={960} s={1.15} eyes="wide" brows="worried" mouth="flat" />
        {/* Massive foreground trunk */}
        <path d="M 650 1120 L 680 -40 L 890 -40 L 920 1120 Z" fill="#1e1a16" stroke={O} strokeWidth={7} />
      </Stage>
    </Cam>
  );
};

/** Shot 56 (114.90-118.08s): ECU bark slow hold, beam slides across the bark */
export const Shot56: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s56;
  if (v < a || v >= b) return null;
  const t = v - a;
  const slide = easeIO(t, 0, b - a);
  return (
    <Cam t={t} dur={b - a} from={[960, 540, 1.12]} to={[960, 540, 1.18]} f={v}>
      <Stage bg="#0c0f14">
        {/* Close-up bark slab */}
        <rect x={420} y={-80} width={640} height={1240} fill="#241e19" stroke={O} strokeWidth={8} />
        {[520, 660, 810, 940].map((bx, i) => (
          <path key={i} d={`M ${bx} 40 Q ${bx + 20} 420, ${bx - 12} 980`} stroke="#14100d" strokeWidth={12} fill="none" strokeLinecap="round" />
        ))}
        {/* Hiker peeking edge */}
        <Guy {...HIKER} id="h56" f={on2s(v)} x={1060} y={980} s={1.35} eyes="wide" brows="worried" mouth="flat" look={-1} />
        {/* Beam sliding across bark */}
        <g transform={`translate(${lerp(240, 1280, slide)} 460)`}>
          <polygon points="0,-180 420,-40 420,140 0,240" fill="#fff2c2" opacity={0.34} />
        </g>
      </Stage>
    </Cam>
  );
};

/* ==================== 3-SECOND NAME PASSING (118.08 - 128.16s) ==================== */

/** Shot 57 (118.08-120.00s): Macro fog swirls left, frozen where beam passes */
export const Shot57: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s57;
  if (v < a || v >= b) return null;
  const t = v - a;
  return (
    <Cam t={t} dur={b - a} from={[960, 540, 1.15]} to={[960, 540, 1.24]} f={v}>
      <Stage bg="#10161e">
        <ForestBackdrop f={v} seed="s57" fogLevel={1.0} darkness={0.45} />
        {/* Swirling left fog */}
        <g transform={`translate(${Math.sin(v / 6) * 40} 0)`} opacity={0.55}>
          <ellipse cx={420} cy={520} rx={360} ry={140} fill="#cbd5e1" />
          <ellipse cx={500} cy={660} rx={320} ry={110} fill="#94a3b8" />
        </g>
        {/* Beam + completely frozen fog on right */}
        <FlashlightBeam x={940} y={540} angleDeg={0} len={980} spread={220} opacity={0.38} />
        <g opacity={0.5}>
          <ellipse cx={1420} cy={540} rx={320} ry={110} fill="#cbd5e1" />
        </g>
      </Stage>
    </Cam>
  );
};

/** Shot 58 (120.00-122.40s): Wide, sound-wave bars appear one at a time, never overlapping */
export const Shot58: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s58;
  if (v < a || v >= b) return null;
  const t = v - a;
  const activeIdx = Math.floor((t / (b - a)) * 3);
  return (
    <Cam t={t} dur={1} from={[960, 540, 1.0]} to={[960, 540, 1.0]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s58" fogLevel={1.2} darkness={0.38} />
        {SEVEN_XS.map((lx, i) => (
          <FlashlightBeam key={i} x={lx} y={700} angleDeg={90} len={260} spread={54} opacity={0.32} />
        ))}
        <SoundRipple f={v} x={SEVEN_XS[activeIdx * 2]} y={540} dir={1} color="#fbbf24" />
      </Stage>
    </Cam>
  );
};

/** Shots 59-60 (122.40-128.16s): Light 1 -> 2 with "3, 2, 1" countdown, then Light 2 -> 3 */
export const Shot59_60: React.FC<{ v: number }> = ({ v }) => {
  const [a] = S.s59;
  const [, b] = S.s60;
  if (v < a || v >= b) return null;
  const isSecond = v >= S.s60[0];
  const t = v - (isSecond ? S.s60[0] : a);
  const count = t < 24 ? "3" : t < 48 ? "2" : "1";
  return (
    <Cam t={t} dur={b - a} from={[isSecond ? 720 : 480, 540, 1.3]} to={[isSecond ? 960 : 720, 540, 1.3]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s59" fogLevel={1.2} darkness={0.4} />
        {SEVEN_XS.map((lx, i) => (
          <FlashlightBeam key={i} x={lx} y={700} angleDeg={90} len={280} spread={58} opacity={0.36} />
        ))}
        <text x={isSecond ? 840 : 600} y={480} textAnchor="middle" fontFamily={hand} fontSize={110} fill="#fbbf24">
          {count}
        </text>
      </Stage>
    </Cam>
  );
};

/* ==================== RANGER LOG CASE FILE - DOCUMENT MODE (128.16 - 150.24s) ==================== */

/** Shot 61 (128.16-129.84s): Black, then paper texture wipes in */
export const Shot61: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s61;
  if (v < a || v >= b) return null;
  const t = v - a;
  const wipe = ease(t, 12, b - a - 12);
  return (
    <Stage bg="#000">
      <rect x={0} y={0} width={lerp(0, 1920, wipe)} height={1080} fill="#e8dfd0" />
    </Stage>
  );
};

/** Shots 62-63 (129.84-135.00s): Ranger Log Entry 114 stamp + typing lines */
export const Shot62_63: React.FC<{ v: number }> = ({ v }) => {
  const [a] = S.s62;
  const [, b] = S.s63;
  if (v < a || v >= b) return null;
  const isTyping = v >= S.s63[0];
  const typeK = isTyping ? easeIO(v - S.s63[0], 0, S.s63[1] - S.s63[0]) : 0;
  return (
    <Stage>
      <RangerLogPage
        header="RANGER LOG — ENTRY 114"
        lines={["Hiker separated from group", "at Marker 9.", "Heard search party calling."]}
        typeProgress={typeK}
        underlineWord="Marker 9"
      />
    </Stage>
  );
};

/** Shot 64 (135.00-137.44s): Trail map insert with Marker 9 X & dot splitting off */
export const Shot64: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s64;
  if (v < a || v >= b) return null;
  const splitK = easeIO(v - a, 6, b - a - 10);
  return (
    <Stage bg="#e8dfd0">
      <TrailMap splitK={splitK} />
    </Stage>
  );
};

/** Shot 65 (137.44-140.80s): Back to log page, "he answered" underlined + ANSWERED stamp */
export const Shot65: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s65;
  if (v < a || v >= b) return null;
  const t = v - a;
  const stamp = pop(t, 28, 8);
  return (
    <Stage>
      <RangerLogPage
        header="RANGER LOG — ENTRY 114"
        lines={["Heard a search party calling.", "He answered."]}
        typeProgress={1}
        underlineWord="He answered"
        stampText="ANSWERED"
        stampScale={stamp}
      />
    </Stage>
  );
};

/** Shot 66 (140.80-144.08s): Pale dawn empty trail, real team walks in tiny */
export const Shot66: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s66;
  if (v < a || v >= b) return null;
  const t = v - a;
  const k = easeIO(t, 0, b - a);
  return (
    <Stage bg="#cbd5e1">
      <rect x={0} y={0} width={1920} height={1080} fill="#dbe4ee" />
      <path d="M 0 800 Q 960 770, 1920 800 L 1920 1080 L 0 1080 Z" fill="#8b968a" stroke={O} strokeWidth={4} />
      <path d="M 740 1080 L 920 790 L 1010 790 L 1180 1080 Z" fill="#9c8c78" stroke={O} strokeWidth={4} />
      {[0, 1, 2].map((i) => (
        <Guy key={i} {...SEARCHER} id={`real-${i}`} f={v} x={lerp(1380, 1120, k) + i * 55} y={845} s={0.42} walk={t} />
      ))}
    </Stage>
  );
};

/** Shot 67 (144.08-147.00s): Ground-level hold on upright laced boots */
export const Shot67: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s67;
  if (v < a || v >= b) return null;
  return (
    <Stage bg="#dbe4ee">
      <rect x={0} y={0} width={1920} height={1080} fill="#dbe4ee" />
      <path d="M 0 740 L 1920 740 L 1920 1080 L 0 1080 Z" fill="#9c8c78" stroke={O} strokeWidth={5} />
      <UprightBoots x={960} y={830} s={2.4} />
    </Stage>
  );
};

/** Shot 68 (147.00-150.24s): Slow pull-back + "MISSING REPORT: NONE." stamp */
export const Shot68: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s68;
  if (v < a || v >= b) return null;
  const t = v - a;
  const k = easeIO(t, 0, b - a);
  const stamp = pop(t, 36, 8);
  return (
    <Stage bg="#dbe4ee">
      <rect x={0} y={0} width={1920} height={1080} fill="#dbe4ee" />
      <path d="M 0 760 L 1920 760 L 1920 1080 L 0 1080 Z" fill="#9c8c78" stroke={O} strokeWidth={4} />
      <UprightBoots x={960} y={820} s={lerp(1.6, 0.72, k)} />
      {stamp > 0 && (
        <g transform={`translate(960 280) scale(${stamp})`}>
          <rect x={-320} y={-48} width={640} height={96} rx={10} fill="#f7f2e7" stroke="#b91c1c" strokeWidth={6} />
          <text x={0} y={14} textAnchor="middle" fontFamily={sign} fontSize={40} fontWeight={700} fill="#b91c1c">
            MISSING REPORT: NONE
          </text>
        </g>
      )}
    </Stage>
  );
};

/* ==================== THE LIGHTS PAUSE (150.24 - 159.30s) ==================== */

/** Shot 69 (150.24-151.68s): Black */
export const Shot69: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s69;
  if (v < a || v >= b) return null;
  return <Stage bg="#000">{null}</Stage>;
};

/** Shot 70 (151.68-153.40s): Close handheld, hand clamps over mouth */
export const Shot70: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s70;
  if (v < a || v >= b) return null;
  const t = v - a;
  return (
    <Cam t={t} dur={b - a} from={[960, 540, 1.32]} to={[960, 520, 1.4]} shake={4} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s70" fogLevel={1.3} darkness={0.45} />
        <Guy {...HIKER} id="h70" f={on2s(v)} x={960} y={1020} s={1.4} eyes="wide" brows="worried" mouth="o" />
        <path d="M 1030 770 Q 1004 730, 962 702" stroke={O} strokeWidth={9} fill="none" strokeLinecap="round" />
        <ellipse cx={960} cy={698} rx={17} ry={14} fill={HIKER.skin} stroke={O} strokeWidth={5} />
      </Stage>
    </Cam>
  );
};

/** Shot 71 (153.40-156.16s): Wide, all 7 lights stop at same instant */
export const Shot71: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s71;
  if (v < a || v >= b) return null;
  return (
    <Cam t={v - a} dur={1} from={[960, 540, 1.0]} to={[960, 540, 1.0]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s71" fogLevel={1.25} darkness={0.45} />
        {SEVEN_XS.map((lx, i) => (
          <FlashlightBeam key={i} x={lx} y={700} angleDeg={90} len={280} spread={58} opacity={0.35} />
        ))}
      </Stage>
    </Cam>
  );
};

/** Shot 72 (156.16-159.30s): Slow push-in hold, 7 beams slowly turn toward camera */
export const Shot72: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s72;
  if (v < a || v >= b) return null;
  const t = v - a;
  const push = easeIO(t, 30, b - a - 30);
  return (
    <Cam t={t} dur={b - a} from={[960, 540, 1.02]} to={[960, 515, 1.38]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s72" fogLevel={1.3} darkness={0.55} />
        {SEVEN_XS.map((lx, i) => (
          <FlashlightBeam key={i} x={lx} y={700} angleDeg={90} len={lerp(280, 620, push)} spread={lerp(58, 175, push)} opacity={lerp(0.35, 0.58, push)} />
        ))}
        <Guy {...HIKER} id="h72" f={on2s(v)} x={960} y={970} s={1.15} eyes="wide" brows="worried" mouth="flat" />
      </Stage>
    </Cam>
  );
};
