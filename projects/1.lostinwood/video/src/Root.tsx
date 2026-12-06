import React from "react";
import { Composition } from "remotion";
import { COLD_OPEN_DURATION, FULL_DURATION, LostInWoodColdOpen, RULE1_DURATION, RULE2_DURATION, RULE3_DURATION, RULE4_DURATION, RULE5A_DURATION } from "./LostInWood/LostInWood";

const FPS = 30;
const real = (storyFrames: number) => Math.round((storyFrames * FPS) / 30);

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="LostInWoodFull"
      component={LostInWoodColdOpen}
      durationInFrames={real(FULL_DURATION)}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="LostInWoodColdOpen"
      component={LostInWoodColdOpen}
      durationInFrames={real(COLD_OPEN_DURATION)}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="LostInWoodThroughRule1"
      component={LostInWoodColdOpen}
      durationInFrames={real(RULE1_DURATION)}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="LostInWoodThroughRule2"
      component={LostInWoodColdOpen}
      durationInFrames={real(RULE2_DURATION)}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="LostInWoodThroughRule3"
      component={LostInWoodColdOpen}
      durationInFrames={real(RULE3_DURATION)}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="LostInWoodThroughRule4"
      component={LostInWoodColdOpen}
      durationInFrames={real(RULE4_DURATION)}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="LostInWoodThroughRule5A"
      component={LostInWoodColdOpen}
      durationInFrames={real(RULE5A_DURATION)}
      fps={FPS}
      width={1920}
      height={1080}
    />
  </>
);
