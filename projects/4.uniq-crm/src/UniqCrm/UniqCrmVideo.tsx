import React from "react";
import { Audio } from "@remotion/media";
import { ding, mouseClick, pageTurn, whoosh } from "@remotion/sfx";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, Finish, storyFrame, toReal, WhipPan } from "./kit";
import {
  AskHowBig,
  BoardStats,
  BurnProfit,
  CardA,
  CoffeeBait,
  CupCollect,
  CupTicker,
  FlatLoan,
  FlatTopup,
  GagBoss,
  GagCustomerWait,
  GagOts,
  GagShock,
  MangaMinjemin,
  SplitShock,
  UnusedCards,
  VaultStage,
  ZeroStamp,
} from "./scenesA";
import {
  BonusFlow,
  CafeCrowd,
  CardB,
  LocalCafe,
  OutroCard,
  PhoneBank,
  PosReveal,
  RackCallback,
  ReturnCounter,
  SilenceDrop,
  SplitCafes,
  StreetTurn,
  PromoCard,
} from "./scenesB";
import { DURATION, SC, T } from "./timing";

export const UNIQ_DURATION = DURATION;

const ASSETS = "uniq-crm";
const sfx = (n: string) => staticFile(`${ASSETS}/sfx/${n}.wav`);
type Cue = { at: number; src: string; vol: number; len?: number };

const CUES: Cue[] = [
  // Hook
  { at: 2, src: sfx("pop"), vol: 0.36 },
  ...[8, 16, 24, 32].map((d) => ({ at: SC.cupCollect[0] + d, src: sfx("tick"), vol: 0.32 })),
  { at: SC.cupTicker[0] + 2, src: sfx("tick"), vol: 0.38 },
  { at: SC.cupTicker[1] - 8, src: sfx("sparkle"), vol: 0.25 },
  { at: SC.zeroStamp[0] + 8, src: sfx("thud"), vol: 0.48 },
  { at: SC.cardA[0] - 1, src: whoosh, vol: 0.22 },
  // Gag
  { at: SC.gagOts[0] - 3, src: whoosh, vol: 0.32 },
  { at: SC.gagOts[0] + 2, src: sfx("pop"), vol: 0.32 },
  { at: SC.gagBoss[0] + 10, src: sfx("tick"), vol: 0.34 },
  { at: SC.gagCustomerWait[0] + 1, src: sfx("pop"), vol: 0.30 },
  { at: SC.mangaMinjemin[0], src: sfx("boom"), vol: 0.46 },
  { at: SC.gagShock[0] + 1, src: sfx("thud"), vol: 0.38 },
  // Bukti
  { at: SC.flatTopup[0] + 2, src: mouseClick, vol: 0.42 },
  { at: SC.flatLoan[0] + 8, src: sfx("thud"), vol: 0.45 },
  { at: SC.askHowBig[0] + 2, src: sfx("pop"), vol: 0.34 },
  { at: SC.vaultStage[0] + 2, src: sfx("riser"), vol: 0.13, len: 36 },
  ...[6, 12, 18, 24].map((d) => ({ at: SC.vaultStage[0] + d, src: sfx("pop"), vol: 0.28 })),
  { at: SC.splitShock[0] + 1, src: sfx("boom"), vol: 0.40 },
  { at: SC.splitZoom[0] + 1, src: sfx("tick"), vol: 0.35 },
  { at: SC.boardTriliun[0] + 2, src: pageTurn, vol: 0.38 },
  { at: SC.boardZero[0] + 2, src: sfx("thud"), vol: 0.44 },
  { at: SC.boardZero[1] - 6, src: whoosh, vol: 0.32 },
  // Kenapa Pintar
  { at: SC.unusedCards[0] + 2, src: pageTurn, vol: 0.34 },
  { at: SC.burnProfit[0] + 16, src: sfx("thud"), vol: 0.44 },
  { at: SC.coffeeBait[0] + 2, src: sfx("pop"), vol: 0.34 },
  { at: SC.cupTransform[0] + 4, src: sfx("sparkle"), vol: 0.28 },
  { at: SC.phoneBank[0] + 4, src: sfx("pop"), vol: 0.36 },
  // Twist
  { at: SC.streetWalk[0] + 2, src: sfx("tick"), vol: 0.32 },
  { at: SC.streetTurn[0] + 2, src: sfx("pop"), vol: 0.34 },
  { at: SC.returnCounter[0] + 2, src: pageTurn, vol: 0.36 },
  { at: SC.cardB[0] - 1, src: whoosh, vol: 0.22 },
  // Reveal + Callback + CTA
  { at: SC.splitCafes[0] - 3, src: whoosh, vol: 0.32 },
  { at: SC.localCafe[0] + 4, src: sfx("sparkle"), vol: 0.28 },
  ...[4, 10, 16].map((d) => ({ at: SC.posCards[0] + d, src: sfx("pop"), vol: 0.32 })),
  { at: SC.posReceipt[0] + 2, src: pageTurn, vol: 0.34 },
  { at: SC.uniqReveal[0] + 2, src: ding, vol: 0.26 },
  { at: SC.rackCustomer[0] + 2, src: sfx("pop"), vol: 0.30 },
  { at: SC.rackBoss[0] + 2, src: sfx("tick"), vol: 0.30 },
  { at: SC.bonusTablet[0] + 2, src: mouseClick, vol: 0.38 },
  { at: SC.bonusPhone[0] + 2, src: sfx("pop"), vol: 0.32, len: 14 }, // short dry pop, clears before silence drop
  // Post-silence promo & outro
  { at: SC.promoCard[0] + 3, src: sfx("boom"), vol: 0.44 },
  { at: SC.promoCard[0] + 8, src: ding, vol: 0.28 },
  { at: SC.cafeCrowd[0] + 2, src: sfx("pop"), vol: 0.34 },
  { at: SC.outroCard[0] + 2, src: sfx("sparkle"), vol: 0.28 },
];

