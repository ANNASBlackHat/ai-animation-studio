import React from "react";
import { AbsoluteFill } from "remotion";
import { isSpeakerActive6, S6 } from "./act6Timing";
import { MAYA_STYLE, TROY_STYLE } from "./cast";
import { Guy } from "./guy";
import {
  Cam,
  O,
  OtsShoulder,
  pop,
  sans,
  sign,
  Stage,
} from "./kit";
import { AsteroidIceRock, H2OMolecule, RedStamp, TickerCounter, TornPaperDivider, WaterBottle, WaterGlass } from "./props";
import { FlatLayCounter, KitchenSet, KitchenTable, LabStudioSet, MantleCrossSectionSet, SpaceNebulaSet, SwampDinoSet } from "./sets";

type F = { f: number };
const inWin = (f: number, w: readonly [number, number]) => f >= w[0] && f < w[1];

/** 1. Nature's Filtration System: Evaporation -> Sand/Rock -> Distilled */
export const SceneNatureFiltration: React.FC<F> = ({ f }) => {
  if (f < S6.goodNews[0] || f >= S6.spotlessBottle[1]) return null;

  if (inWin(f, S6.spotlessBottle)) {
    return (
      <Cam t={f - S6.spotlessBottle[0]} dur={55} from={[960, 540, 1.15]} to={[960, 540, 1.25]} f={f} drift={0}>
        <Stage>
          <FlatLayCounter>
            <WaterBottle x={900} y={650} s={2.1} rot={-5} label="SPOTLESS" labelColor="#16a34a" />
            <RedStamp x={1250} y={390} text="100% PURE!" color="#16a34a" width={340} scale={pop(f, S6.spotlessBottle[0], 7)} />
          </FlatLayCounter>
        </Stage>
      </Cam>
    );
  }

  if (inWin(f, S6.evapClean) || inWin(f, S6.pureClouds)) {
    const isClouds = inWin(f, S6.pureClouds);
    return (
      <Cam t={(f - S6.evapClean[0]) % 55} dur={55} from={isClouds ? [960, 460, 1.15] : [960, 540, 1.0]} to={[960, 480, 1.25]} f={f}>
        <Stage>
          <SwampDinoSet>
            {[0, 1, 2].map((i) => (
              <H2OMolecule key={i} x={680 + i * 280} y={isClouds ? 340 : 620 - ((f * 4 + i * 30) % 180)} s={0.95} />
            ))}
            <rect x={640} y={180} width={640} height={86} rx={14} fill="#18181b" stroke="#38bdf8" strokeWidth={4} />
            <text x={960} y={236} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={32} fill="#7dd3fc">
              {isClouds ? "FRESH WHITE CLOUDS" : "EVAPORATION LEAVES GROSS BEHIND"}
            </text>
          </SwampDinoSet>
        </Stage>
      </Cam>
    );
  }

  if (inWin(f, S6.sandFilter) || inWin(f, S6.scrubClean)) {
    const isScrub = inWin(f, S6.scrubClean);
    return (
      <Cam t={(f - S6.sandFilter[0]) % 55} dur={55} from={[960, 540, 1.0]} to={[960, 540, 1.18]} f={f}>
        <Stage>
          <MantleCrossSectionSet>
            {[0, 1, 2].map((i) => (
              <H2OMolecule key={i} x={660 + i * 300} y={300 + ((f * 6 + i * 40) % 210)} s={0.9} />
            ))}
            <rect x={640} y={660} width={640} height={95} rx={16} fill="#18181b" stroke="#16a34a" strokeWidth={4} />
            <text x={960} y={722} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={34} fill="#86efac">
              {isScrub ? "MICROBES SCRUBBED CLEAN" : "SAND · GRAVEL · POROUS ROCK"}
            </text>
          </MantleCrossSectionSet>
        </Stage>
      </Cam>
    );
  }

  const isDist = inWin(f, S6.distilled);
  const isFilter = inWin(f, S6.natureFilter);
  return (
    <Cam t={(f - S6.goodNews[0]) % 55} dur={55} from={[960, 540, 1.0]} to={[960, 540, 1.15]} f={f} drift={0}>
      <Stage>
        <LabStudioSet wallSign={isDist ? "MILLIONS OF TIMES DISTILLED" : isFilter ? "GREATEST FILTRATION" : "GOOD NEWS!"}>
          {isDist ? (
            <TickerCounter f={f} startF={S6.distilled[0]} dur={90} from={1} to={1000000} suffix="x DISTILLED" x={960} y={560} size={46} color="#0284c7" />
          ) : (
            <RedStamp x={960} y={540} text="GOOD NEWS!" color="#16a34a" width={360} scale={pop(f, S6.goodNews[0], 7)} />
          )}
        </LabStudioSet>
      </Stage>
    </Cam>
  );
};

