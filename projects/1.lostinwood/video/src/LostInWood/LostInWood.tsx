import React from "react";
import { Audio } from "@remotion/media";
import { pageTurn, whoosh, mouseClick } from "@remotion/sfx";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ColorGrade, Finish, storyFrame, TextCard, toReal } from "./kit";
import {
  Shot01,
  Shot02,
  Shot03,
  Shot04,
  Shot05,
  Shot06,
  Shot07,
  Shot09,
  Shot10,
  Shot11,
  Shot12,
  Shot13,
  Shot14,
  Shot15,
  Shot16,
  Shot17,
  Shot18,
  Shot19,
  Shot20,
  Shot21,
  Shot22,
  Shot23,
  Shot24,
  Shot25,
  Shot26,
  Shot27,
  Shot28,
  Shot29,
  Shot30,
  Shot31,
  Shot32,
  Shot33,
  Shot34,
  Shot35,
  Shot36,
  Shot37,
  Shot38,
  Shot39_40,
} from "./scenesColdOpen";
import {
  Shot41,
  Shot42,
  Shot43,
  Shot44,
  Shot45,
  Shot46,
  Shot47,
  Shot48,
  Shot49,
  Shot50,
  Shot51,
  Shot52_53,
  Shot54,
  Shot55,
  Shot56,
  Shot57,
  Shot58,
  Shot59_60,
  Shot61,
  Shot62_63,
  Shot64,
  Shot65,
  Shot66,
  Shot67,
  Shot68,
  Shot69,
  Shot70,
  Shot71,
  Shot72,
} from "./scenesRule1";
import {
  Shot100,
  Shot101,
  Shot102,
  Shot73,
  Shot74,
  Shot75,
  Shot76,
  Shot77,
  Shot78,
  Shot79,
  Shot80,
  Shot81,
  Shot82,
  Shot83,
  Shot84,
  Shot85,
  Shot86,
  Shot87,
  Shot88,
  Shot89,
  Shot90,
  Shot91,
  Shot92,
  Shot93,
  Shot94,
  Shot95,
  Shot96,
  Shot97,
  Shot98,
  Shot99,
} from "./scenesRule2";
import {
  Shot103,
  Shot104,
  Shot105,
  Shot106_107,
  Shot108_109,
  Shot110,
  Shot111,
  Shot112,
  Shot113,
  Shot114_115,
  Shot116,
  Shot117_118,
  Shot119_121,
  Shot122,
  Shot123_124,
  Shot125_130,
  Shot131_133,
  Shot134_136,
  Shot137,
  Shot138_142,
  Shot143,
  Shot144_146,
} from "./scenesRule3";
import {
  Shot147,
  Shot148_154,
  Shot155_160,
  Shot161_164,
  Shot165_172,
  Shot173_178,
  Shot179_184,
  Shot185_192,
  Shot193_200,
} from "./scenesRule4";
import { Shot201, Shot202_207, Shot208_214, Shot215_224, Shot225_233 } from "./scenesRule5A";
import { Shot234_238, Shot239_244, Shot245_249, Shot250_258, Shot259_263, Shot264_276 } from "./scenesRule5B";
import { CARDS, COLD_OPEN_DURATION, FICTION_OFFSET, FULL_DURATION, RULE1_DURATION, RULE2_DURATION, RULE3_DURATION, RULE4_DURATION, RULE5A_DURATION, S, T } from "./timing";

export { COLD_OPEN_DURATION, FULL_DURATION, RULE1_DURATION, RULE2_DURATION, RULE3_DURATION, RULE4_DURATION, RULE5A_DURATION };

const ASSETS = "lostinwood";
const sfx = (n: string) => staticFile(`${ASSETS}/sfx/${n}.wav`);

// Every shot gets a sound cue; ~0.5s J-cut audio leads on major beats + 3s metronome ticks
type Cue = { at: number; src: string; vol: number; len?: number };
const j = (storyF: number) => Math.max(0, FICTION_OFFSET + storyF - T(0.5));
const at = (storyF: number) => FICTION_OFFSET + storyF;

