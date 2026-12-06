import React from "react";
import { HIKER } from "./cast";
import { FlashlightBeam, ForestBackdrop, PhoneProp, SearcherNoFace, UprightBoots } from "./forestSets";
import { Guy } from "./guy";
import { Cam, ease, easeIO, lerp, O, on2s, sign, Stage } from "./kit";
import { CrossedLampIcon, MissingFlyer, PhoneConeReveal, PhoneGalleryUI, StationExterior, TornLogbook } from "./stationSets";
import { S } from "./timing";

const SEVEN_XS = [240, 480, 720, 960, 1200, 1440, 1680];

/* ==================== ARRIVAL (226.64 - 238.76s) ==================== */

/** Shot 103 (226.64-228.00s): Black tally card, 3rd mark scratches in beside "RULE 3" */
export const Shot103: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s103;
  if (v < a || v >= b) return null;
  const drawK = ease(v - a, 4, 14);
  return (
    <Stage bg="#000">
      <g transform="translate(960 540)">
        <text x={0} y={-90} textAnchor="middle" fontFamily={sign} fontSize={28} fontWeight={700} fill="#94a3b8" letterSpacing={4}>
          RULE 3
        </text>
        <line x1={-60} y1={-55} x2={-60} y2={85} stroke="#f6f3ec" strokeWidth={10} strokeLinecap="round" />
        <line x1={0} y1={-55} x2={0} y2={85} stroke="#f6f3ec" strokeWidth={10} strokeLinecap="round" />
        <line x1={60} y1={-55} x2={60} y2={lerp(-55, 85, drawK)} stroke="#f6f3ec" strokeWidth={10} strokeLinecap="round" />
      </g>
    </Stage>
  );
};

/** Shot 104 (228.00-229.80s): Low angle uphill, hiker scrambles up slope */
export const Shot104: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s104;
  if (v < a || v >= b) return null;
  const t = v - a;
  const k = easeIO(t, 0, b - a);
  return (
    <Cam t={t} dur={b - a} from={[960, 580, 1.1]} to={[960, 500, 1.18]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s104" fogLevel={1.0} darkness={0.35} />
        <path d="M -100 960 L 2020 680 L 2020 1180 L -100 1180 Z" fill="#1e241e" stroke={O} strokeWidth={5} />
        <Guy {...HIKER} id="h104" f={on2s(v)} x={lerp(640, 1180, k)} y={lerp(940, 820, k)} s={lerp(1.12, 0.96, k)} walk={on2s(t) * 1.6} tilt={12} />
      </Stage>
    </Cam>
  );
};

/** Shot 105 (229.80-231.60s): Black, chalk-scratch lamp icon gets crossed out */
export const Shot105: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s105;
  if (v < a || v >= b) return null;
  const crossK = ease(v - a, 18, 16);
  return (
    <Stage bg="#000">
      <CrossedLampIcon crossK={crossK} />
    </Stage>
  );
};

/** Shot 106-107 (231.60-235.00s): Wide from below on tin-roof station, then slow pan along roof */
export const Shot106_107: React.FC<{ v: number }> = ({ v }) => {
  const [a] = S.s106;
  const [, b] = S.s107;
  if (v < a || v >= b) return null;
  const isRoof = v >= S.s107[0];
  return (
    <Cam t={isRoof ? v - S.s107[0] : v - a} dur={b - a} from={isRoof ? [780, 360, 1.6] : [960, 560, 1.0]} to={isRoof ? [1160, 360, 1.6] : [960, 540, 1.05]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s106" fogLevel={0.9} darkness={0.35} />
        <StationExterior />
      </Stage>
    </Cam>
  );
};

/** Shot 108-109 (235.00-238.76s): Door ajar + hand pushes open, then door swings shut to black */
export const Shot108_109: React.FC<{ v: number }> = ({ v }) => {
  const [a] = S.s108;
  const [, b] = S.s109;
  if (v < a || v >= b) return null;
  const isShutting = v >= S.s109[0];
  if (!isShutting) {
    const openK = ease(v - a, 8, 24) * 0.6;
    return (
      <Cam t={v - a} dur={S.s108[1] - a} from={[740, 670, 1.65]} to={[740, 670, 1.75]} f={v}>
        <Stage>
          <ForestBackdrop f={v} seed="s108" fogLevel={0.8} darkness={0.4} />
          <StationExterior doorOpenK={openK} />
        </Stage>
      </Cam>
    );
  }
  const shutK = ease(v - S.s109[0], 0, b - S.s109[0] - 8);
  return (
    <Stage bg="#000">
      <rect x={lerp(760, 960, shutK)} y={120} width={lerp(420, 0, shutK)} height={840} fill="#3a4c61" opacity={1 - shutK} />
    </Stage>
  );
};

/* ==================== INSIDE, IN THE DARK (238.76 - 252.16s) ==================== */

/** Shot 110 (238.76-240.00s): Pure black */
export const Shot110: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s110;
  if (v < a || v >= b) return null;
  return <Stage bg="#000">{null}</Stage>;
};

