import React from "react";
import { interpolate } from "remotion";
import { isSpeakerActive2, S2, T2 } from "./act2Timing";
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
import { AsteroidIceRock, H2OMolecule, LowerThirdBadge, RedStamp, TickerCounter, WaterBottle } from "./props";
import { FlatLayCounter, KitchenSet, KitchenTable, LabStudioSet, SpaceNebulaSet } from "./sets";

type F = { f: number };
const inWin = (f: number, w: readonly [number, number]) => f >= w[0] && f < w[1];

/** 1. Science Textbook "COMETS DID IT" -> Dirty Snowball Comet */
export const SceneTextbookComets: React.FC<F> = ({ f }) => {
  if (f < S2.textbookA[0] || f >= S2.cometSnowB[1]) return null;

  if (inWin(f, S2.textbookA) || inWin(f, S2.textbookB)) {
    const isB = inWin(f, S2.textbookB);
    const t = isB ? f - S2.textbookB[0] : f - S2.textbookA[0];
    return (
      <Cam t={t} dur={60} from={isB ? [960, 540, 1.22] : [960, 540, 1.0]} to={isB ? [960, 540, 1.28] : [960, 540, 1.08]} f={f} drift={0}>
        <Stage>
          <FlatLayCounter>
            {/* Textbook */}
            <rect x={640} y={240} width={640} height={600} rx={18} fill="#1e3a8a" stroke={O} strokeWidth={5} />
            <rect x={680} y={270} width={560} height={540} rx={10} fill="#f8fafc" stroke={O} strokeWidth={3.5} />
            <text x={960} y={370} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={36} fill="#0f172a">
              EARTH SCIENCE 101
            </text>
            <AsteroidIceRock x={960} y={530} s={1.25} icy />
            <text x={960} y={710} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={40} fill="#0284c7">
              "COMETS DID IT!"
            </text>
            {isB && <RedStamp x={1150} y={420} text="OLD THEORY" width={340} scale={pop(f, S2.textbookB[0], 7)} />}
          </FlatLayCounter>
        </Stage>
      </Cam>
    );
  }

  const isB = inWin(f, S2.cometSnowB);
  const t = isB ? f - S2.cometSnowB[0] : f - S2.cometSnowA[0];
  const camX = interpolate(f, [S2.cometSnowA[0], S2.cometSnowB[1]], [0, 220], clamp);

  return (
    <Cam t={t} dur={65} from={isB ? [1020, 520, 1.28] : [960, 540, 1.0]} to={isB ? [1060, 520, 1.35] : [1000, 540, 1.08]} f={f}>
      <Stage>
        <SpaceNebulaSet camX={camX}>
          {/* Comet tail */}
          <path d="M 380 420 L 1060 540 L 380 660 Z" fill="#7dd3fc" opacity={0.35} />
          <AsteroidIceRock x={1060} y={540} s={1.85} icy />
          <rect x={680} y={190} width={560} height={90} rx={14} fill="rgba(15,23,42,0.88)" stroke="#7dd3fc" strokeWidth={4} />
          <text x={960} y={248} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={38} fill="#e0f2fe">
            DIRTY SNOWBALL
          </text>
        </SpaceNebulaSet>
      </Stage>
    </Cam>
  );
};