export const UniqCrmVideo: React.FC = () => {
  const { fps } = useVideoConfig();
  const f = storyFrame(useCurrentFrame(), fps);
  const fadeOut = interpolate(f, [DURATION - 16, DURATION], [0, 1], clamp);
  const inCard = (f >= SC.cardA[0] && f < SC.cardA[1]) || (f >= SC.cardB[0] && f < SC.cardB[1]);

  // Whip-Pan windows (7 story frames)
  const whip1A = SC.cardA[1] - 4;
  const whip1B = SC.cardA[1] + 3;
  const inWhip1 = f >= whip1A && f < whip1B;

  const whip2A = SC.boardZero[1] - 4;
  const whip2B = SC.boardZero[1] + 3;
  const inWhip2 = f >= whip2A && f < whip2B;

  const whip3A = SC.cardB[1] - 4;
  const whip3B = SC.cardB[1] + 3;
  const inWhip3 = f >= whip3A && f < whip3B;

  const bedMainVol = (real: number) => {
    const fr = storyFrame(real, fps);
    // TRUE silence drop window: T(69.35) -> T(70.10)
    const silenceGate = interpolate(fr, [T(69.30), T(69.45), T(70.05), T(70.18)], [1, 0, 0, 1], clamp);
    const inHookCalm = interpolate(fr, [SC.gagOts[0] - 4, SC.gagOts[0] + 4, SC.gagShock[1] - 4, SC.gagShock[1] + 4], [1, 0, 0, 1], clamp);
    const inFinaleCalm = interpolate(fr, [SC.rackCustomer[0] - 4, SC.rackCustomer[0] + 4, SC.bonusPhone[1] - 4, SC.bonusPhone[1] + 4], [1, 0, 0, 1], clamp);
    const modeFactor = Math.min(inHookCalm, inFinaleCalm);

    const base = interpolate(fr, [0, 6, T(0), T(0) + 8, SC.outroCard[0], DURATION - 18, DURATION], [0.08, 0.18, 0.18, 0.095, 0.095, 0.18, 0], clamp);
    const cardDip = (fr >= SC.cardA[0] && fr < SC.cardA[1]) || (fr >= SC.cardB[0] && fr < SC.cardB[1]) ? 0.55 : 1;
    return base * cardDip * modeFactor * silenceGate;
  };

  const bedCalmVol = (real: number) => {
    const fr = storyFrame(real, fps);
    const silenceGate = interpolate(fr, [T(69.30), T(69.45), T(70.05), T(70.18)], [1, 0, 0, 1], clamp);
    const hookW = interpolate(fr, [SC.gagOts[0] - 4, SC.gagOts[0] + 4, SC.gagShock[1] - 4, SC.gagShock[1] + 4], [0, 1, 1, 0], clamp);
    const finW = interpolate(fr, [SC.rackCustomer[0] - 4, SC.rackCustomer[0] + 4, SC.bonusPhone[1] - 4, SC.bonusPhone[1] + 4], [0, 1, 1, 0], clamp);
    return Math.max(hookW, finW) * 0.105 * silenceGate;
  };

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <CupCollect f={f} />
      <CupTicker f={f} />
      <ZeroStamp f={f} />
      {!inWhip1 && <CardA f={f} />}
      {!inWhip1 && <GagOts f={f} />}
      {inWhip1 && <WhipPan progress={(f - whip1A) / (whip1B - whip1A)} dir={1} outgoing={<CardA f={SC.cardA[1] - 1} />} incoming={<GagOts f={SC.gagOts[0]} />} />}

      <GagBoss f={f} />
      <GagCustomerWait f={f} />
      <MangaMinjemin f={f} />
      <GagShock f={f} />

      <FlatTopup f={f} />
      <FlatLoan f={f} />
      <AskHowBig f={f} />
      <VaultStage f={f} />
      <SplitShock f={f} />
      {!inWhip2 && <BoardStats f={f} />}
      {!inWhip2 && <UnusedCards f={f} />}
      {inWhip2 && <WhipPan progress={(f - whip2A) / (whip2B - whip2A)} dir={1} outgoing={<BoardStats f={SC.boardZero[1] - 1} />} incoming={<UnusedCards f={SC.unusedCards[0]} />} />}

      <BurnProfit f={f} />
      <CoffeeBait f={f} />
      <PhoneBank f={f} />

      <StreetTurn f={f} />
      <ReturnCounter f={f} />
      {!inWhip3 && <CardB f={f} />}
      {!inWhip3 && <SplitCafes f={f} />}
      {inWhip3 && <WhipPan progress={(f - whip3A) / (whip3B - whip3A)} dir={1} outgoing={<CardB f={SC.cardB[1] - 1} />} incoming={<SplitCafes f={SC.splitCafes[0]} />} />}

      <LocalCafe f={f} />
      <PosReveal f={f} />
      <RackCallback f={f} />
      <BonusFlow f={f} />
      <SilenceDrop f={f} />
      <PromoCard f={f} />
      <CafeCrowd f={f} />
      <OutroCard f={f} />

      {!inCard && <Finish />}

      <Audio src={staticFile(`${ASSETS}/bed_main.wav`)} volume={bedMainVol} loop />
      <Audio src={staticFile(`${ASSETS}/bed_calm.wav`)} volume={bedCalmVol} loop />
      <Sequence from={toReal(T(0), fps)}>
        <Audio src={staticFile(`${ASSETS}/voice.mp3`)} volume={1.0} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={Math.max(0, toReal(c.at, fps))} durationInFrames={c.len ? toReal(c.len, fps) : undefined}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
      {fadeOut > 0 && <AbsoluteFill style={{ background: "#000", opacity: fadeOut }} />}
    </AbsoluteFill>
  );
};
