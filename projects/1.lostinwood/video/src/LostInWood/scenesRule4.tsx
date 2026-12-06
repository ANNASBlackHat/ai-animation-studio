import React from "react";
import { HIKER } from "./cast";
import { FlashlightBeam, ForestBackdrop, SoundRipple, UprightBoots } from "./forestSets";
import { Guy } from "./guy";
import { Cam, ease, easeIO, hand, lerp, O, on2s, rnd, sign, Stage } from "./kit";
import { AmberWaveform, CampaignHat, DeskRadio, FantasyPolaroid, HeightRuler9Ft, TopDownAttentionMap } from "./radioHatSets";
import { MissingFlyer } from "./stationSets";
import { S } from "./timing";

const SEVEN_XS = [240, 480, 720, 960, 1200, 1440, 1680];

/* ==================== SETUP (318.84 - 332.76s) ==================== */

/** Shot 147 (318.84-320.40s): Black tally card, 4th mark scratches in & flickers */
export const Shot147: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s147;
  if (v < a || v >= b) return null;
  const t = v - a;
  const drawK = ease(t, 4, 12);
  const pulse = 0.55 + 0.45 * Math.sin(v * 0.55);
  return (
    <Stage bg="#000">
      <g transform="translate(960 540)">
        <text x={0} y={-90} textAnchor="middle" fontFamily={sign} fontSize={28} fontWeight={700} fill="#94a3b8" letterSpacing={4}>
          RULE 4
        </text>
        {[-90, -30, 30].map((mx, i) => (
          <line key={i} x1={mx} y1={-55} x2={mx} y2={85} stroke="#f6f3ec" strokeWidth={10} strokeLinecap="round" />
        ))}
        <line x1={90} y1={-55} x2={90} y2={lerp(-55, 85, drawK)} stroke="#f59e0b" strokeWidth={12} strokeLinecap="round" opacity={pulse} />
      </g>
    </Stage>
  );
};

/** Shots 148-154 (320.40-332.76s): Dark desk radio -> LED off -> black -> callbacks -> LED glow -> hiss -> static */
export const Shot148_154: React.FC<{ v: number }> = ({ v }) => {
  const [a] = S.s148;
  const [, b] = S.s154;
  if (v < a || v >= b) return null;

  if (v < S.s149[0]) {
    return (
      <Stage bg="#070a0f">
        <rect x={0} y={660} width={1920} height={420} fill="#181c22" stroke={O} strokeWidth={5} />
        <DeskRadio />
      </Stage>
    );
  }
  if (v < S.s150[0]) {
    return (
      <Cam t={0} dur={1} from={[1075, 475, 2.4]} to={[1075, 475, 2.4]} f={v}>
        <Stage bg="#070a0f">
          <DeskRadio ledOn={false} />
        </Stage>
      </Cam>
    );
  }
  if (v < S.s151[0]) return <Stage bg="#000">{null}</Stage>;
  if (v < S.s152[0]) {
    const flash = Math.floor((v - S.s151[0]) / 4) % 2 === 0;
    return (
      <Stage bg="#000">
        {flash ? (
          <text x={960} y={550} textAnchor="middle" fontFamily={hand} fontSize={88} fill="#f6f3ec">
            DON&apos;T ANSWER.
          </text>
        ) : (
          <line x1={960} y1={460} x2={960} y2={620} stroke="#f59e0b" strokeWidth={14} strokeLinecap="round" />
        )}
      </Stage>
    );
  }
  if (v < S.s153[0]) {
    return (
      <Cam t={v - S.s152[0]} dur={S.s153[0] - S.s152[0]} from={[960, 540, 1.05]} to={[960, 540, 1.28]} f={v}>
        <Stage bg="#070a0f">
          <DeskRadio ledOn />
        </Stage>
      </Cam>
    );
  }
  if (v < S.s154[0]) {
    return (
      <Cam t={0} dur={1} from={[880, 540, 2.1]} to={[880, 540, 2.1]} shake={4} f={v}>
        <Stage bg="#070a0f">
          <DeskRadio ledOn />
        </Stage>
      </Cam>
    );
  }
  const t = v - S.s154[0];
  if (t >= 12) return <Stage bg="#000">{null}</Stage>;
  return (
    <Stage bg="#0a0c10">
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
        <rect key={i} x={0} y={rnd(`st-${v}-${i}`) * 1040} width={1920} height={18 + rnd(`sh-${v}-${i}`) * 24} fill="#e2e8f0" opacity={0.45} />
      ))}
    </Stage>
  );
};

