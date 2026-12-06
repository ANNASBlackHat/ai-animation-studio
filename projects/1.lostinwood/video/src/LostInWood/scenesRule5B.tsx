import React from "react";
import { HIKER } from "./cast";
import { DeputySilhouette, FiveBarGate, SearcherFingerToLips, SheriffTruck, TruckWindowPOV } from "./endingSets";
import { EyeReflectionECU, FlashlightBeam, ForestBackdrop, SearcherNoFace, SoundRipple } from "./forestSets";
import { Guy } from "./guy";
import { Cam, ease, easeIO, lerp, O, on2s, sign, Stage } from "./kit";
import { AmberWaveform, CampaignHat, DeskRadio, TopDownAttentionMap } from "./radioHatSets";
import { S } from "./timing";

const SEVEN_XS = [240, 480, 720, 960, 1200, 1440, 1680];

/* ==================== THE RUN (487.90 - 509.18s) ==================== */

/** Shots 234-238 (487.90-496.70s): Logging road + tiny gate -> back door burst -> max shake sprint -> POV rush -> 1.2s frozen silence */
export const Shot234_238: React.FC<{ v: number }> = ({ v }) => {
  const [a] = S.s234;
  const [, b] = S.s238;
  if (v < a || v >= b) return null;

  if (v < S.s235[0]) {
    return (
      <Stage>
        <ForestBackdrop f={v} seed="s234" fogLevel={1.0} darkness={0.35} />
        <path d="M 760 1080 L 920 790 L 1000 790 L 1160 1080 Z" fill="#94a3b8" opacity={0.45} />
        <FiveBarGate x={960} y={810} s={0.45} />
      </Stage>
    );
  }
  if (v < S.s236[0]) {
    const k = ease(v - S.s235[0], 0, S.s236[0] - S.s235[0]);
    return (
      <Cam t={v - S.s235[0]} dur={S.s236[0] - S.s235[0]} from={[840, 540, 1.15]} to={[1080, 540, 1.15]} f={v}>
        <Stage>
          <ForestBackdrop f={v} seed="s235" fogLevel={1.1} darkness={0.3} />
          <Guy {...HIKER} id="h235" f={on2s(v)} x={lerp(760, 1180, k)} y={960} s={1.15} walk={on2s(v - S.s235[0]) * 2} tilt={12} />
        </Stage>
      </Cam>
    );
  }
  if (v < S.s237[0]) {
    return (
      <Cam t={v - S.s236[0]} dur={S.s237[0] - S.s236[0]} from={[960, 540, 1.15]} to={[960, 520, 1.28]} shake={15} f={v}>
        <Stage>
          <ForestBackdrop f={v} seed="s236" fogLevel={1.15} darkness={0.25} />
          <Guy {...HIKER} id="h236" f={on2s(v)} x={960} y={980} s={1.28} walk={on2s(v - S.s236[0]) * 2.1} tilt={9} brows="worried" mouth="open" />
          <ellipse cx={910} cy={620} rx={48} ry={24} fill="#dbeafe" opacity={0.65} />
        </Stage>
      </Cam>
    );
  }
  if (v < S.s238[0]) {
    const k = ease(v - S.s237[0], 0, S.s238[0] - S.s237[0]);
    return (
      <Cam t={v - S.s237[0]} dur={S.s238[0] - S.s237[0]} from={[960, 540, 1.0]} to={[960, 540, 1.55]} shake={10} f={v}>
        <Stage>
          <ForestBackdrop f={v} seed="s237" fogLevel={1.0} darkness={0.3} />
          <FiveBarGate x={960} y={810} s={lerp(0.55, 1.1, k)} />
        </Stage>
      </Cam>
    );
  }
  // Shot 238: 1.2s frozen silence mid-air
  return (
    <Stage>
      <ForestBackdrop f={0} seed="s238" fogLevel={1.15} darkness={0.35} />
      {SEVEN_XS.map((lx, i) => (
        <FlashlightBeam key={i} x={lx} y={700} angleDeg={90} len={260} spread={54} opacity={0.3} />
      ))}
      <ellipse cx={960} cy={640} rx={58} ry={28} fill="#dbeafe" opacity={0.65} />
    </Stage>
  );
};