/** 2. Kitchen Banter: "Zero dino residue" -> "Mentally scarred" -> "Team sport" */
export const SceneFiltrationKitchen: React.FC<F> = ({ f }) => {
  if (f < S6.mayaPromise[0] || f >= S6.troyWorst[1]) return null;
  const talkMaya = isSpeakerActive6(f, "maya");
  const talkTroy = isSpeakerActive6(f, "troy");
  const isTroy = inWin(f, S6.troyScarred) || inWin(f, S6.troyWorst);
  const from: [number, number, number] = isTroy ? [740, 500, 1.32] : [1160, 500, 1.32];

  return (
    <Cam t={(f - S6.mayaPromise[0]) % 50} dur={50} from={from} to={from} f={f}>
      <Stage>
        <KitchenSet wallSign="4B-YEAR TEAM SPORT">
          <Guy f={f} id="troy_act6_a" x={740} y={720} s={1.0} {...TROY_STYLE} seated brows={isTroy ? "worried" : "flat"} mouth={isTroy ? "frown" : "flat"} talk={talkTroy} armR={isTroy ? 105 : 25} />
          <Guy f={f} id="maya_act6_a" x={1180} y={720} s={1.0} flip {...MAYA_STYLE} seated mouth="grin" talk={talkMaya} armL={!isTroy ? 115 : 25} />
          <KitchenTable x={560} y={620} w={800} />
          <WaterBottle x={940} y={615} s={0.98} label="SPOTLESS" labelColor="#16a34a" />
        </KitchenSet>
      </Stage>
    </Cam>
  );
};

/** 3. Cosmic Time Capsule Recap -> Borrowed Split -> True Silence Drop */
export const SceneCosmicRecap: React.FC<F> = ({ f }) => {
  if (f < S6.lookDiff[0] || f >= S6.borrowedSplit[1]) return null;

  if (inWin(f, S6.lookDiff)) {
    return (
      <Cam t={f - S6.lookDiff[0]} dur={50} from={[960, 540, 1.0]} to={[960, 540, 1.25]} f={f} drift={0}>
        <Stage>
          <FlatLayCounter>
            <WaterGlass x={960} y={640} s={2.2} />
          </FlatLayCounter>
        </Stage>
      </Cam>
    );
  }

  if (inWin(f, S6.borrowedSplit)) {
    return (
      <AbsoluteFill>
        <div style={{ position: "absolute", inset: 0, clipPath: "inset(0 50% 0 0)" }}>
          <Stage>
            <SpaceNebulaSet>
              <H2OMolecule x={480} y={540} s={1.6} />
              <text x={480} y={260} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={36} fill="#7dd3fc">
                4.5B YRS IN SPACE
              </text>
            </SpaceNebulaSet>
          </Stage>
        </div>
        <div style={{ position: "absolute", inset: 0, clipPath: "inset(0 0 0 50%)" }}>
          <Stage>
            <KitchenSet wallSign="EARTH">
              <rect x={1210} y={185} width={460} height={115} rx={12} fill="#1e293b" stroke={O} strokeWidth={4} />
              <text x={1440} y={257} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={36} fill="#e0f2fe">
                BORROWED BY YOU
              </text>
              <Guy f={f} id="troy_split" x={1440} y={720} s={1.0} {...TROY_STYLE} seated mouth="smile" />
              <KitchenTable x={1120} y={620} w={640} />
              <WaterGlass x={1440} y={615} s={1.05} />
            </KitchenSet>
          </Stage>
        </div>
        <TornPaperDivider x={960} />
      </AbsoluteFill>
    );
  }

  const isH = inWin(f, S6.recapH);
  const isO = inWin(f, S6.recapO);
  const isShield = inWin(f, S6.recapShield);
  const title = isShield
    ? "ASTEROIDS + MAGNETIC CORE"
    : isO
    ? "OXYGEN: EXPLODING STARS"
    : isH
    ? "HYDROGEN: BIG BANG"
    : "4.5B-YEAR TIME CAPSULE";

  return (
    <Cam t={(f - S6.timeCapsule[0]) % 55} dur={55} from={[960, 540, 1.0]} to={[960, 540, 1.18]} f={f}>
      <Stage>
        <SpaceNebulaSet>
          {isShield ? (
            <AsteroidIceRock x={960} y={540} s={2.0} icy />
          ) : isO ? (
            <circle cx={960} cy={540} r={140} fill="#ef4444" stroke={O} strokeWidth={5} />
          ) : isH ? (
            <circle cx={960} cy={540} r={120} fill="#e0f2fe" stroke={O} strokeWidth={5} />
          ) : (
            <WaterGlass x={960} y={640} s={1.9} />
          )}
          <rect x={630} y={180} width={660} height={90} rx={14} fill="rgba(15,23,42,0.9)" stroke="#38bdf8" strokeWidth={4} />
          <text x={960} y={238} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={34} fill="#7dd3fc">
            {title}
          </text>
        </SpaceNebulaSet>
      </Stage>
    </Cam>
  );
};

