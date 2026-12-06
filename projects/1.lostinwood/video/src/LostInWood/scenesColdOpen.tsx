import React from "react";
import { HIKER, SEARCHER } from "./cast";
import {
  BootsTwigInsert,
  DriverLicense,
  EyeReflectionECU,
  FlashlightBeam,
  ForestBackdrop,
  HikerProfile,
  Marker9Post,
  ParallaxTrunks,
  PhonePOV,
  PhoneProp,
  SoundRipple,
  TrailFork,
  TrailheadCar,
} from "./forestSets";
import { Guy } from "./guy";
import { Cam, ease, easeIO, lerp, O, on2s, pop, sign, Stage } from "./kit";
import { S, T } from "./timing";

const SEVEN_XS = [240, 480, 720, 960, 1200, 1440, 1680];

/* ==================== HOOK (0 - 14.52s) ==================== */

/** Shot 1 (0.00-2.20s) [B placeholder]: Extreme wide, tiny hiker, 7 faint synced beams */
export const Shot01: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s01;
  if (v < a || v >= b) return null;
  const t = v - a;
  const sweep = Math.sin(v / 18) * 12;
  return (
    <Cam t={t} dur={b - a} from={[960, 560, 1.0]} to={[960, 540, 1.1]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s01" fogLevel={1.15} />
        {SEVEN_XS.map((lx, i) => (
          <FlashlightBeam key={i} x={lx} y={705} angleDeg={90 + sweep} len={230} spread={48} opacity={0.2} />
        ))}
        <Guy {...HIKER} id="h01" f={on2s(v)} x={960} y={900} s={0.55} back walk={on2s(t)} />
      </Stage>
    </Cam>
  );
};

/** Shot 2 (2.20-4.48s) [A]: Hiker POV, rack focus (foreground branch blurs, 7 lights sharpen) */
export const Shot02: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s02;
  if (v < a || v >= b) return null;
  const t = v - a;
  const rack = easeIO(t, 6, b - a - 12);
  const sweep = Math.sin(v / 18) * 12;
  return (
    <Cam t={t} dur={b - a} from={[960, 540, 1.08]} to={[960, 530, 1.16]} f={v}>
      <Stage>
        <g style={{ filter: `blur(${((1 - rack) * 5).toFixed(1)}px)` }}>
          <ForestBackdrop f={v} seed="s02" fogLevel={1.2} />
          {SEVEN_XS.map((lx, i) => (
            <FlashlightBeam key={i} x={lx} y={700} angleDeg={90 + sweep} len={250} spread={54} opacity={0.28} />
          ))}
        </g>
        {/* Foreground branch blurring out */}
        <g style={{ filter: `blur(${(rack * 8).toFixed(1)}px)` }} opacity={0.92}>
          <path d="M -60 280 Q 320 340, 680 250 L 710 290 Q 320 390, -60 340 Z" fill="#121417" stroke={O} strokeWidth={5} />
        </g>
      </Stage>
    </Cam>
  );
};

/** Shot 3 (4.48-6.20s) [C]: Medium, back 3/4, head turns toward lights */
export const Shot03: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s03;
  if (v < a || v >= b) return null;
  const t = v - a;
  const turned = t >= 18;
  return (
    <Cam t={t} dur={b - a} from={[960, 560, 1.15]} to={[960, 550, 1.18]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s03" fogLevel={1.2} darkness={0.2} />
        {SEVEN_XS.map((lx, i) => (
          <FlashlightBeam key={i} x={lx} y={700} angleDeg={90} len={220} spread={46} opacity={0.22} />
        ))}
        <Guy {...HIKER} id="h03" f={on2s(v)} x={820} y={970} s={1.18} back={!turned} look={1} brows="worried" mouth="flat" />
      </Stage>
    </Cam>
  );
};

/** Shot 4 (6.20-8.32s) [C + Crash Zoom #1]: Eyes snap wide, hand clamps over mouth */
export const Shot04: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s04;
  if (v < a || v >= b) return null;
  const t = v - a;
  return (
    <Cam t={t} dur={10} from={[960, 550, 1.12]} to={[960, 505, 1.52]} shake={t < 10 ? 9 : 0} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s04" fogLevel={1.25} darkness={0.35} />
        <Guy {...HIKER} id="h04" f={on2s(v)} x={960} y={1020} s={1.45} eyes="wide" brows="up" mouth="o" armL={20} />
        {/* Hand clamped over mouth (drawn above head layer) */}
        <path d="M 1032 770 Q 1005 730, 962 702" stroke={O} strokeWidth={9} fill="none" strokeLinecap="round" />
        <ellipse cx={960} cy={698} rx={17} ry={14} fill={HIKER.skin} stroke={O} strokeWidth={5} />
      </Stage>
    </Cam>
  );
};

