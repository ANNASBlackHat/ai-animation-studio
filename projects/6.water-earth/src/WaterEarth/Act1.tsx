import React from "react";
import { Audio } from "@remotion/media";
import { pageTurn, whoosh } from "@remotion/sfx";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ACT1_DURATION, ACT1_END_SEC, ACT1_START_SEC, S1 } from "./act1Timing";
import { Finish, storyFrame, toReal, WhipPan } from "./kit";
import {
  SceneBoilSteam,
  SceneCometCourier,
  SceneDeliveryTransition,
  SceneDryBroke,
  SceneJupiterSwarm,
  SceneMoltenSurface,
  SceneNebulaFormation,
  SceneRainToBottle,
  SceneSolarWindJupiter,
  SceneSunFrostLine,
  SceneTroyFreezer,
} from "./scenesAct1";

export { ACT1_DURATION };

const ASSETS = "water-earth";
const sfx = (n: string) => staticFile(`${ASSETS}/sfx/${n}.wav`);
type Cue = { at: number; src: string; vol: number; len?: number };

const CUES: Cue[] = [
  { at: S1.nebulaForm[0] + 2, src: sfx("pop"), vol: 0.34 },
  { at: S1.moltenWide[0] + 2, src: sfx("tick"), vol: 0.34 },
  { at: S1.frostLineWide[0] + 1, src: sfx("pop"), vol: 0.36 },
  { at: S1.troyFreezerA[0] - 4, src: whoosh, vol: 0.28 },
  { at: S1.boilLabA[0] + 2, src: pageTurn, vol: 0.34 },
  { at: S1.solarWindA[0] + 1, src: whoosh, vol: 0.24 },
  { at: S1.dryEarthStamp[0] + 2, src: sfx("thud"), vol: 0.46 },
  { at: S1.cardDelivery[0] - 2, src: whoosh, vol: 0.24 },
  { at: S1.mangaLhb[0], src: sfx("boom"), vol: 0.44 },
  { at: S1.rockSwarmA[0] + 2, src: sfx("tick"), vol: 0.32 },
  { at: S1.courierWide[0] + 2, src: sfx("pop"), vol: 0.36 },
  { at: S1.courierStamp[0] + 2, src: sfx("thud"), vol: 0.42 },
  { at: S1.oceanRainA[0] + 2, src: sfx("sparkle"), vol: 0.32 },
  { at: S1.bottleCross[0] + 2, src: sfx("thud"), vol: 0.40 },
  { at: S1.bottleSpaceIce[0] + 2, src: sfx("pop"), vol: 0.36 },
];

export const Act1Video: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = storyFrame(frame, fps);

  // Two-mode music bed: calm during kitchen dialogue, main during cosmic narration
  const inKitchen =
    (f >= S1.troyFreezerA[0] && f < S1.troyFreezerB[1]) ||
    (f >= S1.mayaBrokeA[0] && f < S1.mayaBrokeB[1]) ||
    (f >= S1.troyWho[0] && f < S1.troyWho[1]) ||
    (f >= S1.troyWait[0] && f < S1.mayaNod[1]) ||
    (f >= S1.bottleCross[0] && f < S1.bottleEnd[1]);

  const inCard = f >= S1.cardDelivery[0] && f < S1.cardDelivery[1];
  const bedMainVol = inKitchen ? 0.0 : inCard ? 0.06 : 0.10;
  const bedCalmVol = inKitchen ? 0.10 : 0.0;

  // WhipPan into Troy's kitchen at Frost Line -> Freezer Aisle
  const whip1A = S1.troyFreezerA[0] - 4;
  const whip1B = S1.troyFreezerA[0] + 3;
  const inWhip1 = f >= whip1A && f < whip1B;

  return (
    <AbsoluteFill style={{ background: "#0f172a" }}>
      <SceneNebulaFormation f={f} />
      <SceneMoltenSurface f={f} />
      {!inWhip1 && <SceneSunFrostLine f={f} />}
      {!inWhip1 && <SceneTroyFreezer f={f} />}
      {inWhip1 && (
        <WhipPan
          progress={(f - whip1A) / (whip1B - whip1A)}
          dir={1}
          outgoing={<SceneSunFrostLine f={S1.frostLineSnap[1] - 1} />}
          incoming={<SceneTroyFreezer f={S1.troyFreezerA[0]} />}
        />
      )}
      <SceneBoilSteam f={f} />
      <SceneSolarWindJupiter f={f} />
      <SceneDryBroke f={f} />
      <SceneDeliveryTransition f={f} />
      <SceneJupiterSwarm f={f} />
      <SceneCometCourier f={f} />
      <SceneRainToBottle f={f} />

      {!inCard && <Finish />}

      <Audio src={staticFile(`${ASSETS}/bed_main.wav`)} volume={bedMainVol} loop />
      <Audio src={staticFile(`${ASSETS}/bed_calm.wav`)} volume={bedCalmVol} loop />
      <Audio
        src={staticFile(`${ASSETS}/voice.mp3`)}
        trimBefore={Math.round(ACT1_START_SEC * fps)}
        trimAfter={Math.round(ACT1_END_SEC * fps)}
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
