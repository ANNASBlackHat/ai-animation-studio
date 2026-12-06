import React from "react";
import { interpolate } from "remotion";
import { ACT1_START_SEC, isSpeakerActive, S1, T1 } from "./act1Timing";
import { COURIER_STYLE, MAYA_STYLE, TROY_STYLE } from "./cast";
import { Guy } from "./guy";
import {
  Cam,
  clamp,
  ease,
  hand,
  lerp,
  MangaSpeedlines,
  mono,
  O,
  pop,
  sans,
  sign,
  Stage,
  staggerPop,
  TextCard,
} from "./kit";
import { AsteroidIceRock, H2OMolecule, RedStamp, TickerCounter, WaterBottle } from "./props";
import { FlatLayCounter, KitchenSet, KitchenTable, LabStudioSet, MoltenEarthSet, SpaceNebulaSet } from "./sets";

type F = { f: number };
const inWin = (f: number, w: readonly [number, number]) => f >= w[0] && f < w[1];

const BabyEarth: React.FC<{ x: number; y: number; r?: number; molten?: boolean; wet?: number }> = ({
  x,
  y,
  r = 120,
  molten = true,
  wet = 0,
}) => (
  <g transform={`translate(${x} ${y})`}>
    <defs>
      <radialGradient id="earthCore" cx="35%" cy="35%" r="70%">
        <stop offset="0%" stopColor={wet > 0.5 ? "#38bdf8" : molten ? "#fb923c" : "#a8a29e"} />
        <stop offset="100%" stopColor={wet > 0.5 ? "#0369a1" : molten ? "#9a3412" : "#57534e"} />
      </radialGradient>
    </defs>
    <circle cx={0} cy={0} r={r} fill="url(#earthCore)" stroke={O} strokeWidth={5} />
    {molten && wet <= 0.5 && (
      <path d={`M ${-r * 0.5} ${-r * 0.2} Q 0 ${r * 0.15} ${r * 0.55} ${-r * 0.1}`} fill="none" stroke="#fef08a" strokeWidth={6} strokeLinecap="round" />
    )}
    {wet > 0.5 && (
      <path d={`M ${-r * 0.45} ${-r * 0.3} Q 0 ${-r * 0.1} ${r * 0.35} ${-r * 0.35}`} fill="none" stroke="#86efac" strokeWidth={18} strokeLinecap="round" opacity={0.8} />
    )}
  </g>
);

const YoungSun: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 210 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle cx={0} cy={0} r={r * 1.25} fill="#fb923c" opacity={0.22} />
    <circle cx={0} cy={0} r={r} fill="#facc15" stroke={O} strokeWidth={5} />
    <circle cx={-r * 0.25} cy={-r * 0.25} r={r * 0.3} fill="#fef08a" opacity={0.55} />
  </g>
);

