import React from "react";
import { Composition } from "remotion";
import { CHUNK1_DURATION, CHUNK2_DURATION, CHUNK3_DURATION, CHUNK4_DURATION, CHUNK5_DURATION, CHUNK6_DURATION, CHUNK7_DURATION, FlightLandsEarly, FULL_DURATION } from "./FlightLandsEarly/FlightLandsEarly";

const FPS = 30;
const real = (storyFrames: number) => Math.round((storyFrames * FPS) / 30);

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="FlightLandsEarlyFull"
      component={FlightLandsEarly}
      durationInFrames={real(FULL_DURATION)}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="FlightLandsEarlyChunk1"
      component={FlightLandsEarly}
      durationInFrames={real(CHUNK1_DURATION)}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="FlightLandsEarlyChunk2"
      component={FlightLandsEarly}
      durationInFrames={real(CHUNK2_DURATION)}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="FlightLandsEarlyChunk3"
      component={FlightLandsEarly}
      durationInFrames={real(CHUNK3_DURATION)}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="FlightLandsEarlyChunk4"
      component={FlightLandsEarly}
      durationInFrames={real(CHUNK4_DURATION)}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="FlightLandsEarlyChunk5"
      component={FlightLandsEarly}
      durationInFrames={real(CHUNK5_DURATION)}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="FlightLandsEarlyChunk6"
      component={FlightLandsEarly}
      durationInFrames={real(CHUNK6_DURATION)}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="FlightLandsEarlyChunk7"
      component={FlightLandsEarly}
      durationInFrames={real(CHUNK7_DURATION)}
      fps={FPS}
      width={1920}
      height={1080}
    />
  </>
);
