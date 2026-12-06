import React from "react";
import { interpolate } from "remotion";
import { isSpeakerActive2B, S2B, T2B } from "./act2BTiming";
import { MAYA_STYLE, SCIENTIST_STYLE, TROY_STYLE } from "./cast";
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
  staggerPop,
  TextCard,
} from "./kit";
import { AsteroidIceRock, H2OMolecule, RedStamp, TickerCounter, WaterBottle } from "./props";
import { FlatLayCounter, KitchenSet, KitchenTable, LabStudioSet, SpaceNebulaSet } from "./sets";

type F = { f: number };
const inWin = (f: number, w: readonly [number, number]) => f >= w[0] && f < w[1];

/** 1. Asteroid Ice Origin -> Rewind Clock -> Before Sun TextCard */
export const SceneRewindBeforeSun: React.FC<F> = ({ f }) => {
  if (f < S2B.asteroidOriginA[0] || f >= S2B.cardBeforeSun[1]) return null;

  if (inWin(f, S2B.cardBeforeSun)) {
    return (
      <TextCard
        f={f}
        lines={[
          {
            from: S2B.cardBeforeSun[0],
            to: S2B.cardBeforeSun[1],
            underlineLast: true,
            words: [
              { w: "rewind", at: T2B(217.74), accent: true },
              { w: "before", at: T2B(218.40) },
              { w: "the", at: T2B(218.86) },
              { w: "Sun", at: T2B(219.16), accent: true },
              { w: "existed.", at: T2B(219.36) },
            ],
          },
        ]}
      />
    );
  }

  if (inWin(f, S2B.rewindClock)) {
    return (
      <Cam t={f - S2B.rewindClock[0]} dur={43} from={[960, 540, 1.0]} to={[960, 540, 1.15]} f={f} drift={0}>
        <Stage>
          <SpaceNebulaSet>
            <rect x={600} y={400} width={720} height={180} rx={20} fill="rgba(15,23,42,0.92)" stroke="#38bdf8" strokeWidth={5} />
            <TickerCounter f={f} startF={S2B.rewindClock[0]} dur={36} from={4500} to={4600} suffix="M YRS AGO" x={960} y={512} size={52} color="#7dd3fc" />
          </SpaceNebulaSet>
        </Stage>
      </Cam>
    );
  }

  const isB = inWin(f, S2B.asteroidOriginB);
  return (
    <Cam t={f - S2B.asteroidOriginA[0]} dur={55} from={isB ? [960, 540, 1.32] : [960, 540, 1.0]} to={isB ? [960, 540, 1.38] : [960, 540, 1.08]} f={f}>
      <Stage>
        <SpaceNebulaSet>
          <AsteroidIceRock x={960} y={540} s={2.1} icy />
          <rect x={650} y={190} width={620} height={90} rx={14} fill="rgba(15,23,42,0.9)" stroke="#38bdf8" strokeWidth={4} />
          <text x={960} y={248} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={34} fill="#7dd3fc">
            WHERE DID THE ICE COME FROM?
          </text>
        </SpaceNebulaSet>
      </Stage>
    </Cam>
  );
};

