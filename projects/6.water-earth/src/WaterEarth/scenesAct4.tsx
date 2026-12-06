import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { isSpeakerActive4, S4, T4 } from "./act4Timing";
import { MAYA_STYLE, SCIENTIST_STYLE, TROY_STYLE } from "./cast";
import { Guy } from "./guy";
import {
  Cam,
  clamp,
  lerp,
  mono,
  O,
  pop,
  sans,
  sign,
  Stage,
  staggerPop,
  TextCard,
} from "./kit";
import { H2OMolecule, RedStamp, TickerCounter, TornPaperDivider, WaterBottle } from "./props";
import { FlatLayCounter, KitchenSet, KitchenTable, LabStudioSet, MoltenEarthSet, SpaceNebulaSet, SwampDinoSet } from "./sets";

type F = { f: number };
const inWin = (f: number, w: readonly [number, number]) => f >= w[0] && f < w[1];

/** 1. Oceans Stayed -> 4B Years Same Budget -> Troy Evap Question */
export const SceneOceansStayed: React.FC<F> = ({ f }) => {
  if (f < S4.oceansFilledA[0] || f >= S4.troyEvapB[1]) return null;
  const talkTroy = isSpeakerActive4(f, "troy");

  if (inWin(f, S4.cardStayed)) {
    return (
      <TextCard
        f={f}
        lines={[
          {
            from: S4.cardStayed[0],
            to: S4.cardStayed[1],
            underlineLast: true,
            words: [
              { w: "They", at: T4(400.90) },
              { w: "stayed", at: T4(401.10), accent: true },
              { w: "right", at: T4(401.32) },
              { w: "here.", at: T4(401.78), accent: true },
            ],
          },
        ]}
      />
    );
  }

  if (inWin(f, S4.troyEvapA) || inWin(f, S4.troyEvapB)) {
    const isB = inWin(f, S4.troyEvapB);
    return (
      <Cam t={f - S4.troyEvapA[0]} dur={55} from={isB ? [740, 500, 1.32] : [960, 540, 1.0]} to={[740, 500, 1.36]} f={f}>
        <Stage>
          <KitchenSet wallSign="EVAPORATE TO SPACE?">
            <Guy f={f} id="troy_act4_a" x={740} y={720} s={1.0} {...TROY_STYLE} seated brows="up" talk={talkTroy} armR={115} />
            <Guy f={f} id="maya_act4_a" x={1180} y={720} s={1.0} flip {...MAYA_STYLE} seated mouth="smile" />
            <KitchenTable x={560} y={620} w={800} />
            <WaterBottle x={940} y={615} s={0.98} label="MANTLE" />
          </KitchenSet>
        </Stage>
      </Cam>
    );
  }

  if (f >= S4.budgetA[0]) {
    const isB = inWin(f, S4.budgetB);
    return (
      <Cam t={f - S4.budgetA[0]} dur={60} from={isB ? [960, 540, 1.22] : [960, 540, 1.0]} to={[960, 540, 1.28]} f={f} drift={0}>
        <Stage>
          <LabStudioSet wallSign="EARTH WATER BUDGET">
            <rect x={600} y={390} width={720} height={310} rx={20} fill="#0f172a" stroke={O} strokeWidth={5} />
            <TickerCounter f={f} startF={S4.budgetA[0]} dur={90} from={0} to={4000} suffix="M YEARS" x={960} y={505} size={46} color="#7dd3fc" />
            <text x={960} y={625} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={44} fill="#16a34a">
              WATER LEFT: 100%
            </text>
          </LabStudioSet>
        </Stage>
      </Cam>
    );
  }

  return (
    <Cam t={f - S4.oceansFilledA[0]} dur={55} from={[960, 540, 1.0]} to={[960, 540, 1.15]} f={f}>
      <Stage>
        <SpaceNebulaSet>
          <circle cx={960} cy={540} r={195} fill="#0284c7" stroke={O} strokeWidth={6} />
          <path d="M 860 450 Q 930 500 990 440" fill="none" stroke="#86efac" strokeWidth={30} strokeLinecap="round" />
          <rect x={680} y={190} width={560} height={90} rx={14} fill="rgba(15,23,42,0.9)" stroke="#38bdf8" strokeWidth={4} />
          <text x={960} y={248} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={36} fill="#7dd3fc">
            OCEANS FILLED!
          </text>
        </SpaceNebulaSet>
      </Stage>
    </Cam>
  );
};