/** Shot 111 (240.00-242.40s): Macro in phone cone — dust motes & stale smoke */
export const Shot111: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s111;
  if (v < a || v >= b) return null;
  const t = v - a;
  return (
    <Stage bg="#020305">
      <PhoneConeReveal id="c111" cx={960} cy={520} r={420}>
        <rect x={0} y={0} width={1920} height={1080} fill="#25211d" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <circle key={i} cx={720 + i * 70 + Math.sin(t / 12 + i) * 20} cy={380 + (i % 3) * 110 - t * 1.4} r={4 + (i % 3) * 2} fill="#e2e8f0" opacity={0.6} />
        ))}
        <ellipse cx={960 + Math.sin(t / 18) * 35} cy={380} rx={260} ry={75} fill="#94a3b8" opacity={0.28} />
      </PhoneConeReveal>
    </Stage>
  );
};

/** Shot 112 (242.40-244.50s): Cone sweeps walls — shelves, cold stove, map */
export const Shot112: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s112;
  if (v < a || v >= b) return null;
  const cx = lerp(460, 1460, easeIO(v - a, 0, b - a));
  return (
    <Stage bg="#020305">
      <PhoneConeReveal id="c112" cx={cx} cy={520} r={340}>
        <rect x={0} y={0} width={1920} height={1080} fill="#28231e" />
        {/* Shelves */}
        <rect x={320} y={360} width={340} height={24} fill="#5c4633" stroke={O} strokeWidth={4} />
        <rect x={320} y={480} width={340} height={24} fill="#5c4633" stroke={O} strokeWidth={4} />
        {/* Cold stove */}
        <rect x={840} y={480} width={220} height={280} rx={10} fill="#334155" stroke={O} strokeWidth={6} />
        <rect x={925} y={100} width={50} height={380} fill="#1e293b" stroke={O} strokeWidth={5} />
        {/* Wall map */}
        <rect x={1280} y={320} width={340} height={240} fill="#e8dfd0" stroke={O} strokeWidth={5} />
      </PhoneConeReveal>
    </Stage>
  );
};

/** Shot 113 (244.50-246.40s): Cone slides along floor, catches one boot toe */
export const Shot113: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s113;
  if (v < a || v >= b) return null;
  const cx = lerp(520, 1180, easeIO(v - a, 0, b - a));
  return (
    <Stage bg="#020305">
      <PhoneConeReveal id="c113" cx={cx} cy={780} r={300}>
        <rect x={0} y={640} width={1920} height={440} fill="#362c24" />
        <UprightBoots x={1180} y={820} s={1.45} />
      </PhoneConeReveal>
    </Stage>
  );
};