/** 4. Verbatim Hook -> Finale Callback + YA Novel Cover + Subscribe */
export const SceneVerbatimFinale: React.FC<F> = ({ f }) => {
  if (f < S6.cbWhere[0] || f >= S6.outroCard[1]) return null;
  const talkMaya = isSpeakerActive6(f, "maya");
  const talkTroy = isSpeakerActive6(f, "troy");

  if (inWin(f, S6.outroCard)) {
    return (
      <Cam t={f - S6.outroCard[0]} dur={60} from={[960, 540, 1.0]} to={[960, 540, 1.08]} f={f} drift={0}>
        <Stage>
          <SpaceNebulaSet>
            <rect x={600} y={380} width={720} height={280} rx={24} fill="#0f172a" stroke="#38bdf8" strokeWidth={5} />
            <text x={960} y={485} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={44} fill="#ffffff">
              THANKS FOR WATCHING!
            </text>
            <rect x={760} y={535} width={400} height={74} rx={14} fill="#dc2626" stroke={O} strokeWidth={4} />
            <text x={960} y={585} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={34} fill="#ffffff">
              SUBSCRIBE
            </text>
          </SpaceNebulaSet>
        </Stage>
      </Cam>
    );
  }

  if (inWin(f, S6.yaNovel)) {
    return (
      <Cam t={f - S6.yaNovel[0]} dur={60} from={[960, 540, 1.0]} to={[960, 540, 1.18]} f={f} drift={0}>
        <Stage>
          <FlatLayCounter>
            <rect x={700} y={200} width={520} height={680} rx={20} fill="#0f172a" stroke={O} strokeWidth={6} />
            <rect x={735} y={235} width={450} height={610} rx={12} fill="#0284c7" stroke="#38bdf8" strokeWidth={3} />
            <text x={960} y={345} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={36} fill="#fef08a">
              SWIMMING THROUGH
            </text>
            <text x={960} y={405} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={46} fill="#ffffff">
              ALIEN WATER
            </text>
            <AsteroidIceRock x={960} y={575} s={1.4} icy />
            <text x={960} y={770} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={30} fill="#e0f2fe">
              A YOUNG ADULT NOVEL
            </text>
          </FlatLayCounter>
        </Stage>
      </Cam>
    );
  }

  const isHere = inWin(f, S6.cbHere);
  const isAlien = inWin(f, S6.cbAlien);
  const isBadass = inWin(f, S6.cbBadass);
  const isFilter = inWin(f, S6.troyFilter);
  const isTroy = isHere || isBadass || isFilter;
  const from: [number, number, number] = isTroy ? [740, 500, 1.32] : isAlien ? [1160, 500, 1.35] : [960, 540, 1.0];

  return (
    <>
      <Cam t={(f - S6.cbWhere[0]) % 50} dur={50} from={from} to={from} f={f}>
        <Stage>
          <KitchenSet wallSign="ALIEN WATER">
            <Guy f={f} id="troy_finale" x={740} y={720} s={1.0} {...TROY_STYLE} seated mouth={isBadass ? "grin" : "smile"} talk={talkTroy} armR={isTroy ? 105 : 25} />
            <Guy f={f} id="maya_finale" x={1180} y={720} s={1.0} flip {...MAYA_STYLE} seated mouth="grin" talk={talkMaya} armL={!isTroy ? 115 : 25} />
            <KitchenTable x={560} y={620} w={800} />
            <WaterBottle x={940} y={615} s={0.98} label="STARLIGHT" labelColor="#0284c7" />
          </KitchenSet>
        </Stage>
      </Cam>
      {isAlien && <OtsShoulder />}
    </>
  );
};
