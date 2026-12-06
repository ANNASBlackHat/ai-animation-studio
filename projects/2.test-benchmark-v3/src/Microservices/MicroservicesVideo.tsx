import React from "react";
import { Audio } from "@remotion/media";
import { ding, mouseClick, pageTurn, shutterModern, whoosh } from "@remotion/sfx";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, Finish, storyFrame, toReal } from "./kit";
import {
  BotCalling,
  BurgerBun,
  CardA,
  FlatBill,
  FortyNodes,
  HookFounder,
  HookMaya,
  IntroBox,
  OneKitchen,
  RocketMoon,
  TrafficHop,
  TwelveKitchens,
} from "./scenesA";
import {
  BotRetry,
  CardB,
  CloseKitchens,
  CrackedScreen,
  FinalePayoff,
  MangaTimeout,
  MayaCheckout,
  OneBox,
  OtsDoor,
  Outro,
  PrimeSnap,
  PrimeStage,
  SilenceDrop,
  SplitFounder,
  SplitMaya,
} from "./scenesB";
import { DURATION, SC, T, W } from "./timing";

export const MICROSERVICES_DURATION = DURATION;

const ASSETS = "microservices";
const sfx = (n: string) => staticFile(`${ASSETS}/sfx/${n}.wav`);
type Cue = { at: number; src: string; vol: number; len?: number };

const CUES: Cue[] = [
  // Intro cube + crack + 40 nodes
  { at: 2, src: mouseClick, vol: 0.45 },
  { at: W(0.95), src: sfx("thud"), vol: 0.48 },
  ...[0, 4, 8, 12].map((d) => ({ at: SC.fortyNodes[0] + d, src: sfx("pop"), vol: 0.32 })),
  // Rocket to moon (riser capped <= 0.14 per Study 05)
  { at: SC.rocket[0], src: sfx("riser"), vol: 0.13, len: 36 },
  { at: SC.rocket[1] - 10, src: sfx("sparkle"), vol: 0.24 },
  // Flat-lay invoice printer + ticks
  { at: SC.flatBill[0], src: sfx("printer"), vol: 0.4 },
  ...[14, 24, 34].map((d) => ({ at: SC.flatBill[0] + d, src: sfx("tick"), vol: 0.38 })),
  // Card A whoosh
  { at: SC.cardA[0] - 2, src: whoosh, vol: 0.22 },
  // Hook office Maya & Founder
  { at: SC.hookMaya[0], src: sfx("pop"), vol: 0.35 },
  { at: SC.hookFounder[0], src: sfx("tick"), vol: 0.35 },
  { at: SC.hookFounder[1] - 7, src: whoosh, vol: 0.35 }, // Whip-Pan out
  // 1 Kitchen -> 12 Kitchens -> Hop -> Whip-Pan
  { at: SC.oneKitchen[0] + 2, src: ding, vol: 0.24 },
  ...[0, 6, 12, 18, 24].map((d) => ({ at: SC.twelveKitchens[0] + d, src: sfx("pop"), vol: 0.28 })),
  { at: SC.burgerBun[0], src: sfx("thud"), vol: 0.42 },
  { at: SC.trafficHop[0] + 2, src: sfx("tick"), vol: 0.35 },
  { at: SC.trafficHop[0] + 18, src: sfx("tick"), vol: 0.35 },
  { at: SC.trafficHop[1] - 7, src: whoosh, vol: 0.35 }, // Whip-Pan out
  // Bot corridor + checkout + macro retry + manga impact + cracked screen
  ...[0, 28, 56].map((d) => ({ at: SC.botCalling[0] + d, src: sfx("tick"), vol: 0.35 })),
  { at: SC.botCalling[0] + 68, src: sfx("steam"), vol: 0.36 },
  { at: SC.mayaCheckout[0], src: mouseClick, vol: 0.45 },
  { at: SC.botRetry[0], src: sfx("steam"), vol: 0.35 },
  { at: SC.mangaTimeout[0], src: sfx("boom"), vol: 0.46 },
  { at: SC.crackedScreen[0], src: sfx("thud"), vol: 0.45 },
  // Card B whoosh
  { at: SC.cardB[0] - 2, src: whoosh, vol: 0.22 },
  // Prime Video split-flap + scale + torn-paper split-screen
  { at: SC.primeStage[0], src: pageTurn, vol: 0.38 },
  { at: SC.primeStage[0] + 8, src: pageTurn, vol: 0.32 },
  { at: SC.primeStage[0] + 38, src: sfx("thud"), vol: 0.42 },
  { at: SC.splitFounder[0], src: sfx("pop"), vol: 0.35 },
  { at: SC.splitMaya[0], src: mouseClick, vol: 0.42 },
  { at: SC.primeSnap[0], src: shutterModern, vol: 0.28 },
  // 11 extra kitchens slam shut
  ...[2, 8, 14, 20, 26].map((d) => ({ at: SC.closeKitchens[0] + d, src: sfx("thud"), vol: 0.38 })),
  // One simple box (sparkle ends well before silence drop!)
  { at: SC.oneBox[0], src: sfx("pop"), vol: 0.35 },
  { at: SC.oneBox[0] + 6, src: sfx("sparkle"), vol: 0.20, len: 30 },
  // OTS doorway (short dry pageTurn; zero ringing SFX near 50.25s silence drop!)
  { at: SC.otsDoor[0], src: pageTurn, vol: 0.32, len: 18 },
  // Dry thud after final punchline & outro stamp
  { at: SC.outro[0] - 4, src: sfx("thud"), vol: 0.42 },
  { at: SC.outro[0] + 4, src: sfx("pop"), vol: 0.35 },
  { at: SC.outro[0] + 14, src: mouseClick, vol: 0.4 },
];

