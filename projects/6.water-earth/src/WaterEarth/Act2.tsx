import React from "react";
import { Audio } from "@remotion/media";
import { pageTurn, whoosh } from "@remotion/sfx";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ACT2_DURATION, ACT2_END_SEC, ACT2_START_SEC, S2 } from "./act2Timing";
import { Finish, storyFrame, toReal, WhipPan } from "./kit";
import {
  SceneAsteroidsMatch,
  SceneDeuteriumGag,
  SceneFingerprintSetup,
  SceneRosettaAndShock,
  SceneTextbookComets,
} from "./scenesAct2";

export { ACT2_DURATION };

const ASSETS = "water-earth";
const sfx = (n: string) => staticFile(`${ASSETS}/sfx/${n}.wav`);
type Cue = { at: number; src: string; vol: number; len?: number };

const CUES: Cue[] = [
  { at: S2.textbookA[0] + 2, src: pageTurn, vol: 0.34 },
  { at: S2.textbookB[0] + 2, src: sfx("thud"), vol: 0.40 },
  { at: S2.troyCaseA[0] - 4, src: whoosh, vol: 0.28 },
  { at: S2.fingerprintA[0] + 2, src: sfx("pop"), vol: 0.34 },
  { at: S2.deuteriumA[0] + 2, src: sfx("pop"), vol: 0.34 },
  { at: S2.traceLabA[0] + 2, src: sfx("tick"), vol: 0.34 },
  { at: S2.rosettaA[0] + 2, src: sfx("sparkle"), vol: 0.32 },
  { at: S2.cardShock[0] - 2, src: whoosh, vol: 0.22 },
  { at: S2.threeXB[0] + 2, src: sfx("thud"), vol: 0.44 },
  { at: S2.mangaComet[0], src: sfx("boom"), vol: 0.44 },
  { at: S2.asteroidRevealA[0] + 2, src: sfx("pop"), vol: 0.36 },
  { at: S2.matchDropB[0] + 2, src: sfx("sparkle"), vol: 0.36 },
  { at: S2.mayaPool[0] + 2, src: sfx("thud"), vol: 0.40 },
];

export const Act2Video: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = storyFrame(frame, fps);

  const inKitchen =
    (f >= S2.troyCaseA[0] && f < S2.troyCaseB[1]) ||
    (f >= S2.mayaCousinA[0] && f < S2.mayaCousinB[1]) ||
    (f >= S2.troyShock[0] && f < S2.troyShock[1]) ||
    (f >= S2.mayaSplash[0] && f < S2.mayaSplash[1]);

  const inCard = f >= S2.cardShock[0] && f < S2.cardShock[1];
  const bedMainVol = inKitchen ? 0.0 : inCard ? 0.06 : 0.10;
  const bedCalmVol = inKitchen ? 0.10 : 0.0;

  const whipA = S2.troyCaseA[0] - 4;
  const whipB = S2.troyCaseA[0] + 3;
  const inWhip = f >= whipA && f < whipB;

  return (
    <AbsoluteFill style={{ background: "#0f172a" }}>
      {!inWhip && <SceneTextbookComets f={f} />}
      {!inWhip && <SceneFingerprintSetup f={f} />}
      {inWhip && (
        <WhipPan
          progress={(f - whipA) / (whipB - whipA)}
          dir={1}
          outgoing={<SceneTextbookComets f={S2.cometSnowB[1] - 1} />}
          incoming={<SceneFingerprintSetup f={S2.troyCaseA[0]} />}
        />
      )}
      <SceneDeuteriumGag f={f} />
      <SceneRosettaAndShock f={f} />
      <SceneAsteroidsMatch f={f} />

      {!inCard && <Finish />}

      <Audio src={staticFile(`${ASSETS}/bed_main.wav`)} volume={bedMainVol} loop />
      <Audio src={staticFile(`${ASSETS}/bed_calm.wav`)} volume={bedCalmVol} loop />
      <Audio
        src={staticFile(`${ASSETS}/voice.mp3`)}
        trimBefore={Math.round(ACT2_START_SEC * fps)}
        trimAfter={Math.round(ACT2_END_SEC * fps)}
        volume={1.0}
      />

      {CUES.map((c, i) => (
        <Sequence key={i} from={Math.max(0, toReal(c.at, fps))} durationInFrames={c.len ? toReal(c.len, fps) : undefined}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
