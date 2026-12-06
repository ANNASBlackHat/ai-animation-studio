import React from "react";
import { interpolate } from "remotion";
import { isSpeakerActive5, S5 } from "./act5Timing";
import { MAYA_STYLE, NEANDERTHAL_STYLE, TROY_STYLE } from "./cast";
import { Guy } from "./guy";
import {
  Cam,
  clamp,
  lerp,
  MangaSpeedlines,
  mono,
  O,
  pop,
  sans,
  sign,
  Stage,
} from "./kit";
import { H2OMolecule, LowerThirdBadge, RedStamp, TickerCounter, WaterBottle, WaterGlass } from "./props";
import { FlatLayCounter, KitchenSet, KitchenTable, LabStudioSet, SpaceNebulaSet, SwampDinoSet } from "./sets";

type F = { f: number };
const inWin = (f: number, w: readonly [number, number]) => f >= w[0] && f < w[1];

/** 1. Follow One Molecule #4,812,000 */
export const SceneFollowMolecule: React.FC<F> = ({ f }) => {
  if (f < S5.followMolA[0] || f >= S5.molNameA[1]) return null;

  if (inWin(f, S5.molNameA)) {
    return (
      <>
        <Cam t={f - S5.molNameA[0]} dur={60} from={[960, 540, 1.0]} to={[960, 540, 1.22]} f={f} drift={0}>
          <Stage>
            <LabStudioSet wallSign="ONE MOLECULE">
              <H2OMolecule x={960} y={540} s={1.85} />
            </LabStudioSet>
          </Stage>
        </Cam>
        <LowerThirdBadge name="MOLECULE #4,812,000" org="INSIDE TROY'S BOTTLE" accent="#38bdf8" />
      </>
    );
  }

  const isB = inWin(f, S5.followMolB);
  return (
    <Cam t={f - S5.followMolA[0]} dur={60} from={isB ? [960, 540, 1.32] : [960, 540, 1.0]} to={[960, 540, 1.38]} f={f} drift={0}>
      <Stage>
        <FlatLayCounter>
          <WaterBottle x={960} y={650} s={2.1} rot={-5} label="TROY'S" labelColor="#0284c7" />
          {isB && <H2OMolecule x={960} y={540} s={0.95} />}
        </FlatLayCounter>
      </Stage>
    </Cam>
  );
};

/** 2. 70M Years Ago: Swamp Rain -> T-Rex Gulp -> Kitchen Reaction */
export const SceneDinoSwamp: React.FC<F> = ({ f }) => {
  if (f < S5.swampRainA[0] || f >= S5.dinoEvapA[1]) return null;
  const talkTroy = isSpeakerActive5(f, "troy");
  const talkMaya = isSpeakerActive5(f, "maya");

  if (inWin(f, S5.troyOhNo) || inWin(f, S5.mayaSayingIt)) {
    const isMaya = inWin(f, S5.mayaSayingIt);
    return (
      <Cam t={(f - S5.troyOhNo[0]) % 50} dur={50} from={isMaya ? [1160, 500, 1.32] : [740, 500, 1.32]} to={isMaya ? [1160, 500, 1.36] : [740, 500, 1.36]} f={f}>
        <Stage>
          <KitchenSet wallSign="DON'T SAY IT...">
            <Guy f={f} id="troy_act5_a" x={740} y={720} s={1.0} {...TROY_STYLE} seated brows="worried" eyes="wide" talk={talkTroy} armR={!isMaya ? 105 : 25} />
            <Guy f={f} id="maya_act5_a" x={1180} y={720} s={1.0} flip {...MAYA_STYLE} seated mouth="grin" talk={talkMaya} armL={isMaya ? 115 : 25} />
            <KitchenTable x={560} y={620} w={800} />
            <WaterBottle x={940} y={615} s={0.98} label="TROY'S" />
          </KitchenSet>
        </Stage>
      </Cam>
    );
  }

  const isGulp = f >= S5.trexGulpA[0] && f < S5.troyOhNo[0];
  const isEvap = f >= S5.dinoEvapA[0];
  const isRain = f < S5.trexGulpA[0];

  return (
    <Cam t={(f - S5.swampRainA[0]) % 55} dur={55} from={inWin(f, S5.trexGulpB) ? [820, 540, 1.25] : [960, 540, 1.0]} to={[960, 540, 1.15]} f={f}>
      <Stage>
        <SwampDinoSet>
          {/* Cartoon T-Rex */}
          <path d="M 520 820 L 560 540 L 700 440 L 840 440 L 840 510 L 720 520 L 680 620 L 660 820 Z" fill="#15803d" stroke={O} strokeWidth={5} strokeLinejoin="round" />
          <circle cx={765} cy={468} r={10} fill="#fef08a" stroke={O} strokeWidth={3} />
          {isRain && [0, 1, 2, 3, 4].map((i) => (
            <line key={i} x1={380 + i * 260} y1={160 + ((f * 16 + i * 50) % 450)} x2={360 + i * 260} y2={230 + ((f * 16 + i * 50) % 450)} stroke="#38bdf8" strokeWidth={6} strokeLinecap="round" />
          ))}
          {isGulp && <H2OMolecule x={890} y={540} s={0.75} />}
          {inWin(f, S5.trexExcuse) && (
            <g transform="translate(1150 380)">
              <rect x={-210} y={-60} width={420} height={110} rx={18} fill="#ffffff" stroke={O} strokeWidth={4} />
              <text x={0} y={8} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={30} fill="#0f172a">
                EXCUSE ME 5 MIN!
              </text>
            </g>
          )}
          {isEvap && [0, 1, 2].map((i) => (
            <ellipse key={i} cx={960 + (i - 1) * 140} cy={420 - ((f * 4 + i * 35) % 200)} rx={64} ry={34} fill="#f8fafc" opacity={0.85} stroke={O} strokeWidth={3} />
          ))}
        </SwampDinoSet>
      </Stage>
    </Cam>
  );
};

