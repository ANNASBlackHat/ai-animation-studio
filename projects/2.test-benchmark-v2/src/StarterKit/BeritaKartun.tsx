import React from "react";
import { Audio } from "@remotion/media";
import { ding, mouseClick, pageTurn, shutterModern, whoosh } from "@remotion/sfx";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, Finish, storyFrame, TextCard, toReal } from "./kit";
import { Board, Diner, Exit, Keynote, Papers, Press, TvIntro, Wave } from "./scenesA";
import { Alley, Buzz, CalendarScene, Capitol, Cork, Handshake, NoComment, Outro, Petition, Port, Senate, Warehouse } from "./scenesB";
import { CARD_A, CARD_B, DURATION, SC, T, W } from "./timing";

export { DURATION as KARTUN_DURATION }; // in 30-per-second story frames; Root multiplies by fps/30

const ASSETS = "berita"; // public/<ASSETS>/voice.mp3, bed.wav, sfx/*.wav
const sfx = (n: string) => staticFile(`${ASSETS}/sfx/${n}.wav`);
type Cue = { at: number; src: string; vol: number; len?: number };

const CUES: Cue[] = [
  // TV switch on + breaking sting
  { at: 0, src: mouseClick, vol: 0.5 },
  { at: 6, src: sfx("riser"), vol: 0.35 },
  { at: 8, src: sfx("boom"), vol: 0.5 },
  // calendar flip in press room
  { at: W(13.32) - 3, src: pageTurn, vol: 0.5 },
  // camera flashes at press
  ...[0, 1, 2, 3, 4, 5].map((i) => ({ at: SC.press[0] + 10 + i * 23, src: shutterModern, vol: 0.18 })),
  // nameplate falls
  { at: W(17.83) + 7, src: sfx("thud"), vol: 0.6 },
  // newspapers pop
  ...[21.37, 21.6, 21.87, 22.28, 22.72, 23.0].map((s) => ({ at: W(s), src: sfx("pop"), vol: 0.3 })),
  { at: W(23.46), src: sfx("thud"), vol: 0.55 },
  // corkboard pins + hearts
  ...[0, 1, 2].map((i) => ({ at: SC.cork[0] + 2 + i * 4, src: sfx("tick"), vol: 0.5 })),
  { at: W(25.27), src: pageTurn, vol: 0.4 },
  { at: W(26.9), src: sfx("pop"), vol: 0.35 },
  // alley: camera snap
  { at: W(30.1), src: whoosh, vol: 0.25 },
  { at: W(30.5), src: shutterModern, vol: 0.55 },
  // no comment crickets-ish ticks
  ...[0, 1, 2].map((i) => ({ at: W(33.6) + i * 6, src: sfx("tick"), vol: 0.35 })),
  // buzz bubbles
  ...[0, 1, 2, 3, 4, 5].map((i) => ({ at: W(35.3) + i * 6, src: sfx("pop"), vol: 0.25 })),
  // signature
  { at: W(38.22), src: sfx("sparkle"), vol: 0.2 },
  // handshake sparkle + paper whoosh
  { at: W(44.6), src: sfx("sparkle"), vol: 0.25 },
  { at: W(46.6), src: whoosh, vol: 0.35 },
  // senate gavel-ish
  { at: W(48.93), src: sfx("thud"), vol: 0.35 },
  // port barrier
  { at: W(51.6) + 8, src: sfx("thud"), vol: 0.5 },
  // calendar flipping
  ...new Array(9).fill(0).map((_, i) => ({ at: SC.calendar[0] + i * 3, src: pageTurn, vol: 0.18 })),
  { at: W(54.87), src: sfx("pop"), vol: 0.4 },
  // subscribe click + ding
  { at: W(61.03), src: mouseClick, vol: 0.7 },
  { at: W(61.03) + 4, src: ding, vol: 0.45 },
  // soft whooshes into the two text cards
  { at: SC.cardA[0] - 4, src: whoosh, vol: 0.18 },
  { at: SC.cardB[0] - 4, src: whoosh, vol: 0.18 },
];

const cardWords = (arr: [string, number][]) => arr.map(([w, s]) => ({ w, at: T(s) - 1 }));

export const BeritaKartun: React.FC = () => {
  const { fps } = useVideoConfig();
  const f = storyFrame(useCurrentFrame(), fps); // fractional at 60 fps -> smooth motion
  const fadeOut = interpolate(f, [DURATION - 16, DURATION], [0, 1], clamp);
  const inCard = (f >= SC.cardA[0] && f < SC.cardA[1]) || (f >= SC.cardB[0] && f < SC.cardB[1]);
  const bedVol = (real: number) => {
    const fr = storyFrame(real, fps);
    const base = interpolate(fr, [0, 8, T(0), T(0) + 12, T(61.5), DURATION - 20, DURATION], [0, 0.32, 0.32, 0.12, 0.12, 0.22, 0], clamp);
    // dip the music during the black text cards so the line lands
    const card = (fr >= SC.cardA[0] && fr < SC.cardA[1]) || (fr >= SC.cardB[0] && fr < SC.cardB[1]) ? 0.55 : 1;
    return base * card;
  };
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <TvIntro f={f} />
      <Diner f={f} />
      <Keynote f={f} />
      <Exit f={f} />
      <Press f={f} />
      <Board f={f} />
      <Wave f={f} />
      <Papers f={f} />
      <Cork f={f} />
      <Alley f={f} />
      <NoComment f={f} />
      <Buzz f={f} />
      <Petition f={f} />
      <Warehouse f={f} />
      <Handshake f={f} />
      <Capitol f={f} />
      <Senate f={f} />
      <Port f={f} />
      <CalendarScene f={f} />
      <Outro f={f} />
      {!inCard && <Finish f={f} />}

      {f >= SC.cardA[0] && f < SC.cardA[1] && (
        <TextCard
          f={f}
          lines={[
            { words: cardWords(CARD_A.l1), from: SC.cardA[0], to: T(CARD_A.l2From) },
            { words: cardWords(CARD_A.l2), from: T(CARD_A.l2From), to: SC.cardA[1] },
          ]}
        />
      )}
      {f >= SC.cardB[0] && f < SC.cardB[1] && <TextCard f={f} lines={[{ words: cardWords(CARD_B), from: SC.cardB[0], to: SC.cardB[1] }]} />}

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
