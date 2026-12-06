import React from "react";
import { Audio } from "@remotion/media";
import { whoosh } from "@remotion/sfx";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ACT2B_DURATION, ACT2B_END_SEC, ACT2B_START_SEC, S2B } from "./act2BTiming";
import { Finish, storyFrame, toReal, WhipPan } from "./kit";
import {
  SceneAtomRomance,
  SceneDustFryingPan,
  SceneNebulaIngredients,
  SceneRewindBeforeSun,
  SceneStarlightPayoff,
} from "./scenesAct2B";

export { ACT2B_DURATION };

const ASSETS = "water-earth";
const sfx = (n: string) => staticFile(`${ASSETS}/sfx/${n}.wav`);
type Cue = { at: number; src: string; vol: number; len?: number };

const CUES: Cue[] = [
  { at: S2B.rewindClock[0] + 2, src: sfx("tick"), vol: 0.34 },
  { at: S2B.cardBeforeSun[0] - 2, src: whoosh, vol: 0.22 },
  { at: S2B.bigBangA[0] + 2, src: sfx("boom"), vol: 0.42 },
  { at: S2B.supernovaB[0] + 2, src: sfx("boom"), vol: 0.44 },
  { at: S2B.troyDeadStarsA[0] - 4, src: whoosh, vol: 0.28 },
  { at: S2B.dustPanA[0] + 2, src: sfx("pop"), vol: 0.34 },
  { at: S2B.mangaIceBoom[0], src: sfx("boom"), vol: 0.44 },
  { at: S2B.mayaRomanceB[0] + 2, src: sfx("sparkle"), vol: 0.36 },
  { at: S2B.clumpA[0] + 2, src: sfx("pop"), vol: 0.34 },
  { at: S2B.starlightBottleA[0] + 2, src: sfx("sparkle"), vol: 0.36 },
];

export const Act2BVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = storyFrame(frame, fps);

  const inKitchen =
    (f >= S2B.troyDeadStarsA[0] && f < S2B.troyDeadStarsB[1]) ||
    (f >= S2B.troyHugA[0] && f < S2B.mayaRomanceB[1]) ||
    (f >= S2B.mayaDaylightA[0] && f < S2B.mayaDaylightB[1]) ||
    (f >= S2B.troyCoolA[0] && f < S2B.troyWeirdB[1]);

  const inCard = f >= S2B.cardBeforeSun[0] && f < S2B.cardBeforeSun[1];
  const bedMainVol = inKitchen ? 0.0 : inCard ? 0.06 : 0.10;
  const bedCalmVol = inKitchen ? 0.10 : 0.0;

  const whipA = S2B.troyDeadStarsA[0] - 4;
  const whipB = S2B.troyDeadStarsA[0] + 3;
  const inWhip = f >= whipA && f < whipB;

  return (
    <AbsoluteFill style={{ background: "#0f172a" }}>
      <SceneRewindBeforeSun f={f} />
      {!inWhip && <SceneNebulaIngredients f={f} />}
      {!inWhip && <SceneDustFryingPan f={f} />}
      {inWhip && (
        <WhipPan
          progress={(f - whipA) / (whipB - whipA)}
          dir={1}
          outgoing={<SceneNebulaIngredients f={S2B.supernovaC[1] - 1} />}
          incoming={<SceneDustFryingPan f={S2B.troyDeadStarsA[0]} />}
        />
      )}
      <SceneAtomRomance f={f} />
      <SceneStarlightPayoff f={f} />

      {!inCard && <Finish />}

      <Audio src={staticFile(`${ASSETS}/bed_main.wav`)} volume={bedMainVol} loop />
      <Audio src={staticFile(`${ASSETS}/bed_calm.wav`)} volume={bedCalmVol} loop />
      <Audio
        src={staticFile(`${ASSETS}/voice.mp3`)}
        trimBefore={Math.round(ACT2B_START_SEC * fps)}
        trimAfter={Math.round(ACT2B_END_SEC * fps)}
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