/** Shots 114-115 (246.40-250.60s): Symmetrical wide reveal of dozens of laced boots + empty gap at end */
export const Shot114_115: React.FC<{ v: number }> = ({ v }) => {
  const [a] = S.s114;
  const [, b] = S.s115;
  if (v < a || v >= b) return null;
  const isDolly = v >= S.s115[0];
  const dollyX = isDolly ? lerp(960, 1280, easeIO(v - S.s115[0], 0, b - S.s115[0])) : 960;
  return (
    <Cam t={v - a} dur={1} from={[dollyX, 580, isDolly ? 1.25 : 1.0]} to={[dollyX, 580, isDolly ? 1.25 : 1.0]} f={v}>
      <Stage bg="#020305">
        <PhoneConeReveal id="c114" cx={dollyX} cy={680} r={isDolly ? 540 : 780}>
          <rect x={-100} y={0} width={2120} height={1080} fill="#26201b" />
          <rect x={-100} y={760} width={2120} height={320} fill="#3a3028" stroke={O} strokeWidth={5} />
          {/* Dozens of pairs in a perfect row, ending with 1 empty gap */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <UprightBoots key={i} x={280 + i * 165} y={820} s={1.05} />
          ))}
          {/* Empty gap at x=1600 */}
          <rect x={1535} y={808} width={130} height={24} rx={4} fill="none" stroke="#64748b" strokeWidth={2.5} strokeDasharray="8 6" opacity={0.5} />
        </PhoneConeReveal>
      </Stage>
    </Cam>
  );
};

/** Shot 116 (250.60-252.16s): Cone swings to desk with unlit lamp */
export const Shot116: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s116;
  if (v < a || v >= b) return null;
  return (
    <Stage bg="#020305">
      <PhoneConeReveal id="c116" cx={960} cy={520} r={360}>
        <rect x={0} y={0} width={1920} height={1080} fill="#26201b" />
        {/* Desk */}
        <rect x={540} y={660} width={840} height={340} fill="#4f3b2c" stroke={O} strokeWidth={6} />
        {/* Unlit lamp */}
        <polygon points="900,440 1020,440 1055,540 865,540" fill="#64748b" stroke={O} strokeWidth={5} />
        <rect x={948} y={540} width={24} height={105} fill="#334155" stroke={O} strokeWidth={4} />
        <ellipse cx={960} cy={650} rx={68} ry={16} fill="#334155" stroke={O} strokeWidth={5} />
      </PhoneConeReveal>
    </Stage>
  );
};

/* ==================== THE SWITCH (252.16 - 262.24s) ==================== */

/** Shots 117-118 (252.16-255.40s): Macro lamp base + trembling fingertip on switch */
export const Shot117_118: React.FC<{ v: number }> = ({ v }) => {
  const [a] = S.s117;
  const [, b] = S.s118;
  if (v < a || v >= b) return null;
  const isECU = v >= S.s118[0];
  const jx = isECU ? Math.sin(v * 2.1) * 4 : 0;
  const handX = isECU ? 860 + jx : lerp(580, 840, ease(v - a, 4, 30));
  return (
    <Cam t={v - a} dur={1} from={[960, 560, isECU ? 1.55 : 1.15]} to={[960, 560, isECU ? 1.55 : 1.15]} f={v}>
      <Stage bg="#020305">
        <PhoneConeReveal id="c117" cx={960} cy={560} r={420}>
          <rect x={0} y={0} width={1920} height={1080} fill="#26201b" />
          <ellipse cx={1020} cy={650} rx={120} ry={34} fill="#334155" stroke={O} strokeWidth={6} />
          <rect x={990} y={560} width={36} height={60} rx={6} fill="#dc2626" stroke={O} strokeWidth={4} />
          {/* Hand & fingertip */}
          <path d={`M ${handX - 280} 620 L ${handX} 590`} stroke={HIKER.skin} strokeWidth={44} strokeLinecap="round" />
          <circle cx={handX} cy={590} r={22} fill={HIKER.skin} stroke={O} strokeWidth={5} />
        </PhoneConeReveal>
      </Stage>
    </Cam>
  );
};

