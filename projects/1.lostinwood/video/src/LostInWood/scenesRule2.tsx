import React from "react";
import { HIKER } from "./cast";
import { BootToeEdge, CreekSet, FlashlightBeam, ForestBackdrop, ParallaxTrunks, SearcherNoFace, SteppingStonesTopDown, Thermometer40 } from "./forestSets";
import { Guy } from "./guy";
import { Cam, ease, easeIO, lerp, O, on2s, sign, Stage } from "./kit";
import { S } from "./timing";

const SEVEN_XS = [240, 480, 720, 960, 1200, 1440, 1680];

/* ==================== RUN TO THE CREEK (159.30 - 176.48s) ==================== */

/** Shot 73 (159.30-160.90s): Black tally card, 2nd mark scratches in beside "RULE 2" */
export const Shot73: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s73;
  if (v < a || v >= b) return null;
  const drawK = ease(v - a, 6, 14);
  return (
    <Stage bg="#000">
      <g transform="translate(960 540)">
        <text x={0} y={-90} textAnchor="middle" fontFamily={sign} fontSize={28} fontWeight={700} fill="#94a3b8" letterSpacing={4}>
          RULE 2
        </text>
        <line x1={-36} y1={-55} x2={-36} y2={85} stroke="#f6f3ec" strokeWidth={10} strokeLinecap="round" />
        <line x1={36} y1={-55} x2={36} y2={lerp(-55, 85, drawK)} stroke="#f6f3ec" strokeWidth={10} strokeLinecap="round" />
      </g>
    </Stage>
  );
};

/** Shot 74 (160.90-163.04s): Wide back view, lights far behind, thin glint of water ahead */
export const Shot74: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s74;
  if (v < a || v >= b) return null;
  const t = v - a;
  const k = easeIO(t, 0, b - a);
  return (
    <Cam t={t} dur={b - a} from={[960, 560, 1.0]} to={[960, 540, 1.1]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s74" fogLevel={1.1} darkness={0.3} />
        {/* Thin glint of water ahead */}
        <path d="M 320 790 Q 960 778, 1600 792" stroke="#94a3b8" strokeWidth={6} opacity={0.45 + k * 0.35} fill="none" />
        <Guy {...HIKER} id="h74" f={on2s(v)} x={960} y={lerp(940, 880, k)} s={lerp(0.85, 0.65, k)} back walk={on2s(t) * 1.5} />
      </Stage>
    </Cam>
  );
};

/** Shot 75 (163.04-164.60s): Front tracking mid-run (reuses Shot 17 run art) */
export const Shot75: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s75;
  if (v < a || v >= b) return null;
  const t = v - a;
  return (
    <Cam t={t} dur={b - a} from={[960, 550, 1.15]} to={[960, 530, 1.28]} shake={8} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s75" fogLevel={1.2} darkness={0.25} />
        <Guy {...HIKER} id="h75" f={on2s(v)} x={960} y={980} s={1.26} walk={on2s(t) * 1.8} tilt={7} brows="worried" mouth="open" armL={60} armR={60} />
      </Stage>
    </Cam>
  );
};

/** Shot 76 (164.60-166.80s): Side tracking, fast parallax trunks whipping past */
export const Shot76: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s76;
  if (v < a || v >= b) return null;
  const t = v - a;
  const prog = t / (b - a);
  return (
    <Cam t={t} dur={b - a} from={[880, 540, 1.12]} to={[1040, 540, 1.12]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s76" fogLevel={1.1} panX={lerp(240, -340, prog)} />
        <Guy {...HIKER} id="h76" f={on2s(v)} x={960} y={940} s={1.08} walk={on2s(t) * 1.9} tilt={8} />
        <ParallaxTrunks offsetX={lerp(520, -680, prog)} opacity={0.92} />
      </Stage>
    </Cam>
  );
};

/** Shot 77 (166.80-169.50s): Whip into clearing, trees fall away, stops dead */
export const Shot77: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s77;
  if (v < a || v >= b) return null;
  const t = v - a;
  const open = ease(t, 0, 26);
  return (
    <Cam t={t} dur={b - a} from={[960, 540, 1.18]} to={[960, 520, 1.0]} f={v}>
      <Stage>
        <CreekSet f={v} />
        {/* Trees sliding off edges to open the clearing */}
        <ParallaxTrunks offsetX={lerp(0, -1100, open)} opacity={1 - open * 0.85} />
        <Guy {...HIKER} id="h77" f={on2s(v)} x={960} y={980} s={1.08} back />
      </Stage>
    </Cam>
  );
};