/** 3. Ice Age -> Neanderthal -> Medieval Well -> Treatment Plant */
export const SceneHistoryRelay: React.FC<F> = ({ f }) => {
  if (f < S5.iceAgeClock[0] || f >= S5.loopForever[1]) return null;

  if (inWin(f, S5.iceAgeClock)) {
    return (
      <Cam t={f - S5.iceAgeClock[0]} dur={55} from={[960, 540, 1.0]} to={[960, 540, 1.15]} f={f} drift={0}>
        <Stage>
          <SpaceNebulaSet>
            <rect x={600} y={400} width={720} height={180} rx={20} fill="rgba(15,23,42,0.92)" stroke="#38bdf8" strokeWidth={5} />
            <TickerCounter f={f} startF={S5.iceAgeClock[0]} dur={90} from={70} to={1} suffix="M YRS · ICE AGE" x={960} y={512} size={46} color="#7dd3fc" />
          </SpaceNebulaSet>
        </Stage>
      </Cam>
    );
  }

  if (f >= S5.neanderthalA[0] && f < S5.ancientSea[0]) {
    const isWalk = inWin(f, S5.neanderthalB);
    return (
      <Cam t={f - S5.neanderthalA[0]} dur={55} from={[960, 540, 1.0]} to={[960, 540, 1.12]} f={f}>
        <Stage>
          <SwampDinoSet>
            <Guy f={f} id="neanderthal" x={isWalk ? 1040 : 880} y={820} s={1.05} {...NEANDERTHAL_STYLE} walk={isWalk ? f : null} armR={60} />
            <rect x={680} y={190} width={560} height={90} rx={14} fill="#18181b" stroke="#38bdf8" strokeWidth={4} />
            <text x={960} y={248} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={34} fill="#7dd3fc">
              ICE AGE · NEANDERTHAL
            </text>
          </SwampDinoSet>
        </Stage>
      </Cam>
    );
  }

  if (f >= S5.medievalWell[0]) {
    const label =
      f >= S5.loopForever[0]
        ? "LOOPING FOREVER"
        : f >= S5.treatmentPlant[0]
        ? "CITY TREATMENT PLANT"
        : "MEDIEVAL STONE WELL";
    return (
      <Cam t={(f - S5.medievalWell[0]) % 55} dur={55} from={[960, 540, 1.0]} to={[960, 540, 1.18]} f={f} drift={0}>
        <Stage>
          <LabStudioSet wallSign={label}>
            <H2OMolecule x={740} y={540} s={1.25} />
            <WaterBottle x={1180} y={660} s={1.45} label="RECYCLED" labelColor="#0284c7" />
          </LabStudioSet>
        </Stage>
      </Cam>
    );
  }

  return (
    <Cam t={(f - S5.iceRiver[0]) % 55} dur={55} from={[960, 540, 1.0]} to={[960, 540, 1.12]} f={f}>
      <Stage>
        <SwampDinoSet>
          <rect x={640} y={190} width={640} height={90} rx={14} fill="#18181b" stroke="#38bdf8" strokeWidth={4} />
          <text x={960} y={248} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={34} fill="#7dd3fc">
            {f >= S5.ancientSea[0] ? "RIVER -> ANCIENT SEA" : "FREEZING MOUNTAIN RIVER"}
          </text>
        </SwampDinoSet>
      </Stage>
    </Cam>
  );
};