/** 2. Troy "Case closed, right?" -> Chemical Fingerprint Lab */
export const SceneFingerprintSetup: React.FC<F> = ({ f }) => {
  if (f < S2.troyCaseA[0] || f >= S2.deuteriumB[1]) return null;
  const talkTroy = isSpeakerActive2(f, "troy");

  if (inWin(f, S2.troyCaseA) || inWin(f, S2.troyCaseB)) {
    const isB = inWin(f, S2.troyCaseB);
    const t = isB ? f - S2.troyCaseB[0] : f - S2.troyCaseA[0];
    return (
      <Cam t={t} dur={45} from={isB ? [740, 500, 1.32] : [960, 540, 1.0]} to={isB ? [740, 490, 1.36] : [940, 540, 1.04]} f={f}>
        <Stage>
          <KitchenSet wallSign="CASE CLOSED?">
            <Guy f={f} id="troy_act2_a" x={740} y={720} s={1.0} {...TROY_STYLE} seated mouth="grin" talk={talkTroy} armR={isB ? 105 : 30} />
            <Guy f={f} id="maya_act2_a" x={1180} y={720} s={1.0} flip {...MAYA_STYLE} seated brows="up" mouth="flat" />
            <KitchenTable x={560} y={620} w={800} />
            <WaterBottle x={940} y={615} s={0.98} label="SPACE ICE" />
          </KitchenSet>
        </Stage>
      </Cam>
    );
  }

  const isDeut = f >= S2.deuteriumA[0];
  const isProt = f >= S2.protonA[0] && f < S2.deuteriumA[0];
  const isZoom = inWin(f, S2.fingerprintB) || inWin(f, S2.protonB) || inWin(f, S2.deuteriumB);
  const t = f - S2.fingerprintA[0];

  return (
    <Cam t={t % 55} dur={55} from={isZoom ? [960, 540, 1.28] : [960, 540, 1.0]} to={isZoom ? [960, 540, 1.35] : [960, 540, 1.06]} f={f} drift={0}>
      <Stage>
        <LabStudioSet wallSign={isDeut ? "HEAVY HYDROGEN (D)" : isProt ? "NORMAL HYDROGEN" : "CHEMICAL FINGERPRINT"}>
          {!isProt && !isDeut ? (
            <g>
              <path
                d="M 960 330 C 960 330 820 510 820 620 C 820 698 882 760 960 760 C 1038 760 1100 698 1100 620 C 1100 510 960 330 960 330 Z"
                fill="#38bdf8"
                stroke={O}
                strokeWidth={5}
              />
              {[0, 1, 2, 3].map((i) => (
                <circle key={i} cx={960} cy={610} r={24 + i * 22} fill="none" stroke="#ffffff" strokeWidth={4} opacity={0.75} strokeDasharray="16 10" />
              ))}
            </g>
          ) : (
            <g>
              <H2OMolecule x={960} y={530} s={2.0} deuterium={isDeut} />
              <rect x={680} y={760} width={560} height={74} rx={12} fill={isDeut ? "#eab308" : "#0284c7"} stroke={O} strokeWidth={4} />
              <text x={960} y={809} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={28} fill={isDeut ? "#18181b" : "#ffffff"}>
                {isDeut ? "DEUTERIUM: +1 NEUTRON" : "1 PROTON · NORMAL H"}
              </text>
            </g>
          )}
        </LabStudioSet>
      </Stage>
    </Cam>
  );
};

