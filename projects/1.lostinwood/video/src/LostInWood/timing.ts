import { BASE, Word } from "./kit";

// Convert seconds to 30-fps story frames.
export const T = (sec: number) => Math.round(sec * BASE);

// 1.0s black "Fiction" card precedes the VO. All shot times below are relative to VO start.
export const FICTION_OFFSET = T(1.0);
export const COLD_OPEN_DURATION = FICTION_OFFSET + T(83.16);
export const RULE1_DURATION = FICTION_OFFSET + T(159.3);
export const RULE2_DURATION = FICTION_OFFSET + T(226.64);
export const RULE3_DURATION = FICTION_OFFSET + T(318.84);
export const RULE4_DURATION = FICTION_OFFSET + T(418.08);
export const RULE5A_DURATION = FICTION_OFFSET + T(487.9);
export const FULL_DURATION = FICTION_OFFSET + T(561.84);

// 40-shot Cold Open timeline (relative to VO start = 0.00s)
export const S = {
  // Hook (0 - 14.52s)
  s01: [T(0.0), T(2.2)] as const,
  s02: [T(2.2), T(4.48)] as const,
  s03: [T(4.48), T(6.2)] as const,
  s04: [T(6.2), T(8.32)] as const,
  s05: [T(8.32), T(10.4)] as const,
  s06: [T(10.4), T(11.8)] as const,
  s07: [T(11.8), T(13.0)] as const,
  s08: [T(13.0), T(14.52)] as const,

  // Setup (14.52 - 29.12s)
  s09: [T(14.52), T(17.0)] as const,
  s10: [T(17.0), T(18.8)] as const,
  s11: [T(18.8), T(20.64)] as const,
  s12: [T(20.64), T(21.9)] as const,
  s13: [T(21.9), T(23.16)] as const,
  s14: [T(23.16), T(24.8)] as const,
  s15: [T(24.8), T(26.36)] as const,
  s16: [T(26.36), T(29.12)] as const,

  // Trail closes (29.12 - 38.76s)
  s17: [T(29.12), T(31.2)] as const,
  s18: [T(31.2), T(32.8)] as const,
  s19: [T(32.8), T(35.2)] as const,
  s20: [T(35.2), T(38.76)] as const,

  // Relief (38.76 - 48.36s)
  s21: [T(38.76), T(40.6)] as const,
  s22: [T(40.6), T(43.0)] as const,
  s23: [T(43.0), T(45.6)] as const,
  s24: [T(45.6), T(48.36)] as const,

  // The name (48.36 - 60.48s)
  s25: [T(48.36), T(50.2)] as const,
  s26: [T(50.2), T(52.6)] as const,
  s27: [T(52.6), T(54.6)] as const,
  s28: [T(54.6), T(56.2)] as const,
  s29: [T(56.2), T(57.6)] as const,
  s30: [T(57.6), T(59.0)] as const,
  s31: [T(59.0), T(60.48)] as const,

  // Isolation (60.48 - 67.16s)
  s32: [T(60.48), T(62.8)] as const,
  s33: [T(62.8), T(64.8)] as const,
  s34: [T(64.8), T(67.16)] as const,

  // Lights & 5 rules (67.16 - 80.50s)
  s35: [T(67.16), T(69.4)] as const,
  s36: [T(69.4), T(71.8)] as const,
  s37: [T(71.8), T(73.8)] as const,
  s38: [T(73.8), T(76.4)] as const,
  s39: [T(76.4), T(78.6)] as const,
  s40: [T(78.6), T(83.16)] as const,

  // Rule 1: Setup & the lights (83.16 - 118.08s)
  s41: [T(83.16), T(85.4)] as const,
  s42: [T(85.4), T(87.6)] as const,
  s43: [T(87.6), T(89.76)] as const,
  s44: [T(89.76), T(91.16)] as const,
  s45: [T(91.16), T(92.7)] as const,
  s46: [T(92.7), T(94.2)] as const,
  s47: [T(94.2), T(95.88)] as const,
  s48: [T(95.88), T(98.84)] as const,
  s49: [T(98.84), T(100.9)] as const,
  s50: [T(100.9), T(103.0)] as const,
  s51: [T(103.0), T(105.96)] as const,
  s52: [T(105.96), T(108.2)] as const,
  s53: [T(108.2), T(110.44)] as const,
  s54: [T(110.44), T(112.48)] as const,
  s55: [T(112.48), T(114.9)] as const,
  s56: [T(114.9), T(118.08)] as const,

  // Rule 1: 3-second name passing (118.08 - 128.16s)
  s57: [T(118.08), T(120.0)] as const,
  s58: [T(120.0), T(122.4)] as const,
  s59: [T(122.4), T(125.2)] as const,
  s60: [T(125.2), T(128.16)] as const,

  // Rule 1: Ranger log case file - Document Mode (128.16 - 150.24s)
  s61: [T(128.16), T(129.84)] as const,
  s62: [T(129.84), T(132.2)] as const,
  s63: [T(132.2), T(135.0)] as const,
  s64: [T(135.0), T(137.44)] as const,
  s65: [T(137.44), T(140.8)] as const,
  s66: [T(140.8), T(144.08)] as const,
  s67: [T(144.08), T(147.0)] as const,
  s68: [T(147.0), T(150.24)] as const,

  // Rule 1: The lights pause (150.24 - 159.30s)
  s69: [T(150.24), T(151.68)] as const,
  s70: [T(151.68), T(153.4)] as const,
  s71: [T(153.4), T(156.16)] as const,
  s72: [T(156.16), T(159.3)] as const,

  // Rule 2: Run to the creek (159.30 - 176.48s)
  s73: [T(159.3), T(160.9)] as const,
  s74: [T(160.9), T(163.04)] as const,
  s75: [T(163.04), T(164.6)] as const,
  s76: [T(164.6), T(166.8)] as const,
  s77: [T(166.8), T(169.5)] as const,
  s78: [T(169.5), T(172.5)] as const,
  s79: [T(172.5), T(174.6)] as const,
  s80: [T(174.6), T(176.48)] as const,

  // Rule 2: The searchers arrive (176.48 - 203.44s)
  s81: [T(176.48), T(178.4)] as const,
  s82: [T(178.4), T(180.8)] as const,
  s83: [T(180.8), T(184.24)] as const,
  s84: [T(184.24), T(186.6)] as const,
  s85: [T(186.6), T(188.4)] as const,
  s86: [T(188.4), T(190.48)] as const,
  s87: [T(190.48), T(192.5)] as const,
  s88: [T(192.5), T(194.5)] as const,
  s89: [T(194.5), T(196.4)] as const,
  s90: [T(196.4), T(198.2)] as const,
  s91: [T(198.2), T(200.2)] as const,
  s92: [T(200.2), T(203.44)] as const,

  // Rule 2: The mirror shot (203.44 - 214.00s)
  s93: [T(203.44), T(206.0)] as const,
  s94: [T(206.0), T(208.72)] as const,
  s95: [T(208.72), T(211.2)] as const,
  s96: [T(211.2), T(214.0)] as const,

  // Rule 2: Step back & invitation (214.00 - 226.64s)
  s97: [T(214.0), T(216.2)] as const,
  s98: [T(216.2), T(218.4)] as const,
  s99: [T(218.4), T(220.64)] as const,
  s100: [T(220.64), T(222.8)] as const,
  s101: [T(222.8), T(224.8)] as const,
  s102: [T(224.8), T(226.64)] as const,

  // Rule 3: Arrival (226.64 - 238.76s)
  s103: [T(226.64), T(228.0)] as const,
  s104: [T(228.0), T(229.8)] as const,
  s105: [T(229.8), T(231.6)] as const,
  s106: [T(231.6), T(232.92)] as const,
  s107: [T(232.92), T(235.0)] as const,
  s108: [T(235.0), T(236.8)] as const,
  s109: [T(236.8), T(238.76)] as const,

  // Rule 3: Inside, in the dark (238.76 - 252.16s)
  s110: [T(238.76), T(240.0)] as const,
  s111: [T(240.0), T(242.4)] as const,
  s112: [T(242.4), T(244.5)] as const,
  s113: [T(244.5), T(246.4)] as const,
  s114: [T(246.4), T(248.8)] as const,
  s115: [T(248.8), T(250.6)] as const,
  s116: [T(250.6), T(252.16)] as const,

  // Rule 3: The switch (252.16 - 262.24s)
  s117: [T(252.16), T(254.2)] as const,
  s118: [T(254.2), T(255.4)] as const,
  s119: [T(255.4), T(257.36)] as const,
  s120: [T(257.36), T(259.6)] as const,
  s121: [T(259.6), T(262.24)] as const,

  // Rule 3: The flyer wall (262.24 - 299.68s)
  s122: [T(262.24), T(264.2)] as const,
  s123: [T(264.2), T(266.2)] as const,
  s124: [T(266.2), T(268.28)] as const,
  s125: [T(268.28), T(270.6)] as const,
  s126: [T(270.6), T(272.6)] as const,
  s127: [T(272.6), T(274.6)] as const,
  s128: [T(274.6), T(276.6)] as const,
  s129: [T(276.6), T(278.0)] as const,
  s130: [T(278.0), T(281.5)] as const,
  s131: [T(281.5), T(284.0)] as const,
  s132: [T(284.0), T(285.9)] as const,
  s133: [T(285.9), T(288.5)] as const,
  s134: [T(288.5), T(291.0)] as const,
  s135: [T(291.0), T(293.2)] as const,
  s136: [T(293.2), T(296.0)] as const,
  s137: [T(296.0), T(299.68)] as const,

  // Rule 3: The logbook (299.68 - 312.32s)
  s138: [T(299.68), T(302.2)] as const,
  s139: [T(302.2), T(304.28)] as const,
  s140: [T(304.28), T(307.5)] as const,
  s141: [T(307.5), T(309.0)] as const,
  s142: [T(309.0), T(312.32)] as const,

  // Rule 3: Lights at the door (312.32 - 318.84s)
  s143: [T(312.32), T(314.4)] as const,
  s144: [T(314.4), T(316.2)] as const,
  s145: [T(316.2), T(317.6)] as const,
  s146: [T(317.6), T(318.84)] as const,

  // Rule 4: Setup (318.84 - 332.76s)
  s147: [T(318.84), T(320.4)] as const,
  s148: [T(320.4), T(322.6)] as const,
  s149: [T(322.6), T(324.2)] as const,
  s150: [T(324.2), T(326.28)] as const,
  s151: [T(326.28), T(328.0)] as const,
  s152: [T(328.0), T(329.6)] as const,
  s153: [T(329.6), T(331.0)] as const,
  s154: [T(331.0), T(332.76)] as const,

  // Rule 4: The warm lie (332.76 - 366.92s)
  s155: [T(332.76), T(334.8)] as const,
  s156: [T(334.8), T(336.6)] as const,
  s157: [T(336.6), T(339.24)] as const,
  s158: [T(339.24), T(341.0)] as const,
  s159: [T(341.0), T(343.0)] as const,
  s160: [T(343.0), T(345.0)] as const,
  s161: [T(345.0), T(346.92)] as const,
  s162: [T(346.92), T(348.8)] as const,
  s163: [T(348.8), T(350.28)] as const,
  s164: [T(350.28), T(352.0)] as const,
  s165: [T(352.0), T(353.08)] as const,
  s166: [T(353.08), T(355.68)] as const,
  s167: [T(355.68), T(357.5)] as const,
  s168: [T(357.5), T(359.72)] as const,
  s169: [T(359.72), T(361.2)] as const,
  s170: [T(361.2), T(362.76)] as const,
  s171: [T(362.76), T(364.6)] as const,
  s172: [T(364.6), T(366.92)] as const,

  // Rule 4: The turn (366.92 - 377.00s)
  s173: [T(366.92), T(368.0)] as const,
  s174: [T(368.0), T(369.12)] as const,
  s175: [T(369.12), T(372.4)] as const,
  s176: [T(372.4), T(374.0)] as const,
  s177: [T(374.0), T(375.1)] as const,
  s178: [T(375.1), T(377.0)] as const,

  // Rule 4: Doesn't move like a man (377.00 - 388.28s)
  s179: [T(377.0), T(379.5)] as const,
  s180: [T(379.5), T(381.88)] as const,
  s181: [T(381.88), T(383.6)] as const,
  s182: [T(383.6), T(385.5)] as const,
  s183: [T(385.5), T(387.0)] as const,
  s184: [T(387.0), T(388.28)] as const,

  // Rule 4: Searchers get loud (388.28 - 403.08s)
  s185: [T(388.28), T(389.8)] as const,
  s186: [T(389.8), T(391.5)] as const,
  s187: [T(391.5), T(393.2)] as const,
  s188: [T(393.2), T(395.08)] as const,
  s189: [T(395.08), T(397.0)] as const,
  s190: [T(397.0), T(398.8)] as const,
  s191: [T(398.8), T(400.6)] as const,
  s192: [T(400.6), T(403.08)] as const,

  // Rule 4: You had it backwards (403.08 - 418.08s)
  s193: [T(403.08), T(404.5)] as const,
  s194: [T(404.5), T(406.2)] as const,
  s195: [T(406.2), T(407.72)] as const,
  s196: [T(407.72), T(409.8)] as const,
  s197: [T(409.8), T(411.5)] as const,
  s198: [T(411.5), T(414.88)] as const,
  s199: [T(414.88), T(416.5)] as const,
  s200: [T(416.5), T(418.08)] as const,

  // Rule 5 Part A: The door (418.08 - 431.90s)
  s201: [T(418.08), T(420.0)] as const,
  s202: [T(420.0), T(422.2)] as const,
  s203: [T(422.2), T(423.8)] as const,
  s204: [T(423.8), T(425.96)] as const,
  s205: [T(425.96), T(427.6)] as const,
  s206: [T(427.6), T(429.4)] as const,
  s207: [T(429.4), T(431.9)] as const,

  // Rule 5 Part A: Holding the door (431.90 - 446.58s)
  s208: [T(431.9), T(433.5)] as const,
  s209: [T(433.5), T(435.4)] as const,
  s210: [T(435.4), T(437.26)] as const,
  s211: [T(437.26), T(439.2)] as const,
  s212: [T(439.2), T(441.0)] as const,
  s213: [T(441.0), T(443.6)] as const,
  s214: [T(443.6), T(446.58)] as const,

  // Rule 5 Part A: Under-door sequence (446.58 - 466.86s)
  s215: [T(446.58), T(448.6)] as const,
  s216: [T(448.6), T(450.5)] as const,
  s217: [T(450.5), T(453.54)] as const,
  s218: [T(453.54), T(455.5)] as const,
  s219: [T(455.5), T(457.4)] as const,
  s220: [T(457.4), T(459.54)] as const,
  s221: [T(459.54), T(461.2)] as const,
  s222: [T(461.2), T(462.8)] as const,
  s223: [T(462.8), T(464.6)] as const,
  s224: [T(464.6), T(466.86)] as const,

  // Rule 5 Part A: The wall pays off (466.86 - 481.58s)
  s225: [T(466.86), T(468.6)] as const,
  s226: [T(468.6), T(470.4)] as const,
  s227: [T(470.4), T(473.94)] as const,
  s228: [T(473.94), T(476.4)] as const,
  s229: [T(476.4), T(478.6)] as const,
  s230: [T(478.6), T(481.58)] as const,

  // Rule 5 Part A: The turn (481.58 - 487.90s)
  s231: [T(481.58), T(483.4)] as const,
  s232: [T(483.4), T(485.4)] as const,
  s233: [T(485.4), T(487.9)] as const,

  // Rule 5 Part B: The run (487.90 - 509.18s)
  s234: [T(487.9), T(490.1)] as const,
  s235: [T(490.1), T(491.9)] as const,
  s236: [T(491.9), T(493.7)] as const,
  s237: [T(493.7), T(495.5)] as const,
  s238: [T(495.5), T(496.7)] as const,
  s239: [T(496.7), T(499.0)] as const,
  s240: [T(499.0), T(500.8)] as const,
  s241: [T(500.8), T(502.78)] as const,
  s242: [T(502.78), T(504.8)] as const,
  s243: [T(504.8), T(506.5)] as const,
  s244: [T(506.5), T(509.18)] as const,

  // Rule 5 Part B: Silence & headlights (509.18 - 517.58s)
  s245: [T(509.18), T(510.7)] as const,
  s246: [T(510.7), T(511.6)] as const,
  s247: [T(511.6), T(513.4)] as const,
  s248: [T(513.4), T(514.8)] as const,
  s249: [T(514.8), T(517.58)] as const,

  // Rule 5 Part B: The question (517.58 - 532.38s)
  s250: [T(517.58), T(520.2)] as const,
  s251: [T(520.2), T(521.8)] as const,
  s252: [T(521.8), T(523.42)] as const,
  s253: [T(523.42), T(524.86)] as const,
  s254: [T(524.86), T(526.7)] as const,
  s255: [T(526.7), T(527.9)] as const,
  s256: [T(527.9), T(529.98)] as const,
  s257: [T(529.98), T(531.2)] as const,
  s258: [T(531.2), T(532.38)] as const,

  // Rule 5 Part B: The radio (532.38 - 539.70s)
  s259: [T(532.38), T(534.1)] as const,
  s260: [T(534.1), T(535.6)] as const,
  s261: [T(535.6), T(537.0)] as const,
  s262: [T(537.0), T(538.4)] as const,
  s263: [T(538.4), T(539.7)] as const,

  // Rule 5 Part B: Loop closes (539.70 - 552.66s)
  s264: [T(539.7), T(541.6)] as const,
  s265: [T(541.6), T(543.5)] as const,
  s266: [T(543.5), T(545.34)] as const,
  s267: [T(545.34), T(546.9)] as const,
  s268: [T(546.9), T(548.9)] as const,
  s269: [T(548.9), T(550.8)] as const,
  s270: [T(550.8), T(552.66)] as const,

  // Rule 5 Part B: Last line & end card (552.66 - 561.84s)
  s271: [T(552.66), T(555.0)] as const,
  s272: [T(555.0), T(556.5)] as const,
  s273: [T(556.5), T(558.2)] as const,
  s274: [T(558.2), T(559.34)] as const,
  s275: [T(559.34), T(559.84)] as const,
  s276_endCard: [T(559.84), T(561.84)] as const,
};

const words = (startSec: number, stepSec: number, list: string[]): Word[] =>
  list.map((w, i) => ({ w, at: T(startSec + i * stepSec) }));

// TextCard lines in global story frames (including FICTION_OFFSET)
export const CARDS = [
  {
    from: 0,
    to: FICTION_OFFSET,
    words: [{ w: "FICTION", at: T(0.05) }],
  },
  {
    from: FICTION_OFFSET + S.s08[0],
    to: FICTION_OFFSET + S.s08[1],
    words: words(1.0 + 13.05, 0.25, ["DON'T", "ANSWER."]),
  },
  {
    from: FICTION_OFFSET + S.s267[0],
    to: FICTION_OFFSET + S.s267[1],
    words: words(1.0 + 545.38, 0.25, ["DON'T", "ANSWER."]),
  },
];
