import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { isSpeakerActive0, S0, T0 } from "./act0Timing";
import { MAYA_STYLE, TROY_STYLE } from "./cast";
import { Guy } from "./guy";
import {
  Cam,
  clamp,
  lerp,
  MangaSpeedlines,
  mono,
  O,
  OtsShoulder,
  pop,
  sans,
  sign,
  Stage,
  staggerPop,
  TextCard,
} from "./kit";
import { AsteroidIceRock, RedStamp, TickerCounter, TornPaperDivider, WaterBottle, WaterGlass } from "./props";
import { FlatLayCounter, KitchenSet, KitchenTable, MoltenEarthSet, SpaceNebulaSet, SwampDinoSet } from "./sets";

type F = { f: number };
const inWin = (f: number, w: readonly [number, number]) => f >= w[0] && f < w[1];

/** 1. Glass of Cold Tap Water -> Kitchen -> "ORDINARY?" Stamp */
export const SceneGlassOpening: React.FC<F> = ({ f }) => {
  if (f < S0.glassWide[0] || f >= S0.glassMacro[1]) return null;

  if (inWin(f, S0.kitchenPour)) {
    return (
      <Cam t={f - S0.kitchenPour[0]} dur={52} from={[960, 540, 1.0]} to={[940, 530, 1.08]} f={f}>
        <Stage>
          <KitchenSet wallSign="JUST TAP WATER">
            <Guy f={f} id="troy_act0_open" x={760} y={720} s={1.0} {...TROY_STYLE} seated mouth="smile" />
            <Guy f={f} id="maya_act0_open" x={1180} y={720} s={1.0} flip {...MAYA_STYLE} seated mouth="flat" />
            <KitchenTable x={560} y={620} w={800} />
            <WaterGlass x={920} y={615} s={1.05} />
          </KitchenSet>
        </Stage>
      </Cam>
    );
  }

  const isZoom = inWin(f, S0.glassZoom);
  const isMacro = inWin(f, S0.glassMacro);
  const t = isMacro ? f - S0.glassMacro[0] : isZoom ? f - S0.glassZoom[0] : f - S0.glassWide[0];
  const from: [number, number, number] = isMacro ? [960, 540, 1.32] : isZoom ? [960, 540, 1.25] : [960, 540, 1.0];
  const to: [number, number, number] = isMacro ? [960, 540, 1.38] : isZoom ? [960, 540, 1.35] : [960, 540, 1.08];

  return (
    <Cam t={t} dur={45} from={from} to={to} f={f} drift={0}>
      <Stage>
        <FlatLayCounter>
          <WaterGlass x={960} y={640} s={2.2} />
          <rect x={760} y={730} width={400} height={74} rx={12} fill="#0f172a" stroke={O} strokeWidth={4} />
          <text x={960} y={779} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={28} fill="#e0f2fe">
            COLD TAP WATER
          </text>
          {isMacro && <RedStamp x={1220} y={360} text="ORDINARY?" width={310} scale={pop(f, S0.glassMacro[0], 7)} />}
        </FlatLayCounter>
      </Stage>
    </Cam>
  );
};

/** 2. Drop Older Than The Sun + Black Breather Card */
export const SceneOlderThanSun: React.FC<F> = ({ f }) => {
  if (f < S0.dropSpace[0] || f >= S0.olderSunCard[1]) return null;

  if (inWin(f, S0.olderSunCard)) {
    return (
      <TextCard
        f={f}
        lines={[
          {
            from: S0.olderSunCard[0],
            to: S0.olderSunCard[1],
            underlineLast: true,
            words: [
              { w: "older", at: T0(8.78), accent: true },
              { w: "than", at: T0(9.12) },
              { w: "the", at: T0(9.58) },
              { w: "Sun.", at: T0(9.70), accent: true },
            ],
          },
        ]}
      />
    );
  }

  const isComp = inWin(f, S0.dropCompare);
  const t = isComp ? f - S0.dropCompare[0] : f - S0.dropSpace[0];
  return (
    <Cam t={t} dur={44} from={isComp ? [960, 540, 1.15] : [960, 540, 1.0]} to={isComp ? [960, 540, 1.22] : [960, 540, 1.08]} f={f} drift={0}>
      <Stage>
        <SpaceNebulaSet>
          {/* Giant glowing water drop */}
          <path
            d="M 700 320 C 700 320 570 490 570 590 C 570 665 628 725 700 725 C 772 725 830 665 830 590 C 830 490 700 320 700 320 Z"
            fill="#38bdf8"
            stroke={O}
            strokeWidth={5}
          />
          <text x={700} y={805} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={32} fill="#7dd3fc">
            WATER: 4.6B YRS
          </text>
          {isComp && (
            <g transform={`scale(${pop(f, S0.dropCompare[0], 7)})`} style={{ transformOrigin: "1280px 540px" }}>
              <circle cx={1280} cy={540} r={160} fill="#facc15" stroke={O} strokeWidth={5} />
              <text x={1280} y={805} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={32} fill="#fef08a">
                SUN: 4.5B YRS
              </text>
            </g>
          )}
        </SpaceNebulaSet>
      </Stage>
    </Cam>
  );
};