/** 3. Atom Self-Talk + Maya "Chubby Cousin" + Trace Origin */
export const SceneDeuteriumGag: React.FC<F> = ({ f }) => {
  if (f < S2.atomTalkA[0] || f >= S2.traceLabB[1]) return null;
  const talkSpec = isSpeakerActive2(f, "specialist");
  const talkMaya = isSpeakerActive2(f, "maya");

  if (inWin(f, S2.mayaCousinA) || inWin(f, S2.mayaCousinB)) {
    const isB = inWin(f, S2.mayaCousinB);
    const t = isB ? f - S2.mayaCousinB[0] : f - S2.mayaCousinA[0];
    return (
      <Cam t={t} dur={55} from={isB ? [1160, 500, 1.32] : [960, 540, 1.0]} to={isB ? [1160, 490, 1.36] : [980, 540, 1.05]} f={f}>
        <Stage>
          <KitchenSet wallSign="CHUBBY COUSIN!">
            <Guy f={f} id="troy_act2_b" x={740} y={720} s={1.0} {...TROY_STYLE} seated mouth="smile" />
            <Guy f={f} id="maya_act2_b" x={1180} y={720} s={1.0} flip {...MAYA_STYLE} seated mouth="grin" talk={talkMaya} armL={110} />
            <KitchenTable x={560} y={620} w={800} />
            <H2OMolecule x={940} y={540} s={0.95} deuterium />
          </KitchenSet>
        </Stage>
      </Cam>
    );
  }

  if (f >= S2.traceLabA[0]) {
    const isB = inWin(f, S2.traceLabB);
    return (
      <Cam t={f - S2.traceLabA[0]} dur={65} from={isB ? [960, 540, 1.25] : [960, 540, 1.0]} to={[960, 540, 1.32]} f={f} drift={0}>
        <Stage>
          <LabStudioSet wallSign="D/H RATIO SCANNER">
            <rect x={640} y={360} width={640} height={360} rx={20} fill="#0f172a" stroke={O} strokeWidth={5} />
            <text x={960} y={445} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={30} fill="#94a3b8">
              HEAVY WATER RATIO
            </text>
            <TickerCounter f={f} startF={S2.traceLabA[0]} dur={80} from={100} to={156} suffix=" PPM" x={960} y={555} size={64} color="#38bdf8" />
            <text x={960} y={655} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={34} fill="#fde047">
              EARTH OCEAN BASELINE
            </text>
          </LabStudioSet>
        </Stage>
      </Cam>
    );
  }

  const isB = inWin(f, S2.atomTalkB);
  const isC = inWin(f, S2.atomTalkC);
  const t = isC ? f - S2.atomTalkC[0] : isB ? f - S2.atomTalkB[0] : f - S2.atomTalkA[0];
  return (
    <Cam t={t} dur={48} from={isC ? [960, 540, 1.36] : isB ? [960, 540, 1.22] : [960, 540, 1.0]} to={[960, 540, 1.40]} f={f} shake={isC ? 5 : 0}>
      <Stage>
        <LabStudioSet wallSign="2 H + 1 O">
          <Guy f={f} id="spec_atom" x={820} y={820} s={1.05} {...SCIENTIST_STYLE} talk={talkSpec} brows="worried" armR={125} />
          <H2OMolecule x={1200} y={560} s={1.35} deuterium />
        </LabStudioSet>
      </Stage>
    </Cam>
  );
};

