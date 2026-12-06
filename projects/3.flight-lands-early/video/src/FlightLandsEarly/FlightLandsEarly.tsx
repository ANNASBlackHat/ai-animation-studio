import React from "react";
import { Audio } from "@remotion/media";
import { mouseClick, whoosh } from "@remotion/sfx";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ColorGrade, Finish, GradeMode, storyFrame, TextCard, toReal } from "./kit";
import {
  Shot01,
  Shot02,
  Shot03,
  Shot04,
  Shot05,
  Shot06,
  Shot07,
  Shot08,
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
  Shot39,
  Shot40,
  Shot41,
} from "./scenesColdOpen";
import {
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
  Shot52,
  Shot53,
  Shot54,
  Shot55,
  Shot56,
  Shot57,
  Shot58,
  Shot59,
  Shot60,
  Shot61,
  Shot62,
  Shot63,
  Shot64,
  Shot65,
  Shot66,
  Shot67,
  Shot68,
  Shot69,
  Shot70,
  Shot71,
  Shot72,
  Shot73,
  Shot74,
} from "./scenesRule1";
import {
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
  Shot100,
  Shot101,
  Shot102,
  Shot103,
  Shot104,
  Shot105,
  Shot106,
  Shot107,
  Shot108,
} from "./scenesRule2";
import {
  Shot109,
  Shot110,
  Shot111,
  Shot112,
  Shot113,
  Shot114,
  Shot115,
  Shot116,
  Shot117,
  Shot118,
  Shot119,
  Shot120,
  Shot121,
  Shot122,
  Shot123,
  Shot124,
  Shot125,
  Shot126,
  Shot127,
  Shot128,
  Shot129,
  Shot130,
  Shot131,
  Shot132,
  Shot133,
  Shot134,
  Shot135,
  Shot136,
  Shot137,
  Shot138,
  Shot139,
  Shot140,
  Shot141,
  Shot142,
  Shot143,
  Shot144,
} from "./scenesRule3";
import {
  Shot145,
  Shot146,
  Shot147,
  Shot148,
  Shot149,
  Shot150,
  Shot151,
  Shot152,
  Shot153,
  Shot154,
  Shot155,
  Shot156,
  Shot157,
  Shot158,
  Shot159,
  Shot160,
  Shot161,
  Shot162,
  Shot163,
  Shot164,
  Shot165,
  Shot166,
  Shot167,
  Shot168,
  Shot169,
  Shot170,
  Shot171,
  Shot172,
  Shot173,
  Shot174,
  Shot175,
  Shot176,
  Shot177,
  Shot178,
  Shot179,
  Shot180,
} from "./scenesRule4";
import {
  Shot181,
  Shot182,
  Shot183,
  Shot184,
  Shot185,
  Shot186,
  Shot187,
  Shot188,
  Shot189,
  Shot190,
  Shot191,
  Shot192,
  Shot193,
  Shot194,
  Shot195,
  Shot196,
  Shot197,
  Shot198,
  Shot199,
  Shot200,
  Shot201,
  Shot202,
  Shot203,
  Shot204,
  Shot205,
  Shot206,
  Shot207,
  Shot208,
  Shot209,
  Shot210,
  Shot211,
  Shot212,
  Shot213,
  Shot214,
  Shot215,
} from "./scenesRule5";
import {
  Shot216,
  Shot217,
  Shot218,
  Shot219,
  Shot220,
  Shot221,
  Shot222,
  Shot223,
  Shot224,
  Shot225,
  Shot226,
  Shot227,
  Shot228,
  Shot229,
  Shot230,
  Shot231,
  Shot232,
  Shot233,
  Shot234,
  Shot235,
  Shot236,
  Shot237,
  Shot238,
  Shot239,
  Shot240,
  Shot241,
} from "./scenesEnding";
import { CARDS, CHUNK1_DURATION, CHUNK2_DURATION, CHUNK3_DURATION, CHUNK4_DURATION, CHUNK5_DURATION, CHUNK6_DURATION, CHUNK7_DURATION, FICTION_OFFSET, FULL_DURATION, S, T } from "./timing";