/** 1. Swirling Space Dust -> Baby Earth (3 rapid beats) */
export const SceneNebulaFormation: React.FC<F> = ({ f }) => {
  if (f < S1.nebulaForm[0] || f >= S1.earthSpin[1]) return null;
  const isDust = inWin(f, S1.earthDust);
  const isSpin = inWin(f, S1.earthSpin);
  const t = isSpin ? f - S1.earthSpin[0] : isDust ? f - S1.earthDust[0] : f - S1.nebulaForm[0];
  const dur = isSpin ? 42 : isDust ? 48 : 50;
  const from: [number, number, number] = isSpin ? [960, 540, 1.38] : isDust ? [960, 540, 1.18] : [960, 540, 1.0];
  const to: [number, number, number] = isSpin ? [960, 540, 1.48] : isDust ? [960, 540, 1.24] : [960, 540, 1.06];
  const camX = interpolate(f, [S1.nebulaForm[0], S1.earthSpin[1]], [0, 180], clamp);

  return (
    <Cam t={t} dur={dur} from={from} to={to} f={f} drift={0}>
      <Stage>
        <SpaceNebulaSet camX={camX}>
          {/* Swirling accretion rings */}
          <ellipse cx={960} cy={540} rx={480} ry={170} fill="none" stroke="#94a3b8" strokeWidth={12} strokeDasharray="36 22" opacity={0.45} transform={`rotate(${(f * 1.5) % 360} 960 540)`} />
          <ellipse cx={960} cy={540} rx={340} ry={115} fill="none" stroke="#fb923c" strokeWidth={8} strokeDasharray="24 16" opacity={0.65} transform={`rotate(${(-f * 2.2) % 360} 960 540)`} />
          <BabyEarth x={960} y={540} r={isSpin ? 140 : 105} molten />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const k = staggerPop(f, S1.nebulaForm[0], 6, i);
            const ang = (i * 60 + f * 3) * (Math.PI / 180);
            const dist = lerp(340, 170, ease(f, S1.earthDust[0], 35));
            return <circle key={i} cx={960 + Math.cos(ang) * dist} cy={540 + Math.sin(ang) * dist * 0.45} r={14 * k} fill="#cbd5e1" stroke={O} strokeWidth={3} />;
          })}
          <rect x={680} y={140} width={560} height={74} rx={14} fill="rgba(15,23,42,0.88)" stroke="#fb923c" strokeWidth={3.5} />
          <text x={960} y={189} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={32} fill="#fef08a">
            4.5 BILLION YEARS AGO
          </text>
        </SpaceNebulaSet>
      </Stage>
    </Cam>
  );
};

/** 2. Molten Earth 2000°F Lava Surface */
export const SceneMoltenSurface: React.FC<F> = ({ f }) => {
  if (f < S1.moltenWide[0] || f >= S1.moltenLava[1]) return null;
  const isLava = inWin(f, S1.moltenLava);
  const t = isLava ? f - S1.moltenLava[0] : f - S1.moltenWide[0];
  const camX = isLava ? 180 : interpolate(t, [0, 50], [0, 160], clamp);

  return (
    <Cam t={t} dur={50} from={isLava ? [1020, 540, 1.28] : [960, 540, 1.0]} to={isLava ? [1080, 540, 1.34] : [1020, 540, 1.05]} f={f} shake={isLava ? 4 : 0}>
      <Stage>
        <MoltenEarthSet camX={camX}>
          {/* Thermometer / Heat Gauge */}
          <rect x={690} y={240} width={540} height={140} rx={16} fill="#18181b" stroke={O} strokeWidth={5} />
          <TickerCounter f={f} startF={S1.moltenWide[0]} dur={42} from={400} to={2000} suffix="°F" x={960} y={328} size={64} color="#fb923c" />
          {/* Bubbling lava domes */}
          {[480, 920, 1380].map((lx, i) => {
            const k = pop(f, S1.moltenLava[0] + i * 6, 12);
            return <ellipse key={lx} cx={lx} cy={870} rx={55 * k} ry={28 * k} fill="#fde047" stroke={O} strokeWidth={4} />;
          })}
        </MoltenEarthSet>
      </Stage>
    </Cam>
  );
};

