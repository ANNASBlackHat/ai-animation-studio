import React from "react";
import { Composition } from "remotion";
import { toReal } from "./UniqCrm/kit";
import { UNIQ_DURATION, UniqCrmVideo } from "./UniqCrm/UniqCrmVideo";
import { UniqCrmVertical } from "./UniqCrm/UniqCrmVertical";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="UniqCrm"
      component={UniqCrmVideo}
      durationInFrames={toReal(UNIQ_DURATION, 60)}
      fps={60}
      width={1920}
      height={1080}
    />
    <Composition
      id="UniqCrmVertical"
      component={UniqCrmVertical}
      durationInFrames={toReal(UNIQ_DURATION, 60)}
      fps={60}
      width={1080}
      height={1920}
    />
  </>
);