/** Shots 119-121 (255.40-262.24s): Whip to window, then exterior ridge with 7 lights climbing */
export const Shot119_121: React.FC<{ v: number }> = ({ v }) => {
  const [a] = S.s119;
  const [, b] = S.s121;
  if (v < a || v >= b) return null;
  const isExt = v >= S.s121[0];
  const climb = easeIO(v - a, 0, b - a);
  return (
    <Cam t={v - a} dur={b - a} from={[960, 540, isExt ? 1.0 : 1.2]} to={[960, 520, isExt ? 1.06 : 1.25]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s120" fogLevel={1.1} darkness={0.35} />
        {SEVEN_XS.map((lx, i) => (
          <FlashlightBeam key={i} x={lx} y={lerp(760, 620, climb)} angleDeg={90} len={220} spread={48} opacity={0.38} />
        ))}
        {isExt && <line x1={220} y1={760} x2={1700} y2={620} stroke="#fbbf24" strokeWidth={3} strokeDasharray="10 10" opacity={0.45} />}
        {!isExt && (
          <g fill="none" stroke="#1c1814" strokeWidth={48}>
            <rect x={0} y={0} width={1920} height={1080} />
            <line x1={960} y1={0} x2={960} y2={1080} strokeWidth={18} />
            <line x1={0} y1={540} x2={1920} y2={540} strokeWidth={18} />
          </g>
        )}
      </Stage>
    </Cam>
  );
};

/* ==================== THE FLYER WALL (262.24 - 299.68s) ==================== */

/** Shot 122 (262.24-264.20s): Close, face in phone glow */
export const Shot122: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s122;
  if (v < a || v >= b) return null;
  return (
    <Cam t={v - a} dur={b - a} from={[960, 580, 1.32]} to={[960, 560, 1.38]} f={v}>
      <Stage bg="#05070a">
        <Guy {...HIKER} id="h122" f={on2s(v)} x={960} y={1040} s={1.4} brows="worried" mouth="flat" armR={115} handR={<PhoneProp y={-20} s={0.95} />} />
        <ellipse cx={960} cy={670} rx={170} ry={145} fill="#fbbf24" opacity={0.14} />
      </Stage>
    </Cam>
  );
};

/** Shots 123-124 (264.20-268.28s): Cone climbs wall to corkboard buried in flyers */
export const Shot123_124: React.FC<{ v: number }> = ({ v }) => {
  const [a] = S.s123;
  const [, b] = S.s124;
  if (v < a || v >= b) return null;
  const isWide = v >= S.s124[0];
  const cy = isWide ? 540 : lerp(760, 540, easeIO(v - a, 0, S.s123[1] - a));
  return (
    <Stage bg="#020305">
      <PhoneConeReveal id="c123" cx={960} cy={cy} r={isWide ? 720 : 380}>
        <rect x={0} y={0} width={1920} height={1080} fill="#26201b" />
        {/* Corkboard */}
        <rect x={320} y={160} width={1280} height={760} fill="#9c7a4c" stroke="#4a3724" strokeWidth={24} />
        {[-380, -190, 0, 190, 380].map((dx, i) => (
          <g key={i} transform={`translate(${dx} ${(i % 2) * 80 - 40}) scale(0.32)`}>
            <MissingFlyer year={["1987", "1994", "2009", "TODAY", "1999"][i]} portraitSeed={i} isHiker={i === 3} crooked={i === 3} />
          </g>
        ))}
      </PhoneConeReveal>
    </Stage>
  );
};

/** Shots 125-130 (268.28-281.50s): Document Mode — rapid flips, 1987, 1994, 2009, match-cuts, underline */
export const Shot125_130: React.FC<{ v: number }> = ({ v }) => {
  const [a] = S.s125;
  const [, b] = S.s130;
  if (v < a || v >= b) return null;

  if (v < S.s126[0]) {
    const idx = Math.floor(((v - a) / (S.s126[0] - a)) * 4);
    return (
      <Stage bg="#e8dfd0">
        <MissingFlyer year={["1983", "1991", "2002", "2014"][idx]} portraitSeed={idx} />
      </Stage>
    );
  }
  if (v < S.s127[0]) return <Stage bg="#e8dfd0"><MissingFlyer year="1987" paperColor="#ebe0c5" portraitSeed={0} /></Stage>;
  if (v < S.s128[0]) return <Stage bg="#e8dfd0"><MissingFlyer year="1994" paperColor="#f0e7d5" portraitSeed={1} /></Stage>;
  if (v < S.s129[0]) return <Stage bg="#e8dfd0"><MissingFlyer year="2009" paperColor="#f6f2ea" portraitSeed={2} /></Stage>;
  if (v < S.s130[0]) {
    const idx = Math.floor(((v - S.s129[0]) / (S.s130[0] - S.s129[0])) * 3);
    return (
      <Cam t={0} dur={1} from={[960, 785, 1.8]} to={[960, 785, 1.8]} f={v}>
        <Stage bg="#e8dfd0">
          <MissingFlyer year={["1987", "1994", "2009"][idx]} portraitSeed={idx} />
        </Stage>
      </Cam>
    );
  }
  return (
    <Cam t={0} dur={1} from={[960, 785, 1.85]} to={[960, 785, 1.85]} f={v}>
      <Stage bg="#e8dfd0">
        <MissingFlyer year="2009" portraitSeed={2} underlineLastSeen />
      </Stage>
    </Cam>
  );
};