/** 3. Young Sun & Frost Line Barrier */
export const SceneSunFrostLine: React.FC<F> = ({ f }) => {
  if (f < S1.sunOrbit[0] || f >= S1.frostLineSnap[1]) return null;
  const isSweat = inWin(f, S1.sunSweat);
  const isFrost = inWin(f, S1.frostLineWide);
  const isSnap = inWin(f, S1.frostLineSnap);
  const showLine = isFrost || isSnap;

  const from: [number, number, number] = isSnap
    ? [1160, 520, 1.18]
    : isFrost
    ? [960, 540, 1.0]
    : isSweat
    ? [840, 540, 1.32]
    : [960, 540, 1.0];
  const t = isSnap ? f - S1.frostLineSnap[0] : isFrost ? f - S1.frostLineWide[0] : isSweat ? f - S1.sunSweat[0] : f - S1.sunOrbit[0];

  return (
    <Cam
      t={t}
      dur={58}
      from={from}
      to={from}
      f={f}
      snap={isSnap ? { at: 44, dur: 8, zoom: 1.55, cx: 1180, cy: 500 } : undefined}
    >
      <Stage>
        <SpaceNebulaSet camX={isFrost ? 80 : 0}>
          <YoungSun x={220} y={540} r={240} />
          <BabyEarth x={780} y={540} r={88} molten />
          {/* Sweat drops on hot Earth */}
          {isSweat && [0, 1].map((i) => <circle key={i} cx={850 + i * 26} cy={470 - ((f * 2 + i * 15) % 40)} r={10} fill="#38bdf8" stroke={O} strokeWidth={2.5} />)}
          {showLine && (
            <g opacity={ease(f, S1.frostLineWide[0], 10)}>
              <line x1={1160} y1={130} x2={1160} y2={950} stroke="#38bdf8" strokeWidth={10} strokeDasharray="24 16" />
              <rect x={980} y={200} width={360} height={86} rx={14} fill="#0284c7" stroke={O} strokeWidth={4.5} />
              <text x={1160} y={258} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={40} fill="#ffffff">
                FROST LINE
              </text>
              <text x={780} y={710} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={28} fill="#fb923c">
                TOO HOT!
              </text>
              <text x={1480} y={710} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={28} fill="#7dd3fc">
                ICE ZONE
              </text>
              <AsteroidIceRock x={1480} y={540} s={1.0} icy />
            </g>
          )}
        </SpaceNebulaSet>
      </Stage>
    </Cam>
  );
};

/** 4. Kitchen Cut: Troy asks "Like a giant cosmic freezer aisle?" */
export const SceneTroyFreezer: React.FC<F> = ({ f }) => {
  if (f < S1.troyFreezerA[0] || f >= S1.troyFreezerB[1]) return null;
  const isB = inWin(f, S1.troyFreezerB);
  const t = isB ? f - S1.troyFreezerB[0] : f - S1.troyFreezerA[0];
  const talkTroy = isSpeakerActive(f, "troy");

  return (
    <Cam t={t} dur={55} from={isB ? [760, 500, 1.32] : [960, 540, 1.0]} to={isB ? [760, 490, 1.36] : [940, 540, 1.04]} f={f}>
      <Stage>
        <KitchenSet wallSign="FROST LINE?">
          <Guy f={f} id="troy_act1_a" x={760} y={720} s={1.0} {...TROY_STYLE} seated brows="up" mouth="o" talk={talkTroy} armR={isB ? 105 : 25} />
          <Guy f={f} id="maya_act1_a" x={1190} y={720} s={1.0} flip {...MAYA_STYLE} seated mouth="smile" />
          <KitchenTable x={560} y={620} w={800} />
          <WaterBottle x={940} y={615} s={0.95} label="100% PURE" />
          {isB && (
            <g transform={`translate(460 360) scale(${pop(f, S1.troyFreezerB[0], 8)})`}>
              <rect x={-165} y={-85} width={330} height={150} rx={24} fill="#e0f2fe" stroke={O} strokeWidth={4.5} />
              <text x={0} y={-20} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={32} fill="#0369a1">
                COSMIC
              </text>
              <text x={0} y={28} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={32} fill="#0284c7">
                FREEZER AISLE?
              </text>
            </g>
          )}
        </KitchenSet>
      </Stage>
    </Cam>
  );
};