/** Shot 5 (8.32-10.40s) [A]: Dutch tilt POV, 7 lights blink on one by one in a line */
export const Shot05: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s05;
  if (v < a || v >= b) return null;
  const t = v - a;
  return (
    <Cam t={t} dur={b - a} from={[960, 540, 1.08]} to={[960, 530, 1.15]} f={v}>
      <Stage>
        <g transform="rotate(-5 960 540)">
          <ForestBackdrop f={v} seed="s05" fogLevel={1.2} darkness={0.25} />
          {SEVEN_XS.map((lx, i) => {
            const on = t >= i * 8;
            return on ? <FlashlightBeam key={i} x={lx} y={690} angleDeg={90} len={260} spread={55} opacity={0.34} /> : null;
          })}
        </g>
      </Stage>
    </Cam>
  );
};

/** Shot 6 (10.40-11.80s) [B]: Insert boots backing away, twig snaps */
export const Shot06: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s06;
  if (v < a || v >= b) return null;
  const t = v - a;
  const stepK = ease(t, 0, b - a);
  const snap = t >= 14;
  return (
    <Cam t={t} dur={b - a} from={[960, 660, 1.12]} to={[960, 640, 1.2]} shake={snap && t < 20 ? 6 : 0} f={v}>
      <Stage>
        <BootsTwigInsert stepK={stepK} snap={snap} />
      </Stage>
    </Cam>
  );
};

/** Shot 7 (11.80-13.00s) [A]: Static, all 7 beams swing at camera, whiteout smash to black */
export const Shot07: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s07;
  if (v < a || v >= b) return null;
  const t = v - a;
  const k = ease(t, 4, b - a - 8);
  return (
    <Cam t={t} dur={b - a} from={[960, 540, 1.0]} to={[960, 540, 1.0]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s07" fogLevel={1.2} darkness={0.3} />
        {SEVEN_XS.map((lx, i) => (
          <FlashlightBeam key={i} x={lx} y={680} angleDeg={90} len={lerp(240, 900, k)} spread={lerp(50, 380, k)} opacity={lerp(0.3, 0.92, k)} />
        ))}
        <rect x={0} y={0} width={1920} height={1080} fill="#fffbe8" opacity={ease(t, b - a - 10, 8)} />
      </Stage>
    </Cam>
  );
};

/* ==================== SETUP (14.52 - 29.12s) ==================== */

/** Shot 9 (14.52-17.00s) [A]: Wide tracking sideways, parallax, small "6:12 PM" stamp */
export const Shot09: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s09;
  if (v < a || v >= b) return null;
  const t = v - a;
  const prog = easeIO(t, 0, b - a);
  return (
    <Cam t={t} dur={b - a} from={[840, 560, 1.1]} to={[1080, 560, 1.1]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s09" fogLevel={0.8} panX={lerp(80, -140, prog)} />
        <Guy {...HIKER} id="h09" f={on2s(v)} x={lerp(760, 1120, prog)} y={940} s={1.0} walk={on2s(t)} />
        <ParallaxTrunks offsetX={lerp(120, -260, prog)} opacity={0.85} />
        <text x={1760} y={1000} textAnchor="end" fontFamily={sign} fontSize={36} fontWeight={700} fill="#f4efe4" opacity={0.85}>
          6:12 PM
        </text>
      </Stage>
    </Cam>
  );
};

/** Shot 10 (17.00-18.80s) [B]: OTS at fork, TRAIL MARKER 9, steps onto dark shortcut */
export const Shot10: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s10;
  if (v < a || v >= b) return null;
  const t = v - a;
  const prog = easeIO(t, 0, b - a);
  return (
    <Cam t={t} dur={b - a} from={[920, 560, 1.05]} to={[820, 560, 1.15]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s10" fogLevel={0.95} />
        <TrailFork />
        <Marker9Post x={980} y={890} s={1.15} />
        <Guy {...HIKER} id="h10" f={on2s(v)} x={lerp(820, 620, prog)} y={lerp(960, 860, prog)} s={lerp(1.06, 0.85, prog)} back walk={on2s(t)} />
      </Stage>
    </Cam>
  );
};