/** Shots 131-133 (281.50-288.50s): Center crooked flyer -> pin macro -> hiker face resolves */
export const Shot131_133: React.FC<{ v: number }> = ({ v }) => {
  const [a] = S.s131;
  const [, b] = S.s133;
  if (v < a || v >= b) return null;
  const isPin = v >= S.s132[0] && v < S.s133[0];
  const isFace = v >= S.s133[0];
  const reveal = isFace ? ease(v - S.s133[0], 4, 24) : 0.15;
  return (
    <Cam t={v - a} dur={b - a} from={isPin ? [960, 220, 2.1] : [960, 540, 1.05]} to={isPin ? [960, 220, 2.2] : [960, 480, 1.35]} f={v}>
      <Stage bg="#020305">
        <PhoneConeReveal id="c131" cx={960} cy={isPin ? 240 : 480} r={540}>
          <rect x={0} y={0} width={1920} height={1080} fill="#9c7a4c" />
          <MissingFlyer year="TODAY" isHiker crooked revealFace={reveal} />
        </PhoneConeReveal>
      </Stage>
    </Cam>
  );
};

/** Shots 134-136 (288.50-296.00s): Daylight trailhead photo -> Phone Gallery "Shared with: 0" -> Date line */
export const Shot134_136: React.FC<{ v: number }> = ({ v }) => {
  const [a] = S.s134;
  const [, b] = S.s136;
  if (v < a || v >= b) return null;
  if (v < S.s135[0]) {
    return (
      <Stage bg="#cbd5e1">
        <rect x={0} y={0} width={1920} height={1080} fill="#b8c9d9" />
        <Guy {...HIKER} id="h134" f={0} x={960} y={980} s={1.35} mouth="smile" bob={0} />
      </Stage>
    );
  }
  if (v < S.s136[0]) {
    return (
      <Stage bg="#0b0f14">
        <PhoneGalleryUI />
      </Stage>
    );
  }
  return (
    <Cam t={0} dur={1} from={[960, 740, 1.65]} to={[960, 740, 1.65]} f={v}>
      <Stage bg="#e8dfd0">
        <MissingFlyer year="TODAY" dateText="OCT 12 — TODAY" isHiker crooked underlineLastSeen />
      </Stage>
    </Cam>
  );
};

/** Shot 137 (296.00-299.68s): Slow pull-back, his flyer among all others, him tiny in front */
export const Shot137: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s137;
  if (v < a || v >= b) return null;
  const k = easeIO(v - a, 0, b - a);
  return (
    <Cam t={v - a} dur={b - a} from={[960, 540, 1.25]} to={[960, 540, 1.0]} f={v}>
      <Stage bg="#020305">
        <PhoneConeReveal id="c137" cx={960} cy={540} r={lerp(520, 780, k)}>
          <rect x={0} y={0} width={1920} height={1080} fill="#26201b" />
          <rect x={320} y={160} width={1280} height={760} fill="#9c7a4c" stroke="#4a3724" strokeWidth={24} />
          {[-380, -190, 0, 190, 380].map((dx, i) => (
            <g key={i} transform={`translate(${dx} ${(i % 2) * 80 - 40}) scale(0.32)`}>
              <MissingFlyer year={["1987", "1994", "TODAY", "2009", "2014"][i]} portraitSeed={i} isHiker={i === 2} crooked={i === 2} />
            </g>
          ))}
          <Guy {...HIKER} id="h137" f={on2s(v)} x={960} y={1020} s={0.72} back />
        </PhoneConeReveal>
      </Stage>
    </Cam>
  );
};

/* ==================== THE LOGBOOK (299.68 - 312.32s) ==================== */

