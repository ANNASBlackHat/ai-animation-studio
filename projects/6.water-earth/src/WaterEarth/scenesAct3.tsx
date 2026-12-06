import React from "react";
import { interpolate } from "remotion";
import { isSpeakerActive3, S3 } from "./act3Timing";
import { MAYA_STYLE, SCIENTIST_STYLE, TROY_STYLE } from "./cast";
import { Guy } from "./guy";
import {
  Cam,
  clamp,
  MangaSpeedlines,
  mono,
  O,
  pop,
  sans,
  sign,
  Stage,
  staggerPop,
} from "./kit";
import { AsteroidIceRock, H2OMolecule, LowerThirdBadge, RedStamp, TickerCounter, WaterBottle } from "./props";
import { FlatLayCounter, KitchenSet, KitchenTable, LabStudioSet, MantleCrossSectionSet, MoltenEarthSet, SpaceNebulaSet } from "./sets";

type F = { f: number };
const inWin = (f: number, w: readonly [number, number]) => f >= w[0] && f < w[1];

/** 1. Twist + Mantle Depth + Troy "Underground Pool?" */
export const SceneTwistAndDepth: React.FC<F> = ({ f }) => {
  if (f < S3.twistA[0] || f >= S3.deepB[1]) return null;
  const talkTroy = isSpeakerActive3(f, "troy");

  if (inWin(f, S3.mangaTwist)) {
    return <MangaSpeedlines f={f - S3.mangaTwist[0]} label="PLOT TWIST!" />;
  }

  if (inWin(f, S3.troyPoolA) || inWin(f, S3.troyPoolB)) {
    const isB = inWin(f, S3.troyPoolB);
    return (
      <Cam t={f - S3.troyPoolA[0]} dur={55} from={isB ? [740, 500, 1.32] : [960, 540, 1.0]} to={[740, 500, 1.36]} f={f}>
        <Stage>
          <KitchenSet wallSign="UNDERGROUND POOL?">
            <Guy f={f} id="troy_act3_a" x={740} y={720} s={1.0} {...TROY_STYLE} seated brows="up" talk={talkTroy} armR={isB ? 110 : 30} />
            <Guy f={f} id="maya_act3_a" x={1180} y={720} s={1.0} flip {...MAYA_STYLE} seated mouth="smile" />
            <KitchenTable x={560} y={620} w={800} />
            <WaterBottle x={940} y={615} s={0.98} label="STARLIGHT" />
          </KitchenSet>
        </Stage>
      </Cam>
    );
  }

  if (f >= S3.hideA[0] && f < S3.troyPoolA[0]) {
    const isB = inWin(f, S3.hideB);
    return (
      <Cam t={f - S3.hideA[0]} dur={60} from={isB ? [960, 620, 1.25] : [960, 540, 1.0]} to={[960, 620, 1.32]} f={f}>
        <Stage>
          <MantleCrossSectionSet>
            <rect x={650} y={480} width={620} height={110} rx={16} fill="rgba(15,23,42,0.9)" stroke="#38bdf8" strokeWidth={4} />
            <text x={960} y={548} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={36} fill="#7dd3fc">
              HIDING INSIDE EARTH?
            </text>
          </MantleCrossSectionSet>
        </Stage>
      </Cam>
    );
  }

  if (f >= S3.deepA[0]) {
    const isB = inWin(f, S3.deepB);
    return (
      <Cam t={f - S3.deepA[0]} dur={60} from={isB ? [960, 640, 1.28] : [960, 540, 1.0]} to={[960, 640, 1.34]} f={f}>
        <Stage>
          <MantleCrossSectionSet>
            <rect x={630} y={480} width={660} height={140} rx={18} fill="#18181b" stroke="#fb923c" strokeWidth={5} />
            <TickerCounter f={f} startF={S3.deepA[0]} dur={60} from={0} to={400} suffix=" MILES DOWN" x={960} y={568} size={46} color="#fb923c" />
          </MantleCrossSectionSet>
        </Stage>
      </Cam>
    );
  }

  return (
    <Cam t={f - S3.twistA[0]} dur={50} from={[960, 540, 1.0]} to={[960, 540, 1.12]} f={f} drift={0}>
      <Stage>
        <LabStudioSet wallSign="CASE SETTLED?">
          <RedStamp x={960} y={540} text="HUGE TWIST!" width={380} scale={pop(f, S3.twistA[0], 8)} />
        </LabStudioSet>
      </Stage>
    </Cam>
  );
};