export { CHUNK1_DURATION, CHUNK2_DURATION, CHUNK3_DURATION, CHUNK4_DURATION, CHUNK5_DURATION, CHUNK6_DURATION, CHUNK7_DURATION, FULL_DURATION };

const ASSETS = "flight";
const sfx = (n: string) => staticFile(`${ASSETS}/sfx/${n}.wav`);

type Cue = { at: number; src: string; vol: number; len?: number };
const j = (storyF: number) => Math.max(0, FICTION_OFFSET + storyF - T(0.4));
const at = (storyF: number) => FICTION_OFFSET + storyF;

const CUES: Cue[] = [
  // Hook
  { at: at(S.s01[0]), src: sfx("riser"), vol: 0.16 },
  { at: j(S.s02[0]), src: whoosh, vol: 0.16 },
  { at: at(S.s04[0]), src: sfx("tick"), vol: 0.28 },
  { at: at(S.s06[0]), src: sfx("riser"), vol: 0.25 },
  // Distant cabin ding-dong at end of Shot 7 black card
  { at: at(S.s07[0] + T(0.55)), src: sfx("sparkle"), vol: 0.26 },
  { at: j(S.s09[0]), src: whoosh, vol: 0.18 },

  // Cold Open
  { at: at(S.s14[0] + T(0.32)), src: sfx("thud"), vol: 0.45 },
  { at: at(S.s16[0]), src: sfx("tick"), vol: 0.3 },
  // Seatbelt chime exact word 44.00s (Ding dong)
  { at: at(T(44.0)), src: sfx("sparkle"), vol: 0.38 },
  { at: j(S.s20[0]), src: whoosh, vol: 0.2 },
  { at: j(S.s26[0]), src: sfx("riser"), vol: 0.25 },
  // Cart slam heavy impact at Shot 27
  { at: at(S.s27[0] + T(0.32)), src: sfx("boom"), vol: 0.52 },
  // Silence on Shot 31 (81.34-82.56)
  { at: at(S.s35[0]), src: sfx("tick"), vol: 0.35 },

  // Promise + Teaser
  ...[0, 1, 2, 3, 4].map((i) => ({ at: at(S.s36[0] + i * 7), src: sfx("tick"), vol: 0.32 })),
  { at: at(S.s38[0]), src: sfx("pop"), vol: 0.35 },
  { at: at(S.s40[0] + T(1.0)), src: sfx("boom"), vol: 0.44 },
  // Muffled metallic latch click at end of Shot 41 leading into Rule 1
  { at: at(S.s41[0] + T(0.45)), src: mouseClick, vol: 0.45 },

  // Rule 1 cues
  { at: at(S.s42[0]), src: sfx("tick"), vol: 0.35 },
  { at: at(S.s43[0] + T(0.45)), src: whoosh, vol: 0.25 },
  { at: at(S.s51[0]), src: sfx("pop"), vol: 0.3 },
  // Exterior Ding dong at 149.72s (Shot 57)
  { at: at(T(149.72)), src: sfx("sparkle"), vol: 0.28 },
  // Safety card slide onto tray (Shot 62)
  { at: at(S.s62[0] + T(0.3)), src: whoosh, vol: 0.22 },
  // Low bass thump on STAY BUCKLED. (Shot 65)
  { at: at(S.s65[0]), src: sfx("thud"), vol: 0.4 },
  // Loud metallic CLACK on 17C buckle open at 182.74s (Shot 69)
  { at: at(T(182.74)), src: mouseClick, vol: 0.65 },
  // Distant metal creak at Shot 74 into Rule 2
  { at: at(S.s74[0] + T(0.35)), src: sfx("tick"), vol: 0.25 },

  // Rule 2 cues
  { at: at(S.s75[0]), src: mouseClick, vol: 0.35 },
  { at: at(S.s79[0]), src: sfx("riser"), vol: 0.2 },
  // 17C shoves beverage cart (Shot 81)
  { at: at(S.s81[0] + T(0.3)), src: sfx("boom"), vol: 0.48 },
  // Metallic threshold clack (Shot 92)
  { at: at(S.s92[0] + T(0.6)), src: mouseClick, vol: 0.4 },
  // 4 rhythmic footsteps into mist (Shots 93-96), then dead silence on 97-101
  { at: at(S.s93[0]), src: sfx("thud"), vol: 0.36 },
  { at: at(S.s94[0]), src: sfx("thud"), vol: 0.28 },
  { at: at(S.s95[0]), src: sfx("thud"), vol: 0.2 },
  { at: at(S.s96[0]), src: sfx("thud"), vol: 0.12 },
  // Smartphone skids backward (Shot 102)
  { at: at(S.s102[0] + T(0.5)), src: whoosh, vol: 0.25 },
  // FLIGHT IN PROGRESS digital ping (Shot 105)
  { at: at(S.s105[0] + T(0.4)), src: sfx("pop"), vol: 0.35 },
  // Seat map drops 5 -> 4 (Shot 107)
  { at: at(S.s107[0] + T(1.13)), src: sfx("thud"), vol: 0.38 },
  // Faint rear cabin footstep into Rule 3 (Shot 108)
  { at: at(S.s108[0] + T(0.5)), src: sfx("tick"), vol: 0.22 },

  // Rule 3 cues
  { at: at(S.s109[0]), src: sfx("tick"), vol: 0.3 },
  { at: at(S.s116[0] + T(0.95)), src: mouseClick, vol: 0.4 },
  // NOVEMBER 2013 paper thump (Shot 119) + FLIGHT 209 sting (Shot 120)
  { at: at(S.s119[0]), src: sfx("thud"), vol: 0.36 },
  { at: at(S.s120[0]), src: sfx("boom"), vol: 0.32 },
  // Phone buzz jolt (Shot 126) + Mom text chime (Shot 130)
  { at: at(S.s126[0] + T(0.25)), src: sfx("thud"), vol: 0.35 },
  { at: at(S.s130[0]), src: sfx("pop"), vol: 0.3 },
  // Rear porthole TAP-TAP (Shot 133-134)
  { at: at(S.s133[0] + T(0.5)), src: sfx("tick"), vol: 0.48 },
  { at: at(S.s134[0] + T(0.2)), src: sfx("tick"), vol: 0.45 },
  { at: at(S.s134[0] + T(1.15)), src: sfx("tick"), vol: 0.45 },
  // Rear porthole Ding dong (Shot 137)
  { at: at(S.s137[0]), src: sfx("sparkle"), vol: 0.38 },
  // Heavy silver handle CLANK (Shot 139) + wrist hook sting (Shot 141)
  { at: at(S.s139[0] + T(0.4)), src: mouseClick, vol: 0.6 },
  { at: at(S.s141[0] + T(0.2)), src: sfx("boom"), vol: 0.55 },
  // Door slam THUD-CLACK (Shot 142-143)
  { at: at(S.s142[0] + T(2.1)), src: sfx("boom"), vol: 0.58 },
  // Seat map drops 4 -> 3 (Shot 144)
  { at: at(S.s144[0] + T(1.0)), src: sfx("thud"), vol: 0.38 },

  // Rule 4 cues
  { at: at(S.s145[0]), src: sfx("pop"), vol: 0.32 },
  // Speaker static crackle *KSHHH* (Shot 150)
  { at: at(S.s150[0]), src: whoosh, vol: 0.32 },
  // Warm heartbeat thuds on Shot 158
  { at: at(S.s158[0] + T(0.3)), src: sfx("thud"), vol: 0.3 },
  { at: at(S.s158[0] + T(1.1)), src: sfx("thud"), vol: 0.32 },
  // Hard wrist grab + instant cold drain (Shot 161)
  { at: at(S.s161[0]), src: sfx("boom"), vol: 0.5 },
  // Row 19 slams call button (Shot 171) -> Ding-dong at 441.34s (Shot 172)
  { at: at(T(440.66)), src: mouseClick, vol: 0.55 },
  { at: at(T(441.34)), src: sfx("sparkle"), vol: 0.42 },
  // Overhead bulbs pop black TINK-TINK (Shot 173)
  { at: at(S.s173[0] + T(0.5)), src: sfx("tick"), vol: 0.35 },
  { at: at(S.s173[0] + T(1.1)), src: sfx("tick"), vol: 0.35 },
  // Sub-bass drop (Shot 176)
  { at: at(S.s176[0]), src: sfx("boom"), vol: 0.45 },
  // Dual buckles CLACK-CLACK (Shot 177)
  { at: at(S.s177[0] + T(0.4)), src: mouseClick, vol: 0.55 },
  { at: at(S.s177[0] + T(0.6)), src: mouseClick, vol: 0.55 },
  // Seat map drops 3 -> 1 (Shot 179)
  { at: at(S.s179[0] + T(0.65)), src: sfx("thud"), vol: 0.42 },
  // Rising electrical whine into Rule 5 (Shot 180)
  { at: at(S.s180[0] + T(0.5)), src: sfx("riser"), vol: 0.25 },

  // Rule 5 cues
  { at: at(S.s181[0]), src: sfx("tick"), vol: 0.35 },
  // Power-down *WOOOOM-click* (Shot 188)
  { at: at(S.s188[0] + T(1.2)), src: sfx("boom"), vol: 0.44 },
  { at: at(S.s188[0] + T(3.8)), src: mouseClick, vol: 0.45 },
  // Fog parts sub-bass drop (Shot 197)
  { at: at(S.s197[0] + T(1.2)), src: sfx("boom"), vol: 0.48 },
  // Silhouette presses flat against window glass (Shot 203)
  { at: at(S.s203[0] + T(0.15)), src: sfx("thud"), vol: 0.46 },
  // Hatch handle rattles violently *CLACK-CLACK-CLACK* (Shot 206)
  ...[0, 1, 2, 3, 4, 5].map((i) => ({ at: at(S.s206[0] + i * 15), src: mouseClick, vol: 0.5 })),
  // Multi-chime fuselage ripples (Shots 212-215)
  { at: at(S.s212[0]), src: sfx("sparkle"), vol: 0.42 },
  { at: at(S.s213[0]), src: sfx("sparkle"), vol: 0.38 },
  { at: at(S.s213[0] + T(0.35)), src: sfx("sparkle"), vol: 0.38 },
  { at: at(S.s214[0]), src: sfx("sparkle"), vol: 0.35 },
  { at: at(S.s214[0] + T(0.6)), src: sfx("sparkle"), vol: 0.35 },
  { at: at(S.s214[0] + T(1.2)), src: sfx("sparkle"), vol: 0.35 },
  { at: at(S.s215[0]), src: sfx("riser"), vol: 0.45 },

  // Dawn Reveal & Closing Loop cues
  { at: at(S.s218[0]), src: whoosh, vol: 0.3 },
  // Welcome. Proceed to baggage claim chime (Shot 233)
  { at: at(S.s233[0]), src: sfx("pop"), vol: 0.38 },
  // GATE B-12 shack sting (Shot 236)
  { at: at(S.s236[0]), src: sfx("boom"), vol: 0.52 },
  // STAY IN YOUR SEAT. sharp chime hit (Shot 239)
  { at: at(S.s239[0]), src: sfx("sparkle"), vol: 0.44 },
  // Crisp seatbelt click SFX at 648.80s (Shot 241)
  { at: at(T(648.8)), src: mouseClick, vol: 0.6 },
];