/** 5. Boil & Steam Lab Diagram (3 beats) */
export const SceneBoilSteam: React.FC<F> = ({ f }) => {
  if (f < S1.boilLabA[0] || f >= S1.boilSteam[1]) return null;
  const isB = inWin(f, S1.boilLabB);
  const isSteam = inWin(f, S1.boilSteam);
  const t = isSteam ? f - S1.boilSteam[0] : isB ? f - S1.boilLabB[0] : f - S1.boilLabA[0];
  const from: [number, number, number] = isSteam ? [960, 440, 1.15] : isB ? [960, 560, 1.32] : [960, 540, 1.0];

  return (
    <Cam t={t} dur={56} from={from} to={from} f={f} drift={0}>
      <Stage>
        <LabStudioSet wallSign="INSIDE FROST LINE">
          <YoungSun x={320} y={420} r={140} />
          {/* Heat rays */}
          {[0, 1, 2].map((i) => (
            <line key={i} x1={490} y1={370 + i * 55} x2={760} y2={460 + i * 30} stroke="#f59e0b" strokeWidth={8} strokeDasharray="18 12" />
          ))}
          {/* Melting ice cube -> steam */}
          {!isSteam ? (
            <rect x={860} y={480} width={200} height={200} rx={22} fill="#bae6fd" stroke={O} strokeWidth={5} transform={`scale(${isB ? 0.72 : 1})`} style={{ transformOrigin: "960px 680px" }} />
          ) : (
            [0, 1, 2].map((i) => (
              <g key={i} transform={`translate(0 ${-((f - S1.boilSteam[0]) * 4 + i * 25)})`}>
                <H2OMolecule x={800 + i * 160} y={560 - i * 40} s={0.95} />
              </g>
            ))
          )}
          <rect x={680} y={760} width={560} height={70} rx={12} fill="#dc2626" stroke={O} strokeWidth={4} />
          <text x={960} y={807} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={30} fill="#ffffff">
            {isSteam ? "INSTANT GAS!" : "BOILS ON CONTACT"}
          </text>
        </LabStudioSet>
      </Stage>
    </Cam>
  );
};

/** 6. Solar Wind Sweeps Steam & Jupiter Ice Zone */
export const SceneSolarWindJupiter: React.FC<F> = ({ f }) => {
  if (f < S1.solarWindA[0] || f >= S1.jupiterIce[1]) return null;
  const isWindB = inWin(f, S1.solarWindB);
  const isJup = inWin(f, S1.jupiterWide);
  const isJupIce = inWin(f, S1.jupiterIce);
  const t = isJupIce ? f - S1.jupiterIce[0] : isJup ? f - S1.jupiterWide[0] : isWindB ? f - S1.solarWindB[0] : f - S1.solarWindA[0];
  const camX = isJup || isJupIce ? 0 : interpolate(f, [S1.solarWindA[0], S1.solarWindB[1]], [0, 240], clamp);

  return (
    <Cam t={t} dur={60} from={isJupIce ? [1260, 520, 1.32] : isWindB ? [1100, 540, 1.25] : [960, 540, 1.0]} to={isJupIce ? [1300, 520, 1.38] : [980, 540, 1.04]} f={f}>
      <Stage>
        <SpaceNebulaSet camX={camX}>
          {!isJup && !isJupIce ? (
            <g>
              <YoungSun x={180} y={540} r={190} />
              <BabyEarth x={680} y={540} r={75} molten />
              {[0, 1, 2, 3].map((i) => (
                <g key={i} transform={`translate(${(f * 12 + i * 240) % 1400} 0)`}>
                  <path d={`M 450 ${360 + i * 110} L 680 ${360 + i * 110}`} stroke="#facc15" strokeWidth={8} strokeLinecap="round" />
                  <H2OMolecule x={740} y={360 + i * 110} s={0.65} />
                </g>
              ))}
            </g>
          ) : (
            <g>
              {/* Striped Jupiter */}
              <circle cx={620} cy={540} r={210} fill="#fdba74" stroke={O} strokeWidth={5} />
              <rect x={420} y={470} width={400} height={36} rx={12} fill="#c2410c" opacity={0.75} />
              <rect x={430} y={560} width={380} height={28} rx={12} fill="#9a3412" opacity={0.65} />
              <text x={620} y={810} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={36} fill="#fed7aa">
                JUPITER
              </text>
              {[0, 1, 2].map((i) => (
                <AsteroidIceRock key={i} x={1160 + i * 190} y={400 + (i % 2) * 220} s={0.95 * staggerPop(f, S1.jupiterWide[0], 6, i)} icy />
              ))}
            </g>
          )}
        </SpaceNebulaSet>
      </Stage>
    </Cam>
  );
};