/** 2. Brazil Diamond -> Ringwoodite Crystal -> Rock Sponge */
export const SceneRingwooditeSponge: React.FC<F> = ({ f }) => {
  if (f < S3.brazilA[0] || f >= S3.spongeB[1]) return null;
  const isRing = f >= S3.ringwoodA[0] && f < S3.spongeA[0];
  const isSponge = f >= S3.spongeA[0];
  const isB = inWin(f, S3.brazilB) || inWin(f, S3.ringwoodB) || inWin(f, S3.spongeB);

  return (
    <>
      <Cam t={(f - S3.brazilA[0]) % 55} dur={55} from={isB ? [960, 540, 1.28] : [960, 540, 1.0]} to={[960, 540, 1.34]} f={f} drift={0}>
        <Stage>
          <LabStudioSet wallSign={isSponge ? "ROCK SPONGE" : isRing ? "RINGWOODITE" : "2014 · BRAZIL DIAMOND"}>
            {/* Diamond / Ringwoodite Crystal */}
            <path d="M 960 340 L 1140 500 L 960 740 L 780 500 Z" fill={isRing || isSponge ? "#38bdf8" : "#e2e8f0"} stroke={O} strokeWidth={5} strokeLinejoin="round" />
            <path d="M 850 500 L 960 340 L 1070 500 L 960 740 Z" fill="rgba(255,255,255,0.28)" />
            {isSponge && [0, 1, 2].map((i) => (
              <H2OMolecule key={i} x={820 + i * 140} y={520 + (i % 2) * 40} s={0.55 * staggerPop(f, S3.spongeA[0], 5, i)} />
            ))}
          </LabStudioSet>
        </Stage>
      </Cam>
      <LowerThirdBadge name="BRAZIL DIAMOND" org="2014 MANTLE DISCOVERY" accent="#38bdf8" />
    </>
  );
};