/** Shots 239-244 (496.70-509.18s): OTS amber wave fog -> Top-down map #4 -> Hat swings back -> Gate slump -> Post hand -> Breath clouds */
export const Shot239_244: React.FC<{ v: number }> = ({ v }) => {
  const [a] = S.s239;
  const [, b] = S.s244;
  if (v < a || v >= b) return null;

  if (v < S.s240[0]) {
    return (
      <Stage>
        <ForestBackdrop f={v} seed="s239" fogLevel={1.1} darkness={0.4} />
        <AmberWaveform f={v} amp={44} />
        <Guy {...HIKER} id="h239" f={on2s(v)} x={960} y={980} s={1.18} back walk={on2s(v - a) * 1.8} />
      </Stage>
    );
  }
  if (v < S.s241[0]) {
    return (
      <Stage>
        <TopDownAttentionMap f={v} phase="flip" />
      </Stage>
    );
  }
  if (v < S.s242[0]) {
    const turn = easeIO(v - S.s241[0], 0, S.s242[0] - S.s241[0]);
    return (
      <Stage>
        <ForestBackdrop f={v} seed="s241" fogLevel={1.1} darkness={0.5} />
        <CampaignHat x={960} y={320} s={1.0} turnRatio={-1 + turn} />
      </Stage>
    );
  }
  if (v < S.s243[0]) {
    const buckle = ease(v - S.s242[0], 8, 20);
    return (
      <Stage>
        <ForestBackdrop f={v} seed="s242" fogLevel={1.1} darkness={0.35} />
        <FiveBarGate x={960} y={830} s={1.25} />
        <Guy {...HIKER} id="h242" f={on2s(v)} x={760} y={lerp(940, 1020, buckle)} s={1.08} squash={buckle * 0.25} brows="worried" mouth="open" />
      </Stage>
    );
  }
  if (v < S.s244[0]) {
    const slide = ease(v - S.s243[0], 0, S.s244[0] - S.s243[0]);
    return (
      <Stage bg="#14181e">
        <FiveBarGate x={960} y={920} s={2.4} />
        <ellipse cx={640} cy={lerp(360, 740, slide)} rx={44} ry={34} fill={HIKER.skin} stroke={O} strokeWidth={7} />
      </Stage>
    );
  }
  // Shot 244: Slumped at base + breath clouds
  return (
    <Stage>
      <ForestBackdrop f={v} seed="s244" fogLevel={1.2} darkness={0.45} />
      <FiveBarGate x={960} y={840} s={1.2} />
      <Guy {...HIKER} id="h244" f={on2s(v)} x={750} y={1020} s={1.08} squash={0.28} eyes="closed" mouth="open" />
      <ellipse cx={800} cy={680} rx={52} ry={26} fill="#dbeafe" opacity={0.55} />
    </Stage>
  );
};

/* ==================== SILENCE, HEADLIGHTS & THE QUESTION (509.18 - 532.38s) ==================== */