/** 2. Dark Nebula -> Big Bang Hydrogen & Supernova Oxygen */
export const SceneNebulaIngredients: React.FC<F> = ({ f }) => {
  if (f < S2B.darkCloudA[0] || f >= S2B.supernovaC[1]) return null;
  const isIng = f >= S2B.twoIngredA[0] && f < S2B.bigBangA[0];
  const isBang = f >= S2B.bigBangA[0] && f < S2B.supernovaA[0];
  const isNova = f >= S2B.supernovaA[0];
  const camX = f < S2B.twoIngredA[0] ? interpolate(f, [S2B.darkCloudA[0], S2B.darkCloudB[1]], [0, 240], clamp) : 0;
  const t = f - S2B.darkCloudA[0];

  return (
    <Cam t={t % 55} dur={55} from={isNova ? [960, 540, 1.15] : [960, 540, 1.0]} to={isNova ? [960, 540, 1.30] : [960, 540, 1.08]} f={f} shake={inWin(f, S2B.supernovaB) ? 8 : 0}>
      <Stage>
        <SpaceNebulaSet camX={camX}>
          {!isIng && !isBang && !isNova && (
            <g>
              <ellipse cx={960} cy={540} rx={520} ry={220} fill="#1e293b" opacity={0.85} stroke="#475569" strokeWidth={4} />
              <rect x={700} y={200} width={520} height={90} rx={14} fill="#0f172a" stroke="#38bdf8" strokeWidth={4} />
              <text x={960} y={258} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={36} fill="#7dd3fc">
                4.6B YRS · -440°F
              </text>
            </g>
          )}
          {isIng && (
            <g>
              <circle cx={680} cy={540} r={100} fill="#e0f2fe" stroke={O} strokeWidth={5} />
              <text x={680} y={558} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={64} fill="#0f172a">
                H
              </text>
              <text x={680} y={700} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={32} fill="#7dd3fc">
                HYDROGEN
              </text>
              <circle cx={1240} cy={540} r={120} fill="#ef4444" stroke={O} strokeWidth={5} />
              <text x={1240} y={560} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={64} fill="#ffffff">
                O
              </text>
              <text x={1240} y={715} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={32} fill="#fca5a5">
                OXYGEN
              </text>
            </g>
          )}
          {isBang && (
            <g>
              <circle cx={960} cy={560} r={140} fill="#fef08a" opacity={0.85} />
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const ang = (i * 60) * (Math.PI / 180);
                const dist = lerp(80, 240, ((f - S2B.bigBangA[0]) % 45) / 45);
                return (
                  <g key={i} transform={`translate(${960 + Math.cos(ang) * dist} ${560 + Math.sin(ang) * dist})`}>
                    <circle cx={0} cy={0} r={34} fill="#e0f2fe" stroke={O} strokeWidth={3.5} />
                    <text x={0} y={10} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={26} fill="#0f172a">
                      H
                    </text>
                  </g>
                );
              })}
              <text x={960} y={190} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={44} fill="#fef08a">
                BIG BANG HYDROGEN
              </text>
            </g>
          )}
          {isNova && (
            <g>
              <circle cx={960} cy={540} r={220} fill="#ea580c" opacity={0.35} />
              <circle cx={960} cy={540} r={140} fill="#ef4444" stroke={O} strokeWidth={5} />
              <text x={960} y={565} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={72} fill="#ffffff">
                O
              </text>
              <text x={960} y={220} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={44} fill="#fca5a5">
                DYING STAR OXYGEN
              </text>
            </g>
          )}
        </SpaceNebulaSet>
      </Stage>
    </Cam>
  );
};

/** 3. Troy "Dead Stars?" -> Cosmic Frying Pan Dust Grains */
export const SceneDustFryingPan: React.FC<F> = ({ f }) => {
  if (f < S2B.troyDeadStarsA[0] || f >= S2B.glueIceB[1]) return null;
  const talkTroy = isSpeakerActive2B(f, "troy");

  if (inWin(f, S2B.troyDeadStarsA) || inWin(f, S2B.troyDeadStarsB)) {
    const isB = inWin(f, S2B.troyDeadStarsB);
    return (
      <Cam t={f - S2B.troyDeadStarsA[0]} dur={55} from={isB ? [740, 500, 1.32] : [960, 540, 1.0]} to={[740, 500, 1.36]} f={f}>
        <Stage>
          <KitchenSet wallSign="DEAD STARS + BIG BANG?">
            <Guy f={f} id="troy_2b_a" x={740} y={720} s={1.0} {...TROY_STYLE} seated eyes="wide" brows="up" talk={talkTroy} armR={isB ? 110 : 35} />
            <Guy f={f} id="maya_2b_a" x={1180} y={720} s={1.0} flip {...MAYA_STYLE} seated mouth="smile" />
            <KitchenTable x={560} y={620} w={800} />
            <WaterBottle x={940} y={615} s={0.98} label="STARLIGHT" labelColor="#0284c7" />
          </KitchenSet>
        </Stage>
      </Cam>
    );
  }

  if (f >= S2B.glueIceA[0]) {
    const isB = inWin(f, S2B.glueIceB);
    return (
      <Cam t={f - S2B.glueIceA[0]} dur={60} from={isB ? [960, 540, 1.25] : [960, 540, 1.0]} to={[960, 540, 1.32]} f={f} drift={0}>
        <Stage>
          <SpaceNebulaSet>
            <ellipse cx={960} cy={620} rx={260} ry={70} fill="#78350f" stroke={O} strokeWidth={5} />
            <H2OMolecule x={960} y={480} s={1.45} />
            <rect x={660} y={190} width={600} height={90} rx={14} fill="rgba(15,23,42,0.9)" stroke="#38bdf8" strokeWidth={4} />
            <text x={960} y={248} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={34} fill="#7dd3fc">
              FROZEN ONTO SPACE DUST
            </text>
          </SpaceNebulaSet>
        </Stage>
      </Cam>
    );
  }

  const isB = inWin(f, S2B.dustPanB);
  const isC = inWin(f, S2B.dustPanC);
  return (
    <Cam t={(f - S2B.dustPanA[0]) % 55} dur={55} from={isC ? [960, 540, 1.32] : isB ? [960, 540, 1.15] : [960, 540, 1.0]} to={[960, 540, 1.36]} f={f} drift={0}>
      <Stage>
        <LabStudioSet wallSign="COSMIC FRYING PANS">
          {/* Stylized frying pan with dust grain */}
          <rect x={1120} y={530} width={280} height={34} rx={14} fill="#334155" stroke={O} strokeWidth={4} />
          <ellipse cx={900} cy={550} rx={240} ry={85} fill="#475569" stroke={O} strokeWidth={5} />
          <H2OMolecule x={900} y={510} s={0.9} />
        </LabStudioSet>
      </Stage>
    </Cam>
  );
};