/** 3. Verbatim Hook Anchor: Maya & Troy ("Alien Water" + "Wait. What?!") */
export const SceneHookDialogue: React.FC<F> = ({ f }) => {
  if (f < S0.hookWide[0] || f >= S0.troySpitTake[1]) return null;
  const talkMaya = isSpeakerActive0(f, "maya");
  const talkTroy = isSpeakerActive0(f, "troy");

  if (inWin(f, S0.mangaWhat)) {
    return <MangaSpeedlines f={f - S0.mangaWhat[0]} label="WHAT?!" />;
  }

  if (inWin(f, S0.hookAlienB)) {
    return (
      <Cam t={f - S0.hookAlienB[0]} dur={43} from={[960, 540, 1.2]} to={[960, 540, 1.28]} f={f} drift={0}>
        <Stage>
          <FlatLayCounter>
            <WaterBottle x={900} y={650} s={2.05} rot={-5} label="ALIEN H2O" labelColor="#dc2626" />
            <RedStamp x={1260} y={400} text="ALIEN WATER" width={360} scale={pop(f, S0.hookAlienB[0], 7)} />
          </FlatLayCounter>
        </Stage>
      </Cam>
    );
  }

  const isMaya = inWin(f, S0.hookMaya);
  const isTroy = inWin(f, S0.hookTroy);
  const isAlienA = inWin(f, S0.hookAlienA);
  const isSpit = inWin(f, S0.troySpitTake);

  const from: [number, number, number] = isSpit
    ? [740, 500, 1.38]
    : isAlienA
    ? [1160, 500, 1.35]
    : isTroy
    ? [740, 500, 1.32]
    : isMaya
    ? [1160, 500, 1.25]
    : [960, 540, 1.0];

  const t = isSpit
    ? f - S0.troySpitTake[0]
    : isAlienA
    ? f - S0.hookAlienA[0]
    : isTroy
    ? f - S0.hookTroy[0]
    : isMaya
    ? f - S0.hookMaya[0]
    : f - S0.hookWide[0];

  return (
    <>
      <Cam t={t} dur={45} from={from} to={from} f={f} shake={isSpit ? 7 : 0}>
        <Stage>
          <KitchenSet wallSign="WHERE DID IT COME FROM?">
            <Guy
              f={f}
              id="troy_hook"
              x={740}
              y={720}
              s={1.0}
              {...TROY_STYLE}
              seated
              eyes={isSpit ? "wide" : "dot"}
              brows={isSpit ? "worried" : "flat"}
              mouth={isSpit ? "o" : "flat"}
              talk={talkTroy}
              armR={isTroy ? 60 : isSpit ? 110 : 20}
            />
            <Guy
              f={f}
              id="maya_hook"
              x={1180}
              y={720}
              s={1.0}
              flip
              {...MAYA_STYLE}
              seated
              mouth={isAlienA ? "grin" : "smile"}
              talk={talkMaya}
              armL={isMaya || isAlienA ? 110 : 25}
            />
            <KitchenTable x={560} y={620} w={800} />
            <WaterBottle x={940} y={615} s={0.98} label={isAlienA || isSpit ? "ALIEN H2O" : "100% PURE"} labelColor={isAlienA || isSpit ? "#dc2626" : "#0284c7"} />
          </KitchenSet>
        </Stage>
      </Cam>
      {isAlienA && <OtsShoulder />}
    </>
  );
};