/** 3. Dr. Chen "Three Whole Oceans!" -> Troy Disbelief -> Volcano Steam */
export const SceneThreeOceansVolcano: React.FC<F> = ({ f }) => {
  if (f < S3.chenThreeA[0] || f >= S3.mayaBurpB[1]) return null;
  const talkSpec = isSpeakerActive3(f, "specialist");
  const talkTroy = isSpeakerActive3(f, "troy");
  const talkMaya = isSpeakerActive3(f, "maya");

  if (inWin(f, S3.troyThreeA) || inWin(f, S3.troyThreeB) || f >= S3.mayaSweatA[0]) {
    const isBurpB = inWin(f, S3.mayaBurpB);
    if (isBurpB) {
      return (
        <Cam t={f - S3.mayaBurpB[0]} dur={46} from={[960, 540, 1.15]} to={[960, 540, 1.25]} f={f} drift={0}>
          <Stage>
            <FlatLayCounter>
              <WaterBottle x={900} y={650} s={2.1} rot={-4} label="MANTLE STEAM" labelColor="#0284c7" />
              <RedStamp x={1250} y={390} text="EARTH BURP!" color="#0284c7" width={360} scale={pop(f, S3.mayaBurpB[0], 7)} />
            </FlatLayCounter>
          </Stage>
        </Cam>
      );
    }
    const isTroy = inWin(f, S3.troyThreeA) || inWin(f, S3.troyThreeB) || inWin(f, S3.troyGrossA) || inWin(f, S3.troyGrossB);
    const from: [number, number, number] = isTroy ? [740, 500, 1.32] : [1160, 500, 1.32];
    return (
      <Cam t={(f - S3.troyThreeA[0]) % 50} dur={50} from={from} to={from} f={f}>
        <Stage>
          <KitchenSet wallSign={f >= S3.mayaSweatA[0] ? "VOLCANO STEAM?!" : "3 OCEANS IN ROCK?!"}>
            <Guy f={f} id="troy_act3_b" x={740} y={720} s={1.0} {...TROY_STYLE} seated eyes="wide" brows="worried" talk={talkTroy} armR={isTroy ? 105 : 25} />
            <Guy f={f} id="maya_act3_b" x={1180} y={720} s={1.0} flip {...MAYA_STYLE} seated mouth="grin" talk={talkMaya} armL={!isTroy ? 115 : 25} />
            <KitchenTable x={560} y={620} w={800} />
            <WaterBottle x={940} y={615} s={0.98} label="MANTLE" />
          </KitchenSet>
        </Stage>
      </Cam>
    );
  }

  if (f >= S3.volcanoA[0]) {
    const isErupt = inWin(f, S3.volcanoB);
    return (
      <Cam t={f - S3.volcanoA[0]} dur={55} from={isErupt ? [960, 480, 1.25] : [960, 540, 1.0]} to={[960, 480, 1.32]} f={f} shake={isErupt ? 8 : 0}>
        <Stage>
          <MantleCrossSectionSet>
            {/* Volcano cone */}
            <path d="M 660 820 L 880 420 L 1040 420 L 1260 820 Z" fill="#57534e" stroke={O} strokeWidth={5} strokeLinejoin="round" />
            {isErupt && [0, 1, 2].map((i) => (
              <ellipse key={i} cx={960 + (i - 1) * 90} cy={310 - i * 45} rx={85} ry={44} fill="#e2e8f0" stroke={O} strokeWidth={3.5} />
            ))}
          </MantleCrossSectionSet>
        </Stage>
      </Cam>
    );
  }

  if (f >= S3.weldA[0]) {
    return (
      <Cam t={f - S3.weldA[0]} dur={55} from={[960, 540, 1.25]} to={[960, 540, 1.34]} f={f} drift={0}>
        <Stage>
          <MantleCrossSectionSet>
            {[0, 1, 2].map((i) => <H2OMolecule key={i} x={640 + i * 320} y={560} s={1.1} />)}
          </MantleCrossSectionSet>
        </Stage>
      </Cam>
    );
  }

  const isPress = f >= S3.chenPressA[0];
  return (
    <>
      <Cam t={(f - S3.chenThreeA[0]) % 55} dur={55} from={isPress ? [960, 540, 1.25] : [960, 540, 1.0]} to={[960, 540, 1.32]} f={f} shake={inWin(f, S3.chenPressB) ? 6 : 0}>
        <Stage>
          <LabStudioSet wallSign={isPress ? "INSANE PRESSURE!" : "3 WHOLE OCEANS!"}>
            <Guy f={f} id="dr_chen" x={760} y={820} s={1.05} {...SCIENTIST_STYLE} talk={talkSpec} armR={115} />
            {[0, 1, 2].map((i) => (
              <rect key={i} x={1080} y={660 - i * 110} width={340} height={85} rx={12} fill="#0284c7" stroke={O} strokeWidth={4} opacity={staggerPop(f, S3.chenThreeA[0], 6, i)} />
            ))}
            <text x={1250} y={390} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={32} fill="#0f172a">
              3x OCEANS
            </text>
          </LabStudioSet>
        </Stage>
      </Cam>
      <LowerThirdBadge name="DR. CHEN" org="DEEP MANTLE GEOPHYSICS" accent="#0284c7" />
    </>
  );
};