/* ==================== THE WARM LIE (332.76 - 366.92s) ==================== */

/** Shots 155-160 (332.76-345.00s): Amber waveform -> amber face -> warm room & friendly boots -> trembling hand -> tears */
export const Shot155_160: React.FC<{ v: number }> = ({ v }) => {
  const [a] = S.s155;
  const [, b] = S.s160;
  if (v < a || v >= b) return null;

  if (v < S.s156[0]) {
    return (
      <Stage bg="#060504">
        <AmberWaveform f={v} />
      </Stage>
    );
  }
  if (v < S.s157[0]) {
    return (
      <Cam t={v - S.s156[0]} dur={S.s157[0] - S.s156[0]} from={[960, 540, 1.3]} to={[960, 530, 1.36]} f={v}>
        <Stage bg="#140e08">
          <Guy {...HIKER} id="h156" f={on2s(v)} x={960} y={1020} s={1.4} brows="up" mouth="flat" />
          <circle cx={960} cy={620} r={220} fill="#f59e0b" opacity={0.14} />
        </Stage>
      </Cam>
    );
  }
  if (v < S.s158[0]) {
    return (
      <Stage bg="#1a120b">
        <DeskRadio ledOn ledBlink f={v} />
        <AmberWaveform f={v} amp={34} />
      </Stage>
    );
  }
  if (v < S.s159[0]) {
    return (
      <Stage bg="#2a1d12">
        <rect x={0} y={760} width={1920} height={320} fill="#4a3524" stroke={O} strokeWidth={5} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <UprightBoots key={i} x={320 + i * 240} y={820} s={1.05} />
        ))}
      </Stage>
    );
  }
  if (v < S.s160[0]) {
    return (
      <Stage bg="#1a120b">
        <DeskRadio ledOn />
        <path d="M 620 620 L 890 580" stroke={HIKER.skin} strokeWidth={46} strokeLinecap="round" />
      </Stage>
    );
  }
  return (
    <Cam t={v - S.s160[0]} dur={S.s160[1] - S.s160[0]} from={[960, 520, 1.38]} to={[960, 515, 1.44]} f={v}>
      <Stage bg="#1f150c">
        <Guy {...HIKER} id="h160" f={on2s(v)} x={960} y={1020} s={1.45} eyes="dot" brows="worried" mouth="smile" />
        <path d="M 1004 652 C 1010 666, 1004 676, 998 666 Z" fill="#93c5fd" stroke={O} strokeWidth={2} />
      </Stage>
    </Cam>
  );
};

/** Shots 161-164 (345.00-352.00s): Warm Polaroid ranger -> Cold window POV (fair-play plant) -> Gate crop -> PTT button */
export const Shot161_164: React.FC<{ v: number }> = ({ v }) => {
  const [a] = S.s161;
  const [, b] = S.s164;
  if (v < a || v >= b) return null;

  if (v < S.s162[0]) return <Stage><FantasyPolaroid variant="ranger" f={v} /></Stage>;
  if (v < S.s163[0]) {
    return (
      <Stage>
        <ForestBackdrop f={v} seed="s162" fogLevel={1.2} darkness={0.35} />
        {SEVEN_XS.map((lx, i) => (
          <FlashlightBeam key={i} x={lx} y={710} angleDeg={90 + Math.sin(v / 18) * 10} len={230} spread={48} opacity={0.32} />
        ))}
        {/* Fair-play plant: very faint, slightly-too-tall shape at far right */}
        <rect x={1690} y={240} width={54} height={460} fill="#06080c" opacity={0.28} />
      </Stage>
    );
  }
  if (v < S.s164[0]) {
    return (
      <Cam t={0} dur={1} from={[1160, 520, 1.5]} to={[1160, 520, 1.5]} f={v}>
        <Stage><FantasyPolaroid variant="gate" f={v} /></Stage>
      </Cam>
    );
  }
  return (
    <Cam t={v - S.s164[0]} dur={S.s164[1] - S.s164[0]} from={[1078, 586, 2.2]} to={[1078, 586, 2.3]} f={v}>
      <Stage bg="#1a120b">
        <DeskRadio ledOn />
        <circle cx={1078} cy={510} r={22} fill={HIKER.skin} stroke={O} strokeWidth={5} />
      </Stage>
    </Cam>
  );
};