/** 4. 4.5B Years Ago: Bone Dry (No Oceans, No Rivers, No Clouds) */
export const SceneBoneDry: React.FC<F> = ({ f }) => {
  if (f < S0.dryClock[0] || f >= S0.noClouds[1]) return null;
  const isNoItems = f >= S0.noOceans[0];
  const camX = isNoItems ? interpolate(f, [S0.noOceans[0], S0.noClouds[1]], [0, 300], clamp) : 0;
  const isStamp = inWin(f, S0.dryStamp);
  const t = f - S0.dryClock[0];

  const noLabel = inWin(f, S0.noClouds) ? "CLOUDS" : inWin(f, S0.noRivers) ? "RIVERS" : "OCEANS";

  return (
    <Cam t={t % 45} dur={45} from={isNoItems ? [960, 540, 1.12] : [960, 540, 1.0]} to={isNoItems ? [980, 540, 1.2] : [960, 540, 1.08]} f={f} shake={isStamp ? 6 : 0}>
      <Stage>
        <MoltenEarthSet camX={camX}>
          {!isNoItems ? (
            <g>
              <rect x={630} y={200} width={660} height={130} rx={16} fill="#18181b" stroke="#fb923c" strokeWidth={5} />
              <TickerCounter f={f} startF={S0.dryClock[0]} dur={40} from={2026} to={-4500000000} x={960} y={285} size={46} color="#fef08a" />
              {isStamp && <RedStamp x={960} y={500} text="BONE DRY" width={400} scale={pop(f, S0.dryStamp[0], 6)} />}
            </g>
          ) : (
            <g>
              <rect x={660} y={250} width={600} height={140} rx={18} fill="#18181b" stroke="#dc2626" strokeWidth={6} />
              <text x={960} y={338} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={54} fill="#ef4444">
                {noLabel}
              </text>
              <line x1={690} y1={375} x2={1230} y2={265} stroke="#ffffff" strokeWidth={8} strokeLinecap="round" opacity={0.8} />
            </g>
          )}
        </MoltenEarthSet>
      </Stage>
    </Cam>
  );
};

/** 5. Glowing Molten Ball -> 71% Blue Earth */
export const SceneMoltenToBlue: React.FC<F> = ({ f }) => {
  if (f < S0.moltenBallA[0] || f >= S0.blueEarthC[1]) return null;
  const isBlue = f >= S0.blueEarthA[0];
  const isC = inWin(f, S0.blueEarthC);
  const t = f - S0.moltenBallA[0];
  const pct = isBlue ? interpolate(f, [S0.blueEarthA[0], S0.blueEarthB[1]], [0, 71], clamp) : 0;

  return (
    <Cam t={t % 45} dur={45} from={isC ? [960, 540, 1.38] : isBlue ? [960, 540, 1.15] : [960, 540, 1.0]} to={isC ? [960, 540, 1.44] : [960, 540, 1.22]} f={f} drift={0}>
      <Stage>
        <SpaceNebulaSet>
          <circle cx={960} cy={540} r={190} fill={isBlue ? "#0284c7" : "#ea580c"} stroke={O} strokeWidth={6} />
          {!isBlue ? (
            <path d="M 850 480 Q 960 560 1080 490" fill="none" stroke="#fef08a" strokeWidth={10} strokeLinecap="round" />
          ) : (
            <g>
              <path d="M 860 440 Q 930 490 990 430" fill="none" stroke="#86efac" strokeWidth={32} strokeLinecap="round" />
              <path d="M 980 570 Q 1030 620 1090 580" fill="none" stroke="#86efac" strokeWidth={28} strokeLinecap="round" />
              <rect x={680} y={190} width={560} height={100} rx={16} fill="rgba(15,23,42,0.9)" stroke="#38bdf8" strokeWidth={4} />
              <text x={960} y={258} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={44} fill="#7dd3fc">
                WATER: {Math.round(pct)}%
              </text>
            </g>
          )}
        </SpaceNebulaSet>
      </Stage>
    </Cam>
  );
};

/** 6. Troy 71%?! + Maya "Outer space. Mostly." + Space Rocks */
export const SceneSeventyOneKitchen: React.FC<F> = ({ f }) => {
  if (f < S0.troy71A[0] || f >= S0.mayaSpaceB[1]) return null;
  const talkTroy = isSpeakerActive0(f, "troy");
  const talkMaya = isSpeakerActive0(f, "maya");

  if (inWin(f, S0.mayaSpaceB)) {
    return (
      <Cam t={f - S0.mayaSpaceB[0]} dur={36} from={[960, 540, 1.0]} to={[960, 540, 1.15]} f={f} drift={0}>
        <Stage>
          <SpaceNebulaSet>
            {[0, 1, 2, 3].map((i) => (
              <AsteroidIceRock key={i} x={380 + i * 360} y={360 + (i % 2) * 260} s={1.15 * staggerPop(f, S0.mayaSpaceB[0], 4, i)} icy />
            ))}
            <rect x={660} y={180} width={600} height={90} rx={14} fill="#0284c7" stroke={O} strokeWidth={4} />
            <text x={960} y={240} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={38} fill="#ffffff">
              OUTER SPACE!
            </text>
          </SpaceNebulaSet>
        </Stage>
      </Cam>
    );
  }

  const isB = inWin(f, S0.troy71B);
  const isMaya = inWin(f, S0.mayaSpaceA);
  const t = isMaya ? f - S0.mayaSpaceA[0] : isB ? f - S0.troy71B[0] : f - S0.troy71A[0];
  const from: [number, number, number] = isMaya ? [1160, 500, 1.32] : isB ? [740, 500, 1.32] : [960, 540, 1.0];

  return (
    <Cam t={t} dur={45} from={from} to={from} f={f}>
      <Stage>
        <KitchenSet wallSign="71% WATER?!">
          <Guy f={f} id="troy_71" x={740} y={720} s={1.0} {...TROY_STYLE} seated eyes="wide" brows="up" talk={talkTroy} armR={isB ? 110 : 35} />
          <Guy f={f} id="maya_71" x={1180} y={720} s={1.0} flip {...MAYA_STYLE} seated mouth="smile" talk={talkMaya} armL={isMaya ? 145 : 25} />
          <KitchenTable x={560} y={620} w={800} />
          <WaterBottle x={940} y={615} s={0.98} label="71% OCEAN" />
        </KitchenSet>
      </Stage>
    </Cam>
  );
};

