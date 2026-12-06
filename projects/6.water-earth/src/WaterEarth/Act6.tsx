import React from "react";
import { Audio } from "@remotion/media";
import { whoosh } from "@remotion/sfx";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ACT6_DURATION, ACT6_END_SEC, ACT6_START_SEC, S6, T6 } from "./act6Timing";
import { Finish, storyFrame, toReal, WhipPan } from "./kit";
import {
  SceneCosmicRecap,
  SceneFiltrationKitchen,
  SceneNatureFiltration,
  SceneVerbatimFinale,
} from "./scenesAct6";

export { ACT6_DURATION };

const ASSETS = "water-earth";
const sfx = (n: string) => staticFile(`${ASSETS}/sfx/${n}.wav`);
type Cue = { at: number; src: string; vol: number; len?: number };

const CUES: Cue[] = [
  { at: S6.goodNews[0] + 2, src: sfx("pop"), vol: 0.34 },
  { at: S6.distilled[0] + 2, src: sfx("tick"), vol: 0.34 },
  { at: S6.spotlessBottle[0] + 2, src: sfx("sparkle"), vol: 0.36 },
  { at: S6.mayaPromise[0] - 4, src: whoosh, vol: 0.28 },
  { at: S6.timeCapsule[0] + 2, src: sfx("sparkle"), vol: 0.34 },
  { at: S6.borrowedSplit[0] + 2, src: sfx("pop"), vol: 0.32 },
  { at: S6.yaNovel[0] + 2, src: sfx("pop"), vol: 0.36 },
  { at: S6.outroCard[0] + 2, src: sfx("sparkle"), vol: 0.38 },
];

export const Act6Video: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = storyFrame(frame, fps);

  const inKitchen =
    (f >= S6.mayaPromise[0] && f < S6.troyWorst[1]) ||
    (f >= S6.cbWhere[0] && f < S6.cbBadass[1]) ||
    (f >= S6.troyFilter[0] && f < S6.troyFilter[1]);

  // TRUE Silence Drop (0.45s clean silence before verbatim callback D025)
  const inSilenceDrop = f >= T6(658.70) && f < T6(659.44);
  const bedMainVol = inSilenceDrop ? 0.0 : inKitchen ? 0.0 : 0.10;
  const bedCalmVol = inSilenceDrop ? 0.0 : inKitchen ? 0.10 : 0.0;

  const whipA = S6.mayaPromise[0] - 4;
  const whipB = S6.mayaPromise[0] + 3;
  const inWhip = f >= whipA && f < whipB;

  return (
    <AbsoluteFill style={{ background: "#0f172a" }}>
      {!inWhip && <SceneNatureFiltration f={f} />}
      {!inWhip && <SceneFiltrationKitchen f={f} />}
      {inWhip && (
        <WhipPan
          progress={(f - whipA) / (whipB - whipA)}
          dir={1}
          outgoing={<SceneNatureFiltration f={S6.spotlessBottle[1] - 1} />}
          incoming={<SceneFiltrationKitchen f={S6.mayaPromise[0]} />}
        />
      )}
      <SceneCosmicRecap f={f} />
      <SceneVerbatimFinale f={f} />

      <Finish />

      <Audio src={staticFile(`${ASSETS}/bed_main.wav`)} volume={bedMainVol} loop />
      <Audio src={staticFile(`${ASSETS}/bed_calm.wav`)} volume={bedCalmVol} loop />
      <Audio
        src={staticFile(`${ASSETS}/voice.mp3`)}
        trimBefore={Math.round(ACT6_START_SEC * fps)}
        trimAfter={Math.round(ACT6_END_SEC * fps)}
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
