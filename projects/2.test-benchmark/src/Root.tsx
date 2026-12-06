import React from "react";
import { Composition } from "remotion";
// Each video lives in its own folder under src/. The skill adds one <Composition> per video here.
import { BeritaKartun, KARTUN_DURATION } from "./StarterKit/BeritaKartun";
import { MicroservicesVideo, MICROSERVICES_DURATION } from "./Microservices/MicroservicesVideo";

const FPS = 60; // smooth motion; all scene timing uses 30-per-second story frames
const real = (storyFrames: number) => Math.round((storyFrames * FPS) / 30);

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="ContohBeritaKartun" component={BeritaKartun} durationInFrames={real(KARTUN_DURATION)} fps={FPS} width={1920} height={1080} />
    <Composition id="MicroservicesBenchmark" component={MicroservicesVideo} durationInFrames={real(MICROSERVICES_DURATION)} fps={FPS} width={1920} height={1080} />
  </>
);