/** Shots 245-249 (509.18-517.58s): Frozen frame -> 4-frame white flash -> Sheriff truck -> Window down -> Backlit deputy */
export const Shot245_249: React.FC<{ v: number }> = ({ v }) => {
  const [a] = S.s245;
  const [, b] = S.s249;
  if (v < a || v >= b) return null;

  if (v < S.s246[0]) {
    return (
      <Stage>
        <ForestBackdrop f={0} seed="s245" fogLevel={1.15} darkness={0.5} />
        <FiveBarGate x={960} y={840} s={1.2} />
        <Guy {...HIKER} id="h245" f={0} x={750} y={1020} s={1.08} squash={0.28} eyes="closed" bob={0} />
      </Stage>
    );
  }
  if (v < S.s247[0]) {
    const t = v - S.s246[0];
    return (
      <Stage bg={t < 6 ? "#ffffff" : "#0e131b"}>
        <circle cx={680} cy={540} r={110} fill="#ffffff" />
        <circle cx={1240} cy={540} r={110} fill="#ffffff" />
      </Stage>
    );
  }
  if (v < S.s248[0]) {
    const roll = ease(v - S.s247[0], 0, S.s248[0] - S.s247[0]);
    return (
      <Stage>
        <ForestBackdrop f={v} seed="s247" fogLevel={0.9} darkness={0.2} />
        <SheriffTruck x={lerp(360, 860, roll)} y={840} s={1.05} />
      </Stage>
    );
  }
  if (v < S.s249[0]) {
    const down = ease(v - S.s248[0], 4, 24);
    return (
      <Cam t={0} dur={1} from={[820, 740, 2.0]} to={[820, 740, 2.0]} f={v}>
        <Stage bg="#0c1118">
          <SheriffTruck x={860} y={840} s={1.05} windowDownK={down} />
        </Stage>
      </Cam>
    );
  }
  // Shot 249: OTS backlit deputy silhouette in flat-brim campaign hat
  return (
    <Stage bg="#0b1017">
      <ForestBackdrop f={v} seed="s249" fogLevel={1.0} darkness={0.4} />
      <DeputySilhouette x={1080} y={640} s={1.45} />
      <Guy {...HIKER} id="h249" f={on2s(v)} x={540} y={1180} s={1.65} back />
    </Stage>
  );
};

/** Shots 250-258 (517.58-532.38s): Lit white face -> Dash LED -> Deputy tilt -> Darting eyes -> ECU mouth -> Rack focus -> 7 lights -> Finger to lips */
export const Shot250_258: React.FC<{ v: number }> = ({ v }) => {
  const [a] = S.s250;
  const [, b] = S.s258;
  if (v < a || v >= b) return null;

  if (v < S.s251[0]) {
    return (
      <Cam t={v - a} dur={S.s251[0] - a} from={[960, 540, 1.25]} to={[960, 520, 1.38]} f={v}>
        <Stage bg="#141b24">
          <Guy {...HIKER} id="h250" f={on2s(v)} x={960} y={1020} s={1.38} eyes="wide" brows="up" mouth="flat" />
        </Stage>
      </Cam>
    );
  }
  if (v < S.s252[0]) {
    return (
      <Cam t={0} dur={1} from={[1075, 475, 2.2]} to={[1075, 475, 2.2]} f={v}>
        <Stage bg="#0a0e14">
          <DeskRadio ledOn />
        </Stage>
      </Cam>
    );
  }
  if (v < S.s253[0]) {
    return (
      <Stage bg="#0b1017">
        <DeputySilhouette x={960} y={660} s={1.75} tiltDeg={8} />
      </Stage>
    );
  }
  if (v < S.s254[0]) {
    const look = Math.sin((v - S.s253[0]) / 4);
    return (
      <Cam t={0} dur={1} from={[960, 480, 1.85]} to={[960, 480, 1.85]} f={v}>
        <Stage bg="#0e141c">
          <Guy {...HIKER} id="h253" f={on2s(v)} x={960} y={1060} s={1.65} eyes="wide" brows="worried" look={look} />
        </Stage>
      </Cam>
    );
  }
  if (v < S.s255[0]) {
    return (
      <Cam t={0} dur={1} from={[960, 495, 1.9]} to={[960, 495, 1.9]} f={v}>
        <Stage bg="#0e141c">
          <Guy {...HIKER} id="h254" f={on2s(v)} x={960} y={1140} s={1.9} eyes="wide" mouth="open" />
        </Stage>
      </Cam>
    );
  }
  if (v < S.s257[0]) {
    return (
      <Stage>
        <ForestBackdrop f={v} seed="s256" fogLevel={1.2} darkness={0.4} />
        {SEVEN_XS.map((lx, i) => (
          <FlashlightBeam key={i} x={lx} y={710} angleDeg={90} len={260} spread={54} opacity={0.38} />
        ))}
      </Stage>
    );
  }
  if (v < S.s258[0]) {
    return (
      <Cam t={v - S.s257[0]} dur={S.s258[0] - S.s257[0]} from={[960, 560, 1.05]} to={[960, 540, 1.24]} f={v}>
        <Stage>
          <ForestBackdrop f={v} seed="s257" fogLevel={1.15} darkness={0.35} />
          {SEVEN_XS.map((sx, i) => (
            <SearcherNoFace key={i} x={sx} y={840} s={0.74} />
          ))}
        </Stage>
      </Cam>
    );
  }
  // Shot 258: 7 hands rise, finger to every lip in 4 frames
  const liftK = ease(v - S.s258[0], 4, 8);
  return (
    <Stage>
      <ForestBackdrop f={v} seed="s258" fogLevel={1.15} darkness={0.35} />
      {SEVEN_XS.map((sx, i) => (
        <SearcherFingerToLips key={i} x={sx} y={840} s={0.78} liftK={liftK} />
      ))}
    </Stage>
  );
};