/** 7. Dry Earth 0% Water + Stamp + Maya "Dry & Broke" */
export const SceneDryBroke: React.FC<F> = ({ f }) => {
  if (f < S1.dryEarthA[0] || f >= S1.mayaBrokeB[1]) return null;
  const isStamp = inWin(f, S1.dryEarthStamp);
  const isMayaA = inWin(f, S1.mayaBrokeA);
  const isMayaB = inWin(f, S1.mayaBrokeB);
  const talkMaya = isSpeakerActive(f, "maya");

  if (isMayaA || isMayaB) {
    const t = isMayaB ? f - S1.mayaBrokeB[0] : f - S1.mayaBrokeA[0];
    return (
      <Cam t={t} dur={60} from={isMayaB ? [1160, 500, 1.32] : [960, 540, 1.0]} to={isMayaB ? [1160, 490, 1.36] : [980, 540, 1.05]} f={f}>
        <Stage>
          <KitchenSet wallSign="EARTH: DRY & BROKE">
            <Guy f={f} id="troy_act1_b" x={740} y={720} s={1.0} {...TROY_STYLE} seated mouth="frown" />
            <Guy f={f} id="maya_act1_b" x={1180} y={720} s={1.0} flip {...MAYA_STYLE} seated talk={talkMaya} armL={115} />
            <KitchenTable x={560} y={620} w={800} />
            <WaterBottle x={940} y={615} s={0.95} label="0% LOCAL" labelColor="#dc2626" />
          </KitchenSet>
        </Stage>
      </Cam>
    );
  }

  const t = isStamp ? f - S1.dryEarthStamp[0] : f - S1.dryEarthA[0];
  return (
    <Cam t={t} dur={48} from={isStamp ? [960, 540, 1.15] : [960, 540, 1.0]} to={[960, 540, 1.22]} f={f} shake={isStamp ? 8 : 0}>
      <Stage>
        <MoltenEarthSet>
          <BabyEarth x={960} y={480} r={160} molten={false} />
          {isStamp && <RedStamp x={960} y={480} text="0% LOCAL WATER" width={460} scale={pop(f, S1.dryEarthStamp[0], 7)} />}
        </MoltenEarthSet>
      </Stage>
    </Cam>
  );
};

/** 8. Black Breather Card + Shipping Tag + Manga Speedlines + LHB Title */
export const SceneDeliveryTransition: React.FC<F> = ({ f }) => {
  if (f < S1.cardDelivery[0] || f >= S1.lhbTitle[1]) return null;

  if (inWin(f, S1.cardDelivery)) {
    return (
      <TextCard
        f={f}
        lines={[
          {
            from: S1.cardDelivery[0],
            to: S1.cardDelivery[1],
            underlineLast: true,
            words: [
              { w: "An", at: T1(91.85) },
              { w: "outside", at: T1(92.15), accent: true },
              { w: "delivery.", at: T1(92.65), accent: true },
            ],
          },
        ]}
      />
    );
  }

  if (inWin(f, S1.mangaLhb)) {
    return <MangaSpeedlines f={f - S1.mangaLhb[0]} label="IMPACT!" />;
  }

  const isLhb = inWin(f, S1.lhbTitle);
  const t = isLhb ? f - S1.lhbTitle[0] : f - S1.deliveryTag[0];
  return (
    <Cam t={t} dur={45} from={[960, 540, 1.0]} to={[960, 540, 1.12]} f={f}>
      <Stage>
        <MoltenEarthSet>
          <BabyEarth x={960} y={540} r={175} molten />
          <rect x={630} y={190} width={660} height={110} rx={16} fill="#18181b" stroke="#fb923c" strokeWidth={5} />
          <text x={960} y={260} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={36} fill="#fef08a">
            {isLhb ? "LATE HEAVY BOMBARDMENT" : "SHIPPING: WATER NEEDED"}
          </text>
        </MoltenEarthSet>
      </Stage>
    </Cam>
  );
};

