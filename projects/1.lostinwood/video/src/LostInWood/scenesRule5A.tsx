import React from "react";
import { HIKER } from "./cast";
import { FlashlightBeam, ForestBackdrop, SearcherNoFace, SoundRipple } from "./forestSets";
import { Guy } from "./guy";
import { Cam, ease, easeIO, hand, lerp, O, on2s, pop, rnd, sign, Stage } from "./kit";
import { CampaignHat, DeskRadio } from "./radioHatSets";
import { MissingFlyer, StationExterior } from "./stationSets";
import { S } from "./timing";

const SEVEN_XS = [240, 480, 720, 960, 1200, 1440, 1680];

/* ==================== THE DOOR (418.08 - 431.90s) ==================== */

/** Shot 201 (418.08-420.00s): Five-bar gate tally card (5th diagonal slash across 1-4) */
export const Shot201: React.FC<{ v: number }> = ({ v }) => {
  const [a, b] = S.s201;
  if (v < a || v >= b) return null;
  const slashK = ease(v - a, 4, 14);
  return (
    <Stage bg="#000">
      <g transform="translate(960 540)">
        <text x={0} y={-105} textAnchor="middle" fontFamily={sign} fontSize={28} fontWeight={700} fill="#94a3b8" letterSpacing={4}>
          RULE 5
        </text>
        {[-90, -30, 30, 90].map((mx, i) => (
          <line key={i} x1={mx} y1={-60} x2={mx} y2={85} stroke="#f6f3ec" strokeWidth={10} strokeLinecap="round" />
        ))}
        <line x1={-120} y1={75} x2={lerp(-120, 125, slashK)} y2={lerp(75, -55, slashK)} stroke="#f59e0b" strokeWidth={12} strokeLinecap="round" />
      </g>
    </Stage>
  );
};