/* ==================== RADIO, LOOP CLOSES & LAST LINE (532.38 - 561.84s) ==================== */

/** Shots 259-263 (532.38-539.70s): Dash LED brightens -> Grille -> Amber wave -> Triptych -> LED pulse cut */
export const Shot259_263: React.FC<{ v: number }> = ({ v }) => {
  const [a] = S.s259;
  const [, b] = S.s263;
  if (v < a || v >= b) return null;

  if (v < S.s261[0]) {
    return (
      <Cam t={0} dur={1} from={[960, 540, 1.85]} to={[960, 540, 1.85]} shake={v >= S.s260[0] ? 3 : 0} f={v}>
        <Stage bg="#0c1017">
          <DeskRadio ledOn ledBlink f={v} />
        </Stage>
      </Cam>
    );
  }
  if (v < S.s262[0]) {
    return (
      <Stage bg="#0b0805">
        <AmberWaveform f={v} amp={52} />
      </Stage>
    );
  }
  if (v < S.s263[0]) {
    // Triptych: Face | Speaker | 7 Lights
    return (
      <Stage bg="#080b10">
        <Guy {...HIKER} id="h262" f={0} x={320} y={960} s={1.05} eyes="wide" mouth="o" bob={0} />
        <rect x={636} y={0} width={8} height={1080} fill="#334155" />
        <DeskRadio ledOn />
        <rect x={1276} y={0} width={8} height={1080} fill="#334155" />
        {[1400, 1520, 1640, 1760].map((lx, i) => (
          <FlashlightBeam key={i} x={lx} y={540} angleDeg={90} len={220} spread={40} opacity={0.35} />
        ))}
      </Stage>
    );
  }
  return (
    <Cam t={0} dur={1} from={[1075, 475, 2.2]} to={[1075, 475, 2.2]} f={v}>
      <Stage bg="#0c1017">
        <DeskRadio ledOn ledBlink f={v} />
      </Stage>
    </Cam>
  );
};