/** Shot 11 (18.80-20.64s) [A]: Low ground level, boots cross edge, warm -> cold */
export const Shot11: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s11;
  if (v < a || v >= b) return null;
  const t = v - a;
  const prog = easeIO(t, 0, b - a);
  return (
    <Cam t={t} dur={b - a} from={[960, 810, 1.55]} to={[1020, 810, 1.55]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s11" fogLevel={1.1} />
        <Guy {...HIKER} id="h11" f={on2s(v)} x={lerp(820, 1080, prog)} y={960} s={1.18} walk={on2s(t)} />
      </Stage>
    </Cam>
  );
};

/** Shot 12 (20.64-21.90s) [A]: Whip pan, identical trees smear past */
export const Shot12: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s12;
  if (v < a || v >= b) return null;
  const t = v - a;
  const prog = t / (b - a);
  return (
    <Cam t={t} dur={b - a} from={[760, 540, 1.15]} to={[1180, 540, 1.15]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s12" fogLevel={1.1} panX={lerp(-400, 400, prog)} />
        <ParallaxTrunks offsetX={lerp(-650, 650, prog)} opacity={0.95} />
      </Stage>
    </Cam>
  );
};

/** Shot 13 (21.90-23.16s) [A]: 3 quick jump cuts of him spinning, identical backdrop */
export const Shot13: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s13;
  if (v < a || v >= b) return null;
  const t = v - a;
  const step = Math.floor((t / (b - a)) * 3);
  const flips = [false, true, false];
  return (
    <Cam t={t} dur={1} from={[960, 560, 1.18]} to={[960, 560, 1.18]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s13-same" fogLevel={1.2} />
        <Guy {...HIKER} id="h13" f={on2s(v)} x={960} y={960} s={1.2} flip={flips[step]} brows="worried" mouth="frown" look={step === 1 ? -1 : 1} />
      </Stage>
    </Cam>
  );
};

/** Shot 14 (23.16-24.80s) [B]: ECU phone (red 11% blinking, NO SIGNAL pulsing) */
export const Shot14: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s14;
  if (v < a || v >= b) return null;
  const t = v - a;
  return (
    <Cam t={t} dur={b - a} from={[960, 540, 1.08]} to={[960, 540, 1.24]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s14" fogLevel={1.2} darkness={0.65} />
        <PhonePOV f={v} x={960} y={540} s={1.22} />
      </Stage>
    </Cam>
  );
};

/** Shot 15 (24.80-26.36s) [C]: Close low angle, phone raised, face lit blue from below */
export const Shot15: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s15;
  if (v < a || v >= b) return null;
  const t = v - a;
  return (
    <Cam t={t} dur={b - a} from={[960, 600, 1.32]} to={[960, 580, 1.38]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s15" fogLevel={1.25} darkness={0.72} />
        <Guy
          {...HIKER}
          id="h15"
          f={on2s(v)}
          x={960}
          y={1040}
          s={1.42}
          eyes="dot"
          brows="worried"
          mouth="flat"
          look={Math.sin(t / 8) * 0.8}
          armR={115}
          armLenR={68}
          handR={<PhoneProp y={-20} s={0.95} />}
        />
        {/* Blue phone glow lighting face from below */}
        <ellipse cx={960} cy={670} rx={170} ry={145} fill="#38bdf8" opacity={0.22} />
      </Stage>
    </Cam>
  );
};

/** Shot 16 (26.36-29.12s) [A]: Ground-level tilt up, fog wells over boots into white */
export const Shot16: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s16;
  if (v < a || v >= b) return null;
  const t = v - a;
  const k = ease(t, 0, b - a);
  return (
    <Cam t={t} dur={b - a} from={[960, 780, 1.38]} to={[960, 540, 1.12]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s16" fogLevel={1.4 + k * 1.2} />
        <Guy {...HIKER} id="h16" f={on2s(v)} x={960} y={960} s={1.2} brows="worried" mouth="flat" />
        <rect x={0} y={0} width={1920} height={1080} fill="#c8d6e2" opacity={k * 0.65} />
      </Stage>
    </Cam>
  );
};

/* ==================== TRAIL CLOSES (29.12 - 38.76s) ==================== */

