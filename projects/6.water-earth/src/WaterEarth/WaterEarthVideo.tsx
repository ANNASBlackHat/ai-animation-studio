import React from "react";
import { Series } from "remotion";
import { ACT0_DURATION, Act0Video } from "./Act0";
import { ACT1_DURATION, Act1Video } from "./Act1";
import { ACT2_DURATION, Act2Video } from "./Act2";
import { ACT2B_DURATION, Act2BVideo } from "./Act2B";
import { ACT3_DURATION, Act3Video } from "./Act3";
import { ACT4_DURATION, Act4Video } from "./Act4";
import { ACT5_DURATION, Act5Video } from "./Act5";
import { ACT6_DURATION, Act6Video } from "./Act6";

const FPS = 60;
const real = (storyF: number) => Math.round((storyF * FPS) / 30);

export const WATER_EARTH_DURATION =
  ACT0_DURATION +
  ACT1_DURATION +
  ACT2_DURATION +
  ACT2B_DURATION +
  ACT3_DURATION +
  ACT4_DURATION +
  ACT5_DURATION +
  ACT6_DURATION;

export const WaterEarthVideo: React.FC = () => (
  <Series>
    <Series.Sequence durationInFrames={real(ACT0_DURATION)}>
      <Act0Video />
    </Series.Sequence>
    <Series.Sequence durationInFrames={real(ACT1_DURATION)}>
      <Act1Video />
    </Series.Sequence>
    <Series.Sequence durationInFrames={real(ACT2_DURATION)}>
      <Act2Video />
    </Series.Sequence>
    <Series.Sequence durationInFrames={real(ACT2B_DURATION)}>
      <Act2BVideo />
    </Series.Sequence>
    <Series.Sequence durationInFrames={real(ACT3_DURATION)}>
      <Act3Video />
    </Series.Sequence>
    <Series.Sequence durationInFrames={real(ACT4_DURATION)}>
      <Act4Video />
    </Series.Sequence>
    <Series.Sequence durationInFrames={real(ACT5_DURATION)}>
      <Act5Video />
    </Series.Sequence>
    <Series.Sequence durationInFrames={real(ACT6_DURATION)}>
      <Act6Video />
    </Series.Sequence>
  </Series>
);