/** 9. Jupiter Nudge + Rock Swarm */
export const SceneJupiterSwarm: React.FC<F> = ({ f }) => {
  if (f < S1.jupiterNudge[0] || f >= S1.rockSwarmB[1]) return null;
  const isShake = inWin(f, S1.jupiterShake);
  const isSwarm = inWin(f, S1.rockSwarmA) || inWin(f, S1.rockSwarmB);
  const isSwarmB = inWin(f, S1.rockSwarmB);
  const t = isSwarmB ? f - S1.rockSwarmB[0] : isSwarm ? f - S1.rockSwarmA[0] : isShake ? f - S1.jupiterShake[0] : f - S1.jupiterNudge[0];
  const camX = isSwarm ? interpolate(f, [S1.rockSwarmA[0], S1.rockSwarmB[1]], [0, 260], clamp) : 0;

  return (
    <Cam t={t} dur={60} from={isSwarmB ? [1120, 540, 1.32] : [960, 540, 1.0]} to={isSwarmB ? [1200, 540, 1.38] : [980, 540, 1.06]} f={f} shake={isShake ? 12 : 0}>
      <Stage>
        <SpaceNebulaSet camX={camX}>
          {!isSwarm ? (
            <g>
              <circle cx={620 + (isShake ? 40 : 0)} cy={540} r={200} fill="#fdba74" stroke={O} strokeWidth={5} />
              <circle cx={620 + (isShake ? 40 : 0)} cy={540} r={260} fill="none" stroke="#facc15" strokeWidth={5} strokeDasharray="16 14" />
              {[0, 1, 2, 3, 4].map((i) => (
                <AsteroidIceRock key={i} x={1100 + i * 110} y={280 + i * 130} s={0.75} rot={f * 2 + i * 30} icy />
              ))}
            </g>
          ) : (
            <g>
              <BabyEarth x={1480} y={540} r={130} molten />
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const prog = ((f - S1.rockSwarmA[0] + i * 18) % 90) / 90;
                return <AsteroidIceRock key={i} x={lerp(180, 1340, prog)} y={240 + i * 110} s={0.7} rot={prog * 180} icy />;
              })}
              <rect x={220} y={170} width={520} height={110} rx={16} fill="rgba(15,23,42,0.9)" stroke="#38bdf8" strokeWidth={4} />
              <TickerCounter f={f} startF={S1.rockSwarmA[0]} dur={100} from={1200} to={1000000} suffix="+ ROCKS" x={480} y={242} size={42} color="#7dd3fc" />
            </g>
          )}
        </SpaceNebulaSet>
      </Stage>
    </Cam>
  );
};

