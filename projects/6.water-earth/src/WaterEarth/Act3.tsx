import React from "react";
import { Audio } from "@remotion/media";
import { pageTurn, whoosh } from "@remotion/sfx";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ACT3_DURATION, ACT3_END_SEC, ACT3_START_SEC, S3 } from "./act3Timing";
import { Finish, storyFrame, toReal, WhipPan } from "./kit";
import {
  SceneCosmicComboMeal,
  SceneRingwooditeSponge,
  SceneThreeOceansVolcano,
  SceneTwistAndDepth,
} from "./scenesAct3";

export { ACT3_DURATION };

const ASSETS = "water-earth";
const sfx = (n: string) => staticFile(`${ASSETS}/sfx/${n}.wav`);
type Cue = { at: number; src: string; vol: number; len?: number };

const CUES: Cue[] = [
  { at: S3.twistA[0] + 2, src: sfx("pop"), vol: 0.34 },
  { at: S3.mangaTwist[0], src: sfx("boom"), vol: 0.44 },
  { at: S3.troyPoolA[0] - 4, src: whoosh, vol: 0.28 },
  { at: S3.deepA[0] + 2, src: sfx("tick"), vol: 0.34 },
  { at: S3.brazilA[0] + 2, src: sfx("sparkle"), vol: 0.34 },
  { at: S3.chenThreeA[0] + 2, src: sfx("pop"), vol: 0.36 },
  { at: S3.volcanoB[0] + 2, src: sfx("boom"), vol: 0.42 },
  { at: S3.mayaBurpB[0] + 2, src: sfx("thud"), vol: 0.40 },
  { at: S3.comboMealA[0] + 2, src: pageTurn, vol: 0.34 },
  { at: S3.mayaShoesB[0] + 2, src: sfx("thud"), vol: 0.42 },
];

export const Act3Video: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = storyFrame(frame, fps);

  const inKitchen =
    (f >= S3.troyPoolA[0] && f < S3.troyPoolB[1]) ||
    (f >= S3.troyThreeA[0] && f < S3.troyThreeB[1]) ||
    (f >= S3.mayaSweatA[0] && f < S3.mayaBurpA[1]) ||
    (f >= S3.troyZeroA[0] && f < S3.mayaShoesA[1]);

  const bedMainVol = inKitchen ? 0.0 : 0.10;
  const bedCalmVol = inKitchen ? 0.10 : 0.0;

  const whipA = S3.troyPoolA[0] - 4;
  const whipB = S3.troyPoolA[0] + 3;
  const inWhip = f >= whipA && f < whipB;

  return (
    <AbsoluteFill style={{ background: "#0f172a" }}>
      {!inWhip && <SceneTwistAndDepth f={f} />}
      {inWhip && (
        <WhipPan
          progress={(f - whipA) / (whipB - whipA)}
          dir={1}
          outgoing={<SceneTwistAndDepth f={S3.hideB[1] - 1} />}
          incoming={<SceneTwistAndDepth f={S3.troyPoolA[0]} />}
        />
      )}
      <SceneRingwooditeSponge f={f} />
      <SceneThreeOceansVolcano f={f} />
      <SceneCosmicComboMeal f={f} />

      <Finish />

      <Audio src={staticFile(`${ASSETS}/bed_main.wav`)} volume={bedMainVol} loop />
      <Audio src={staticFile(`${ASSETS}/bed_calm.wav`)} volume={bedCalmVol} loop />
      <Audio
        src={staticFile(`${ASSETS}/voice.mp3`)}
        trimBefore={Math.round(ACT3_START_SEC * fps)}
        trimAfter={Math.round(ACT3_END_SEC * fps)}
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