/** 4. Atom Hugs ("Grab two hydrogens, hug one oxygen!") + Kitchen Romance Gag */
export const SceneAtomRomance: React.FC<F> = ({ f }) => {
  if (f < S2B.atomHugA[0] || f >= S2B.mayaRomanceB[1]) return null;
  const talkSpec = isSpeakerActive2B(f, "specialist");
  const talkTroy = isSpeakerActive2B(f, "troy");
  const talkMaya = isSpeakerActive2B(f, "maya");

  if (inWin(f, S2B.mangaIceBoom)) {
    return <MangaSpeedlines f={f - S2B.mangaIceBoom[0]} label="MADE ICE!" />;
  }

  if (f >= S2B.troyHugA[0]) {
    const isMaya = f >= S2B.mayaRomanceA[0];
    const isMayaB = inWin(f, S2B.mayaRomanceB);
    const isTroyB = inWin(f, S2B.troyHugB);
    const from: [number, number, number] = isMaya ? [1160, 500, 1.32] : isTroyB ? [740, 500, 1.32] : [960, 540, 1.0];

    return (
      <Cam t={(f - S2B.troyHugA[0]) % 45} dur={45} from={from} to={from} f={f}>
        <Stage>
          <KitchenSet wallSign="COSMIC ROMANCE">
            <Guy f={f} id="troy_2b_b" x={740} y={720} s={1.0} {...TROY_STYLE} seated brows="up" talk={talkTroy} armR={isTroyB ? 100 : 25} />
            <Guy f={f} id="maya_2b_b" x={1180} y={720} s={1.0} flip {...MAYA_STYLE} seated mouth="grin" talk={talkMaya} armL={isMaya ? 115 : 25} />
            <KitchenTable x={560} y={620} w={800} />
            <H2OMolecule x={940} y={540} s={0.95} />
            {isMayaB && <RedStamp x={960} y={390} text="H2O LOVE" color="#db2777" width={300} scale={pop(f, S2B.mayaRomanceB[0], 6)} />}
          </KitchenSet>
        </Stage>
      </Cam>
    );
  }

  const isB = inWin(f, S2B.atomHugB);
  return (
    <Cam t={f - S2B.atomHugA[0]} dur={60} from={isB ? [960, 540, 1.25] : [960, 540, 1.0]} to={[960, 540, 1.32]} f={f}>
      <Stage>
        <SpaceNebulaSet>
          <Guy f={f} id="spec_hug" x={820} y={820} s={1.05} {...SCIENTIST_STYLE} talk={talkSpec} mouth="grin" armL={135} armR={135} />
          <H2OMolecule x={1180} y={560} s={1.35} />
        </SpaceNebulaSet>
      </Stage>
    </Cam>
  );
};