export const FlightLandsEarly: React.FC = () => {
  const realFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = storyFrame(realFrame, fps);
  const v = f - FICTION_OFFSET;

  const isFictionCard = f < FICTION_OFFSET;
  const isTextCard =
    isFictionCard ||
    (v >= S.s07[0] && v < S.s07[1]) ||
    (v >= S.s239[0] && v < S.s239[1]) ||
    (v >= S.s241[0] && v < S.s241[1]);
  const isDocMode =
    (v >= S.s63[0] && v < S.s66[1]) ||
    (v >= S.s118[0] && v < S.s125[1]) ||
    (v >= S.s184[0] && v < S.s184[1]);
  const isBlackCard =
    isTextCard ||
    (v >= S.s36[0] && v < S.s36[1]) ||
    (v >= S.s38[0] && v < S.s38[1]) ||
    (v >= S.s41[0] && v < S.s41[1]) ||
    (v >= S.s42[0] && v < S.s42[1]) ||
    (v >= S.s74[0] && v < S.s74[1]) ||
    (v >= S.s75[0] && v < S.s75[1]) ||
    (v >= S.s108[0] && v < S.s108[1]) ||
    (v >= S.s109[0] && v < S.s109[1]) ||
    (v >= S.s110[0] && v < S.s110[1]) ||
    (v >= S.s145[0] && v < S.s145[1]) ||
    (v >= S.s180[0] && v < S.s180[1]) ||
    (v >= S.s181[0] && v < S.s181[1]);

  const isAmber = v >= S.s152[0] && v < S.s161[0];
  const isGreen =
    (v >= S.s182[0] && v < S.s182[1]) ||
    (v >= S.s185[0] && v < S.s185[1]) ||
    (v >= S.s189[0] && v < S.s190[1]) ||
    (v >= S.s212[0] && v < S.s212[1]);
  const isRescue =
    (v >= S.s216[0] && v < S.s217[0]) ||
    (v >= S.s218[0] && v < S.s236[0]) ||
    (v >= S.s240[0] && v < S.s240[1]);
  const grade: GradeMode = isDocMode
    ? "doc"
    : isAmber
      ? "amber"
      : isGreen
        ? "green"
        : isRescue
          ? "rescue"
          : (v >= S.s34[0] && v < S.s35[1]) ||
              (v >= S.s57[0] && v < S.s57[1]) ||
              (v >= S.s89[0] && v < S.s91[1]) ||
              (v >= S.s137[0] && v < S.s137[1]) ||
              (v >= S.s213[0] && v < S.s214[1]) ||
              (v >= S.s236[0] && v < S.s236[1])
            ? "cyan"
            : "cold";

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
          <Shot08 v={v} />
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
          <Shot39 v={v} />
          <Shot40 v={v} />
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
          <Shot52 v={v} />
          <Shot53 v={v} />
          <Shot54 v={v} />
          <Shot55 v={v} />
          <Shot56 v={v} />
          <Shot57 v={v} />
          <Shot58 v={v} />
          <Shot59 v={v} />
          <Shot60 v={v} />
          <Shot61 v={v} />
          <Shot62 v={v} />
          <Shot63 v={v} />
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
          <Shot106 v={v} />
          <Shot107 v={v} />
          <Shot108 v={v} />
          <Shot109 v={v} />
          <Shot110 v={v} />
          <Shot111 v={v} />
          <Shot112 v={v} />
          <Shot113 v={v} />
          <Shot114 v={v} />
          <Shot115 v={v} />
          <Shot116 v={v} />
          <Shot117 v={v} />
          <Shot118 v={v} />
          <Shot119 v={v} />
          <Shot120 v={v} />
          <Shot121 v={v} />
          <Shot122 v={v} />
          <Shot123 v={v} />
          <Shot124 v={v} />
          <Shot125 v={v} />
          <Shot126 v={v} />
          <Shot127 v={v} />
          <Shot128 v={v} />
          <Shot129 v={v} />
          <Shot130 v={v} />
          <Shot131 v={v} />
          <Shot132 v={v} />
          <Shot133 v={v} />
          <Shot134 v={v} />
          <Shot135 v={v} />
          <Shot136 v={v} />
          <Shot137 v={v} />
          <Shot138 v={v} />
          <Shot139 v={v} />
          <Shot140 v={v} />
          <Shot141 v={v} />
          <Shot142 v={v} />
          <Shot143 v={v} />
          <Shot144 v={v} />
          <Shot145 v={v} />
          <Shot146 v={v} />
          <Shot147 v={v} />
          <Shot148 v={v} />
          <Shot149 v={v} />
          <Shot150 v={v} />
          <Shot151 v={v} />
          <Shot152 v={v} />
          <Shot153 v={v} />
          <Shot154 v={v} />
          <Shot155 v={v} />
          <Shot156 v={v} />
          <Shot157 v={v} />
          <Shot158 v={v} />
          <Shot159 v={v} />
          <Shot160 v={v} />
          <Shot161 v={v} />
          <Shot162 v={v} />
          <Shot163 v={v} />
          <Shot164 v={v} />
          <Shot165 v={v} />
          <Shot166 v={v} />
          <Shot167 v={v} />
          <Shot168 v={v} />
          <Shot169 v={v} />
          <Shot170 v={v} />
          <Shot171 v={v} />
          <Shot172 v={v} />
          <Shot173 v={v} />
          <Shot174 v={v} />
          <Shot175 v={v} />
          <Shot176 v={v} />
          <Shot177 v={v} />
          <Shot178 v={v} />
          <Shot179 v={v} />
          <Shot180 v={v} />
          <Shot181 v={v} />
          <Shot182 v={v} />
          <Shot183 v={v} />
          <Shot184 v={v} />
          <Shot185 v={v} />
          <Shot186 v={v} />
          <Shot187 v={v} />
          <Shot188 v={v} />
          <Shot189 v={v} />
          <Shot190 v={v} />
          <Shot191 v={v} />
          <Shot192 v={v} />
          <Shot193 v={v} />
          <Shot194 v={v} />
          <Shot195 v={v} />
          <Shot196 v={v} />
          <Shot197 v={v} />
          <Shot198 v={v} />
          <Shot199 v={v} />
          <Shot200 v={v} />
          <Shot201 v={v} />
          <Shot202 v={v} />
          <Shot203 v={v} />
          <Shot204 v={v} />
          <Shot205 v={v} />
          <Shot206 v={v} />
          <Shot207 v={v} />
          <Shot208 v={v} />
          <Shot209 v={v} />
          <Shot210 v={v} />
          <Shot211 v={v} />
          <Shot212 v={v} />
          <Shot213 v={v} />
          <Shot214 v={v} />
          <Shot215 v={v} />
          <Shot216 v={v} />
          <Shot217 v={v} />
          <Shot218 v={v} />
          <Shot219 v={v} />
          <Shot220 v={v} />
          <Shot221 v={v} />
          <Shot222 v={v} />
          <Shot223 v={v} />
          <Shot224 v={v} />
          <Shot225 v={v} />
          <Shot226 v={v} />
          <Shot227 v={v} />
          <Shot228 v={v} />
          <Shot229 v={v} />
          <Shot230 v={v} />
          <Shot231 v={v} />
          <Shot232 v={v} />
          <Shot233 v={v} />
          <Shot234 v={v} />
          <Shot235 v={v} />
          <Shot236 v={v} />
          <Shot237 v={v} />
          <Shot238 v={v} />
          <Shot239 v={v} />
          <Shot240 v={v} />
          <Shot241 v={v} />
        </>
      )}

      {!isBlackCard && <ColorGrade mode={grade} />}
      {!isBlackCard && !isDocMode && <Finish f={f} />}
      {isTextCard && <TextCard f={f} lines={CARDS} />}

      {/* Voiceover starts right after the 1.00s Fiction card */}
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