/** 4. 2014 Rosetta Probe -> Shocking Result TextCard -> 3x Bar Chart */
export const SceneRosettaAndShock: React.FC<F> = ({ f }) => {
  if (f < S2.rosettaA[0] || f >= S2.troyShock[1]) return null;
  const talkTroy = isSpeakerActive2(f, "troy");

  if (inWin(f, S2.cardShock)) {
    return (
      <TextCard
        f={f}
        lines={[
          {
            from: S2.cardShock[0],
            to: S2.cardShock[1],
            underlineLast: true,
            words: [
              { w: "The", at: T2(184.62) },
              { w: "result", at: T2(184.70) },
              { w: "shocked", at: T2(184.98), accent: true },
              { w: "astronomers", at: T2(185.52), accent: true },
              { w: "around", at: T2(186.20) },
              { w: "the", at: T2(186.76) },
              { w: "world.", at: T2(187.06) },
            ],
          },
        ]}
      />
    );
  }

  if (inWin(f, S2.mangaComet)) {
    return <MangaSpeedlines f={f - S2.mangaComet[0]} label="NO WAY?!" />;
  }

  if (inWin(f, S2.troyShock)) {
    return (
      <Cam t={f - S2.troyShock[0]} dur={50} from={[740, 500, 1.35]} to={[740, 500, 1.40]} f={f} shake={6}>
        <Stage>
          <KitchenSet wallSign="NOT COMETS?!">
            <Guy f={f} id="troy_act2_c" x={740} y={720} s={1.0} {...TROY_STYLE} seated eyes="wide" brows="worried" mouth="o" talk={talkTroy} armR={115} />
            <Guy f={f} id="maya_act2_c" x={1180} y={720} s={1.0} flip {...MAYA_STYLE} seated mouth="smile" />
            <KitchenTable x={560} y={620} w={800} />
            <WaterBottle x={940} y={615} s={0.98} label="COMETS?" />
          </KitchenSet>
        </Stage>
      </Cam>
    );
  }

  if (inWin(f, S2.threeXA) || inWin(f, S2.threeXB)) {
    const isB = inWin(f, S2.threeXB);
    return (
      <Cam t={f - S2.threeXA[0]} dur={55} from={isB ? [960, 540, 1.15] : [960, 540, 1.0]} to={[960, 540, 1.22]} f={f} shake={isB ? 7 : 0} drift={0}>
        <Stage>
          <LabStudioSet wallSign="D/H RATIO TEST">
            {/* Earth 1x bar */}
            <rect x={600} y={620} width={220} height={200} rx={10} fill="#0284c7" stroke={O} strokeWidth={4.5} />
            <text x={710} y={590} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={36} fill="#0284c7">
              EARTH: 1x
            </text>
            {/* Comet 3x bar */}
            <rect x={1100} y={320} width={220} height={500} rx={10} fill="#dc2626" stroke={O} strokeWidth={4.5} />
            <text x={1210} y={295} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={36} fill="#dc2626">
              COMET: 3x
            </text>
            {isB && <RedStamp x={960} y={500} text="NO MATCH!" width={360} scale={pop(f, S2.threeXB[0], 7)} />}
          </LabStudioSet>
        </Stage>
      </Cam>
    );
  }

  const isSniff = f >= S2.sniffA[0];
  const isRosB = inWin(f, S2.rosettaB);
  const t = f - S2.rosettaA[0];
  const probeX = lerp(340, 820, Math.min(1, Math.max(0, (f - S2.rosettaA[0]) / 120)));

  return (
    <>
      <Cam t={t % 60} dur={60} from={isSniff ? [1020, 540, 1.25] : isRosB ? [960, 540, 1.12] : [960, 540, 1.0]} to={[1040, 540, 1.28]} f={f}>
        <Stage>
          <SpaceNebulaSet>
            <AsteroidIceRock x={1220} y={540} s={2.1} icy />
            {/* Rosetta Probe */}
            <g transform={`translate(${probeX} 480)`}>
              <rect x={-160} y={-22} width={110} height={44} rx={6} fill="#2563eb" stroke={O} strokeWidth={3.5} />
              <rect x={50} y={-22} width={110} height={44} rx={6} fill="#2563eb" stroke={O} strokeWidth={3.5} />
              <rect x={-42} y={-38} width={84} height={76} rx={10} fill="#cbd5e1" stroke={O} strokeWidth={4} />
              {isSniff && <line x1={42} y1={0} x2={340} y2={50} stroke="#ef4444" strokeWidth={6} strokeDasharray="12 8" />}
            </g>
          </SpaceNebulaSet>
        </Stage>
      </Cam>
      <LowerThirdBadge name="ROSETTA PROBE" org="ESA · 2014 COMET 67P" accent="#38bdf8" />
    </>
  );
};