/** 4. Third Source: Solar Gas + Molten O -> Cosmic Combo Meal -> Hidden Oceans Payoff */
export const SceneCosmicComboMeal: React.FC<F> = ({ f }) => {
  if (f < S3.thirdSourceA[0] || f >= S3.mayaShoesB[1]) return null;
  const talkTroy = isSpeakerActive3(f, "troy");
  const talkMaya = isSpeakerActive3(f, "maya");

  if (inWin(f, S3.comboMealA) || inWin(f, S3.comboMealB)) {
    const isB = inWin(f, S3.comboMealB);
    return (
      <Cam t={f - S3.comboMealA[0]} dur={60} from={isB ? [960, 540, 1.18] : [960, 540, 1.0]} to={[960, 540, 1.24]} f={f} drift={0}>
        <Stage>
          <FlatLayCounter>
            <rect x={540} y={280} width={840} height={520} rx={24} fill="#1e293b" stroke={O} strokeWidth={5} />
            <text x={960} y={365} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={40} fill="#fef08a">
              COSMIC COMBO MEAL
            </text>
            <AsteroidIceRock x={750} y={540} s={1.1} icy />
            <text x={750} y={690} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={28} fill="#7dd3fc">
              #1 ASTEROIDS
            </text>
            {isB && (
              <g>
                <H2OMolecule x={1170} y={530} s={1.1} />
                <text x={1170} y={690} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={28} fill="#86efac">
                  #2 STAR-GAS
                </text>
              </g>
            )}
          </FlatLayCounter>
        </Stage>
      </Cam>
    );
  }

  if (inWin(f, S3.troyZeroA) || inWin(f, S3.troyZeroB) || inWin(f, S3.mayaShoesA)) {
    const isMaya = inWin(f, S3.mayaShoesA);
    return (
      <Cam t={(f - S3.troyZeroA[0]) % 50} dur={50} from={isMaya ? [1160, 500, 1.32] : [740, 500, 1.32]} to={isMaya ? [1160, 500, 1.36] : [740, 500, 1.36]} f={f}>
        <Stage>
          <KitchenSet wallSign="ZERO LOCAL INGREDIENTS">
            <Guy f={f} id="troy_act3_c" x={740} y={720} s={1.0} {...TROY_STYLE} seated talk={talkTroy} armR={!isMaya ? 105 : 25} />
            <Guy f={f} id="maya_act3_c" x={1180} y={720} s={1.0} flip {...MAYA_STYLE} seated mouth="smile" talk={talkMaya} armL={isMaya ? 115 : 25} />
            <KitchenTable x={560} y={620} w={800} />
            <WaterBottle x={940} y={615} s={0.98} label="0% LOCAL" labelColor="#dc2626" />
          </KitchenSet>
        </Stage>
      </Cam>
    );
  }

  if (inWin(f, S3.mayaShoesB)) {
    return (
      <Cam t={f - S3.mayaShoesB[0]} dur={60} from={[960, 540, 1.15]} to={[960, 540, 1.25]} f={f} drift={0}>
        <Stage>
          <FlatLayCounter>
            <WaterBottle x={900} y={650} s={2.1} rot={-5} label="MANTLE" labelColor="#0284c7" />
            <RedStamp x={1260} y={390} text="0% LOCAL!" width={330} scale={pop(f, S3.mayaShoesB[0], 7)} />
          </FlatLayCounter>
        </Stage>
      </Cam>
    );
  }

  if (f >= S3.lockedInA[0]) {
    const isComp = f >= S3.trenchCompareA[0];
    return (
      <Cam t={(f - S3.lockedInA[0]) % 55} dur={55} from={isComp ? [960, 540, 1.18] : [960, 540, 1.0]} to={[960, 540, 1.28]} f={f}>
        <Stage>
          <MantleCrossSectionSet>
            {isComp ? (
              <g>
                <rect x={540} y={270} width={280} height={80} rx={10} fill="#38bdf8" stroke={O} strokeWidth={4} />
                <text x={680} y={322} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={24} fill="#0f172a">
                  TRENCH: PUDDLE
                </text>
                <rect x={1060} y={420} width={360} height={320} rx={16} fill="#0284c7" stroke={O} strokeWidth={5} />
                <text x={1240} y={595} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={34} fill="#ffffff">
                  3x MANTLE TANK
                </text>
              </g>
            ) : (
              <H2OMolecule x={960} y={560} s={1.6} />
            )}
          </MantleCrossSectionSet>
        </Stage>
      </Cam>
    );
  }

  if (f >= S3.brewWaterA[0]) {
    return (
      <Cam t={f - S3.brewWaterA[0]} dur={60} from={[960, 540, 1.15]} to={[960, 540, 1.26]} f={f}>
        <Stage>
          <MoltenEarthSet>
            <H2OMolecule x={960} y={480} s={1.5} />
            <rect x={680} y={190} width={560} height={90} rx={14} fill="#18181b" stroke="#fb923c" strokeWidth={4} />
            <text x={960} y={248} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={32} fill="#fef08a">
              STAR GAS + MOLTEN O2
            </text>
          </MoltenEarthSet>
        </Stage>
      </Cam>
    );
  }

  const isGas = f >= S3.gasTrapA[0];
  return (
    <Cam t={(f - S3.thirdSourceA[0]) % 55} dur={55} from={[960, 540, 1.0]} to={[960, 540, 1.15]} f={f}>
      <Stage>
        <SpaceNebulaSet>
          <AsteroidIceRock x={960} y={540} s={1.8} icy={false} />
          <rect x={660} y={190} width={600} height={90} rx={14} fill="rgba(15,23,42,0.9)" stroke="#38bdf8" strokeWidth={4} />
          <text x={960} y={248} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={34} fill="#7dd3fc">
            {isGas ? "DUST TRAPPED SPACE H2" : "SOURCE #3: METEORITES"}
          </text>
        </SpaceNebulaSet>
      </Stage>
    </Cam>
  );
};