/** Shot 17 (29.12-31.20s) [C]: Front tracking, running fast toward camera + handheld shake */
export const Shot17: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s17;
  if (v < a || v >= b) return null;
  const t = v - a;
  const prog = ease(t, 0, b - a);
  return (
    <Cam t={t} dur={b - a} from={[960, 560, 1.05]} to={[960, 540, 1.24]} shake={9} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s17" fogLevel={1.2} darkness={0.22} />
        <Guy {...HIKER} id="h17" f={on2s(v)} x={960} y={970} s={lerp(0.92, 1.36, prog)} walk={on2s(t) * 1.8} tilt={7} brows="worried" mouth="open" armL={60} armR={60} />
        <ParallaxTrunks offsetX={lerp(0, -320, prog)} opacity={0.85} />
      </Stage>
    </Cam>
  );
};

/** Shot 18 (31.20-32.80s) [A]: POV wall of trunks, rack focus */
export const Shot18: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s18;
  if (v < a || v >= b) return null;
  const t = v - a;
  const rack = easeIO(t, 0, b - a);
  return (
    <Cam t={t} dur={b - a} from={[960, 540, 1.15]} to={[960, 540, 1.22]} f={v}>
      <Stage>
        <g style={{ filter: `blur(${((1 - rack) * 7).toFixed(1)}px)` }}>
          <ForestBackdrop f={v} seed="s18" fogLevel={1.25} darkness={0.25} />
          {[760, 880, 990, 1110].map((tx, i) => (
            <path key={i} d={`M ${tx - 38} 960 L ${tx - 26} 40 L ${tx + 26} 40 L ${tx + 38} 960 Z`} fill="#1c1916" stroke={O} strokeWidth={5} />
          ))}
        </g>
      </Stage>
    </Cam>
  );
};

/** Shot 19 (32.80-35.20s) [A]: Locked wide jump cuts — gap shrinks each cut */
export const Shot19: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s19;
  if (v < a || v >= b) return null;
  const t = v - a;
  const cut = Math.floor((t / (b - a)) * 3);
  const offsets = [260, 110, 0] as const;
  const dx = offsets[cut];
  return (
    <Cam t={t} dur={1} from={[960, 540, 1.05]} to={[960, 540, 1.05]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s19" fogLevel={1.2} />
        <path d={`M ${880 - dx} 940 L ${894 - dx} 80 L ${946 - dx} 80 L ${960 - dx} 940 Z`} fill="#191613" stroke={O} strokeWidth={5} />
        <path d={`M ${960 + dx} 940 L ${974 + dx} 100 L ${1026 + dx} 100 L ${1040 + dx} 940 Z`} fill="#211d19" stroke={O} strokeWidth={5} />
      </Stage>
    </Cam>
  );
};

/** Shot 20 (35.20-38.76s) [A]: Slow push-in, back view, vignette closes in (long hold) */
export const Shot20: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s20;
  if (v < a || v >= b) return null;
  const t = v - a;
  return (
    <Cam t={t} dur={b - a} from={[960, 560, 1.02]} to={[960, 530, 1.28]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s20" fogLevel={1.3} darkness={0.3} />
        <Guy {...HIKER} id="h20" f={on2s(v)} x={960} y={940} s={1.08} back />
      </Stage>
    </Cam>
  );
};

/* ==================== RELIEF (38.76 - 48.36s) ==================== */

/** Shot 21 (38.76-40.60s) [C]: Profile still, J-cut voice leads, head lifts */
export const Shot21: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s21;
  if (v < a || v >= b) return null;
  const t = v - a;
  const lift = ease(t, 12, 16) * 14;
  return (
    <Cam t={t} dur={b - a} from={[960, 540, 1.2]} to={[980, 540, 1.24]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s21" fogLevel={1.15} darkness={0.25} />
        <HikerProfile x={880} y={960} s={1.35} liftDeg={lift} />
      </Stage>
    </Cam>
  );
};

/** Shot 22 (40.60-43.00s) [B placeholder]: Wide pan right, warm sound-ripple arcs in */
export const Shot22: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s22;
  if (v < a || v >= b) return null;
  const t = v - a;
  return (
    <Cam t={t} dur={b - a} from={[900, 540, 1.08]} to={[1040, 540, 1.08]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s22" fogLevel={1.0} />
        <Guy {...HIKER} id="h22" f={on2s(v)} x={780} y={950} s={1.06} mouth="smile" look={1} />
        <SoundRipple f={v} x={1480} y={480} dir={-1} color="#ffd591" />
      </Stage>
    </Cam>
  );
};