/** 5. Asteroids: Carbonaceous Chondrites -> 100% Match -> Maya "Swimming Pool" */
export const SceneAsteroidsMatch: React.FC<F> = ({ f }) => {
  if (f < S2.asteroidRevealA[0] || f >= S2.mayaPool[1]) return null;
  const talkMaya = isSpeakerActive2(f, "maya");

  if (inWin(f, S2.mayaSplash) || inWin(f, S2.mayaPool)) {
    const isPool = inWin(f, S2.mayaPool);
    if (isPool) {
      return (
        <Cam t={f - S2.mayaPool[0]} dur={65} from={[960, 540, 1.15]} to={[960, 540, 1.25]} f={f} drift={0}>
          <Stage>
            <FlatLayCounter>
              <WaterBottle x={900} y={650} s={2.1} rot={-5} label="ASTEROID" labelColor="#0284c7" />
              <RedStamp x={1260} y={390} text="WHOLE POOL!" color="#16a34a" width={360} scale={pop(f, S2.mayaPool[0], 7)} />
            </FlatLayCounter>
          </Stage>
        </Cam>
      );
    }
    return (
      <Cam t={f - S2.mayaSplash[0]} dur={65} from={[1140, 500, 1.25]} to={[1160, 500, 1.32]} f={f}>
        <Stage>
          <KitchenSet wallSign="ASTEROIDS = THE POOL">
            <Guy f={f} id="troy_act2_end" x={740} y={720} s={1.0} {...TROY_STYLE} seated eyes="wide" mouth="o" />
            <Guy f={f} id="maya_act2_end" x={1180} y={720} s={1.0} flip {...MAYA_STYLE} seated mouth="grin" talk={talkMaya} armL={115} />
            <KitchenTable x={560} y={620} w={800} />
            <WaterBottle x={940} y={615} s={1.0} label="ASTEROID" />
          </KitchenSet>
        </Stage>
      </Cam>
    );
  }

  if (inWin(f, S2.matchDropA) || inWin(f, S2.matchDropB)) {
    const isB = inWin(f, S2.matchDropB);
    return (
      <Cam t={f - S2.matchDropA[0]} dur={60} from={isB ? [960, 540, 1.15] : [960, 540, 1.0]} to={[960, 540, 1.22]} f={f} drift={0}>
        <Stage>
          <LabStudioSet wallSign="DROP-FOR-DROP MATCH">
            <rect x={580} y={400} width={260} height={380} rx={14} fill="#0284c7" stroke={O} strokeWidth={4.5} />
            <text x={710} y={370} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={30} fill="#0284c7">
              EARTH: 1.0x
            </text>
            <rect x={1080} y={400} width={260} height={380} rx={14} fill="#16a34a" stroke={O} strokeWidth={4.5} />
            <text x={1210} y={370} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={30} fill="#16a34a">
              ASTEROID: 1.0x
            </text>
            {isB && <RedStamp x={960} y={560} text="100% MATCH!" color="#16a34a" width={360} scale={pop(f, S2.matchDropB[0], 7)} />}
          </LabStudioSet>
        </Stage>
      </Cam>
    );
  }

  const isChon = f >= S2.chondriteA[0];
  const isC = inWin(f, S2.chondriteC);
  const t = f - S2.asteroidRevealA[0];

  return (
    <>
      <Cam t={t % 55} dur={55} from={isC ? [960, 540, 1.28] : isChon ? [960, 540, 1.15] : [960, 540, 1.0]} to={[960, 540, 1.32]} f={f}>
        <Stage>
          <SpaceNebulaSet>
            <AsteroidIceRock x={960} y={540} s={2.2} icy={false} />
            {isChon && [0, 1, 2].map((i) => (
              <circle key={i} cx={880 + i * 80} cy={520 + (i % 2) * 50} r={22 * staggerPop(f, S2.chondriteA[0], 6, i)} fill="#38bdf8" stroke={O} strokeWidth={3} />
            ))}
            <rect x={580} y={190} width={760} height={94} rx={14} fill="rgba(15,23,42,0.9)" stroke="#38bdf8" strokeWidth={4} />
            <text x={960} y={251} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={34} fill="#7dd3fc">
              {isChon ? "CARBONACEOUS CHONDRITES" : "THE REAL MATCH: ASTEROIDS"}
            </text>
          </SpaceNebulaSet>
        </Stage>
      </Cam>
      {isC && <LowerThirdBadge name="METEORITE DATA" org="D/H FINGERPRINT MATCH" accent="#16a34a" />}
    </>
  );
};
