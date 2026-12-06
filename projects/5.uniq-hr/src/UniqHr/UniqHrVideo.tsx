import React from "react";
import { Audio } from "@remotion/media";
import { ding, mouseClick, pageTurn, whoosh } from "@remotion/sfx";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, Finish, storyFrame, toReal, WhipPan } from "./kit";
import {
  AskRank,
  CardA,
  DataLab,
  DataReverse,
  GagBoss,
  GagOts,
  GagShock,
  GagStaffWait,
  GoodCoach,
  HookOffice,
  MangaSenior,
  RankReveal,
  RankTop,
  SelfGradeX,
  SplitShock,
} from "./scenesA";
import {
  BossImprove,
  BossSelfTalk,
  CardB,
  FeedbackFlow,
  LocalOffice,
  MirrorStage,
  OfficeCrowd,
  OutroCard,
  PosReveal,
  PromoCard,
  RackCallback,
  SilenceDrop,
  SplitOffices,
} from "./scenesB";
import { DURATION, SC, T } from "./timing";

export const UNIQ_HR_DURATION = DURATION;

const ASSETS = "uniq-hr";
const sfx = (n: string) => staticFile(`${ASSETS}/sfx/${n}.wav`);
type Cue = { at: number; src: string; vol: number; len?: number };

const CUES: Cue[] = [
  // Hook
  { at: 2, src: sfx("pop"), vol: 0.36 },
  { at: SC.dataChart[0] + 2, src: sfx("tick"), vol: 0.36 },
  { at: SC.dataStamp[0] + 4, src: sfx("thud"), vol: 0.46 },
  { at: SC.cardA[0] - 1, src: whoosh, vol: 0.22 },
  // Gag
  { at: SC.gagOts[0] - 3, src: whoosh, vol: 0.32 },
  { at: SC.gagOts[0] + 2, src: sfx("pop"), vol: 0.32 },
  { at: SC.gagBoss[0] + 4, src: sfx("tick"), vol: 0.34 },
  { at: SC.gagStaffWait[0] + 1, src: sfx("pop"), vol: 0.30 },
  { at: SC.mangaSenior[0], src: sfx("boom"), vol: 0.46 },
  { at: SC.gagShock[0] + 1, src: sfx("thud"), vol: 0.38 },
  // Bukti (Project Oxygen)
  { at: SC.dataLab[0] + 2, src: pageTurn, vol: 0.36 },
  ...[6, 12, 18].map((d) => ({ at: SC.dataLab[0] + d, src: sfx("pop"), vol: 0.28 })),
  { at: SC.askRank[0] + 2, src: sfx("pop"), vol: 0.34 },
  ...[2, 6, 10, 14].map((d) => ({ at: SC.rankBoard[0] + d, src: sfx("pop"), vol: 0.28 })),
  { at: SC.rankEight[0] + 2, src: sfx("thud"), vol: 0.44 },
  { at: SC.rankBuncit[0] + 3, src: sfx("boom"), vol: 0.42 },
  { at: SC.splitShock[0] + 1, src: sfx("pop"), vol: 0.36 },
  { at: SC.splitShock[1] - 6, src: whoosh, vol: 0.32 },
  // Kenapa Pintar
  { at: SC.rankTop[0] + 2, src: sfx("sparkle"), vol: 0.28 },
  { at: SC.goodCoach[0] + 2, src: sfx("pop"), vol: 0.32 },
  { at: SC.selfGradeX[0] + 18, src: sfx("thud"), vol: 0.45 },
  { at: SC.mirror360[0] + 2, src: sfx("sparkle"), vol: 0.28 },
  ...[2, 7].map((d) => ({ at: SC.mirrorTeam[0] + d, src: sfx("pop"), vol: 0.32 })),
  // Twist
  { at: SC.bossSelfTalk[0] + 2, src: sfx("tick"), vol: 0.34 },
  { at: SC.tabletLow[0] + 2, src: sfx("thud"), vol: 0.40 },
  { at: SC.bossImprove[0] + 4, src: sfx("sparkle"), vol: 0.28 },
  { at: SC.cardB[0] - 1, src: whoosh, vol: 0.22 },
  // Reveal + Callback + CTA
  { at: SC.splitOffices[0] - 3, src: whoosh, vol: 0.32 },
  { at: SC.localOffice[0] + 4, src: sfx("sparkle"), vol: 0.28 },
  ...[4, 10, 16].map((d) => ({ at: SC.posCards[0] + d, src: sfx("pop"), vol: 0.32 })),
  { at: SC.posMerge[0] + 2, src: pageTurn, vol: 0.34 },
  { at: SC.uniqReveal[0] + 2, src: ding, vol: 0.26 },
  { at: SC.rackStaff[0] + 2, src: sfx("pop"), vol: 0.30 },
  { at: SC.rackBoss[0] + 2, src: sfx("tick"), vol: 0.30 },
  { at: SC.feedbackFlow[0] + 2, src: mouseClick, vol: 0.38 },
  { at: SC.feedbackFlow[0] + 6, src: sfx("pop"), vol: 0.32, len: 14 }, // short dry pop, clears before silence drop
  // Post-silence promo & outro
  { at: SC.promoCard[0] + 3, src: sfx("boom"), vol: 0.44 },
  { at: SC.promoCard[0] + 8, src: ding, vol: 0.28 },
  { at: SC.officeCrowd[0] + 2, src: sfx("pop"), vol: 0.34 },
  { at: SC.outroCard[0] + 2, src: sfx("sparkle"), vol: 0.28 },
];