/** Shot 23 (43.00-45.60s) [C]: Close-up eyes brighten, near-laugh, tear, warm light leak */
export const Shot23: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s23;
  if (v < a || v >= b) return null;
  const t = v - a;
  return (
    <Cam t={t} dur={b - a} from={[960, 540, 1.32]} to={[960, 520, 1.4]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s23" fogLevel={0.9} />
        <Guy {...HIKER} id="h23" f={on2s(v)} x={960} y={1030} s={1.45} eyes="dot" brows="up" mouth="grin" look={0.6} />
        {/* Small glistening tear */}
        <path d="M 1004 652 C 1010 666, 1004 676, 998 666 Z" fill="#93c5fd" stroke={O} strokeWidth={2} />
        {/* Warm light leak */}
        <ellipse cx={1620} cy={220} rx={420} ry={340} fill="#fbbf24" opacity={0.18} />
      </Stage>
    </Cam>
  );
};

/** Shot 24 (45.60-48.36s) [C]: Medium, steps toward voice, hand raised, inhales to shout */
export const Shot24: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s24;
  if (v < a || v >= b) return null;
  const t = v - a;
  const prog = ease(t, 0, b - a);
  const inhale = t >= 48;
  return (
    <Cam t={t} dur={b - a} from={[920, 560, 1.1]} to={[1020, 540, 1.18]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s24" fogLevel={0.9} />
        <Guy
          {...HIKER}
          id="h24"
          f={on2s(v)}
          x={lerp(820, 960, prog)}
          y={950}
          s={1.15}
          walk={inhale ? null : on2s(t)}
          brows="up"
          mouth={inhale ? "open" : "smile"}
          look={1}
          armR={145}
        />
      </Stage>
    </Cam>
  );
};

/* ==================== THE NAME (48.36 - 60.48s) ==================== */

/** Shot 25 (48.36-50.20s) [C]: ECU eyes & mouth, smile dies as color drains cold */
export const Shot25: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s25;
  if (v < a || v >= b) return null;
  const t = v - a;
  const mouth = t < 16 ? "smile" : t < 32 ? "flat" : "frown";
  return (
    <Cam t={t} dur={b - a} from={[960, 510, 1.5]} to={[960, 505, 1.56]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s25" fogLevel={1.15} darkness={0.35} />
        <Guy {...HIKER} id="h25" f={on2s(v)} x={960} y={1080} s={1.68} eyes="dot" brows={t < 24 ? "flat" : "worried"} mouth={mouth} />
      </Stage>
    </Cam>
  );
};

/** Shot 26 (50.20-52.60s) [A + Crash Zoom #2]: Wide eyes, name punches in (white/orange) */
export const Shot26: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s26;
  if (v < a || v >= b) return null;
  const t = v - a;
  return (
    <Cam t={t} dur={12} from={[960, 560, 1.15]} to={[960, 510, 1.52]} shake={t < 10 ? 9 : 0} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s26" fogLevel={1.2} darkness={0.45} />
        <Guy {...HIKER} id="h26" f={on2s(v)} x={960} y={1020} s={1.42} eyes="wide" brows="up" mouth="open" />
        <g transform={`translate(1360 390) scale(${pop(t, 4, 8)})`}>
          <rect x={-195} y={-44} width={390} height={86} rx={18} fill="#141820" stroke="#f59e0b" strokeWidth={5} />
          <text x={0} y={10} textAnchor="middle" fontFamily={sign} fontSize={34} fontWeight={700} fill="#fff7ed">
            "[YOUR NAME]!"
          </text>
        </g>
      </Stage>
    </Cam>
  );
};

/** Shot 27 (52.60-54.60s) [B]: Insert driver's license flashes with first & last name */
export const Shot27: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s27;
  if (v < a || v >= b) return null;
  const t = v - a;
  const sc = pop(t, 0, 8);
  return (
    <Cam t={t} dur={b - a} from={[960, 540, 1.05]} to={[960, 540, 1.12]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s27" fogLevel={1.1} darkness={0.7} />
        <g transform={`rotate(-3 960 540) scale(${sc})`} style={{ transformOrigin: "960px 540px" }}>
          <DriverLicense x={960} y={540} s={1.25} />
        </g>
      </Stage>
    </Cam>
  );
};

