import React from "react";
import { Audio } from "@remotion/media";
import { ding, mouseClick, pageTurn, shutterModern, whoosh } from "@remotion/sfx";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, Finish, ImpactSpeedlines, lerp, storyFrame, TextCard, toReal, WhipStreaks } from "./kit";
import {
  BlueprintScene,
  BotCascadeScene,
  BotMacroScene,
  BotPromptScene,
  CheeseCourierScene,
  KitchenRelayScene,
  LatencyStackScene,
  MayaRowScene,
  MirageScene,
  OfficeFounderScene,
  OfficeHookScene,
  OfficeMayaScene,
} from "./scenesA";
import { BillDropScene, FounderShockScene, InMemoryScene, OfficeCallbackScene, OfficeFinaleScene, PrimeCaseScene, ScaleStageScene } from "./scenesB";
import { CARD_MONOLITH, CUE_INTERVALS, DURATION, SC, T, W, WHIPS } from "./timing";

export { DURATION as MICROSERVICES_DURATION };

const ASSETS = "microservices";
const sfx = (n: string) => staticFile(`benchmark/sfx/${n}.wav`);

type Cue = { at: number; src: string; vol: number; len?: number };

const CUES: Cue[] = [
  // Cold open blueprint clicks + staggered service pops + snap
  { at: 0, src: mouseClick, vol: 0.45 },
  { at: T(0.15), src: sfx("pop"), vol: 0.35 },
  ...[0, 1, 2, 3, 4, 5].map((i) => ({ at: T(0.35) + i * 7, src: sfx("pop"), vol: 0.24 })),
  { at: T(2.85), src: sfx("tick"), vol: 0.36 },
  // Mirage
  { at: T(3.54), src: sfx("sparkle"), vol: 0.34 },
  { at: T(4.9), src: sfx("riser"), vol: 0.28 },
  // Office Hook
  { at: T(5.84), src: pageTurn, vol: 0.42 },
  { at: T(8.35), src: sfx("pop"), vol: 0.38 },
  { at: T(9.95), src: sfx("pop"), vol: 0.38 },
  { at: T(12.25), src: sfx("thud"), vol: 0.55 },
  // Whip 1 -> Kitchen Relay
  { at: WHIPS[0].at, src: whoosh, vol: 0.42 },
  { at: T(14.5), src: sfx("pop"), vol: 0.30 },
  { at: T(15.8), src: sfx("pop"), vol: 0.30 },
  // Cheese Courier -> YAML Toll
  { at: T(17.52), src: sfx("tick"), vol: 0.38 },
  { at: T(18.25), src: sfx("thud"), vol: 0.50 },
  // Latency Stack ticks
  ...[0, 1, 2, 3, 4].map((i) => ({ at: T(19.9) + i * 6, src: sfx("tick"), vol: 0.36 })),
  // Whip 2 -> Bot Prompt
  { at: WHIPS[1].at, src: whoosh, vol: 0.42 },
  { at: T(23.1), src: mouseClick, vol: 0.45 },
  // Bot Cascade -> TIMEOUT Manga Impact Frame -> Macro
  ...[0, 1, 2].map((i) => ({ at: T(25.55) + i * 8, src: sfx("pop"), vol: 0.34 })),
  { at: SC.impactTimeout[0], src: sfx("boom"), vol: 0.62 },
  ...[0, 1, 2].map((i) => ({ at: SC.botMacro[0] + 4 + i * 8, src: sfx("tick"), vol: 0.45 })),
  // Maya Row
  { at: T(29.55), src: sfx("thud"), vol: 0.48 },
  // Whip 3 -> Prime Video Case Study
  { at: WHIPS[2].at, src: whoosh, vol: 0.42 },
  { at: T(31.85), src: shutterModern, vol: 0.28 },
  { at: T(33.2), src: sfx("sparkle"), vol: 0.35 },
  // Black Breather Card
  { at: SC.cardMonolith[0] - 2, src: whoosh, vol: 0.24 },
  // -90% Bill Drop + Founder Shock
  ...[0, 1, 2, 3].map((i) => ({ at: T(37.1) + i * 7, src: sfx("tick"), vol: 0.36 })),
  { at: T(38.45), src: sfx("sparkle"), vol: 0.44 },
  { at: T(39.05), src: sfx("pop"), vol: 0.44 },
  // In-Memory Counter
  { at: T(40.72), src: whoosh, vol: 0.26 },
  { at: T(42.2), src: sfx("sparkle"), vol: 0.38 },
  // Balance Scale
  { at: T(43.95), src: sfx("thud"), vol: 0.45 },
  { at: T(46.85), src: sfx("pop"), vol: 0.44 },
  // Whip 4 -> Office Callback
  { at: WHIPS[3].at, src: whoosh, vol: 0.42 },
  { at: T(51.85), src: sfx("sparkle"), vol: 0.40 },
  { at: T(52.8), src: ding, vol: 0.44 },
  // Final punchline after silence drop
  { at: T(54.15), src: sfx("pop"), vol: 0.38 },
  { at: T(56.2), src: mouseClick, vol: 0.40 },
];