/** 2. Sealed Glass Terrarium -> Gravity -> Magnetic Shield */
export const SceneTerrariumAndShield: React.FC<F> = ({ f }) => {
  if (f < S4.terrariumA[0] || f >= S4.solarDeflectB[1]) return null;

  if (f >= S4.ironCoreA[0]) {
    const isWind = f >= S4.solarDeflectA[0];
    return (
      <Cam t={(f - S4.ironCoreA[0]) % 55} dur={55} from={isWind ? [960, 540, 1.15] : [960, 540, 1.0]} to={[960, 540, 1.24]} f={f}>
        <Stage>
          <SpaceNebulaSet>
            {/* Magnetic shield arcs */}
            <ellipse cx={960} cy={540} rx={360} ry={290} fill="none" stroke="#38bdf8" strokeWidth={8} strokeDasharray="24 14" opacity={0.85} />
            <circle cx={960} cy={540} r={175} fill="#0284c7" stroke={O} strokeWidth={5} />
            <circle cx={960} cy={540} r={75} fill="#fb923c" stroke={O} strokeWidth={4} />
            {isWind && [0, 1, 2].map((i) => (
              <path key={i} d={`M 260 ${360 + i * 180} L 580 ${420 + i * 120} L 480 ${280 + i * 240}`} fill="none" stroke="#facc15" strokeWidth={8} strokeLinecap="round" />
            ))}
            <rect x={660} y={175} width={600} height={88} rx={14} fill="rgba(15,23,42,0.9)" stroke="#38bdf8" strokeWidth={4} />
            <text x={960} y={232} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={32} fill="#7dd3fc">
              {isWind ? "SOLAR WIND DEFLECTED!" : "MAGNETIC SHIELD"}
            </text>
          </SpaceNebulaSet>
        </Stage>
      </Cam>
    );
  }

  if (f >= S4.gravityA[0]) {
    return (
      <Cam t={f - S4.gravityA[0]} dur={60} from={[960, 540, 1.12]} to={[960, 540, 1.22]} f={f} drift={0}>
        <Stage>
          <LabStudioSet wallSign="#1 GRAVITY">
            <ellipse cx={960} cy={410} rx={240} ry={75} fill="#e2e8f0" stroke={O} strokeWidth={4.5} />
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M ${840 + i * 120} 510 L ${840 + i * 120} 690`} stroke="#0284c7" strokeWidth={10} strokeLinecap="round" />
            ))}
            <rect x={680} y={730} width={560} height={80} rx={12} fill="#0284c7" stroke={O} strokeWidth={4} />
            <text x={960} y={782} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={32} fill="#ffffff">
              GRAVITY PULLS IT BACK
            </text>
          </LabStudioSet>
        </Stage>
      </Cam>
    );
  }

  return (
    <Cam t={f - S4.terrariumA[0]} dur={60} from={[960, 540, 1.0]} to={[960, 540, 1.2]} f={f} drift={0}>
      <Stage>
        <LabStudioSet wallSign="SEALED GLASS TERRARIUM">
          <rect x={760} y={360} width={400} height={420} rx={48} fill="rgba(186,230,253,0.35)" stroke={O} strokeWidth={5} />
          <circle cx={960} cy={590} r={130} fill="#0284c7" stroke={O} strokeWidth={4.5} />
          <path d="M 885 540 Q 940 570 980 530" fill="none" stroke="#86efac" strokeWidth={22} strokeLinecap="round" />
        </LabStudioSet>
      </Stage>
    </Cam>
  );
};

/** 3. Mars Contrast ("My magnetic field broke!") -> Earth vs Mars Torn-Paper Split */
export const SceneMarsContrast: React.FC<F> = ({ f }) => {
  if (f < S4.marsIntro[0] || f >= S4.earthVsMarsSplit[1]) return null;
  const talkSpec = isSpeakerActive4(f, "specialist");
  const talkTroy = isSpeakerActive4(f, "troy");
  const talkMaya = isSpeakerActive4(f, "maya");

  if (inWin(f, S4.earthVsMarsSplit)) {
    return (
      <AbsoluteFill>
        <div style={{ position: "absolute", inset: 0, clipPath: "inset(0 50% 0 0)" }}>
          <Stage>
            <SpaceNebulaSet>
              <circle cx={480} cy={540} r={160} fill="#0284c7" stroke={O} strokeWidth={5} />
              <text x={480} y={280} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={42} fill="#7dd3fc">
                EARTH: SEALED
              </text>
            </SpaceNebulaSet>
          </Stage>
        </div>
        <div style={{ position: "absolute", inset: 0, clipPath: "inset(0 0 0 50%)" }}>
          <Stage>
            <MoltenEarthSet>
              <circle cx={1440} cy={540} r={150} fill="#c2410c" stroke={O} strokeWidth={5} />
              <text x={1440} y={280} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={42} fill="#fb923c">
                MARS: BROKEN
              </text>
            </MoltenEarthSet>
          </Stage>
        </div>
        <TornPaperDivider x={960} />
      </AbsoluteFill>
    );
  }

  if (inWin(f, S4.troyBeaches) || inWin(f, S4.mayaBlew)) {
    const isMaya = inWin(f, S4.mayaBlew);
    return (
      <Cam t={(f - S4.troyBeaches[0]) % 50} dur={50} from={isMaya ? [1160, 500, 1.32] : [740, 500, 1.32]} to={isMaya ? [1160, 500, 1.36] : [740, 500, 1.36]} f={f}>
        <Stage>
          <KitchenSet wallSign="MARS HAD BEACHES?!">
            <Guy f={f} id="troy_act4_b" x={740} y={720} s={1.0} {...TROY_STYLE} seated eyes="wide" brows="up" talk={talkTroy} armR={!isMaya ? 110 : 25} />
            <Guy f={f} id="maya_act4_b" x={1180} y={720} s={1.0} flip {...MAYA_STYLE} seated mouth="smile" talk={talkMaya} armL={isMaya ? 115 : 25} />
            <KitchenTable x={560} y={620} w={800} />
            <WaterBottle x={940} y={615} s={0.98} label="MANTLE" />
          </KitchenSet>
        </Stage>
      </Cam>
    );
  }

  if (f >= S4.marsWetA[0] && f < S4.marsStripA[0]) {
    return (
      <Cam t={f - S4.marsWetA[0]} dur={60} from={[960, 540, 1.0]} to={[960, 540, 1.15]} f={f}>
        <Stage>
          <SwampDinoSet>
            <rect x={640} y={190} width={640} height={95} rx={14} fill="#18181b" stroke="#38bdf8" strokeWidth={4} />
            <text x={960} y={252} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={36} fill="#7dd3fc">
              ANCIENT MARS: RIVERS & SEAS
            </text>
          </SwampDinoSet>
        </Stage>
      </Cam>
    );
  }

  if (f >= S4.marsStripA[0] && f < S4.marsDesert[0]) {
    return (
      <Cam t={f - S4.marsStripA[0]} dur={60} from={[960, 540, 1.15]} to={[960, 540, 1.25]} f={f}>
        <Stage>
          <SpaceNebulaSet>
            <circle cx={680} cy={540} r={160} fill="#c2410c" stroke={O} strokeWidth={5} />
            {[0, 1, 2, 3].map((i) => (
              <H2OMolecule key={i} x={lerp(820, 1540, ((f - S4.marsStripA[0] + i * 15) % 60) / 60)} y={380 + i * 95} s={0.8} />
            ))}
          </SpaceNebulaSet>
        </Stage>
      </Cam>
    );
  }

  if (f >= S4.marsDesert[0]) {
    return (
      <Cam t={f - S4.marsDesert[0]} dur={55} from={[960, 540, 1.0]} to={[960, 540, 1.12]} f={f}>
        <Stage>
          <MoltenEarthSet>
            <RedStamp x={960} y={480} text="FROZEN DESERT" width={420} scale={pop(f, S4.marsDesert[0], 7)} />
          </MoltenEarthSet>
        </Stage>
      </Cam>
    );
  }

  const isBroke = f >= S4.marsBrokeA[0];
  return (
    <Cam t={(f - S4.marsIntro[0]) % 55} dur={55} from={isBroke ? [960, 540, 1.22] : [960, 540, 1.0]} to={[960, 540, 1.28]} f={f} shake={inWin(f, S4.marsBrokeB) ? 8 : 0}>
      <Stage>
        <MoltenEarthSet>
          <circle cx={1240} cy={560} r={160} fill="#c2410c" stroke={O} strokeWidth={5} />
          {isBroke && <Guy f={f} id="mars_guy" x={740} y={820} s={1.05} {...SCIENTIST_STYLE} color="#ea580c" talk={talkSpec} brows="worried" armR={140} />}
          {inWin(f, S4.marsBrokeB) && <RedStamp x={960} y={320} text="SEAL BROKEN!" width={380} scale={pop(f, S4.marsBrokeB[0], 6)} />}
        </MoltenEarthSet>
      </Stage>
    </Cam>
  );
};

/** 4. Sealed Bottle Loop -> Uncomfortable Math -> Kitchen Setup for Act 5 */
export const SceneSealedLoopMath: React.FC<F> = ({ f }) => {
  if (f < S4.sealedBottleA[0] || f >= S4.mayaHateThis[1]) return null;
  const talkTroy = isSpeakerActive4(f, "troy");
  const talkMaya = isSpeakerActive4(f, "maya");

  if (inWin(f, S4.troyHoldOn) || inWin(f, S4.mayaHateThis)) {
    const isMaya = inWin(f, S4.mayaHateThis);
    return (
      <Cam t={(f - S4.troyHoldOn[0]) % 50} dur={50} from={isMaya ? [1160, 500, 1.32] : [740, 500, 1.32]} to={isMaya ? [1160, 500, 1.36] : [740, 500, 1.36]} f={f}>
        <Stage>
          <KitchenSet wallSign="SAME SUPPLY?!">
            <Guy f={f} id="troy_act4_end" x={740} y={720} s={1.0} {...TROY_STYLE} seated brows="worried" eyes="wide" talk={talkTroy} armR={!isMaya ? 105 : 25} />
            <Guy f={f} id="maya_act4_end" x={1180} y={720} s={1.0} flip {...MAYA_STYLE} seated mouth="grin" talk={talkMaya} armL={isMaya ? 115 : 25} />
            <KitchenTable x={560} y={620} w={800} />
            <WaterBottle x={940} y={615} s={0.98} label="RECYCLED" labelColor="#dc2626" />
          </KitchenSet>
        </Stage>
      </Cam>
    );
  }

  if (inWin(f, S4.sealedBottleA) || inWin(f, S4.sealedBottleB)) {
    const isB = inWin(f, S4.sealedBottleB);
    return (
      <Cam t={f - S4.sealedBottleA[0]} dur={55} from={isB ? [960, 540, 1.22] : [960, 540, 1.0]} to={[960, 540, 1.28]} f={f} drift={0}>
        <Stage>
          <FlatLayCounter>
            <WaterBottle x={900} y={650} s={2.1} rot={-5} label="SEALED" labelColor="#0284c7" />
            <RedStamp x={1260} y={390} text="0 IN / 0 OUT" color="#0284c7" width={360} scale={pop(f, S4.sealedBottleA[0], 7)} />
          </FlatLayCounter>
        </Stage>
      </Cam>
    );
  }

  const label =
    f >= S4.sharedHistoryA[0]
      ? "EVERY CREATURE SHARED IT"
      : f >= S4.sameSupplyA[0]
      ? "TOTAL WATER = CONSTANT"
      : f >= S4.mathProbA[0]
      ? "UNCOMFORTABLE MATH"
      : f >= S4.fallsBackA[0]
      ? "ALWAYS FALLS BACK DOWN"
      : "BOIL · FREEZE · CLOUDS";

  return (
    <Cam t={(f - S4.boilFreezeA[0]) % 55} dur={55} from={[960, 540, 1.0]} to={[960, 540, 1.18]} f={f} drift={0}>
      <Stage>
        <LabStudioSet wallSign={label}>
          <WaterBottle x={960} y={670} s={1.55} label="1 SUPPLY" labelColor="#0284c7" />
          {inWin(f, S4.mathProbB) && <RedStamp x={1220} y={440} text="UH OH..." width={300} scale={pop(f, S4.mathProbB[0], 7)} />}
        </LabStudioSet>
      </Stage>
    </Cam>
  );
};
