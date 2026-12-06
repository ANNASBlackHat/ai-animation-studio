import React from "react";
import { Composition } from "remotion";
import { ACT0_DURATION, Act0Video } from "./WaterEarth/Act0";
import { ACT1_DURATION, Act1Video } from "./WaterEarth/Act1";
import { ACT2_DURATION, Act2Video } from "./WaterEarth/Act2";
import { ACT2B_DURATION, Act2BVideo } from "./WaterEarth/Act2B";
import { ACT3_DURATION, Act3Video } from "./WaterEarth/Act3";
import { ACT4_DURATION, Act4Video } from "./WaterEarth/Act4";
import { ACT5_DURATION, Act5Video } from "./WaterEarth/Act5";
import { ACT6_DURATION, Act6Video } from "./WaterEarth/Act6";
import { WATER_EARTH_DURATION, WaterEarthVideo } from "./WaterEarth/WaterEarthVideo";

const FPS = 60;
const real = (storyF: number) => Math.round((storyF * FPS) / 30);

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="WaterEarth" component={WaterEarthVideo} durationInFrames={real(WATER_EARTH_DURATION)} fps={FPS} width={1920} height={1080} />
    <Composition id="Act0" component={Act0Video} durationInFrames={real(ACT0_DURATION)} fps={FPS} width={1920} height={1080} />
    <Composition id="Act1" component={Act1Video} durationInFrames={real(ACT1_DURATION)} fps={FPS} width={1920} height={1080} />
    <Composition id="Act2" component={Act2Video} durationInFrames={real(ACT2_DURATION)} fps={FPS} width={1920} height={1080} />
    <Composition id="Act2B" component={Act2BVideo} durationInFrames={real(ACT2B_DURATION)} fps={FPS} width={1920} height={1080} />
    <Composition id="Act3" component={Act3Video} durationInFrames={real(ACT3_DURATION)} fps={FPS} width={1920} height={1080} />
    <Composition id="Act4" component={Act4Video} durationInFrames={real(ACT4_DURATION)} fps={FPS} width={1920} height={1080} />
    <Composition id="Act5" component={Act5Video} durationInFrames={real(ACT5_DURATION)} fps={FPS} width={1920} height={1080} />
    <Composition id="Act6" component={Act6Video} durationInFrames={real(ACT6_DURATION)} fps={FPS} width={1920} height={1080} />
  </>
);
