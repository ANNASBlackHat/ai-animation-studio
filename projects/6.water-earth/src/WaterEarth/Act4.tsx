import React from "react";
import { Audio } from "@remotion/media";
import { pageTurn, whoosh } from "@remotion/sfx";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ACT4_DURATION, ACT4_END_SEC, ACT4_START_SEC, S4 } from "./act4Timing";
import { Finish, storyFrame, toReal, WhipPan } from "./kit";
import {
  SceneMarsContrast,
  SceneOceansStayed,
  SceneSealedLoopMath,
  SceneTerrariumAndShield,
} from "./scenesAct4";

export { ACT4_DURATION };

const ASSETS = "water-earth";
const sfx = (n: string) => staticFile(`${ASSETS}/sfx/${n}.wav`);
type Cue = { at: number; src: string; vol: number; len?: number };

const CUES: Cue[] = [
  { at: S4.oceansFilledA[0] + 2, src: sfx("sparkle"), vol: 0.34 },
  { at: S4.cardStayed[0] - 2, src: whoosh, vol: 0.22 },
  { at: S4.budgetA[0] + 2, src: sfx("tick"), vol: 0.34 },
  { at: S4.troyEvapA[0] - 4, src: whoosh, vol: 0.28 },
  { at: S4.terrariumA[0] + 2, src: sfx("pop"), vol: 0.34 },
  { at: S4.ironCoreA[0] + 2, src: sfx("sparkle"), vol: 0.34 },
  { at: S4.marsBrokeB[0] + 2, src: sfx("thud"), vol: 0.44 },
  { at: S4.earthVsMarsSplit[0] + 2, src: pageTurn, vol: 0.36 },
  { at: S4.sealedBottleA[0] + 2, src: sfx("pop"), vol: 0.36 },
  { at: S4.mathProbB[0] + 2, src: sfx("thud"), vol: 0.42 },
];

export const Act4Video: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = storyFrame(frame, fps);

  const inKitchen =
    (f >= S4.troyEvapA[0] && f < S4.troyEvapB[1]) ||
    (f >= S4.troyBeaches[0] && f < S4.mayaBlew[1]) ||
    (f >= S4.troyHoldOn[0] && f < S4.mayaHateThis[1]);

  const inCard = f >= S4.cardStayed[0] && f < S4.cardStayed[1];
  const bedMainVol = inKitchen ? 0.0 : inCard ? 0.06 : 0.10;
  const bedCalmVol = inKitchen ? 0.10 : 0.0;

  const whipA = S4.troyEvapA[0] - 4;
  const whipB = S4.troyEvapA[0] + 3;
  const inWhip = f >= whipA && f < whipB;

  return (
    <AbsoluteFill style={{ background: "#0f172a" }}>
      {!inWhip && <SceneOceansStayed f={f} />}
      {inWhip && (
        <WhipPan
          progress={(f - whipA) / (whipB - whipA)}
          dir={1}
          outgoing={<SceneOceansStayed f={S4.budgetB[1] - 1} />}
          incoming={<SceneOceansStayed f={S4.troyEvapA[0]} />}
        />
      )}
      <SceneTerrariumAndShield f={f} />
      <SceneMarsContrast f={f} />
      <SceneSealedLoopMath f={f} />

      {!inCard && <Finish />}

      <Audio src={staticFile(`${ASSETS}/bed_main.wav`)} volume={bedMainVol} loop />
      <Audio src={staticFile(`${ASSETS}/bed_calm.wav`)} volume={bedCalmVol} loop />
      <Audio
        src={staticFile(`${ASSETS}/voice.mp3`)}
        trimBefore={Math.round(ACT4_START_SEC * fps)}
        trimAfter={Math.round(ACT4_END_SEC * fps)}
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