/** Shots 202-207 (420.00-431.90s): 7 slits & backing behind desk -> darting eyes -> flicker -> porch glow -> 7 boots -> turning handle */
export const Shot202_207: React.FC<{ v: number }> = ({ v }) => {
  const [a] = S.s202;
  const [, b] = S.s207;
  if (v < a || v >= b) return null;

  if (v < S.s203[0]) {
    const backK = ease(v - a, 6, 24);
    return (
      <Stage bg="#040609">
        <rect x={680} y={140} width={560} height={740} fill="#0c0f14" stroke="#f59e0b" strokeWidth={5} />
        <DeskRadio ledOn={false} />
        <Guy {...HIKER} id="h202" f={on2s(v)} x={lerp(740, 560, backK)} y={960} s={0.98} eyes="wide" brows="worried" />
      </Stage>
    );
  }
  if (v < S.s204[0]) {
    const look = Math.sin((v - S.s203[0]) / 4) * 1;
    return (
      <Cam t={0} dur={1} from={[960, 480, 1.8]} to={[960, 480, 1.8]} f={v}>
        <Stage bg="#080b10">
          <Guy {...HIKER} id="h203" f={on2s(v)} x={960} y={1060} s={1.65} eyes="wide" brows="worried" look={look} />
        </Stage>
      </Cam>
    );
  }
  if (v < S.s205[0]) {
    const flick = (v - S.s204[0]) % 24 < 6 ? 0.25 : 0.9;
    return (
      <Stage bg="#030406">
        <line x1={680} y1={140} x2={680} y2={920} stroke="#f59e0b" strokeWidth={8} opacity={flick} />
        <line x1={1240} y1={140} x2={1240} y2={920} stroke="#f59e0b" strokeWidth={8} opacity={flick} />
      </Stage>
    );
  }
  if (v < S.s206[0]) {
    return (
      <Stage>
        <ForestBackdrop f={v} seed="s205" fogLevel={1.1} darkness={0.45} />
        <StationExterior />
        <ellipse cx={740} cy={760} rx={240} ry={130} fill="#fbbf24" opacity={0.38} />
      </Stage>
    );
  }
  if (v < S.s207[0]) {
    const step = ease(v - S.s206[0], 6, 16);
    return (
      <Stage bg="#090c10">
        <rect x={0} y={680} width={1920} height={400} fill="#362c24" stroke={O} strokeWidth={5} />
        {[-3, -2, -1, 0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${960 + i * 190} ${lerp(760, 710, step)})`}>
            <rect x={-36} y={-140} width={30} height={140} fill="#4f3928" stroke={O} strokeWidth={5} />
            <rect x={6} y={-140} width={30} height={140} fill="#4f3928" stroke={O} strokeWidth={5} />
          </g>
        ))}
      </Stage>
    );
  }
  // Shot 207: ECU handle turning slowly
  const rot = ease(v - S.s207[0], 0, b - S.s207[0]) * 28;
  return (
    <Stage bg="#06080b">
      <rect x={640} y={120} width={640} height={840} fill="#26201b" stroke={O} strokeWidth={8} />
      <g transform={`translate(1100 540) rotate(${rot})`}>
        <circle cx={0} cy={0} r={42} fill="#64748b" stroke={O} strokeWidth={6} />
        <rect x={-120} y={-16} width={130} height={32} rx={10} fill="#94a3b8" stroke={O} strokeWidth={5} />
      </g>
    </Stage>
  );
};

/* ==================== HOLDING THE DOOR (431.90 - 446.58s) ==================== */

/** Shots 208-214 (431.90-446.58s): Slam shake -> profile bow -> trembling palm -> ragged waveform -> sealed lips -> 11, 12 -> synced breath split */
export const Shot208_214: React.FC<{ v: number }> = ({ v }) => {
  const [a] = S.s208;
  const [, b] = S.s214;
  if (v < a || v >= b) return null;

  if (v < S.s209[0]) {
    return (
      <Cam t={v - a} dur={12} from={[960, 540, 1.15]} to={[960, 540, 1.25]} shake={16} f={v}>
        <Stage bg="#06080b">
          <rect x={680} y={140} width={560} height={760} fill="#2a221c" stroke="#f59e0b" strokeWidth={6} />
          <Guy {...HIKER} id="h208" f={on2s(v)} x={960} y={960} s={1.18} back tilt={-8} />
        </Stage>
      </Cam>
    );
  }
  if (v < S.s210[0]) {
    return (
      <Cam t={0} dur={1} from={[960, 540, 1.3]} to={[960, 540, 1.3]} shake={4} f={v}>
        <Stage bg="#07090d">
          <rect x={960} y={100} width={60} height={880} fill="#362c24" stroke="#f59e0b" strokeWidth={5} />
          <Guy {...HIKER} id="h209" f={on2s(v)} x={840} y={960} s={1.25} eyes="wide" brows="worried" mouth="flat" look={1} />
        </Stage>
      </Cam>
    );
  }
  if (v < S.s211[0]) {
    return (
      <Cam t={0} dur={1} from={[960, 540, 1.2]} to={[960, 540, 1.2]} shake={3} f={v}>
        <Stage bg="#241c15">
          {[320, 640, 960, 1280, 1600].map((lx) => (
            <line key={lx} x1={lx} y1={0} x2={lx} y2={1080} stroke="#14100c" strokeWidth={6} />
          ))}
          <ellipse cx={960} cy={540} rx={110} ry={135} fill={HIKER.skin} stroke={O} strokeWidth={8} />
        </Stage>
      </Cam>
    );
  }
  if (v < S.s212[0]) {
    const pts: string[] = [];
    for (let x = 160; x <= 1760; x += 24) {
      const y = 540 + (rnd(`rw-${v}-${x}`) - 0.5) * (v > S.s211[0] + 28 ? 24 : 110);
      pts.push(`${x},${y.toFixed(1)}`);
    }
    return (
      <Stage bg="#06080b">
        <polyline points={pts.join(" ")} fill="none" stroke="#94a3b8" strokeWidth={6} strokeLinecap="round" />
      </Stage>
    );
  }
  if (v < S.s213[0]) {
    return (
      <Cam t={0} dur={1} from={[960, 495, 1.85]} to={[960, 495, 1.85]} f={v}>
        <Stage bg="#070a0f">
          <Guy {...HIKER} id="h212" f={on2s(v)} x={960} y={1140} s={1.9} eyes="wide" brows="worried" mouth="flat" />
        </Stage>
      </Cam>
    );
  }
  if (v < S.s214[0]) {
    const t = v - S.s213[0];
    const num = t < 38 ? "11" : "12";
    return (
      <Stage bg="#070a0f">
        <text x={960} y={590} textAnchor="middle" fontFamily={hand} fontSize={180} fill="#e2e8f0">
          {num}
        </text>
      </Stage>
    );
  }
  // Shot 214: Split screen synced breath clouds
  const puff = 0.7 + 0.3 * Math.sin((v - S.s214[0]) * 0.2);
  return (
    <Stage bg="#070a0f">
      <ellipse cx={480} cy={540} rx={120 * puff} ry={70 * puff} fill="#dbeafe" opacity={0.65} />
      <rect x={956} y={0} width={8} height={1080} fill="#334155" />
      <ellipse cx={1440} cy={680} rx={120 * puff} ry={65 * puff} fill="#dbeafe" opacity={0.65} />
    </Stage>
  );
};

/* ==================== UNDER-DOOR & FLYER PAYOFF (446.58 - 487.90s) ==================== */

/** Shots 215-224 (446.58-466.86s): Under-door shadows -> sync break -> "Shhh" finger -> sliding paper -> DON'T ANSWER & WE'LL KEEP HIM BUSY -> reading eyes */
export const Shot215_224: React.FC<{ v: number }> = ({ v }) => {
  const [a] = S.s215;
  const [, b] = S.s224;
  if (v < a || v >= b) return null;

  if (v < S.s217[0]) {
    return (
      <Stage bg="#05070a">
        <rect x={0} y={660} width={1920} height={420} fill="#14110f" />
        <rect x={420} y={640} width={1080} height={24} fill="#f59e0b" opacity={0.65} />
        {[-3, -2, -1, 0, 1, 2, 3].map((i) => (
          <ellipse key={i} cx={960 + i * 130} cy={676} rx={24} ry={18} fill="#05070a" />
        ))}
        <ellipse cx={960} cy={780} rx={130} ry={48} fill="#dbeafe" opacity={v < S.s216[0] ? 0.55 : 0.25} />
      </Stage>
    );
  }
  if (v < S.s218[0]) {
    const rise = ease(v - S.s217[0], 0, 20);
    return (
      <Stage bg="#05070a">
        <rect x={420} y={640} width={1080} height={24} fill="#f59e0b" opacity={0.65} />
        {/* Long shadow finger rising against slit */}
        <rect x={936} y={lerp(720, 420, rise)} width={48} height={340} rx={24} fill="#0b0e14" stroke={O} strokeWidth={5} />
        <text x={1140} y={480} fontFamily={hand} fontSize={72} fill="#e2e8f0" opacity={rise}>
          Shhh...
        </text>
      </Stage>
    );
  }
  if (v < S.s219[0]) {
    const slide = ease(v - S.s218[0], 0, S.s219[0] - S.s218[0]);
    return (
      <Stage bg="#05070a">
        <rect x={420} y={640} width={1080} height={24} fill="#f59e0b" opacity={0.65} />
        <rect x={700} y={lerp(664, 740, slide)} width={520} height={320} fill="#f4efe4" stroke={O} strokeWidth={5} />
      </Stage>
    );
  }
  if (v < S.s222[0]) {
    const writeK = v >= S.s220[0] ? ease(v - S.s220[0], 0, S.s221[0] - S.s220[0]) : 0;
    const msg = "DON'T ANSWER";
    return (
      <Stage bg="#e8dfd0">
        <MissingFlyer year="TODAY" isHiker />
        {writeK > 0 && (
          <text x={960} y={550} textAnchor="middle" fontFamily={hand} fontSize={92} fill="#0f172a">
            {msg.slice(0, Math.floor(writeK * msg.length))}
          </text>
        )}
      </Stage>
    );
  }
  if (v < S.s223[0]) {
    const slide = ease(v - S.s222[0], 0, S.s223[0] - S.s222[0]);
    return (
      <Stage bg="#05070a">
        <rect x={420} y={640} width={1080} height={24} fill="#f59e0b" opacity={0.65} />
        <rect x={700} y={lerp(664, 740, slide)} width={520} height={320} fill="#f4efe4" stroke={O} strokeWidth={5} />
      </Stage>
    );
  }
  if (v < S.s224[0]) {
    return (
      <Stage bg="#e8dfd0">
        <rect x={540} y={240} width={840} height={600} rx={8} fill="#f7f2e7" stroke={O} strokeWidth={6} />
        <text x={960} y={555} textAnchor="middle" fontFamily={hand} fontSize={78} fill="#0f172a">
          WE&apos;LL KEEP HIM BUSY.
        </text>
      </Stage>
    );
  }
  return (
    <Cam t={0} dur={1} from={[960, 480, 1.75]} to={[960, 480, 1.75]} f={v}>
      <Stage bg="#090c10">
        <Guy {...HIKER} id="h224" f={on2s(v)} x={960} y={1060} s={1.65} eyes="wide" brows="flat" />
      </Stage>
    </Cam>
  );
};

/** Shots 225-233 (466.86-487.90s): Corkboard sweep -> 1987/1994/2009 morph to orange vests -> ring relay -> grim resolve -> hat turns -> road opens */
export const Shot225_233: React.FC<{ v: number }> = ({ v }) => {
  const [a] = S.s225;
  const [, b] = S.s233;
  if (v < a || v >= b) return null;

  if (v < S.s227[0]) {
    const idx = Math.floor(((v - a) / (S.s227[0] - a)) * 4);
    return (
      <Stage bg="#1c1610">
        <MissingFlyer year={["1987", "1994", "2009", "TODAY"][idx]} portraitSeed={idx} isHiker={idx === 3} />
      </Stage>
    );
  }
  if (v < S.s228[0]) {
    // Match-cut morph: flyer face -> orange-vested silhouette (1987, 1994, 2009)
    const t = v - S.s227[0];
    const seg = Math.floor(t / 35);
    const localP = (t % 35) / 35;
    const isSearcher = localP > 0.45;
    return (
      <Stage bg="#141820">
        {!isSearcher ? (
          <MissingFlyer year={["1987", "1994", "2009"][seg % 3]} portraitSeed={seg % 3} />
        ) : (
          <SearcherNoFace x={960} y={840} s={1.6} />
        )}
      </Stage>
    );
  }
  if (v < S.s229[0]) {
    const idx = Math.floor(((v - S.s228[0]) / (S.s229[0] - S.s228[0])) * 7);
    return (
      <Stage>
        <ForestBackdrop f={v} seed="s228" fogLevel={1.2} darkness={0.4} />
        {SEVEN_XS.map((lx, i) => (
          <FlashlightBeam key={i} x={lx} y={710} angleDeg={90} len={250} spread={54} opacity={0.35} />
        ))}
        <SoundRipple f={v} x={SEVEN_XS[idx]} y={650} dir={1} color="#f59e0b" />
      </Stage>
    );
  }
  if (v < S.s230[0]) {
    // Top-down ring around station
    const active = Math.floor((v - S.s229[0]) / 8) % 7;
    return (
      <Stage bg="#0e141c">
        <rect x={860} y={460} width={200} height={160} fill="#362c24" stroke={O} strokeWidth={5} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const ang = (i / 7) * Math.PI * 2;
          const dx = 960 + Math.cos(ang) * 290;
          const dy = 540 + Math.sin(ang) * 230;
          return <circle key={i} cx={dx} cy={dy} r={i === active ? 22 : 14} fill={i === active ? "#fef3c7" : "#f59e0b"} stroke={O} strokeWidth={4} />;
        })}
      </Stage>
    );
  }
  if (v < S.s231[0]) {
    return (
      <Cam t={v - S.s230[0]} dur={S.s231[0] - S.s230[0]} from={[960, 540, 1.3]} to={[960, 520, 1.38]} f={v}>
        <Stage bg="#0b0e14">
          <Guy {...HIKER} id="h230" f={on2s(v)} x={960} y={1020} s={1.38} eyes="dot" brows="down" mouth="flat" />
        </Stage>
      </Cam>
    );
  }
  if (v < S.s232[0]) {
    return (
      <Stage bg="#0b0f14">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <SoundRipple key={i} f={v + i * 3} x={420 + i * 180} y={540} dir={1} color="#f59e0b" />
        ))}
      </Stage>
    );
  }
  if (v < S.s233[0]) {
    const turn = easeIO(v - S.s232[0], 0, S.s233[0] - S.s232[0]);
    return (
      <Stage>
        <ForestBackdrop f={v} seed="s232" fogLevel={1.1} darkness={0.55} />
        <CampaignHat x={1320} y={290} s={0.95} turnRatio={-1 + turn} />
      </Stage>
    );
  }
  // Shot 233: Trunks slide apart, pale logging road opens
  const openK = ease(v - S.s233[0], 4, b - S.s233[0] - 8);
  return (
    <Stage>
      <ForestBackdrop f={v} seed="s233" fogLevel={1.0} darkness={0.35} />
      <path d="M 820 1080 L 920 790 L 1000 790 L 1100 1080 Z" fill="#94a3b8" opacity={0.45 * openK} />
      <path d={`M ${lerp(880, 620, openK)} 940 L ${lerp(894, 634, openK)} 80 L ${lerp(946, 686, openK)} 80 L ${lerp(960, 700, openK)} 940 Z`} fill="#191613" stroke={O} strokeWidth={5} />
      <path d={`M ${lerp(960, 1220, openK)} 940 L ${lerp(974, 1234, openK)} 100 L ${lerp(1026, 1286, openK)} 100 L ${lerp(1040, 1300, openK)} 940 Z`} fill="#211d19" stroke={O} strokeWidth={5} />
    </Stage>
  );
};