/** 4. "Neanderthal Pee!" + Manga EW + 2D Rack-Focus + Billions Counter + Ruined */
export const SceneNeanderthalPeePayoff: React.FC<F> = ({ f }) => {
  if (f < S5.mayaRecycled[0] || f >= S5.troyRuined[1]) return null;
  const talkMaya = isSpeakerActive5(f, "maya");
  const talkTroy = isSpeakerActive5(f, "troy");

  if (inWin(f, S5.mangaEw)) {
    return <MangaSpeedlines f={f - S5.mangaEw[0]} label="EW!!" />;
  }

  if (inWin(f, S5.billionsGlass)) {
    return (
      <Cam t={f - S5.billionsGlass[0]} dur={60} from={[960, 540, 1.15]} to={[960, 540, 1.28]} f={f} drift={0}>
        <Stage>
          <FlatLayCounter>
            <WaterGlass x={960} y={640} s={2.1} />
            <rect x={600} y={210} width={720} height={120} rx={18} fill="#0f172a" stroke="#38bdf8" strokeWidth={4} />
            <TickerCounter f={f} startF={S5.billionsGlass[0]} dur={100} from={100} to={1000000000} suffix="+ MOLECULES" x={960} y={288} size={36} color="#7dd3fc" />
          </FlatLayCounter>
        </Stage>
      </Cam>
    );
  }

  if (inWin(f, S5.sipHistory)) {
    return (
      <Cam t={f - S5.sipHistory[0]} dur={60} from={[960, 540, 1.0]} to={[960, 540, 1.15]} f={f} drift={0}>
        <Stage>
          <LabStudioSet wallSign="OCEANS -> DINOS -> YOU">
            <WaterGlass x={960} y={680} s={1.6} />
          </LabStudioSet>
        </Stage>
      </Cam>
    );
  }

  const isPee = inWin(f, S5.mayaPee);
  const isEw = inWin(f, S5.troyEw);
  const isCheers = inWin(f, S5.mayaCheers);
  const isStop = inWin(f, S5.troyStop);
  const isRuined = inWin(f, S5.troyRuined);
  const isTroyShot = inWin(f, S5.troyWaitSo) || isEw || isStop || isRuined;

  const from: [number, number, number] = isTroyShot ? [740, 500, 1.32] : isPee || isCheers ? [1160, 500, 1.32] : [960, 540, 1.0];

  return (
    <Cam t={(f - S5.mayaRecycled[0]) % 50} dur={50} from={from} to={from} f={f} shake={isEw ? 7 : 0}>
      <Stage>
        <KitchenSet wallSign={isPee || isEw ? "NEANDERTHAL PEE!" : "4B-YEAR RECYCLE"}>
          {/* 2D Rack-Focus atmospheric veil fading background during Troy's horrified closeup */}
          {isEw && <rect x={-300} y={0} width={2520} height={820} fill="rgba(243,241,235,0.42)" />}
          <Guy
            f={f}
            id="troy_act5_end"
            x={740}
            y={720}
            s={1.0}
            {...TROY_STYLE}
            seated
            eyes={isEw || isRuined ? "wide" : "dot"}
            brows={isEw || isStop || isRuined ? "worried" : "flat"}
            mouth={isEw ? "o" : isRuined ? "frown" : "flat"}
            talk={talkTroy}
            armR={isTroyShot ? 110 : 25}
          />
          <Guy f={f} id="maya_act5_end" x={1180} y={720} s={1.0} flip {...MAYA_STYLE} seated mouth="grin" talk={talkMaya} armL={!isTroyShot ? 115 : 25} />
          <KitchenTable x={560} y={620} w={800} />
          <WaterBottle x={940} y={615} s={0.98} label={isPee || isEw || isRuined ? "DINO PEE?" : "RECYCLED"} labelColor="#dc2626" />
          {isPee && <RedStamp x={960} y={340} text="NEANDERTHAL PEE" width={380} scale={0.78 * pop(f, S5.mayaPee[0], 7)} />}
        </KitchenSet>
      </Stage>
    </Cam>
  );
};