/** Shots 165-172 (352.00-366.92s): Wave leans -> walkTwo fantasy -> gentle name -> mother fantasy -> tears -> thumb sinks */
export const Shot165_172: React.FC<{ v: number }> = ({ v }) => {
  const [a] = S.s165;
  const [, b] = S.s172;
  if (v < a || v >= b) return null;

  if (v < S.s166[0]) return <Stage bg="#120c06"><AmberWaveform f={v} amp={58} lean={1} /></Stage>;
  if (v < S.s167[0]) return <Stage><FantasyPolaroid variant="walkTwo" f={v} /></Stage>;
  if (v < S.s168[0]) {
    return (
      <Stage bg="#140d07">
        <DeskRadio ledOn ledBlink f={v} />
        <text x={960} y={320} textAnchor="middle" fontFamily={hand} fontSize={78} fill="#fef3c7">
          [Your Name]
        </text>
      </Stage>
    );
  }
  if (v < S.s169[0]) return <Stage><FantasyPolaroid variant="mother" f={v} /></Stage>;
  if (v < S.s170[0]) {
    return (
      <Cam t={0} dur={1} from={[960, 500, 1.55]} to={[960, 500, 1.55]} f={v}>
        <Stage bg="#1f150c">
          <Guy {...HIKER} id="h169" f={on2s(v)} x={960} y={1020} s={1.5} eyes="dot" brows="worried" mouth="o" />
        </Stage>
      </Cam>
    );
  }
  if (v < S.s172[0]) {
    return (
      <Stage bg="#1a120b">
        <DeskRadio ledOn />
        <path d="M 620 640 L 1040 590" stroke={HIKER.skin} strokeWidth={46} strokeLinecap="round" />
      </Stage>
    );
  }
  return (
    <Cam t={v - S.s172[0]} dur={S.s172[1] - S.s172[0]} from={[1078, 586, 2.35]} to={[1078, 586, 2.45]} f={v}>
      <Stage bg="#1a120b">
        <DeskRadio ledOn pressed />
        <circle cx={1078} cy={585} r={24} fill={HIKER.skin} stroke={O} strokeWidth={5} />
        <circle cx={1082} cy={578} r={5} fill="#f59e0b" />
      </Stage>
    </Cam>
  );
};

/* ==================== THE TURN & THE HAT (366.92 - 388.28s) ==================== */

/** Shots 173-178 (366.92-377.00s): Eyes slide -> window lights -> tilt up treeline -> beam catches tan hat -> 9ft ruler */
export const Shot173_178: React.FC<{ v: number }> = ({ v }) => {
  const [a] = S.s173;
  const [, b] = S.s178;
  if (v < a || v >= b) return null;

  if (v < S.s174[0]) {
    return (
      <Cam t={0} dur={1} from={[960, 480, 1.75]} to={[960, 480, 1.75]} f={v}>
        <Stage bg="#0c1118">
          <Guy {...HIKER} id="h173" f={on2s(v)} x={960} y={1060} s={1.65} eyes="wide" brows="worried" look={1} />
        </Stage>
      </Cam>
    );
  }
  if (v < S.s175[0]) {
    return (
      <Stage>
        <ForestBackdrop f={v} seed="s174" fogLevel={1.2} darkness={0.4} />
        {SEVEN_XS.map((lx, i) => (
          <FlashlightBeam key={i} x={lx} y={710} angleDeg={90} len={230} spread={48} opacity={0.34} />
        ))}
      </Stage>
    );
  }
  if (v < S.s176[0]) {
    return (
      <Cam t={v - S.s175[0]} dur={S.s176[0] - S.s175[0]} from={[960, 620, 1.05]} to={[960, 320, 1.05]} f={v}>
        <Stage>
          <ForestBackdrop f={v} seed="s175" fogLevel={1.1} darkness={0.45} />
        </Stage>
      </Cam>
    );
  }
  if (v < S.s177[0]) {
    const beamUp = ease(v - S.s176[0], 0, 12);
    return (
      <Stage>
        <ForestBackdrop f={v} seed="s176" fogLevel={1.1} darkness={0.55} />
        <CampaignHat x={1360} y={290} s={0.95} />
        <FlashlightBeam x={1200} y={710} angleDeg={lerp(-90, -72, beamUp)} len={520} spread={95} opacity={0.42} />
      </Stage>
    );
  }
  if (v < S.s178[0]) {
    return (
      <Cam t={0} dur={1} from={[1360, 320, 1.8]} to={[1360, 320, 1.8]} f={v}>
        <Stage bg="#080b10">
          <CampaignHat x={1360} y={290} s={1.1} />
        </Stage>
      </Cam>
    );
  }
  // Shot 178: 6 ft vs 9 ft+ ruler
  const drawK = ease(v - S.s178[0], 0, 24);
  return (
    <Stage>
      <ForestBackdrop f={v} seed="s178" fogLevel={1.1} darkness={0.55} />
      <Guy {...HIKER} id="h178" f={0} x={820} y={820} s={0.85} back bob={0} />
      <CampaignHat x={1320} y={280} s={0.95} />
      <HeightRuler9Ft drawK={drawK} />
    </Stage>
  );
};