/** 7. Torn-Paper Split + Central Question Card + Dino Pee Tease */
export const SceneQuestionAndTease: React.FC<F> = ({ f }) => {
  if (f < S0.qDrySplit[0] || f >= S0.bottleTease[1]) return null;

  if (inWin(f, S0.qCard)) {
    return (
      <TextCard
        f={f}
        lines={[
          {
            from: S0.qCard[0],
            to: S0.qCard[1],
            underlineLast: true,
            words: [
              { w: "how", at: T0(43.76) },
              { w: "did", at: T0(44.02) },
              { w: "we", at: T0(44.18) },
              { w: "end", at: T0(44.32) },
              { w: "up", at: T0(44.48) },
              { w: "drowning", at: T0(44.66), accent: true },
              { w: "in", at: T0(44.96) },
              { w: "oceans?", at: T0(45.36), accent: true },
            ],
          },
        ]}
      />
    );
  }

  if (inWin(f, S0.qDrySplit)) {
    return (
      <AbsoluteFill>
        {/* Left: Bone-dry rock */}
        <div style={{ position: "absolute", inset: 0, clipPath: "inset(0 50% 0 0)" }}>
          <Stage>
            <MoltenEarthSet>
              <text x={480} y={320} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={44} fill="#fb923c">
                STARTED DRY
              </text>
            </MoltenEarthSet>
          </Stage>
        </div>
        {/* Right: Deep blue ocean */}
        <div style={{ position: "absolute", inset: 0, clipPath: "inset(0 0 0 50%)" }}>
          <Stage>
            <SpaceNebulaSet>
              <rect x={960} y={540} width={960} height={540} fill="#0284c7" />
              <text x={1440} y={320} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={44} fill="#7dd3fc">
                71% OCEANS
              </text>
            </SpaceNebulaSet>
          </Stage>
        </div>
        <TornPaperDivider x={960} />
      </AbsoluteFill>
    );
  }

  if (inWin(f, S0.dinoTease)) {
    return (
      <Cam t={f - S0.dinoTease[0]} dur={50} from={[960, 540, 1.0]} to={[960, 540, 1.12]} f={f}>
        <Stage>
          <SwampDinoSet>
            {/* Friendly cartoon T-Rex silhouette sipping swamp water */}
            <path
              d="M 520 820 L 560 540 L 700 440 L 820 440 L 820 510 L 720 520 L 680 620 L 660 820 Z"
              fill="#15803d"
              stroke={O}
              strokeWidth={5}
              strokeLinejoin="round"
            />
            <circle cx={755} cy={468} r={10} fill="#fef08a" stroke={O} strokeWidth={3} />
            <rect x={960} y={280} width={520} height={110} rx={16} fill="#18181b" stroke="#fde047" strokeWidth={4} />
            <text x={1220} y={350} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={40} fill="#fef08a">
              DINOSAUR PEE?!
            </text>
          </SwampDinoSet>
        </Stage>
      </Cam>
    );
  }

  return (
    <Cam t={f - S0.bottleTease[0]} dur={50} from={[960, 540, 1.22]} to={[960, 540, 1.32]} f={f} drift={0}>
      <Stage>
        <FlatLayCounter>
          <WaterBottle x={900} y={650} s={2.1} rot={4} label="DINO PEE?" labelColor="#dc2626" />
          <RedStamp x={1240} y={390} text="WAIT... WHAT?!" width={380} scale={pop(f, S0.bottleTease[0], 7)} />
        </FlatLayCounter>
      </Stage>
    </Cam>
  );
};
