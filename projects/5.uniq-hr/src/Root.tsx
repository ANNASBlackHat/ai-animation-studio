import React from "react";
import { Composition } from "remotion";
import { toReal } from "./UniqHr/kit";
import { UNIQ_HR_DURATION, UniqHrVideo } from "./UniqHr/UniqHrVideo";
import { UniqHrVertical } from "./UniqHr/UniqHrVertical";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="UniqHr"
      component={UniqHrVideo}
      durationInFrames={toReal(UNIQ_HR_DURATION, 60)}
      fps={60}
      width={1920}
      height={1080}
    />
    <Composition
      id="UniqHrVertical"
      component={UniqHrVertical}
      durationInFrames={toReal(UNIQ_HR_DURATION, 60)}
      fps={60}
      width={1080}
      height={1920}
    />
  </>
);