/** Shot 28 (54.60-56.20s) [A]: Medium, head snaps toward new voice, 3-frame freeze */
export const Shot28: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s28;
  if (v < a || v >= b) return null;
  const t = v - a;
  const frozen = t >= 12 && t < 15;
  return (
    <Cam t={t} dur={b - a} from={[960, 540, 1.2]} to={[960, 540, 1.26]} f={frozen ? a + 12 : v}>
      <Stage>
        <ForestBackdrop f={frozen ? a + 12 : v} seed="s28" fogLevel={1.25} darkness={0.35} />
        <Guy {...HIKER} id="h28" f={on2s(frozen ? a + 12 : v)} x={960} y={960} s={1.22} eyes="wide" brows="worried" mouth="o" look={-1} />
      </Stage>
    </Cam>
  );
};

/** Shot 29 (56.20-57.60s) [A]: Whip pan left, woman's voice ripple from left */
export const Shot29: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s29;
  if (v < a || v >= b) return null;
  const t = v - a;
  return (
    <Cam t={t} dur={b - a} from={[1060, 540, 1.2]} to={[820, 540, 1.25]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s29" fogLevel={1.25} darkness={0.4} />
        <SoundRipple f={v} x={380} y={460} dir={1} color="#f59e0b" />
      </Stage>
    </Cam>
  );
};

/** Shot 30 (57.60-59.00s) [A]: Whip pan right, smaller ripple from far right */
export const Shot30: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s30;
  if (v < a || v >= b) return null;
  const t = v - a;
  return (
    <Cam t={t} dur={b - a} from={[820, 540, 1.2]} to={[1120, 540, 1.25]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s30" fogLevel={1.25} darkness={0.45} />
        <SoundRipple f={v} x={1560} y={480} dir={-1} color="#cbd5e1" />
      </Stage>
    </Cam>
  );
};

/** Shot 31 (59.00-60.48s) [A]: Slow orbit, dead center, head swinging, surrounded */
export const Shot31: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s31;
  if (v < a || v >= b) return null;
  const t = v - a;
  const look = Math.sin(t / 5);
  return (
    <Cam t={t} dur={b - a} from={[920, 540, 1.22]} to={[1000, 540, 1.3]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s31" fogLevel={1.3} darkness={0.48} panX={lerp(-60, 60, t / (b - a))} />
        <Guy {...HIKER} id="h31" f={on2s(v)} x={960} y={960} s={1.22} flip={look < 0} eyes="wide" brows="worried" mouth="o" look={look} />
      </Stage>
    </Cam>
  );
};

/* ==================== ISOLATION (60.48 - 67.16s) ==================== */

/** Shot 32 (60.48-62.80s) [B]: Locked wide, empty car alone in trailhead lot */
export const Shot32: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s32;
  if (v < a || v >= b) return null;
  return (
    <Cam t={v - a} dur={b - a} from={[960, 540, 1.0]} to={[960, 540, 1.0]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s32" fogLevel={0.95} darkness={0.35} />
        <TrailheadCar />
      </Stage>
    </Cam>
  );
};

/** Shot 33 (62.80-64.80s) [A]: Medium static, small and still, no music */
export const Shot33: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s33;
  if (v < a || v >= b) return null;
  return (
    <Cam t={v - a} dur={b - a} from={[960, 540, 1.0]} to={[960, 540, 1.0]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s33" fogLevel={1.1} darkness={0.55} />
        <Guy {...HIKER} id="h33" f={on2s(v)} x={960} y={920} s={0.85} eyes="dot" brows="worried" mouth="flat" />
      </Stage>
    </Cam>
  );
};

/** Shot 34 (64.80-67.16s) [A]: Slow pull-back, shrinks to a speck in dark forest (long hold) */
export const Shot34: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s34;
  if (v < a || v >= b) return null;
  const t = v - a;
  const k = easeIO(t, 0, b - a);
  return (
    <Cam t={t} dur={b - a} from={[960, 560, 1.28]} to={[960, 520, 1.0]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s34" fogLevel={1.1} darkness={0.62 + k * 0.18} />
        <Guy {...HIKER} id="h34" f={on2s(v)} x={960} y={lerp(940, 860, k)} s={lerp(0.95, 0.34, k)} eyes="dot" brows="worried" mouth="flat" />
      </Stage>
    </Cam>
  );
};

/* ==================== LIGHTS & FIVE RULES (67.16 - 80.50s) ==================== */