/** Shots 179-184 (377.00-388.28s): Hat sways, needles frozen -> arm raises radio into blank dark -> match cut to desk speaker */
export const Shot179_184: React.FC<{ v: number }> = ({ v }) => {
  const [a] = S.s179;
  const [, b] = S.s184;
  if (v < a || v >= b) return null;
  const sway = Math.sin(v / 14) * 7;

  if (v < S.s181[0]) {
    return (
      <Stage>
        <ForestBackdrop f={0} seed="s179" fogLevel={1.0} darkness={0.55} />
        <CampaignHat x={1320} y={280} s={0.95} swayDeg={sway} />
      </Stage>
    );
  }
  if (v < S.s184[0]) {
    const armK = v >= S.s182[0] ? ease(v - S.s182[0], 0, 36) : 0;
    return (
      <Cam t={v - S.s181[0]} dur={S.s184[0] - S.s181[0]} from={[1320, 340, 1.35]} to={[1320, 440, 1.45]} f={v}>
        <Stage bg="#080b10">
          <CampaignHat x={1320} y={280} s={1.0} swayDeg={sway * 0.5} armRaiseK={armK} />
        </Stage>
      </Cam>
    );
  }
  // Shot 184: Match cut to desk speaker
  return (
    <Stage bg="#0c1017">
      <DeskRadio ledOn ledBlink f={v} />
    </Stage>
  );
};

/* ==================== SEARCHERS GET LOUD & BACKWARDS (388.28 - 418.08s) ==================== */

/** Shots 185-192 (388.28-403.08s): 4 flash-cuts -> lights jitter -> sound bars pile -> 7x name stack -> hat turns toward them */
export const Shot185_192: React.FC<{ v: number }> = ({ v }) => {
  const [a] = S.s185;
  const [, b] = S.s192;
  if (v < a || v >= b) return null;

  if (v < S.s186[0]) {
    const showHat = Math.floor((v - a) / 10) % 2 === 1;
    return showHat ? (
      <Stage bg="#080b10"><CampaignHat x={960} y={320} s={1.1} armRaiseK={1} /></Stage>
    ) : (
      <Stage bg="#0c1017"><DeskRadio ledOn ledBlink f={v} /></Stage>
    );
  }
  if (v < S.s188[0]) {
    const jitter = v >= S.s187[0];
    return (
      <Stage>
        <ForestBackdrop f={v} seed="s186" fogLevel={1.2} darkness={0.4} />
        {SEVEN_XS.map((lx, i) => (
          <FlashlightBeam
            key={i}
            x={lx + (jitter ? Math.sin(v * 0.9 + i * 2) * 18 : 0)}
            y={710}
            angleDeg={90 + (jitter ? Math.cos(v * 1.1 + i) * 24 : 0)}
            len={280}
            spread={62}
            opacity={0.4}
          />
        ))}
      </Stage>
    );
  }
  if (v < S.s189[0]) {
    return (
      <Stage bg="#0b0f14">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <SoundRipple key={i} f={v + i * 3} x={420 + i * 180} y={540} dir={i % 2 === 0 ? 1 : -1} color="#f59e0b" />
        ))}
      </Stage>
    );
  }
  if (v < S.s190[0]) {
    return (
      <Stage bg="#090c10">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <text
            key={i}
            x={960 + Math.sin(i * 2.1) * 48}
            y={540 + Math.cos(i * 1.7) * 36}
            textAnchor="middle"
            fontFamily={hand}
            fontSize={84}
            fill={i % 2 === 0 ? "#f59e0b" : "#f8fafc"}
            opacity={0.78}
          >
            [YOUR NAME]!
          </text>
        ))}
      </Stage>
    );
  }
  if (v < S.s191[0]) {
    const whip = Math.floor((v - S.s190[0]) / 12) % 3;
    return (
      <Stage bg="#06080c">
        {SEVEN_XS.map((lx, i) => (
          <FlashlightBeam key={i} x={lx} y={700} angleDeg={60 + whip * 30} len={440} spread={90} opacity={0.45} />
        ))}
      </Stage>
    );
  }
  if (v < S.s192[0]) {
    return (
      <Stage bg="#090c10">
        <Guy {...HIKER} id="h191" f={on2s(v)} x={960} y={980} s={1.2} eyes="wide" brows="worried" mouth="flat" />
      </Stage>
    );
  }
  // Shot 192: Hat slowly turns toward the lights
  const turn = easeIO(v - S.s192[0], 0, b - S.s192[0]);
  return (
    <Stage>
      <ForestBackdrop f={v} seed="s192" fogLevel={1.2} darkness={0.45} />
      {SEVEN_XS.map((lx, i) => (
        <FlashlightBeam key={i} x={lx} y={710} angleDeg={90 + Math.sin(v * 0.8 + i) * 22} len={320} spread={70} opacity={0.48} />
      ))}
      <CampaignHat x={1320} y={290} s={0.95} turnRatio={-turn} />
    </Stage>
  );
};