/** Shot 78 (169.50-172.50s): Locked wide on creek: black water, moving highlights */
export const Shot78: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s78;
  if (v < a || v >= b) return null;
  return (
    <Cam t={v - a} dur={1} from={[960, 620, 1.1]} to={[960, 620, 1.1]} f={v}>
      <Stage>
        <CreekSet f={v} />
      </Stage>
    </Cam>
  );
};

/** Shot 79 (172.50-174.60s): Low at water's edge, current streams past boot toe */
export const Shot79: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s79;
  if (v < a || v >= b) return null;
  const t = v - a;
  const shift = (v * 8) % 240;
  return (
    <Cam t={t} dur={b - a} from={[960, 740, 1.45]} to={[980, 740, 1.48]} f={v}>
      <Stage bg="#0e1620">
        <CreekSet f={v} />
        {/* Boot toe at edge */}
        <path d="M 380 860 L 840 870 C 900 872, 920 930, 880 980 L 380 990 Z" fill="#4f3928" stroke={O} strokeWidth={7} />
        {/* Rippling current streaks */}
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M ${680 + i * 240 - shift} ${875 + i * 16} Q ${760 + i * 240 - shift} ${865 + i * 16}, ${850 + i * 240 - shift} ${875 + i * 16}`} stroke="#94a3b8" strokeWidth={5} fill="none" opacity={0.55} />
        ))}
      </Stage>
    </Cam>
  );
};

/** Shot 80 (174.60-176.48s): Top-down, stepping stones light up one by one */
export const Shot80: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s80;
  if (v < a || v >= b) return null;
  const t = v - a;
  const lit = Math.min(7, 1 + Math.floor((t / (b - a)) * 7));
  return (
    <Stage>
      <SteppingStonesTopDown litCount={lit} />
    </Stage>
  );
};

/* ==================== SEARCHERS ARRIVE (176.48 - 203.44s) ==================== */

/** Shot 81 (176.48-178.40s): Wide across water, 7 lights glide to far bank and stop */
export const Shot81: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s81;
  if (v < a || v >= b) return null;
  const t = v - a;
  const glide = ease(t, 0, b - a - 10);
  return (
    <Cam t={t} dur={b - a} from={[960, 560, 1.0]} to={[960, 550, 1.04]} f={v}>
      <Stage>
        <CreekSet f={v} />
        {SEVEN_XS.map((lx, i) => (
          <FlashlightBeam key={i} x={lx} y={lerp(360, 515, glide)} angleDeg={90} len={210} spread={46} opacity={0.34} />
        ))}
      </Stage>
    </Cam>
  );
};

/** Shot 82 (178.40-180.80s): Low angle across water, 7 cones aimed at ground, silhouettes only */
export const Shot82: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s82;
  if (v < a || v >= b) return null;
  return (
    <Cam t={v - a} dur={b - a} from={[960, 620, 1.08]} to={[960, 600, 1.14]} f={v}>
      <Stage>
        <CreekSet f={v} />
        {SEVEN_XS.map((sx, i) => (
          <g key={i}>
            <SearcherNoFace x={sx} y={625} s={0.56} silhouette />
            <FlashlightBeam x={sx + 20} y={535} angleDeg={90} len={175} spread={42} opacity={0.42} />
          </g>
        ))}
      </Stage>
    </Cam>
  );
};

/** Shot 83 (180.80-184.24s): Slow push-in, creeps toward them */
export const Shot83: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s83;
  if (v < a || v >= b) return null;
  const t = v - a;
  return (
    <Cam t={t} dur={b - a} from={[960, 580, 1.05]} to={[960, 530, 1.38]} f={v}>
      <Stage>
        <CreekSet f={v} />
        {SEVEN_XS.map((sx, i) => (
          <g key={i}>
            <SearcherNoFace x={sx} y={625} s={0.56} silhouette />
            <FlashlightBeam x={sx + 20} y={535} angleDeg={90} len={175} spread={42} opacity={0.42} />
          </g>
        ))}
      </Stage>
    </Cam>
  );
};

/** Shot 84 (184.24-186.60s): Hard cut medium — REVEAL 7 orange vests and caps */
export const Shot84: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s84;
  if (v < a || v >= b) return null;
  return (
    <Cam t={v - a} dur={b - a} from={[960, 520, 1.24]} to={[960, 515, 1.28]} f={v}>
      <Stage>
        <CreekSet f={v} />
        {SEVEN_XS.map((sx, i) => (
          <g key={i}>
            <SearcherNoFace x={sx} y={625} s={0.68} />
            <FlashlightBeam x={sx + 24} y={525} angleDeg={90} len={185} spread={45} opacity={0.36} />
          </g>
        ))}
      </Stage>
    </Cam>
  );
};

/** Shot 85 (186.60-188.40s): Slow pan along line + faint dotted identity outlines */
export const Shot85: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s85;
  if (v < a || v >= b) return null;
  const t = v - a;
  return (
    <Cam t={t} dur={b - a} from={[740, 500, 1.38]} to={[1180, 500, 1.38]} f={v}>
      <Stage>
        <CreekSet f={v} />
        {SEVEN_XS.map((sx, i) => (
          <SearcherNoFace key={i} x={sx} y={625} s={0.68} dottedOverlay />
        ))}
      </Stage>
    </Cam>
  );
};

/** Shot 86 (188.40-190.48s): ECU on one head turned slightly away — no face, ever */
export const Shot86: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s86;
  if (v < a || v >= b) return null;
  return (
    <Cam t={v - a} dur={b - a} from={[960, 440, 1.45]} to={[960, 430, 1.52]} f={v}>
      <Stage bg="#141c27">
        <ForestBackdrop f={v} seed="s86" fogLevel={1.1} darkness={0.45} />
        <SearcherNoFace x={960} y={980} s={1.85} />
      </Stage>
    </Cam>
  );
};

/** Shot 87 (190.48-192.50s): Thermometer insert reading 40°F */
export const Shot87: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s87;
  if (v < a || v >= b) return null;
  return (
    <Cam t={v - a} dur={b - a} from={[960, 540, 1.05]} to={[960, 540, 1.14]} f={v}>
      <Stage bg="#101722">
        <ForestBackdrop f={v} seed="s87" fogLevel={1.1} darkness={0.72} />
        <Thermometer40 />
      </Stage>
    </Cam>
  );
};

/** Shot 88 (192.50-194.50s): Split screen — Left hiker breath puff, Right searcher nothing */
export const Shot88: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s88;
  if (v < a || v >= b) return null;
  const t = v - a;
  const k = ease(t, 4, b - a - 6);
  return (
    <Stage bg="#101722">
      {/* Left: Hiker with cold breath */}
      <ForestBackdrop f={v} seed="s88" fogLevel={1.0} darkness={0.45} />
      <Guy {...HIKER} id="h88" f={on2s(v)} x={480} y={1020} s={1.38} eyes="wide" brows="worried" mouth="o" />
      <g opacity={(1 - k * 0.5) * 0.8} transform={`translate(${480 + k * 42} ${670 - k * 80}) scale(${0.75 + k * 0.65})`}>
        <ellipse cx={0} cy={0} rx={38} ry={22} fill="#dbeafe" />
      </g>
      {/* Divider */}
      <rect x={956} y={0} width={8} height={1080} fill="#334155" />
      {/* Right: Searcher with NO breath */}
      <rect x={964} y={0} width={960} height={1080} fill="#101722" />
      <SearcherNoFace x={1440} y={1020} s={1.38} />
    </Stage>
  );
};

/** Shot 89 (194.50-196.40s): Push-in on searcher, no breath while hiker's puff drifts across foreground */
export const Shot89: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s89;
  if (v < a || v >= b) return null;
  const t = v - a;
  const k = ease(t, 0, b - a);
  return (
    <Cam t={t} dur={b - a} from={[960, 520, 1.15]} to={[960, 490, 1.38]} f={v}>
      <Stage bg="#101722">
        <ForestBackdrop f={v} seed="s89" fogLevel={1.0} darkness={0.5} />
        <SearcherNoFace x={960} y={1000} s={1.35} />
        {/* Hiker's breath puff drifting across foreground */}
        <ellipse cx={lerp(180, 1120, k)} cy={lerp(660, 520, k)} rx={90} ry={48} fill="#dbeafe" opacity={0.45 * (1 - k * 0.4)} />
      </Stage>
    </Cam>
  );
};

/** Shot 90 (196.40-198.20s): Wide — "Nobody wades in." Water rushes, none move */
export const Shot90: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s90;
  if (v < a || v >= b) return null;
  return (
    <Cam t={v - a} dur={1} from={[960, 560, 1.0]} to={[960, 560, 1.0]} f={v}>
      <Stage>
        <CreekSet f={v} />
        {SEVEN_XS.map((sx, i) => (
          <SearcherNoFace key={i} x={sx} y={625} s={0.6} />
        ))}
      </Stage>
    </Cam>
  );
};

/** Shot 91 (198.20-200.20s): Wide — "Nobody calls out anymore." Sound-wave bars go flat */
export const Shot91: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s91;
  if (v < a || v >= b) return null;
  return (
    <Cam t={v - a} dur={1} from={[960, 560, 1.0]} to={[960, 560, 1.0]} f={v}>
      <Stage>
        <CreekSet f={v} />
        {SEVEN_XS.map((sx, i) => (
          <SearcherNoFace key={i} x={sx} y={625} s={0.6} />
        ))}
        {/* Flat sound line */}
        <line x1={180} y1={340} x2={1740} y2={340} stroke="#64748b" strokeWidth={4} opacity={0.65} />
      </Stage>
    </Cam>
  );
};

/** Shot 92 (200.20-203.44s): Ground-level hold — 7 pools of light in an even row */
export const Shot92: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s92;
  if (v < a || v >= b) return null;
  return (
    <Cam t={v - a} dur={1} from={[960, 620, 1.15]} to={[960, 620, 1.15]} f={v}>
      <Stage>
        <CreekSet f={v} />
        {SEVEN_XS.map((sx, i) => (
          <g key={i}>
            <SearcherNoFace x={sx} y={625} s={0.58} />
            <FlashlightBeam x={sx + 20} y={535} angleDeg={90} len={170} spread={44} opacity={0.4} />
            <ellipse cx={sx + 20} cy={630} rx={55} ry={14} fill="#fff2c2" opacity={0.35} />
          </g>
        ))}
      </Stage>
    </Cam>
  );
};

/* ==================== THE MIRROR SHOT (203.44 - 214.00s) ==================== */

/** Shot 93 (203.44-206.00s): Slow tilt down from bank to water surface */
export const Shot93: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s93;
  if (v < a || v >= b) return null;
  return (
    <Cam t={v - a} dur={b - a} from={[960, 500, 1.1]} to={[960, 680, 1.15]} f={v}>
      <Stage>
        <CreekSet f={v} />
        {SEVEN_XS.map((sx, i) => (
          <g key={i}>
            <SearcherNoFace x={sx} y={625} s={0.58} />
            <FlashlightBeam x={sx + 20} y={535} angleDeg={90} len={220} spread={48} opacity={0.38} />
          </g>
        ))}
      </Stage>
    </Cam>
  );
};

/** Shot 94 (206.00-208.72s): Locked on surface — 7 white beams reflected & rippling, NO people */
export const Shot94: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s94;
  if (v < a || v >= b) return null;
  const ripple = Math.sin(v * 0.35) * 6;
  return (
    <Cam t={v - a} dur={1} from={[960, 740, 1.2]} to={[960, 740, 1.2]} f={v}>
      <Stage>
        <CreekSet f={v} reedsInWater />
        {SEVEN_XS.map((lx, i) => (
          <FlashlightBeam key={i} x={lx + ripple} y={640} angleDeg={90} len={250} spread={54} opacity={0.38} />
        ))}
      </Stage>
    </Cam>
  );
};

/** Shot 95 (208.72-211.20s): Vertical split — Top: real bank + vests + lights; Bottom: reflection lights only, NO people */
export const Shot95: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s95;
  if (v < a || v >= b) return null;
  const ripple = Math.sin(v * 0.35) * 5;
  return (
    <Stage>
      <CreekSet f={v} reedsInWater />
      {/* Top half: real bank with 7 orange vests + lights */}
      {SEVEN_XS.map((sx, i) => (
        <g key={`top-${i}`}>
          <SearcherNoFace x={sx} y={625} s={0.56} />
          <FlashlightBeam x={sx + 20} y={535} angleDeg={90} len={90} spread={28} opacity={0.38} />
        </g>
      ))}
      {/* Bottom half (water): 7 reflected beams ONLY — no figures beneath them */}
      {SEVEN_XS.map((lx, i) => (
        <FlashlightBeam key={`bot-${i}`} x={lx + 20 + ripple} y={640} angleDeg={90} len={245} spread={52} opacity={0.36} />
      ))}
    </Stage>
  );
};

/** Shot 96 (211.20-214.00s): Push into reflection — only dark bank and reeds swaying */
export const Shot96: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s96;
  if (v < a || v >= b) return null;
  return (
    <Cam t={v - a} dur={b - a} from={[960, 720, 1.12]} to={[960, 770, 1.38]} f={v}>
      <Stage>
        <CreekSet f={v} reedsInWater />
      </Stage>
    </Cam>
  );
};

/* ==================== STEP BACK & INVITATION (214.00 - 226.64s) ==================== */

/** Shot 97 (214.00-216.20s): Low boots stepping back */
export const Shot97: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s97;
  if (v < a || v >= b) return null;
  const k = ease(v - a, 0, b - a);
  return (
    <Cam t={v - a} dur={b - a} from={[960, 760, 1.35]} to={[960, 760, 1.35]} f={v}>
      <Stage>
        <CreekSet f={v} />
        <Guy {...HIKER} id="h97" f={on2s(v)} x={960} y={lerp(960, 1020, k)} s={1.2} back walk={on2s(v - a)} />
      </Stage>
    </Cam>
  );
};

/** Shot 98 (216.20-218.40s): Wide — all 7 step back in the same instant */
export const Shot98: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s98;
  if (v < a || v >= b) return null;
  const k = ease(v - a, 6, 18);
  return (
    <Cam t={v - a} dur={1} from={[960, 560, 1.0]} to={[960, 560, 1.0]} f={v}>
      <Stage>
        <CreekSet f={v} />
        {SEVEN_XS.map((sx, i) => (
          <SearcherNoFace key={i} x={sx} y={lerp(625, 595, k)} s={lerp(0.6, 0.56, k)} />
        ))}
      </Stage>
    </Cam>
  );
};

/** Shot 99 (218.40-220.64s): Medium slow push-in, hiker's wide-eyed face */
export const Shot99: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s99;
  if (v < a || v >= b) return null;
  return (
    <Cam t={v - a} dur={b - a} from={[960, 540, 1.15]} to={[960, 515, 1.38]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s99" fogLevel={1.15} darkness={0.42} />
        <Guy {...HIKER} id="h99" f={on2s(v)} x={960} y={1000} s={1.32} eyes="wide" brows="up" mouth="o" />
      </Stage>
    </Cam>
  );
};

/** Shot 100 (220.64-222.80s): Locked wide hold — "They could cross. They don't." */
export const Shot100: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s100;
  if (v < a || v >= b) return null;
  return (
    <Cam t={v - a} dur={1} from={[960, 560, 1.0]} to={[960, 560, 1.0]} f={v}>
      <Stage>
        <CreekSet f={0} highlightWater={false} />
        {SEVEN_XS.map((sx, i) => (
          <SearcherNoFace key={i} x={sx} y={595} s={0.56} />
        ))}
      </Stage>
    </Cam>
  );
};

/** Shot 101 (222.80-224.80s): Top-down — stones light up in sequence toward searchers */
export const Shot101: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s101;
  if (v < a || v >= b) return null;
  const t = v - a;
  const lit = Math.min(7, 1 + Math.floor((t / (b - a)) * 7));
  return (
    <Stage>
      <SteppingStonesTopDown litCount={lit} />
    </Stage>
  );
};

/** Shot 102 (224.80-226.64s): ECU boot toe an inch from first stone, smash cut into Rule 3 */
export const Shot102: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s102;
  if (v < a || v >= b) return null;
  return (
    <Cam t={v - a} dur={b - a} from={[960, 540, 1.05]} to={[960, 540, 1.25]} f={v}>
      <Stage>
        <BootToeEdge />
      </Stage>
    </Cam>
  );
};