const CUES: Cue[] = [
  { at: at(S.s01[0]), src: sfx("riser"), vol: 0.18 },
  { at: j(S.s02[0]), src: whoosh, vol: 0.18 },
  { at: at(S.s04[0]), src: sfx("boom"), vol: 0.42 },
  { at: at(S.s05[0]), src: sfx("tick"), vol: 0.3 },
  { at: at(S.s06[0]), src: sfx("thud"), vol: 0.38 },
  { at: at(S.s07[0]), src: sfx("riser"), vol: 0.35 },
  { at: at(S.s08[0]) + T(0.75), src: sfx("tick"), vol: 0.4 },
  { at: j(S.s09[0]), src: whoosh, vol: 0.2 },
  { at: at(S.s11[0] + T(0.8)), src: sfx("thud"), vol: 0.35 },
  { at: at(S.s12[0]), src: whoosh, vol: 0.28 },
  { at: at(S.s14[0]), src: sfx("pop"), vol: 0.3 },
  { at: j(S.s17[0]), src: whoosh, vol: 0.25 },
  { at: at(S.s18[0]), src: sfx("thud"), vol: 0.42 },
  { at: at(S.s19[0]), src: sfx("tick"), vol: 0.35 },
  { at: j(S.s21[0]), src: sfx("sparkle"), vol: 0.2 },
  { at: j(S.s25[0]), src: sfx("thud"), vol: 0.38 },
  { at: at(S.s26[0]), src: sfx("boom"), vol: 0.44 },
  { at: at(S.s29[0]), src: whoosh, vol: 0.25 },
  { at: at(S.s30[0]), src: whoosh, vol: 0.25 },
  { at: j(S.s32[0]), src: sfx("thud"), vol: 0.3 },
  // 3-second metronome ticks when the lights advance
  { at: at(S.s35[0]), src: sfx("tick"), vol: 0.4 },
  { at: at(S.s36[0]), src: sfx("tick"), vol: 0.42 },
  { at: at(S.s37[0]), src: sfx("tick"), vol: 0.45 },
  // Tally marks + low drone under the last 3 seconds (80.16s - 83.16s)
  ...[0, 1, 2, 3, 4].map((i) => ({ at: at(S.s39[0] + i * 11), src: sfx("tick"), vol: 0.35 })),
  { at: at(S.s40[0]), src: sfx("boom"), vol: 0.35 },
  { at: at(T(80.16)), src: sfx("riser"), vol: 0.25, len: T(3.0) },
  // Rule 1 cues
  { at: at(S.s41[0] + 8), src: sfx("tick"), vol: 0.38 },
  { at: at(S.s46[0]), src: sfx("thud"), vol: 0.3 },
  ...[0, 1, 2, 3, 4, 5, 6].map((i) => ({ at: at(S.s48[0] + i * 10), src: sfx("tick"), vol: 0.28 })),
  { at: at(S.s50[0]), src: sfx("pop"), vol: 0.3 },
  { at: at(S.s52[0]), src: sfx("pop"), vol: 0.3 },
  { at: at(S.s59[0]), src: sfx("tick"), vol: 0.4 },
  { at: at(S.s60[0]), src: sfx("tick"), vol: 0.42 },
  { at: at(S.s61[0]), src: sfx("tick"), vol: 0.35 },
  { at: at(S.s62[0]), src: sfx("thud"), vol: 0.42 },
  { at: at(S.s65[0] + 28), src: sfx("thud"), vol: 0.48 },
  { at: at(S.s68[0] + 36), src: sfx("thud"), vol: 0.45 },
  { at: at(S.s69[0]), src: sfx("tick"), vol: 0.35 },
  { at: at(S.s72[0] + 30), src: sfx("riser"), vol: 0.3 },
  // Rule 2 cues (silence on Mirror Shot s93-s96)
  { at: at(S.s73[0] + 6), src: sfx("tick"), vol: 0.38 },
  { at: at(S.s76[0]), src: whoosh, vol: 0.25 },
  { at: at(S.s80[0]), src: sfx("pop"), vol: 0.28 },
  { at: at(S.s84[0]), src: sfx("thud"), vol: 0.35 },
  { at: at(S.s87[0]), src: sfx("pop"), vol: 0.3 },
  { at: at(S.s97[0]), src: sfx("thud"), vol: 0.45 },
  { at: at(S.s98[0] + 6), src: sfx("boom"), vol: 0.38 },
  { at: at(S.s101[0]), src: sfx("tick"), vol: 0.32 },
  { at: at(S.s102[1] - 4), src: sfx("thud"), vol: 0.48 },
  // Rule 3 cues (silence on s146 into Rule 4)
  { at: at(S.s103[0] + 4), src: sfx("tick"), vol: 0.38 },
  { at: at(S.s105[0] + 18), src: sfx("thud"), vol: 0.32 },
  { at: at(S.s110[0]), src: sfx("tick"), vol: 0.4 },
  { at: at(S.s114[0]), src: sfx("pop"), vol: 0.35 },
  { at: at(S.s119[0]), src: whoosh, vol: 0.3 },
  { at: at(S.s126[0]), src: sfx("pop"), vol: 0.3 },
  { at: at(S.s130[0]), src: sfx("boom"), vol: 0.35 },
  { at: at(S.s133[0]), src: sfx("boom"), vol: 0.42 },
  { at: at(S.s139[0]), src: sfx("pop"), vol: 0.32 },
  { at: at(S.s143[0]), src: sfx("thud"), vol: 0.4 },
  // Rule 4 cues
  { at: at(S.s147[0] + 4), src: sfx("tick"), vol: 0.4 },
  { at: at(S.s154[0]), src: sfx("boom"), vol: 0.35 },
  { at: at(S.s155[0]), src: sfx("sparkle"), vol: 0.2 },
  { at: at(S.s161[0]), src: sfx("pop"), vol: 0.25 },
  { at: at(S.s173[0]), src: sfx("thud"), vol: 0.4 },
  { at: at(S.s176[0]), src: sfx("boom"), vol: 0.46 },
  { at: at(S.s185[0]), src: sfx("tick"), vol: 0.36 },
  { at: at(S.s193[0]), src: whoosh, vol: 0.32 },
  { at: at(S.s198[0]), src: sfx("tick"), vol: 0.4 },
  { at: at(S.s198[0] + 30), src: sfx("tick"), vol: 0.42 },
  { at: at(S.s198[0] + 60), src: sfx("tick"), vol: 0.45 },
  // Rule 5 Part A cues
  { at: at(S.s201[0] + 4), src: sfx("tick"), vol: 0.42 },
  { at: at(S.s206[0] + 6), src: sfx("thud"), vol: 0.35 },
  { at: at(S.s208[0]), src: sfx("boom"), vol: 0.48 },
  { at: at(S.s218[0]), src: pageTurn, vol: 0.35 },
  { at: at(S.s221[0]), src: sfx("boom"), vol: 0.42 },
  { at: at(S.s225[0]), src: whoosh, vol: 0.3 },
  { at: at(S.s227[0]), src: sfx("pop"), vol: 0.32 },
  { at: at(S.s233[0]), src: sfx("riser"), vol: 0.3 },
  // Rule 5 Part B cues (silence on s238, s245, s272)
  { at: at(S.s235[0]), src: sfx("boom"), vol: 0.44 },
  { at: at(S.s241[0]), src: sfx("boom"), vol: 0.4 },
  { at: at(S.s242[0] + 8), src: sfx("thud"), vol: 0.38 },
  { at: at(S.s246[0]), src: sfx("pop"), vol: 0.36 },
  { at: at(S.s258[0] + 4), src: sfx("boom"), vol: 0.45 },
  { at: at(S.s259[0]), src: sfx("tick"), vol: 0.38 },
  { at: at(S.s267[0]), src: sfx("tick"), vol: 0.42 },
  { at: at(S.s273[0]), src: sfx("riser"), vol: 0.32 },
  { at: at(S.s275[0] + 10), src: mouseClick, vol: 0.5 },
];

