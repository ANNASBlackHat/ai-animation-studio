import React from "react";
import { Series } from "remotion";
import { COLDOPEN_DURATION, ColdOpenVideo } from "./scenesColdOpen";
import { RULE1_DURATION, Rule1Video } from "./scenesRule1";
import { RULE2_DURATION, Rule2Video } from "./scenesRule2";
import { RULE3_DURATION, Rule3Video } from "./scenesRule3";
import { RULE4_DURATION, Rule4Video } from "./scenesRule4";
import { RULE5_DURATION, Rule5Video } from "./scenesRule5";
import { REVEAL_DURATION, RevealVideo } from "./scenesReveal";

const FPS = 60;
const real = (storyFrames: number) => Math.round((storyFrames * FPS) / 30);

export const MUSEUM_FULL_DURATION =
  COLDOPEN_DURATION +
  RULE1_DURATION +
  RULE2_DURATION +
  RULE3_DURATION +
  RULE4_DURATION +
  RULE5_DURATION +
  REVEAL_DURATION;

export const FullVideo: React.FC = () => (
  <Series>
    <Series.Sequence durationInFrames={real(COLDOPEN_DURATION)}>
      <ColdOpenVideo />
    </Series.Sequence>
    <Series.Sequence durationInFrames={real(RULE1_DURATION)}>
      <Rule1Video />
    </Series.Sequence>
    <Series.Sequence durationInFrames={real(RULE2_DURATION)}>
      <Rule2Video />
    </Series.Sequence>
    <Series.Sequence durationInFrames={real(RULE3_DURATION)}>
      <Rule3Video />
    </Series.Sequence>
    <Series.Sequence durationInFrames={real(RULE4_DURATION)}>
      <Rule4Video />
    </Series.Sequence>
    <Series.Sequence durationInFrames={real(RULE5_DURATION)}>
      <Rule5Video />
    </Series.Sequence>
    <Series.Sequence durationInFrames={real(REVEAL_DURATION)}>
      <RevealVideo />
    </Series.Sequence>
  </Series>
);