export const UniqHrVideo: React.FC = () => {
  const { fps } = useVideoConfig();
  const f = storyFrame(useCurrentFrame(), fps);
  const fadeOut = interpolate(f, [DURATION - 16, DURATION], [0, 1], clamp);
  const inCard = (f >= SC.cardA[0] && f < SC.cardA[1]) || (f >= SC.cardB[0] && f < SC.cardB[1]);

  const whip1A = SC.cardA[1] - 4;
  const whip1B = SC.cardA[1] + 3;
  const inWhip1 = f >= whip1A && f < whip1B;

  const whip2A = SC.splitShock[1] - 4;
  const whip2B = SC.splitShock[1] + 3;
  const inWhip2 = f >= whip2A && f < whip2B;

  const whip3A = SC.cardB[1] - 4;
  const whip3B = SC.cardB[1] + 3;
  const inWhip3 = f >= whip3A && f < whip3B;

  const bedMainVol = (real: number) => {
    const fr = storyFrame(real, fps);
    // TRUE silence drop window: T(74.00) -> T(74.70)
    const silenceGate = interpolate(fr, [T(73.92), T(74.05), T(74.65), T(74.78)], [1, 0, 0, 1], clamp);
    const inHookCalm = interpolate(fr, [SC.gagOts[0] - 4, SC.gagOts[0] + 4, SC.gagShock[1] - 4, SC.gagShock[1] + 4], [1, 0, 0, 1], clamp);
    const inFinaleCalm = interpolate(fr, [SC.rackStaff[0] - 4, SC.rackStaff[0] + 4, SC.feedbackFlow[1] - 4, SC.feedbackFlow[1] + 4], [1, 0, 0, 1], clamp);
    const modeFactor = Math.min(inHookCalm, inFinaleCalm);

    const base = interpolate(fr, [0, 6, T(0), T(0) + 8, SC.outroCard[0], DURATION - 18, DURATION], [0.08, 0.18, 0.18, 0.095, 0.095, 0.18, 0], clamp);
    const cardDip = (fr >= SC.cardA[0] && fr < SC.cardA[1]) || (fr >= SC.cardB[0] && fr < SC.cardB[1]) ? 0.55 : 1;
    return base * cardDip * modeFactor * silenceGate;
  };

  const bedCalmVol = (real: number) => {
    const fr = storyFrame(real, fps);
    const silenceGate = interpolate(fr, [T(73.92), T(74.05), T(74.65), T(74.78)], [1, 0, 0, 1], clamp);
    const hookW = interpolate(fr, [SC.gagOts[0] - 4, SC.gagOts[0] + 4, SC.gagShock[1] - 4, SC.gagShock[1] + 4], [0, 1, 1, 0], clamp);
    const finW = interpolate(fr, [SC.rackStaff[0] - 4, SC.rackStaff[0] + 4, SC.feedbackFlow[1] - 4, SC.feedbackFlow[1] + 4], [0, 1, 1, 0], clamp);
    return Math.max(hookW, finW) * 0.105 * silenceGate;
  };

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <HookOffice f={f} />
      <DataReverse f={f} />
      {!inWhip1 && <CardA f={f} />}
      {!inWhip1 && <GagOts f={f} />}
      {inWhip1 && <WhipPan progress={(f - whip1A) / (whip1B - whip1A)} dir={1} outgoing={<CardA f={SC.cardA[1] - 1} />} incoming={<GagOts f={SC.gagOts[0]} />} />}

      <GagBoss f={f} />
      <GagStaffWait f={f} />
      <MangaSenior f={f} />
      <GagShock f={f} />

      <DataLab f={f} />
      <AskRank f={f} />
      <RankReveal f={f} />
      {!inWhip2 && <SplitShock f={f} />}
      {!inWhip2 && <RankTop f={f} />}
      {inWhip2 && <WhipPan progress={(f - whip2A) / (whip2B - whip2A)} dir={1} outgoing={<SplitShock f={SC.splitShock[1] - 1} />} incoming={<RankTop f={SC.rankTop[0]} />} />}

      <GoodCoach f={f} />
      <SelfGradeX f={f} />
      <MirrorStage f={f} />
      <BossSelfTalk f={f} />
      <BossImprove f={f} />

      {!inWhip3 && <CardB f={f} />}
      {!inWhip3 && <SplitOffices f={f} />}
      {inWhip3 && <WhipPan progress={(f - whip3A) / (whip3B - whip3A)} dir={1} outgoing={<CardB f={SC.cardB[1] - 1} />} incoming={<SplitOffices f={SC.splitOffices[0]} />} />}

      <LocalOffice f={f} />
      <PosReveal f={f} />
      <RackCallback f={f} />
      <FeedbackFlow f={f} />
      <SilenceDrop f={f} />
      <PromoCard f={f} />
      <OfficeCrowd f={f} />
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