/** Shots 138-142 (299.68-312.32s): Torn logbook -> carved handwriting -> "It only follows the ones who answer." */
export const Shot138_142: React.FC<{ v: number }> = ({ v }) => {
  const [a] = S.s138;
  const [, b] = S.s142;
  if (v < a || v >= b) return null;
  const isCarving = v >= S.s140[0];
  const carvedChars = isCarving ? Math.floor(ease(v - S.s140[0], 0, S.s141[1] - S.s140[0]) * 38) : 0;
  const underlineK = v >= S.s142[0] ? ease(v - S.s142[0], 8, 28) : 0;
  return (
    <Cam t={v - a} dur={b - a} from={isCarving ? [1220, 480, 1.55] : [960, 540, 1.0]} to={isCarving ? [1220, 480, 1.6] : [960, 540, 1.04]} f={v}>
      <Stage bg="#e8dfd0">
        <TornLogbook carvedChars={carvedChars} underlineK={underlineK} />
      </Stage>
    </Cam>
  );
};

/* ==================== LIGHTS AT THE DOOR (312.32 - 318.84s) ==================== */

/** Shot 143 (312.32-314.40s): Exterior door level — 7 lights arrive & stop at door */
export const Shot143: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s143;
  if (v < a || v >= b) return null;
  const k = ease(v - a, 0, b - a - 12);
  return (
    <Cam t={v - a} dur={b - a} from={[960, 580, 1.05]} to={[960, 580, 1.1]} f={v}>
      <Stage>
        <ForestBackdrop f={v} seed="s143" fogLevel={1.0} darkness={0.45} />
        <StationExterior />
        {SEVEN_XS.map((sx, i) => (
          <g key={i}>
            <SearcherNoFace x={lerp(sx, 740 + (i - 3) * 75, k)} y={840} s={0.78} />
            <FlashlightBeam x={lerp(sx, 740 + (i - 3) * 75, k) + 25} y={715} angleDeg={90} len={170} spread={40} opacity={0.35} />
          </g>
        ))}
      </Stage>
    </Cam>
  );
};

/** Shots 144-146 (314.40-318.84s): Handle doesn't turn -> boot shadows under door -> 7 orange light leaks around frame */
export const Shot144_146: React.FC<{ v: number }> = ({ v }) => {
  const [a] = S.s144;
  const [, b] = S.s146;
  if (v < a || v >= b) return null;

  if (v < S.s145[0]) {
    return (
      <Cam t={0} dur={1} from={[960, 540, 1.0]} to={[960, 540, 1.0]} f={v}>
        <Stage bg="#05070a">
          <rect x={680} y={140} width={560} height={880} fill="#26201b" stroke={O} strokeWidth={8} />
          <circle cx={1120} cy={540} r={34} fill="#94a3b8" stroke={O} strokeWidth={6} />
        </Stage>
      </Cam>
    );
  }

  if (v < S.s146[0]) {
    return (
      <Stage bg="#05070a">
        <rect x={0} y={660} width={1920} height={420} fill="#14110f" />
        {/* Strip of light under door + 7 boot shadow pairs */}
        <rect x={420} y={640} width={1080} height={24} fill="#f59e0b" opacity={0.65} />
        {[-3, -2, -1, 0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${960 + i * 130} 664)`}>
            <ellipse cx={-16} cy={14} rx={14} ry={22} fill="#05070a" />
            <ellipse cx={16} cy={14} rx={14} ry={22} fill="#05070a" />
          </g>
        ))}
      </Stage>
    );
  }

  // Shot 146: Behind hiker, 7 thin orange lines of light leak around door frame
  return (
    <Stage bg="#020305">
      <rect x={680} y={160} width={560} height={740} fill="#0b0d12" stroke="#f59e0b" strokeWidth={5} />
      {[-3, -2, -1, 0, 1, 2, 3].map((i) => (
        <line key={i} x1={720 + (i + 3) * 80} y1={900} x2={720 + (i + 3) * 80} y2={980} stroke="#f59e0b" strokeWidth={4} opacity={0.6} />
      ))}
      <Guy {...HIKER} id="h146" f={on2s(v)} x={960} y={980} s={1.1} back />
    </Stage>
  );
};
