import React from "react";
import { Audio } from "@remotion/media";
import { whoosh } from "@remotion/sfx";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ACT5_DURATION, ACT5_END_SEC, ACT5_START_SEC, S5 } from "./act5Timing";
import { Finish, storyFrame, toReal, WhipPan } from "./kit";
import {
  SceneDinoSwamp,
  SceneFollowMolecule,
  SceneHistoryRelay,
  SceneNeanderthalPeePayoff,
} from "./scenesAct5";

export { ACT5_DURATION };

const ASSETS = "water-earth";
const sfx = (n: string) => staticFile(`${ASSETS}/sfx/${n}.wav`);
type Cue = { at: number; src: string; vol: number; len?: number };

const CUES: Cue[] = [
  { at: S5.followMolA[0] + 2, src: sfx("pop"), vol: 0.34 },
  { at: S5.molNameA[0] + 2, src: sfx("sparkle"), vol: 0.34 },
  { at: S5.troyOhNo[0] - 4, src: whoosh, vol: 0.28 },
  { at: S5.iceAgeClock[0] + 2, src: sfx("tick"), vol: 0.34 },
  { at: S5.neanderthalA[0] + 2, src: sfx("pop"), vol: 0.34 },
  { at: S5.mayaPee[0] + 2, src: sfx("thud"), vol: 0.44 },
  { at: S5.mangaEw[0], src: sfx("boom"), vol: 0.44 },
  { at: S5.billionsGlass[0] + 2, src: sfx("tick"), vol: 0.34 },
];

export const Act5Video: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = storyFrame(frame, fps);

  const inKitchen =
    (f >= S5.troyOhNo[0] && f < S5.mayaSayingIt[1]) ||
    (f >= S5.mayaRecycled[0] && f < S5.troyStop[1]) ||
    (f >= S5.troyRuined[0] && f < S5.troyRuined[1]);

  const bedMainVol = inKitchen ? 0.0 : 0.10;
  const bedCalmVol = inKitchen ? 0.10 : 0.0;

  const whipA = S5.troyOhNo[0] - 4;
  const whipB = S5.troyOhNo[0] + 3;
  const inWhip = f >= whipA && f < whipB;

  return (
    <AbsoluteFill style={{ background: "#0f172a" }}>
      <SceneFollowMolecule f={f} />
      {!inWhip && <SceneDinoSwamp f={f} />}
      {inWhip && (
        <WhipPan
          progress={(f - whipA) / (whipB - whipA)}
          dir={1}
          outgoing={<SceneDinoSwamp f={S5.trexExcuse[1] - 1} />}
          incoming={<SceneDinoSwamp f={S5.troyOhNo[0]} />}
        />
      )}
      <SceneHistoryRelay f={f} />
      <SceneNeanderthalPeePayoff f={f} />

      <Finish />

      <Audio src={staticFile(`${ASSETS}/bed_main.wav`)} volume={bedMainVol} loop />
      <Audio src={staticFile(`${ASSETS}/bed_calm.wav`)} volume={bedCalmVol} loop />
      <Audio
        src={staticFile(`${ASSETS}/voice.mp3`)}
        trimBefore={Math.round(ACT5_START_SEC * fps)}
        trimAfter={Math.round(ACT5_END_SEC * fps)}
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