export const LostInWoodColdOpen: React.FC = () => {
  const realFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = storyFrame(realFrame, fps);
  // VO-relative story frame (starts at 0 after the 1.0s Fiction card)
  const v = f - FICTION_OFFSET;

  const isFictionCard = f < FICTION_OFFSET;
  const isDontAnswerCard = (v >= S.s08[0] && v < S.s08[1]) || (v >= S.s267[0] && v < S.s267[1]);
  const isTallyCard =
    (v >= S.s39[0] && v < S.s40[1]) ||
    (v >= S.s41[0] && v < S.s41[1]) ||
    (v >= S.s69[0] && v < S.s69[1]) ||
    (v >= S.s73[0] && v < S.s73[1]) ||
    (v >= S.s103[0] && v < S.s103[1]) ||
    (v >= S.s105[0] && v < S.s105[1]) ||
    (v >= S.s110[0] && v < S.s110[1]) ||
    (v >= S.s147[0] && v < S.s147[1]) ||
    (v >= S.s200[0] && v < S.s200[1]) ||
    (v >= S.s201[0] && v < S.s201[1]) ||
    v >= S.s275[0];
  const isFrozenGrain = v >= S.s245[0] && v < S.s246[0];
  const isDocMode =
    (v >= S.s61[0] && v < S.s68[1]) ||
    (v >= S.s125[0] && v < S.s130[1]) ||
    (v >= S.s134[0] && v < S.s136[1]) ||
    (v >= S.s138[0] && v < S.s142[1]) ||
    (v >= S.s219[0] && v < S.s222[0]) ||
    (v >= S.s223[0] && v < S.s224[0]);
  const isInteriorDark = v >= S.s111[0] && v < S.s146[1] && !isDocMode;
  const isCard = isFictionCard || isDontAnswerCard || isTallyCard || isDocMode || isInteriorDark;

  // Color script
  const isWarm =
    (v >= S.s09[0] && v < S.s11[0] + T(0.8)) ||
    (v >= S.s21[0] && v < S.s25[0]) ||
    (v >= S.s158[0] && v < S.s162[0]) ||
    (v >= S.s163[0] && v < S.s173[0]);
  const isNightOrange = v >= S.s35[0] && v < S.s39[0];
  const grade: "cold" | "warm" | "nightOrange" = isNightOrange ? "nightOrange" : isWarm ? "warm" : "cold";

  // Shot 20 vignette closes in
  const vignetteBoost = v >= S.s20[0] && v < S.s20[1] ? 0.42 + ((v - S.s20[0]) / (S.s20[1] - S.s20[0])) * 0.38 : 0.42;

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {v >= 0 && (
        <>
          <Shot01 v={v} />
          <Shot02 v={v} />
          <Shot03 v={v} />
          <Shot04 v={v} />
          <Shot05 v={v} />
          <Shot06 v={v} />
          <Shot07 v={v} />
          <Shot09 v={v} />
          <Shot10 v={v} />
          <Shot11 v={v} />
          <Shot12 v={v} />
          <Shot13 v={v} />
          <Shot14 v={v} />
          <Shot15 v={v} />
          <Shot16 v={v} />
          <Shot17 v={v} />
          <Shot18 v={v} />
          <Shot19 v={v} />
          <Shot20 v={v} />
          <Shot21 v={v} />
          <Shot22 v={v} />
          <Shot23 v={v} />
          <Shot24 v={v} />
          <Shot25 v={v} />
          <Shot26 v={v} />
          <Shot27 v={v} />
          <Shot28 v={v} />
          <Shot29 v={v} />
          <Shot30 v={v} />
          <Shot31 v={v} />
          <Shot32 v={v} />
          <Shot33 v={v} />
          <Shot34 v={v} />
          <Shot35 v={v} />
          <Shot36 v={v} />
          <Shot37 v={v} />
          <Shot38 v={v} />
          <Shot39_40 v={v} />
          <Shot41 v={v} />
          <Shot42 v={v} />
          <Shot43 v={v} />
          <Shot44 v={v} />
          <Shot45 v={v} />
          <Shot46 v={v} />
          <Shot47 v={v} />
          <Shot48 v={v} />
          <Shot49 v={v} />
          <Shot50 v={v} />
          <Shot51 v={v} />
          <Shot52_53 v={v} />
          <Shot54 v={v} />
          <Shot55 v={v} />
          <Shot56 v={v} />
          <Shot57 v={v} />
          <Shot58 v={v} />
          <Shot59_60 v={v} />
          <Shot61 v={v} />
          <Shot62_63 v={v} />
          <Shot64 v={v} />
          <Shot65 v={v} />
          <Shot66 v={v} />
          <Shot67 v={v} />
          <Shot68 v={v} />
          <Shot69 v={v} />
          <Shot70 v={v} />
          <Shot71 v={v} />
          <Shot72 v={v} />
          <Shot73 v={v} />
          <Shot74 v={v} />
          <Shot75 v={v} />
          <Shot76 v={v} />
          <Shot77 v={v} />
          <Shot78 v={v} />
          <Shot79 v={v} />
          <Shot80 v={v} />
          <Shot81 v={v} />
          <Shot82 v={v} />
          <Shot83 v={v} />
          <Shot84 v={v} />
          <Shot85 v={v} />
          <Shot86 v={v} />
          <Shot87 v={v} />
          <Shot88 v={v} />
          <Shot89 v={v} />
          <Shot90 v={v} />
          <Shot91 v={v} />
          <Shot92 v={v} />
          <Shot93 v={v} />
          <Shot94 v={v} />
          <Shot95 v={v} />
          <Shot96 v={v} />
          <Shot97 v={v} />
          <Shot98 v={v} />
          <Shot99 v={v} />
          <Shot100 v={v} />
          <Shot101 v={v} />
          <Shot102 v={v} />
          <Shot103 v={v} />
          <Shot104 v={v} />
          <Shot105 v={v} />
          <Shot106_107 v={v} />
          <Shot108_109 v={v} />
          <Shot110 v={v} />
          <Shot111 v={v} />
          <Shot112 v={v} />
          <Shot113 v={v} />
          <Shot114_115 v={v} />
          <Shot116 v={v} />
          <Shot117_118 v={v} />
          <Shot119_121 v={v} />
          <Shot122 v={v} />
          <Shot123_124 v={v} />
          <Shot125_130 v={v} />
          <Shot131_133 v={v} />
          <Shot134_136 v={v} />
          <Shot137 v={v} />
          <Shot138_142 v={v} />
          <Shot143 v={v} />
          <Shot144_146 v={v} />
          <Shot147 v={v} />
          <Shot148_154 v={v} />
          <Shot155_160 v={v} />
          <Shot161_164 v={v} />
          <Shot165_172 v={v} />
          <Shot173_178 v={v} />
          <Shot179_184 v={v} />
          <Shot185_192 v={v} />
          <Shot193_200 v={v} />
          <Shot201 v={v} />
          <Shot202_207 v={v} />
          <Shot208_214 v={v} />
          <Shot215_224 v={v} />
          <Shot225_233 v={v} />
          <Shot234_238 v={v} />
          <Shot239_244 v={v} />
          <Shot245_249 v={v} />
          <Shot250_258 v={v} />
          <Shot259_263 v={v} />
          <Shot264_276 v={v} />
        </>
      )}

      {!isCard && <ColorGrade mode={grade} />}
      {!isCard && <Finish f={isFrozenGrain ? 0 : f} vignette={vignetteBoost} />}
      {(isFictionCard || isDontAnswerCard) && <TextCard f={f} lines={CARDS} />}

      {/* Voiceover starts right after the 1.0s Fiction card */}
      <Sequence from={toReal(FICTION_OFFSET, fps)}>
        <Audio src={staticFile(`${ASSETS}/vo.wav`)} volume={1} />
      </Sequence>

      {/* Shot SFX cues */}
      {CUES.map((c, i) => (
        <Sequence key={i} from={toReal(c.at, fps)} durationInFrames={toReal(c.len ?? 90, fps)}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
