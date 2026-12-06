import React from "react";
import { Audio } from "@remotion/media";
import { whoosh } from "@remotion/sfx";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ACT0_DURATION, ACT0_END_SEC, ACT0_START_SEC, S0 } from "./act0Timing";
import { Finish, storyFrame, toReal, WhipPan } from "./kit";
import {
  SceneBoneDry,
  SceneGlassOpening,
  SceneHookDialogue,
  SceneMoltenToBlue,
  SceneOlderThanSun,
  SceneQuestionAndTease,
  SceneSeventyOneKitchen,
} from "./scenesAct0";

export { ACT0_DURATION };

const ASSETS = "water-earth";
const sfx = (n: string) => staticFile(`${ASSETS}/sfx/${n}.wav`);
type Cue = { at: number; src: string; vol: number; len?: number };

const CUES: Cue[] = [
  { at: 2, src: sfx("pop"), vol: 0.34 },
  { at: S0.glassMacro[0] + 2, src: sfx("thud"), vol: 0.40 },
  { at: S0.dropSpace[0] + 2, src: sfx("sparkle"), vol: 0.34 },
  { at: S0.olderSunCard[0] - 2, src: whoosh, vol: 0.22 },
  { at: S0.hookWide[0] - 4, src: whoosh, vol: 0.28 },
  { at: S0.hookAlienB[0] + 2, src: sfx("thud"), vol: 0.42 },
  { at: S0.mangaWhat[0], src: sfx("boom"), vol: 0.44 },
  { at: S0.dryClock[0] + 2, src: sfx("tick"), vol: 0.34 },
  { at: S0.dryStamp[0] + 2, src: sfx("thud"), vol: 0.44 },
  { at: S0.blueEarthA[0] + 2, src: sfx("sparkle"), vol: 0.34 },
  { at: S0.troy71A[0] - 2, src: whoosh, vol: 0.24 },
  { at: S0.qDrySplit[0] + 2, src: sfx("pop"), vol: 0.34 },
  { at: S0.qCard[0] - 2, src: whoosh, vol: 0.22 },
  { at: S0.bottleTease[0] + 2, src: sfx("thud"), vol: 0.42 },
];

export const Act0Video: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = storyFrame(frame, fps);

  const inKitchen =
    (f >= S0.kitchenPour[0] && f < S0.kitchenPour[1]) ||
    (f >= S0.hookWide[0] && f < S0.troySpitTake[1]) ||
    (f >= S0.troy71A[0] && f < S0.mayaSpaceA[1]);

  const inCard =
    (f >= S0.olderSunCard[0] && f < S0.olderSunCard[1]) ||
    (f >= S0.qCard[0] && f < S0.qCard[1]);

  const bedMainVol = inKitchen ? 0.0 : inCard ? 0.06 : 0.10;
  const bedCalmVol = inKitchen ? 0.10 : 0.0;

  // WhipPan into Kitchen for Hook Dialogue
  const whipA = S0.hookWide[0] - 4;
  const whipB = S0.hookWide[0] + 3;
  const inWhip = f >= whipA && f < whipB;

  return (
    <AbsoluteFill style={{ background: "#0f172a" }}>
      <SceneGlassOpening f={f} />
      {!inWhip && <SceneOlderThanSun f={f} />}
      {!inWhip && <SceneHookDialogue f={f} />}
      {inWhip && (
        <WhipPan
          progress={(f - whipA) / (whipB - whipA)}
          dir={1}
          outgoing={<SceneOlderThanSun f={S0.olderSunCard[1] - 1} />}
          incoming={<SceneHookDialogue f={S0.hookWide[0]} />}
        />
      )}
      <SceneBoneDry f={f} />
      <SceneMoltenToBlue f={f} />
      <SceneSeventyOneKitchen f={f} />
      <SceneQuestionAndTease f={f} />

      {!inCard && <Finish />}

      <Audio src={staticFile(`${ASSETS}/bed_main.wav`)} volume={bedMainVol} loop />
      <Audio src={staticFile(`${ASSETS}/bed_calm.wav`)} volume={bedCalmVol} loop />
      <Audio
        src={staticFile(`${ASSETS}/voice.mp3`)}
        trimBefore={Math.round(ACT0_START_SEC * fps)}
        trimAfter={Math.round(ACT0_END_SEC * fps)}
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