/** Wraps outgoing/incoming scenes during 7f horizontal whip-pan windows */
const WhipPair: React.FC<{
  f: number;
  whip: { at: number; dur: number };
  outgoing: React.ReactNode;
  incoming: React.ReactNode;
}> = ({ f, whip, outgoing, incoming }) => {
  const active = f >= whip.at && f < whip.at + whip.dur;
  if (!active) {
    return (
      <>
        {outgoing}
        {incoming}
      </>
    );
  }
  const p = (f - whip.at) / whip.dur;
  return (
    <>
      <AbsoluteFill style={{ transform: `translateX(${lerp(0, -1920, p)}px)` }}>{outgoing}</AbsoluteFill>
      <AbsoluteFill style={{ transform: `translateX(${lerp(1920, 0, p)}px)` }}>{incoming}</AbsoluteFill>
    </>
  );
};

export const Microservices: React.FC = () => {
  const { fps } = useVideoConfig();
  const f = storyFrame(useCurrentFrame(), fps);
  const fadeOut = interpolate(f, [DURATION - 16, DURATION], [0, 1], clamp);
  const inCard = (f >= SC.cardMonolith[0] && f < SC.cardMonolith[1]) || (f >= SC.impactTimeout[0] && f < SC.impactTimeout[1]);

  // Active whip-pan streak progress
  const activeWhip = WHIPS.find((wh) => f >= wh.at && f < wh.at + wh.dur);
  const whipProgress = activeWhip ? (f - activeWhip.at) / activeWhip.dur : 0;

  // Bed ducking: 0.09 under speech, 0.22 in gaps, 0.00 hard silence drop right before final punchline (53.50..54.05s)
  const bedVol = (real: number) => {
    const fr = storyFrame(real, fps);
    if (fr >= T(53.5) && fr < T(54.05)) return 0; // Hard silence drop for punchline!
    const speaking = CUE_INTERVALS.some((c) => fr >= T(c.start) - 3 && fr <= T(c.end) + 3);
    const fadeIn = interpolate(fr, [0, 10], [0, 1], clamp);
    const endFade = interpolate(fr, [DURATION - 22, DURATION], [1, 0], clamp);
    const cardDip = fr >= SC.cardMonolith[0] && fr < SC.cardMonolith[1] ? 0.5 : 1;
    const base = speaking ? 0.09 : 0.21;
    return base * fadeIn * endFade * cardDip;
  };

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <BlueprintScene f={f} />
      <MirageScene f={f} />
      <OfficeHookScene f={f} />
      <OfficeMayaScene f={f} />

      <WhipPair f={f} whip={WHIPS[0]} outgoing={<OfficeFounderScene f={f} />} incoming={<KitchenRelayScene f={f} />} />

      <CheeseCourierScene f={f} />

      <WhipPair f={f} whip={WHIPS[1]} outgoing={<LatencyStackScene f={f} />} incoming={<BotPromptScene f={f} />} />

      <BotCascadeScene f={f} />
      <ImpactSpeedlines f={f} from={SC.impactTimeout[0]} to={SC.impactTimeout[1]} label="TIMEOUT!" sub="RETRYING ALL 12..." />
      <BotMacroScene f={f} />

      <WhipPair f={f} whip={WHIPS[2]} outgoing={<MayaRowScene f={f} />} incoming={<PrimeCaseScene f={f} />} />

      {f >= SC.cardMonolith[0] && f < SC.cardMonolith[1] && (
        <TextCard
          f={f}
          lines={[
            {
              words: CARD_MONOLITH.map(([w, s]) => ({ w, at: W(s) })),
              from: SC.cardMonolith[0],
              to: SC.cardMonolith[1],
            },
          ]}
        />
      )}

      <BillDropScene f={f} />
      <FounderShockScene f={f} />
      <InMemoryScene f={f} />

      <WhipPair f={f} whip={WHIPS[3]} outgoing={<ScaleStageScene f={f} />} incoming={<OfficeCallbackScene f={f} />} />

      <OfficeFinaleScene f={f} />

      <WhipStreaks progress={whipProgress} />
      {!inCard && <Finish />}

      <AbsoluteFill style={{ background: "#000", opacity: fadeOut }} />

      <Audio src={staticFile(`${ASSETS}/bed.wav`)} volume={bedVol} />
      <Sequence from={toReal(T(0), fps)}>
        <Audio src={staticFile(`${ASSETS}/voice.mp3`)} volume={1} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={toReal(Math.max(0, c.at), fps)} durationInFrames={toReal(c.len ?? 60, fps)}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