/** Shot 35 (67.16-69.40s) [A]: Black, then 7 lights appear 1 at a time */
export const Shot35: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s35;
  if (v < a || v >= b) return null;
  const t = v - a;
  return (
    <Cam t={t} dur={b - a} from={[960, 540, 1.04]} to={[960, 540, 1.08]} f={v}>
      <Stage bg="#030508">
        <ForestBackdrop f={v} seed="s35" fogLevel={0.9} darkness={0.88} />
        {SEVEN_XS.map((lx, i) => {
          const on = t >= 8 + i * 7;
          return on ? <FlashlightBeam key={i} x={lx} y={690} angleDeg={90} len={320} spread={70} opacity={0.42} /> : null;
        })}
      </Stage>
    </Cam>
  );
};

/** Shot 36 (69.40-71.80s) [A]: POV beams creep toward camera in lockstep */
export const Shot36: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s36;
  if (v < a || v >= b) return null;
  const t = v - a;
  const k = ease(t, 0, b - a);
  const sweep = Math.sin(v / 16) * 10;
  return (
    <Cam t={t} dur={b - a} from={[960, 540, 1.0]} to={[960, 560, 1.15]} f={v}>
      <Stage bg="#030508">
        <ForestBackdrop f={v} seed="s36" fogLevel={1.1} darkness={0.84} />
        {SEVEN_XS.map((sx, idx) => (
          <g key={idx}>
            <Guy {...SEARCHER} id={`sr36-${idx}`} f={v} x={sx} y={820 + k * 45} s={0.55 + k * 0.18} brows="none" mouth="flat" armR={45 + sweep * 0.4} walk={t} />
            <FlashlightBeam x={sx + 30} y={730 + k * 40} angleDeg={88 + sweep} len={480} spread={125} opacity={0.45} />
          </g>
        ))}
      </Stage>
    </Cam>
  );
};

/** Shot 37 (71.80-73.80s) [C]: ECU eye, 7 tiny lights reflected in his pupil */
export const Shot37: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s37;
  if (v < a || v >= b) return null;
  const t = v - a;
  return (
    <Cam t={t} dur={b - a} from={[960, 540, 1.02]} to={[960, 540, 1.1]} f={v}>
      <Stage>
        <EyeReflectionECU f={v} />
      </Stage>
    </Cam>
  );
};

/** Shot 38 (73.80-76.40s) [A]: Silhouette hold, lights stop, backlit shape */
export const Shot38: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s38;
  if (v < a || v >= b) return null;
  const t = v - a;
  return (
    <Cam t={t} dur={b - a} from={[960, 540, 1.1]} to={[960, 540, 1.16]} f={v}>
      <Stage bg="#030508">
        <ForestBackdrop f={v} seed="s38" fogLevel={1.1} darkness={0.88} />
        {SEVEN_XS.map((lx, i) => (
          <FlashlightBeam key={i} x={lx} y={700} angleDeg={90} len={440} spread={105} opacity={0.38} />
        ))}
        {/* Backlit hiker silhouette */}
        <g opacity={0.95} style={{ filter: "brightness(0.15)" }}>
          <Guy {...HIKER} id="h38" f={on2s(v)} x={960} y={960} s={1.15} back />
        </g>
      </Stage>
    </Cam>
  );
};

/** Shots 39-40 (76.40-80.50s) [A]: Black card, 5 tally marks scratch in, #4 flickers & pulses */
export const Shot39_40: React.FC<{ v: number }> = ({ v }) => {
  const [a] = S.s39;
  const [, b] = S.s40;
  if (v < a || v >= b) return null;
  const t = v - a;
  const isPulsePhase = v >= S.s40[0];
  const pulse = isPulsePhase ? 0.55 + 0.45 * Math.sin(v * 0.45) : 1;
  const marks = [-160, -80, 0, 80, 160];
  return (
    <Stage bg="#000">
      <g transform="translate(960 540)">
        {marks.map((mx, i) => {
          const shown = t >= i * 11;
          const isFourth = i === 3;
          return shown ? (
            <line
              key={i}
              x1={mx}
              y1={-75}
              x2={mx + (i % 2 === 0 ? 6 : -6)}
              y2={75}
              stroke={isFourth && isPulsePhase ? "#f59e0b" : "#f6f3ec"}
              strokeWidth={isFourth && isPulsePhase ? 12 : 9}
              strokeLinecap="round"
              opacity={isFourth ? pulse : 1}
            />
          ) : null;
        })}
      </g>
    </Stage>
  );
};