/** 10. Comet Courier Special Delivery + Troy "Who ordered this?" */
export const SceneCometCourier: React.FC<F> = ({ f }) => {
  if (f < S1.courierWide[0] || f >= S1.mayaNod[1]) return null;
  const talkSpec = isSpeakerActive(f, "specialist");
  const talkTroy = isSpeakerActive(f, "troy");
  const talkMaya = isSpeakerActive(f, "maya");

  if (inWin(f, S1.troyWho) || inWin(f, S1.troyWait) || inWin(f, S1.mayaNod)) {
    const isNod = inWin(f, S1.mayaNod);
    const isWait = inWin(f, S1.troyWait);
    const t = isNod ? f - S1.mayaNod[0] : isWait ? f - S1.troyWait[0] : f - S1.troyWho[0];
    return (
      <Cam t={t} dur={50} from={isNod ? [1160, 500, 1.32] : isWait ? [960, 540, 1.0] : [760, 500, 1.32]} to={isNod ? [1160, 490, 1.36] : [940, 540, 1.05]} f={f}>
        <Stage>
          <KitchenSet wallSign="SPECIAL DELIVERY">
            <Guy f={f} id="troy_act1_c" x={740} y={720} s={1.0} {...TROY_STYLE} seated brows="worried" eyes="wide" talk={talkTroy} armR={95} />
            <Guy f={f} id="maya_act1_c" x={1180} y={720} s={1.0} flip {...MAYA_STYLE} seated mouth="smile" talk={talkMaya} />
            <KitchenTable x={560} y={620} w={800} />
            <WaterBottle x={940} y={615} s={0.95} label="100% PURE" />
          </KitchenSet>
        </Stage>
      </Cam>
    );
  }

  const isDump = inWin(f, S1.courierIceDump);
  const isSign = inWin(f, S1.courierSign);
  const isGrav = inWin(f, S1.courierGravity);
  const isStamp = inWin(f, S1.courierStamp);
  const t = isStamp ? f - S1.courierStamp[0] : isGrav ? f - S1.courierGravity[0] : isSign ? f - S1.courierSign[0] : isDump ? f - S1.courierIceDump[0] : f - S1.courierWide[0];

  return (
    <Cam t={t} dur={50} from={isSign || isGrav || isStamp ? [840, 520, 1.32] : [960, 540, 1.0]} to={isSign || isGrav || isStamp ? [860, 520, 1.36] : [980, 540, 1.05]} f={f} shake={isDump ? 8 : 0}>
      <Stage>
        <MoltenEarthSet>
          <Guy f={f} id="courier_act1" x={760} y={820} s={1.05} {...COURIER_STYLE} talk={talkSpec} armR={isSign ? 110 : 40} />
          <AsteroidIceRock x={1260} y={740} s={1.9} icy />
          <rect x={1080} y={770} width={360} height={82} rx={12} fill="#0284c7" stroke={O} strokeWidth={4} />
          <text x={1260} y={822} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={26} fill="#ffffff">
            10 TRILLION TONS
          </text>
          {isStamp && <RedStamp x={980} y={400} text="NO REFUNDS!" width={360} scale={pop(f, S1.courierStamp[0], 6)} />}
        </MoltenEarthSet>
      </Stage>
    </Cam>
  );
};