/** Shots 264-275 + End Card (539.70-561.84s): Cold Open echoes -> Truck POV -> 7 lights dark -> Rear-window hat -> ECU brim void -> Click -> Fiction card */
export const Shot264_276: React.FC<{ v: number }> = ({ v }) => {
  const [a] = S.s264;
  const [, b] = S.s276_endCard;
  if (v < a || v >= b) return null;

  if (v < S.s266[0]) {
    const relay = v >= S.s265[0];
    const active = Math.floor((v - S.s265[0]) / 8) % 7;
    return (
      <Stage>
        <ForestBackdrop f={v} seed="s264" fogLevel={1.15} darkness={0.3} />
        {SEVEN_XS.map((lx, i) => (
          <FlashlightBeam key={i} x={lx} y={705} angleDeg={90 + Math.sin(v / 18) * 12} len={230} spread={48} opacity={0.28} />
        ))}
        {relay && <SoundRipple f={v} x={SEVEN_XS[active]} y={650} dir={1} color="#f59e0b" />}
        <Guy {...HIKER} id="h264" f={on2s(v)} x={960} y={900} s={0.55} back />
      </Stage>
    );
  }
  if (v < S.s267[0]) {
    // Echo of Shot 4: hand over mouth, no crash zoom
    return (
      <Stage>
        <ForestBackdrop f={v} seed="s266" fogLevel={1.25} darkness={0.35} />
        <Guy {...HIKER} id="h266" f={on2s(v)} x={960} y={1020} s={1.45} eyes="wide" brows="up" mouth="o" />
        <path d="M 1032 770 Q 1005 730, 962 702" stroke={O} strokeWidth={9} fill="none" strokeLinecap="round" />
        <ellipse cx={960} cy={698} rx={17} ry={14} fill={HIKER.skin} stroke={O} strokeWidth={5} />
      </Stage>
    );
  }
  if (v < S.s268[0]) return null; // Shot 267: TextCard "DON'T ANSWER."
  if (v < S.s269[0]) {
    // Echo of Shot 5: Dutch tilt, 7 lights blink on 1 by 1
    const t = v - S.s268[0];
    return (
      <Stage>
        <g transform="rotate(-5 960 540)">
          <ForestBackdrop f={v} seed="s268" fogLevel={1.2} darkness={0.3} />
          {SEVEN_XS.map((lx, i) => (t >= i * 8 ? <FlashlightBeam key={i} x={lx} y={690} angleDeg={90} len={260} spread={55} opacity={0.34} /> : null))}
        </g>
      </Stage>
    );
  }
  if (v < S.s270[0]) {
    // Echo of Shot 36: beams creep in lockstep
    const t = v - S.s269[0];
    const k = ease(t, 0, S.s270[0] - S.s269[0]);
    return (
      <Stage bg="#030508">
        <ForestBackdrop f={v} seed="s269" fogLevel={1.1} darkness={0.82} />
        {SEVEN_XS.map((sx, i) => (
          <g key={i}>
            <SearcherNoFace x={sx} y={820 + k * 40} s={0.55 + k * 0.16} />
            <FlashlightBeam x={sx + 25} y={730 + k * 35} angleDeg={90} len={440} spread={115} opacity={0.42} />
          </g>
        ))}
      </Stage>
    );
  }
  if (v < S.s271[0]) return <Stage><EyeReflectionECU f={v} /></Stage>;
  if (v < S.s272[0]) return <Stage><TruckWindowPOV f={v} /></Stage>;
  if (v < S.s273[0]) {
    const dim = 1 - ease(v - S.s272[0], 0, 20);
    return (
      <Stage>
        <ForestBackdrop f={v} seed="s272" fogLevel={1.1} darkness={0.55} />
        {SEVEN_XS.map((lx, i) => (
          <FlashlightBeam key={i} x={lx} y={710} angleDeg={90} len={240} spread={48} opacity={0.35 * dim} />
        ))}
      </Stage>
    );
  }
  if (v < S.s274[0]) {
    const turn = easeIO(v - S.s273[0], 0, S.s274[0] - S.s273[0]);
    return (
      <Stage>
        <ForestBackdrop f={v} seed="s273" fogLevel={1.1} darkness={0.62} />
        <FiveBarGate x={960} y={840} s={0.45} />
        <CampaignHat x={960} y={320} s={0.52} turnRatio={-1 + turn} />
      </Stage>
    );
  }
  if (v < S.s275[0]) {
    // Shot 274: ECU brim filling frame + pure black void underneath (never a face)
    const turn = easeIO(v - S.s274[0], 0, S.s275[0] - S.s274[0]);
    return (
      <Stage bg="#030406">
        <CampaignHat x={960} y={420} s={3.4} turnRatio={turn} />
      </Stage>
    );
  }
  if (v < S.s276_endCard[0]) return <Stage bg="#000">{null}</Stage>;
  // Optional 2s safety/fiction end card
  return (
    <Stage bg="#000">
      <text x={960} y={515} textAnchor="middle" fontFamily={sign} fontSize={32} fontWeight={700} fill="#94a3b8">
        A work of fiction.
      </text>
      <text x={960} y={575} textAnchor="middle" fontFamily={sign} fontSize={28} fontWeight={700} fill="#64748b">
        If you are ever lost in real life, answer search teams.
      </text>
    </Stage>
  );
};
