import React from "react";
import { Composition } from "remotion";
import { MUSEUM_DURATION, MuseumVideo } from "./Museum/MuseumVideo";
import { COLDOPEN_DURATION, ColdOpenVideo } from "./Museum/scenesColdOpen";
import { RULE1_DURATION, Rule1Video } from "./Museum/scenesRule1";
import { RULE2_DURATION, Rule2Video } from "./Museum/scenesRule2";
import { RULE3_DURATION, Rule3Video } from "./Museum/scenesRule3";
import { RULE4_DURATION, Rule4Video } from "./Museum/scenesRule4";
import { RULE5_DURATION, Rule5Video } from "./Museum/scenesRule5";
import { REVEAL_DURATION, RevealVideo } from "./Museum/scenesReveal";
import { MUSEUM_FULL_DURATION, FullVideo } from "./Museum/FullVideo";

const FPS = 60;
const real = (storyFrames: number) => Math.round((storyFrames * FPS) / 30);

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="Museum"
      component={MuseumVideo}
      durationInFrames={real(MUSEUM_DURATION)}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="Ch1"
      component={ColdOpenVideo}
      durationInFrames={real(COLDOPEN_DURATION)}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="Ch2"
      component={Rule1Video}
      durationInFrames={real(RULE1_DURATION)}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="Ch3"
      component={Rule2Video}
      durationInFrames={real(RULE2_DURATION)}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="Ch4"
      component={Rule3Video}
      durationInFrames={real(RULE3_DURATION)}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="Ch5"
      component={Rule4Video}
      durationInFrames={real(RULE4_DURATION)}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="Ch6"
      component={Rule5Video}
      durationInFrames={real(RULE5_DURATION)}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="Ch7"
      component={RevealVideo}
      durationInFrames={real(REVEAL_DURATION)}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="MuseumFull"
      component={FullVideo}
      durationInFrames={real(MUSEUM_FULL_DURATION)}
      fps={FPS}
      width={1920}
      height={1080}
    />
  </>
);
