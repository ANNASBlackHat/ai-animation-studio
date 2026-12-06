import React from "react";
import { Audio } from "@remotion/media";
import { ding, mouseClick, pageTurn, whoosh } from "@remotion/sfx";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, Finish, storyFrame, TextCard, toReal } from "./kit";
import { S1Explode, S2HookCeo, S3HookMaya, S5Netflix, S6FiveDevs, S7PizzaFounder, S8PizzaMaya } from "./scenesA";
import { S9CodebaseSplit, S10PacketRun, S11FlatLayBill, S12PrimeVideo, S13Illegal, S14BoringFast, S15ScaleModular, S16CallbackCeo, S17CallbackMaya } from "./scenesB";
import { CARD_WORDS, DURATION, SC, SILENCE_DROP, T, W } from "./timing";

export { DURATION as MICROSERVICES_DURATION };

const ASSETS = "microservices";
const sfx = (n: string) => staticFile(`benchmark/sfx/${n}.wav`);

type Cue = { at: number; src: string; vol: number; len?: number };

// 75%+ cut-synced SFX coverage (+0 to +2 story frames after visual beat)
const CUES: Cue[] = [
  // S1: App crate pop + 40 microservices explode
  { at: 2, src: mouseClick, vol: 0.45 },
  ...[0, 1, 2, 3, 4, 5].map((i) => ({ at: W(1.9) + i * 5, src: sfx("pop"), vol: 0.25 })),
  { at: W(2.2), src: sfx("riser"), vol: 0.32 },
  { at: W(3.3), src: sfx("thud"), vol: 0.5 },
  // S2/S3: Hook dialogue reverse-shot + pager ticks
  { at: SC.s2_hook_ceo[0], src: whoosh, vol: 0.28 },
  { at: SC.s3_hook_maya[0], src: whoosh, vol: 0.25 },
  ...[0, 1, 2, 3].map((i) => ({ at: W(6.4) + i * 11, src: sfx("tick"), vol: 0.38 })),
  // S4: Kinetic card
  { at: SC.s4_card[0], src: whoosh, vol: 0.22 },
  { at: W(10.6), src: sfx("boom"), vol: 0.45 },
  // S5/S6: Netflix sparkle -> whip-pan -> 5 devs pop + K8S manual thud
  { at: SC.s5_netflix[0] + 2, src: sfx("sparkle"), vol: 0.26 },
  { at: SC.s6_five_devs[0] - 4, src: whoosh, vol: 0.38 },
  ...[0, 1, 2, 3, 4].map((i) => ({ at: W(14.5) + i * 5, src: sfx("pop"), vol: 0.28 })),
  { at: W(16.1), src: sfx("thud"), vol: 0.55 },
  // S7/S8: Pizza Kitchen
  { at: SC.s7_pizza_founder[0], src: whoosh, vol: 0.25 },
  { at: SC.s8_pizza_maya[0], src: pageTurn, vol: 0.42 },
  { at: W(20.1), src: sfx("pop"), vol: 0.3 },
  // S9: Codebase vs network hops
  { at: SC.s9_codebase_split[0], src: whoosh, vol: 0.28 },
  { at: W(22.6), src: ding, vol: 0.36 },
  ...[0, 1, 2, 3].map((i) => ({ at: W(24.3) + i * 12, src: sfx("tick"), vol: 0.38 })),
  // S10: Packet Bot self-talk + Manga Timeout impact
  { at: SC.s10_packet_run[0], src: whoosh, vol: 0.28 },
  ...[0, 1, 2].map((i) => ({ at: W(27.8) + i * 16, src: sfx("pop"), vol: 0.3 })),
  { at: W(29.2), src: sfx("riser"), vol: 0.34 },
  { at: W(30.35), src: sfx("boom"), vol: 0.65 },
  // S11: Flat-lay cloud bill
  { at: SC.s11_flatlay_bill[0], src: sfx("thud"), vol: 0.5 },
  ...[0, 1, 2, 3].map((i) => ({ at: W(32.2) + i * 7, src: sfx("tick"), vol: 0.4 })),
  // S12: Prime Video -90%
  { at: SC.s12_prime_video[0] - 3, src: whoosh, vol: 0.36 },
  { at: W(35.4), src: sfx("sparkle"), vol: 0.3 },
  { at: W(37.5), src: ding, vol: 0.48 },
  // S13/S14: Illegal manga impact + Boring & fast click
  { at: SC.s13_illegal[0], src: sfx("boom"), vol: 0.55 },
  { at: SC.s14_boring_fast[0], src: whoosh, vol: 0.25 },
  { at: W(43.2), src: mouseClick, vol: 0.55 },
  { at: W(43.4), src: sfx("sparkle"), vol: 0.3 },
  // S15: Balance scale + Iris wipe into Modular Monolith
  { at: SC.s15_scale_modular[0], src: sfx("thud"), vol: 0.45 },
  { at: W(48.0), src: whoosh, vol: 0.35 },
  ...[0, 1, 2].map((i) => ({ at: W(48.3) + i * 11, src: sfx("pop"), vol: 0.3 })),
  { at: W(49.5), src: sfx("sparkle"), vol: 0.32 },
  // S16/S17: Callback (hard silence drop before Maya's punchline!)
  { at: SC.s16_callback_ceo[0], src: whoosh, vol: 0.25 },
  { at: W(55.85), src: ding, vol: 0.45 },
];

const cardWords = (arr: [string, number][]) => arr.map(([w, s]) => ({ w, at: T(s) - 1 }));

export const MicroservicesVideo: React.FC = () => {
  const { fps } = useVideoConfig();
  const f = storyFrame(useCurrentFrame(), fps);
  const fadeOut = interpolate(f, [DURATION - 16, DURATION], [0, 1], clamp);
  const inCard = f >= SC.s4_card[0] && f < SC.s4_card[1];

  const bedVol = (real: number) => {
    const fr = storyFrame(real, fps);
    if (fr >= SILENCE_DROP[0] && fr < SILENCE_DROP[1]) return 0;
    const base = interpolate(fr, [0, 8, T(0), T(0) + 10, T(56.4), DURATION - 18, DURATION], [0, 0.36, 0.36, 0.22, 0.22, 0.34, 0], clamp);
    const cardDip = fr >= SC.s4_card[0] && fr < SC.s4_card[1] ? 0.5 : 1;
    return base * cardDip;
  };

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <S1Explode f={f} />
      <S2HookCeo f={f} />
      <S3HookMaya f={f} />
      <S5Netflix f={f} />
      <S6FiveDevs f={f} />
      <S7PizzaFounder f={f} />
      <S8PizzaMaya f={f} />
      <S9CodebaseSplit f={f} />
      <S10PacketRun f={f} />
      <S11FlatLayBill f={f} />
      <S12PrimeVideo f={f} />
      <S13Illegal f={f} />
      <S14BoringFast f={f} />
      <S15ScaleModular f={f} />
      <S16CallbackCeo f={f} />
      <S17CallbackMaya f={f} />

      {!inCard && <Finish f={f} />}

      {inCard && <TextCard f={f} lines={[{ words: cardWords(CARD_WORDS), from: SC.s4_card[0], to: SC.s4_card[1] }]} />}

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