export const MicroservicesVideo: React.FC = () => {
  const { fps } = useVideoConfig();
  const f = storyFrame(useCurrentFrame(), fps);
  const fadeOut = interpolate(f, [DURATION - 16, DURATION], [0, 1], clamp);
  const inCard = (f >= SC.cardA[0] && f < SC.cardA[1]) || (f >= SC.cardB[0] && f < SC.cardB[1]);

  // Two-mode bed mixer with TRUE silence drop clearance (muted >= 0.25s before 50.25s!)
  const bedMainVol = (real: number) => {
    const fr = storyFrame(real, fps);
    // Silence drop window: T(50.00) -> T(53.65)
    const silenceGate = interpolate(
      fr,
      [T(49.80), T(50.00), T(53.65), T(53.85)],
      [1, 0, 0, 1],
      clamp
    );
    // Calm mode windows (Hook office & Split-Screen banter)
    const inHookCalm = interpolate(fr, [SC.hookMaya[0] - 4, SC.hookMaya[0] + 4, SC.hookFounder[1] - 4, SC.hookFounder[1] + 4], [1, 0, 0, 1], clamp);
    const inSplitCalm = interpolate(fr, [SC.splitFounder[0] - 4, SC.splitFounder[0] + 4, SC.primeSnap[1] - 4, SC.primeSnap[1] + 4], [1, 0, 0, 1], clamp);
    const modeFactor = Math.min(inHookCalm, inSplitCalm);

    const base = interpolate(
      fr,
      [0, 6, T(0), T(0) + 8, SC.outro[0], DURATION - 18, DURATION],
      [0.08, 0.20, 0.20, 0.095, 0.095, 0.18, 0],
      clamp
    );
    const cardDip = (fr >= SC.cardA[0] && fr < SC.cardA[1]) || (fr >= SC.cardB[0] && fr < SC.cardB[1]) ? 0.55 : 1;
    return base * cardDip * modeFactor * silenceGate;
  };

  const bedCalmVol = (real: number) => {
    const fr = storyFrame(real, fps);
    const hookWeight = interpolate(fr, [SC.hookMaya[0] - 4, SC.hookMaya[0] + 4, SC.hookFounder[1] - 4, SC.hookFounder[1] + 4], [0, 1, 1, 0], clamp);
    const splitWeight = interpolate(fr, [SC.splitFounder[0] - 4, SC.splitFounder[0] + 4, SC.primeSnap[1] - 4, SC.primeSnap[1] + 4], [0, 1, 1, 0], clamp);
    return Math.max(hookWeight, splitWeight) * 0.11;
  };

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <IntroBox f={f} />
      <FortyNodes f={f} />
      <RocketMoon f={f} />
      <FlatBill f={f} />
      <CardA f={f} />
      <HookMaya f={f} />
      <HookFounder f={f} />
      <OneKitchen f={f} />
      <TwelveKitchens f={f} />
      <BurgerBun f={f} />
      <TrafficHop f={f} />
      <BotCalling f={f} />
      <MayaCheckout f={f} />
      <BotRetry f={f} />
      <MangaTimeout f={f} />
      <CrackedScreen f={f} />
      <CardB f={f} />
      <PrimeStage f={f} />
      <SplitFounder f={f} />
      <SplitMaya f={f} />
      <PrimeSnap f={f} />
      <CloseKitchens f={f} />
      <OneBox f={f} />
      <OtsDoor f={f} />
      <SilenceDrop f={f} />
      <FinalePayoff f={f} />
      <Outro f={f} />

      {!inCard && <Finish />}
      <AbsoluteFill style={{ background: "#000", opacity: fadeOut }} />

      {/* Two-mode music bed */}
      <Audio src={staticFile(`${ASSETS}/bed_main.wav`)} volume={bedMainVol} />
      <Audio src={staticFile(`${ASSETS}/bed_calm.wav`)} volume={bedCalmVol} />

      {/* Master multi-voice dialogue + narration track */}
      <Sequence from={toReal(T(0), fps)}>
        <Audio src={staticFile(`${ASSETS}/voice.wav`)} volume={1} />
      </Sequence>

      {/* Cut-synced SFX & foley */}
      {CUES.map((c, i) => (
        <Sequence key={i} from={toReal(Math.max(0, c.at), fps)} durationInFrames={toReal(c.len ?? 60, fps)}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