/** 11. Millions of Years of Rain -> Crust Cools -> Oceans Fill -> Bottle Relabeled */
export const SceneRainToBottle: React.FC<F> = ({ f }) => {
  if (f < S1.rainTimeA[0] || f >= S1.bottleEnd[1]) return null;
  const talkMaya = isSpeakerActive(f, "maya");

  if (inWin(f, S1.bottleCross) || inWin(f, S1.bottleSpaceIce) || inWin(f, S1.bottleEnd)) {
    const isCross = inWin(f, S1.bottleCross);
    const isEnd = inWin(f, S1.bottleEnd);
    if (isCross) {
      return (
        <Cam t={f - S1.bottleCross[0]} dur={48} from={[960, 540, 1.0]} to={[960, 540, 1.15]} f={f} drift={0}>
          <Stage>
            <FlatLayCounter>
              <WaterBottle x={900} y={650} s={2.1} rot={-6} label="100% PURE" crossedOut />
              <RedStamp x={1250} y={390} text="NOPE!" width={260} scale={pop(f, S1.bottleCross[0], 8)} />
            </FlatLayCounter>
          </Stage>
        </Cam>
      );
    }
    const t = isEnd ? f - S1.bottleEnd[0] : f - S1.bottleSpaceIce[0];
    return (
      <Cam t={t} dur={48} from={isEnd ? [1080, 520, 1.28] : [960, 540, 1.0]} to={isEnd ? [1100, 520, 1.34] : [980, 540, 1.06]} f={f}>
        <Stage>
          <KitchenSet wallSign="SPACE-ICE DELIVERY">
            <Guy f={f} id="troy_act1_end" x={740} y={720} s={1.0} {...TROY_STYLE} seated eyes="wide" mouth="o" />
            <Guy f={f} id="maya_act1_end" x={1180} y={720} s={1.0} flip {...MAYA_STYLE} seated mouth="grin" talk={talkMaya} armL={115} />
            <KitchenTable x={560} y={620} w={800} />
            <WaterBottle x={940} y={615} s={1.05} label="SPACE ICE" labelColor="#0284c7" />
          </KitchenSet>
        </Stage>
      </Cam>
    );
  }

  const isOcean = f >= S1.oceanRainA[0];
  const isCooling = f >= S1.crustCoolA[0] && f < S1.oceanRainA[0];
  const isSteam = inWin(f, S1.crustSteam);
  const t = f - S1.rainTimeA[0];
  const oceanPct = interpolate(f, [S1.oceanRainA[0], S1.oceanFillC[1]], [5, 71], clamp);

  return (
    <Cam t={t % 55} dur={55} from={isOcean ? [960, 540, 1.15] : [960, 540, 1.0]} to={isOcean ? [960, 520, 1.25] : [960, 540, 1.06]} f={f} shake={f < S1.rainTimeB[1] ? 6 : 0}>
      <Stage>
        <MoltenEarthSet>
          {/* Cooling blue puddles */}
          {isCooling && (
            <g>
              <ellipse cx={640} cy={870} rx={220} ry={34} fill="#38bdf8" stroke={O} strokeWidth={3.5} />
              <ellipse cx={1260} cy={885} rx={260} ry={38} fill="#0284c7" stroke={O} strokeWidth={3.5} />
            </g>
          )}
          {/* Rising ocean water layer */}
          {isOcean && (
            <rect x={-300} y={lerp(820, 580, oceanPct / 71)} width={2520} height={500} fill="#0284c7" opacity={0.85} stroke={O} strokeWidth={4} />
          )}
          {/* Falling ice meteors or heavy rain */}
          {f < S1.rainTimeB[1]
            ? [0, 1, 2, 3].map((i) => {
                const prog = ((f + i * 14) % 40) / 40;
                return <AsteroidIceRock key={i} x={380 + i * 360 - prog * 180} y={lerp(80, 780, prog)} s={0.65} icy />;
              })
            : isCooling
            ? [0, 1, 2, 3].map((i) => (
                <ellipse key={i} cx={480 + i * 310} cy={720 - ((f * 6 + i * 45) % 340)} rx={58} ry={32} fill="#e2e8f0" opacity={0.85} stroke={O} strokeWidth={3} />
              ))
            : [0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <line key={i} x1={220 + i * 210} y1={140 + ((f * 18 + i * 60) % 450)} x2={180 + i * 210} y2={220 + ((f * 18 + i * 60) % 450)} stroke="#bae6fd" strokeWidth={6} strokeLinecap="round" />
              ))}
          {isSteam && (
            <ellipse cx={960} cy={220} rx={680} ry={130} fill="#94a3b8" stroke={O} strokeWidth={4} />
          )}
          <rect x={680} y={160} width={560} height={90} rx={14} fill="rgba(15,23,42,0.88)" stroke="#38bdf8" strokeWidth={4} />
          <text x={960} y={218} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={36} fill="#e0f2fe">
            {isOcean ? `OCEAN FILL: ${Math.round(oceanPct)}%` : isSteam ? "STEAM -> CLOUDS" : isCooling ? "CRUST COOLING" : "MILLIONS OF YEARS"}
          </text>
        </MoltenEarthSet>
      </Stage>
    </Cam>
  );
};
