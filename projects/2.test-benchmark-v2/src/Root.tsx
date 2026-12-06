import React from "react";
import { Composition } from "remotion";
import { BeritaKartun, KARTUN_DURATION } from "./StarterKit/BeritaKartun";
import { Microservices, MICROSERVICES_DURATION } from "./Microservices/Microservices";

const FPS = 60;
const real = (storyFrames: number) => Math.round((storyFrames * FPS) / 30);

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="ContohBeritaKartun" component={BeritaKartun} durationInFrames={real(KARTUN_DURATION)} fps={FPS} width={1920} height={1080} />
    <Composition id="MicroservicesBenchmark" component={Microservices} durationInFrames={real(MICROSERVICES_DURATION)} fps={FPS} width={1920} height={1080} />
  </>
);