/** Shots 193-200 (403.08-418.08s): VHS rewind -> Top-down map #3 -> Split -> Counter 0:01-0:03 -> Hat facing away -> Black */
export const Shot193_200: React.FC<{ v: number }> = ({ v }) => {
  const [a] = S.s193;
  const [, b] = S.s200;
  if (v < a || v >= b) return null;

  if (v < S.s194[0]) {
    const idx = Math.floor(((v - a) / (S.s194[0] - a)) * 4);
    return (
      <Stage bg="#0a0d12">
        {idx === 0 && SEVEN_XS.map((lx, i) => <FlashlightBeam key={i} x={lx} y={700} angleDeg={90} len={260} spread={54} opacity={0.4} />)}
        {idx === 1 && <MissingFlyer year="TODAY" isHiker crooked />}
        {idx === 2 && <SoundRipple f={v} x={960} y={540} dir={1} color="#f59e0b" />}
        {idx === 3 && <Guy {...HIKER} id="h193" f={0} x={960} y={980} s={1.2} eyes="wide" />}
        <text x={140} y={110} fontFamily={sign} fontSize={38} fontWeight={700} fill="#f8fafc">
          ◀◀ REW
        </text>
      </Stage>
    );
  }
  if (v < S.s197[0]) {
    const phase = v < S.s195[0] ? "flip" : v < S.s196[0] ? "pulse" : "snap";
    return (
      <Stage>
        <TopDownAttentionMap f={v} phase={phase} />
      </Stage>
    );
  }
  if (v < S.s198[0]) {
    return (
      <Stage bg="#0b0f14">
        <TopDownAttentionMap f={v} phase="snap" />
        <rect x={956} y={0} width={8} height={1080} fill="#334155" />
        <rect x={964} y={0} width={960} height={1080} fill="#080b10" />
        <CampaignHat x={1440} y={340} s={1.0} turnRatio={-1} />
      </Stage>
    );
  }
  if (v < S.s199[0]) {
    const sec = Math.min(3, 1 + Math.floor((v - S.s198[0]) / 30));
    return (
      <Stage bg="#0c1017">
        <DeskRadio ledOn={false} />
        <text x={960} y={240} textAnchor="middle" fontFamily={sign} fontSize={68} fontWeight={700} fill="#f8fafc">
          0:0{sec}
        </text>
      </Stage>
    );
  }
  if (v < S.s200[0]) {
    return (
      <Stage>
        <ForestBackdrop f={v} seed="s199" fogLevel={1.1} darkness={0.6} />
        <CampaignHat x={1320} y={290} s={0.95} turnRatio={-1} />
      </Stage>
    );
  }
  return <Stage bg="#000">{null}</Stage>;
};