/** 5. Dust Clumps -> Asteroids -> Older Than Daylight -> Starlight Bottle */
export const SceneStarlightPayoff: React.FC<F> = ({ f }) => {
  if (f < S2B.iceDustA[0] || f >= S2B.troyWeirdB[1]) return null;
  const talkMaya = isSpeakerActive2B(f, "maya");
  const talkTroy = isSpeakerActive2B(f, "troy");

  if (inWin(f, S2B.starlightBottleA) || inWin(f, S2B.starlightBottleB)) {
    const isB = inWin(f, S2B.starlightBottleB);
    return (
      <Cam t={f - S2B.starlightBottleA[0]} dur={60} from={isB ? [960, 540, 1.25] : [960, 540, 1.0]} to={[960, 540, 1.32]} f={f} drift={0}>
        <Stage>
          <FlatLayCounter>
            <WaterBottle x={900} y={650} s={2.1} rot={-5} label="STARLIGHT" labelColor="#0284c7" />
            <RedStamp x={1250} y={390} text="4.6B YEARS" color="#0284c7" width={340} scale={pop(f, S2B.starlightBottleA[0], 7)} />
          </FlatLayCounter>
        </Stage>
      </Cam>
    );
  }

  if (f >= S2B.mayaDaylightA[0] && f < S2B.starlightBottleA[0]) {
    const isB = inWin(f, S2B.mayaDaylightB);
    return (
      <Cam t={f - S2B.mayaDaylightA[0]} dur={55} from={isB ? [1160, 500, 1.32] : [960, 540, 1.0]} to={[1160, 500, 1.36]} f={f}>
        <Stage>
          <KitchenSet wallSign="OLDER THAN DAYLIGHT">
            <Guy f={f} id="troy_2b_c" x={740} y={720} s={1.0} {...TROY_STYLE} seated eyes="wide" />
            <Guy f={f} id="maya_2b_c" x={1180} y={720} s={1.0} flip {...MAYA_STYLE} seated mouth="smile" talk={talkMaya} armL={115} />
            <KitchenTable x={560} y={620} w={800} />
            <WaterBottle x={940} y={615} s={0.98} label="STARLIGHT" />
          </KitchenSet>
        </Stage>
      </Cam>
    );
  }

  if (f >= S2B.troyCoolA[0]) {
    const isWeird = inWin(f, S2B.troyWeirdB);
    return (
      <Cam t={f - S2B.troyCoolA[0]} dur={55} from={isWeird ? [740, 500, 1.32] : [960, 540, 1.0]} to={[740, 500, 1.36]} f={f}>
        <Stage>
          <KitchenSet wallSign="ANCIENT STARLIGHT">
            <Guy f={f} id="troy_2b_end" x={740} y={720} s={1.0} {...TROY_STYLE} seated mouth={isWeird ? "flat" : "smile"} brows={isWeird ? "up" : "flat"} talk={talkTroy} armR={90} />
            <Guy f={f} id="maya_2b_end" x={1180} y={720} s={1.0} flip {...MAYA_STYLE} seated mouth="grin" />
            <KitchenTable x={560} y={620} w={800} />
            <WaterBottle x={940} y={615} s={0.98} label="STARLIGHT" />
          </KitchenSet>
        </Stage>
      </Cam>
    );
  }

  const isClump = f >= S2B.clumpA[0];
  const isSunOn = inWin(f, S2B.iceDustB);
  return (
    <Cam t={(f - S2B.iceDustA[0]) % 55} dur={55} from={isClump ? [960, 540, 1.15] : [960, 540, 1.0]} to={[960, 540, 1.25]} f={f}>
      <Stage>
        <SpaceNebulaSet>
          {isSunOn && <circle cx={280} cy={360} r={140} fill="#facc15" stroke={O} strokeWidth={5} />}
          {!isClump ? (
            [0, 1, 2, 3].map((i) => <H2OMolecule key={i} x={560 + i * 260} y={540 + (i % 2) * 80} s={0.9} />)
          ) : (
            [0, 1, 2].map((i) => <AsteroidIceRock key={i} x={620 + i * 340} y={540} s={1.15 * staggerPop(f, S2B.clumpA[0], 6, i)} icy />)
          )}
        </SpaceNebulaSet>
      </Stage>
    </Cam>
  );
};
