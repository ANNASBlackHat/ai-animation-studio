import React from "react";
import { interpolate } from "remotion";
import { BOSS_STYLE, STAFF_STYLE } from "./cast";
import { Guy } from "./guy";
import { Cam, clamp, ease, MangaSpeedlines, mono, O, OtsShoulder, pop, sans, sign, Stage, staggerPop, TextCard } from "./kit";
import { FeedbackTablet, RankingBoard, RedStamp, TickerCounter, TornPaperDivider } from "./props";
import { DataLabSet, FlatLayDesk, OfficeDesk, TechOfficeSet } from "./sets";
import { CARD_A_WORDS, isSpeaking, SC } from "./timing";

type SProps = { f: number };

/** Beat 1: Google pernah mau buktiin manajer itu nggak penting */
export const HookOffice: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.hookOffice;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  const camX = interpolate(t, [0, dur], [-80, 140], clamp);
  const fadeBoss = interpolate(t, [12, 48], [1, 0.35], clamp);
  return (
    <Cam t={t} dur={dur} from={[920, 550, 1.0]} to={[980, 550, 1.12]} f={f}>
      <Stage>
        <TechOfficeSet camX={camX} wallSign="MANAJER = PENTING?">
          <g opacity={fadeBoss}>
            <Guy f={f} x={1150} y={760} s={1.08} {...BOSS_STYLE} seated mouth="smile" id="b1" />
          </g>
          <OfficeDesk x={720} y={590} w={780} />
          <Guy f={f} x={470} y={845} s={1.1} {...STAFF_STYLE} armR={85} mouth="o" brows="up" id="s1" />
          <RedStamp x={1150} y={440} text="NGGAK PENTING?" rot={-6} scale={0.78} width={380} />
        </TechOfficeSet>
      </Stage>
    </Cam>
  );
};

/** Beat 2 & 3: Tapi datanya malah bilang sebaliknya (Flat-Lay Chart + WAJIB ADA stamp) */
export const DataReverse: React.FC<SProps> = ({ f }) => {
  const [a1, b1] = SC.dataChart;
  const [a2, b2] = SC.dataStamp;
  if (f < a1 || f >= b2) return null;
  const inStamp = f >= a2;
  const t = inStamp ? f - a2 : f - a1;
  const dur = inStamp ? b2 - a2 : b1 - a1;
  const st = pop(f - a2, 4, 8);
  const shake = inStamp && t >= 4 && t < 12 ? 8 : 0;
  return (
    <Cam t={t} dur={dur} from={[960, 540, inStamp ? 1.1 : 1.0]} to={[960, 540, inStamp ? 1.18 : 1.1]} drift={0} shake={shake} f={f}>
      <Stage>
        <FlatLayDesk>
          <rect x={480} y={220} width={960} height={640} rx={16} fill="#fbfbf7" stroke={O} strokeWidth={5} />
          <text x={960} y={300} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={40} fill="#1e293b">
            HASIL RISET DATA GOOGLE
          </text>
          <TickerCounter f={f - a1} startF={2} dur={30} from={0} to={10000} suffix=" DATA" x={960} y={405} size={46} color="#0284c7" />
          {/* Rising bar chart */}
          {[0, 1, 2, 3, 4].map((i) => {
            const k = staggerPop(f - a1, 4, 4, i);
            const h = (80 + i * 48) * k;
            return <rect key={i} x={640 + i * 135} y={760 - h} width={90} height={h} rx={8} fill="#16a34a" stroke={O} strokeWidth={3.5} />;
          })}
          {inStamp && (
            <g opacity={st}>
              <RedStamp x={1080} y={540} text="WAJIB ADA!" rot={-8} scale={0.6 + 0.5 * st} color="#16a34a" width={360} />
            </g>
          )}
        </FlatLayDesk>
      </Stage>
    </Cam>
  );
};

/** Beat 4: Black Kinetic-Type Card A ("Kok bisa?") */
export const CardA: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.cardA;
  if (f < a || f >= b) return null;
  return <TextCard f={f} lines={[{ words: CARD_A_WORDS, from: a, to: b, underlineLast: true }]} />;
};

/** Beat 5: D1 - OTS Desk Shot ("Bos nggak jago teknis. Ngapain ada?") */
export const GagOts: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.gagOts;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  const talkS = isSpeaking(f, "staff");
  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.05]} to={[1000, 530, 1.18]} f={f}>
      <Stage>
        <TechOfficeSet>
          <Guy f={f} x={1150} y={760} s={1.08} {...BOSS_STYLE} seated mouth="smile" brows="flat" id="b5" />
          <OfficeDesk x={780} y={590} w={820} />
          <OtsShoulder x={-30} y={talkS ? -4 : 0} />
        </TechOfficeSet>
      </Stage>
    </Cam>
  );
};

/** Beat 6: D2 - Step-in Bos ("Tenang. Aku kan yang paling senior.") */
export const GagBoss: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.gagBoss;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  const talkB = isSpeaking(f, "boss");
  return (
    <Cam t={t} dur={dur} from={[1080, 520, 1.28]} to={[1060, 510, 1.36]} f={f}>
      <Stage>
        <TechOfficeSet>
          <Guy f={f} x={1120} y={770} s={1.15} {...BOSS_STYLE} seated talk={talkB} mouth="grin" brows="up" armL={45} id="b6" />
          <OfficeDesk x={720} y={590} w={880} />
          <rect x={850} y={525} width={220} height={54} rx={8} fill="#1e293b" stroke={O} strokeWidth={3.5} />
          <text x={960} y={560} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={22} fill="#fde047">
            PALING SENIOR
          </text>
        </TechOfficeSet>
      </Stage>
    </Cam>
  );
};

/** Beat 7: Staff squinting suspiciously */
export const GagStaffWait: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.gagStaffWait;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  return (
    <Cam t={t} dur={dur} from={[580, 530, 1.22]} to={[560, 520, 1.32]} f={f}>
      <Stage>
        <TechOfficeSet>
          <OfficeDesk x={720} y={590} w={880} />
          <Guy f={f} x={520} y={845} s={1.15} {...STAFF_STYLE} mouth="flat" brows="down" armR={65} id="s7" />
        </TechOfficeSet>
      </Stage>
    </Cam>
  );
};

/** Beat 8a: B&W Manga Impact Frame ("SENIOR?!") */
export const MangaSenior: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.mangaSenior;
  if (f < a || f >= b) return null;
  return <MangaSpeedlines f={f} label="SENIOR?!" />;
};

/** Beat 8b: Tight shocked Staff reaction */
export const GagShock: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.gagShock;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  const talkS = isSpeaking(f, "staff");
  return (
    <Cam t={t} dur={dur} from={[520, 480, 1.32]} to={[520, 470, 1.44]} shake={6} f={f}>
      <Stage>
        <TechOfficeSet>
          <OfficeDesk x={740} y={590} w={860} />
          <Guy f={f} x={520} y={845} s={1.18} {...STAFF_STYLE} talk={talkS} eyes="wide" mouth="o" brows="up" armL={120} armR={125} id="s8" />
          <text x={665} y={430} fontFamily={sans} fontWeight={800} fontSize={78} fill="#dc2626" stroke={O} strokeWidth={3}>
            ?!
          </text>
        </TechOfficeSet>
      </Stage>
    </Cam>
  );
};

/** Beat 9: DataLab Stage ("Tim riset Google bedah ribuan data performa") */
export const DataLab: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.dataLab;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  const camX = interpolate(t, [0, dur], [100, -120], clamp);
  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.0]} to={[960, 540, 1.12]} f={f}>
      <Stage>
        <DataLabSet camX={camX}>
          <OfficeDesk x={460} y={600} w={1000} color="#64748b" />
          <Guy f={f} x={380} y={845} s={1.08} {...STAFF_STYLE} armR={85} mouth="o" brows="up" id="s9" />
          {/* Stack of review folders */}
          {[0, 1, 2, 3].map((i) => {
            const k = staggerPop(t, 4, 5, i);
            return (
              <g key={i} opacity={k} transform={`translate(${760 + i * 140} ${545 - k * 25})`}>
                <rect x={-55} y={-70} width={110} height={140} rx={8} fill="#fef08a" stroke={O} strokeWidth={3.5} />
                <text x={0} y={10} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={22} fill={O}>
                  DATA
                </text>
              </g>
            );
          })}
          <rect x={760} y={240} width={440} height={90} rx={12} fill="#18181b" stroke={O} strokeWidth={4} />
          <TickerCounter f={t} startF={2} dur={dur - 12} from={1000} to={10000} suffix=" REVIEW" x={980} y={302} size={40} color="#38bdf8" />
        </DataLabSet>
      </Stage>
    </Cam>
  );
};

/** Beat 10: D4 - "Terus, skill teknis ranking berapa?" */
export const AskRank: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.askRank;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  const talkS = isSpeaking(f, "staff");
  return (
    <Cam t={t} dur={dur} from={[920, 540, 1.04]} to={[960, 520, 1.18]} f={f}>
      <Stage>
        <TechOfficeSet wallSign="RANKING TEKNIS: #?">
          <OfficeDesk x={680} y={600} w={760} />
          <Guy f={f} x={520} y={845} s={1.1} {...STAFF_STYLE} talk={talkS} mouth="open" brows="up" armR={95} look={1} id="s10" />
        </TechOfficeSet>
      </Stage>
    </Cam>
  );
};

/** Beat 11, 12, 13: Project Oxygen 1..8 Ranking Board -> #8 Buncit! */
export const RankReveal: React.FC<SProps> = ({ f }) => {
  const [a1, b1] = SC.rankBoard;
  const [a2, b2] = SC.rankEight;
  const [a3, b3] = SC.rankBuncit;
  if (f < a1 || f >= b3) return null;
  const inEight = f >= a2;
  const inBuncit = f >= a3;
  const localT = inBuncit ? f - a3 : inEight ? f - a2 : f - a1;
  const localDur = inBuncit ? b3 - a3 : inEight ? b2 - a2 : b1 - a1;
  const cy = inBuncit ? 720 : inEight ? 680 : 540;
  const zFrom = inBuncit ? 1.28 : inEight ? 1.12 : 1.0;
  const zTo = inBuncit ? 1.38 : inEight ? 1.28 : 1.12;
  const st = pop(f - a3, 3, 7);
  return (
    <Cam t={localT} dur={localDur} from={[960, cy, zFrom]} to={[960, cy, zTo]} drift={0} f={f}>
      <Stage>
        <DataLabSet>
          <RankingBoard x={960} y={540} s={1.08} f={f} popStart={a1 + 2} highlightBottom={inEight} />
          {inBuncit && (
            <g opacity={st}>
              <RedStamp x={1220} y={735} text="PALING BUNCIT" rot={-7} scale={0.55 + 0.45 * st} width={360} />
            </g>
          )}
        </DataLabSet>
      </Stage>
    </Cam>
  );
};

/** Beat 14: Torn-Paper Split-Screen ("Hah? Ranking delapan?!") */
export const SplitShock: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.splitShock;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  const talkB = isSpeaking(f, "boss");
  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.0]} to={[960, 540, 1.12]} shake={5} f={f}>
      <Stage>
        <defs>
          <clipPath id="leftSplit14">
            <rect x={0} y={0} width={960} height={1080} />
          </clipPath>
          <clipPath id="rightSplit14">
            <rect x={960} y={0} width={960} height={1080} />
          </clipPath>
        </defs>
        <g clipPath="url(#leftSplit14)">
          <TechOfficeSet camX={480} wallSign="BOS">
            <Guy f={f} x={960} y={845} s={1.18} {...BOSS_STYLE} talk={talkB} eyes="wide" mouth="o" brows="up" armL={135} armR={135} id="b14" />
            <text x={1110} y={400} fontFamily={sans} fontWeight={800} fontSize={72} fill="#dc2626">
              HAH?!
            </text>
          </TechOfficeSet>
        </g>
        <g clipPath="url(#rightSplit14)">
          <DataLabSet camX={-480}>
            <RankingBoard x={960} y={540} s={0.95} highlightBottom />
          </DataLabSet>
        </g>
        <TornPaperDivider x={960} />
      </Stage>
    </Cam>
  );
};

/** Beat 15: N7 - #1 Good Coach */
export const RankTop: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.rankTop;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  return (
    <Cam t={t} dur={dur} from={[960, 420, 1.18]} to={[960, 390, 1.32]} drift={0} f={f}>
      <Stage>
        <DataLabSet>
          <RankingBoard x={960} y={540} s={1.1} highlightTop />
        </DataLabSet>
      </Stage>
    </Cam>
  );
};

/** Beat 16: N8 - Bos mendengarkan Staf */
export const GoodCoach: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.goodCoach;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  const camX = interpolate(t, [0, dur], [-80, 100], clamp);
  return (
    <Cam t={t} dur={dur} from={[940, 540, 1.0]} to={[980, 540, 1.12]} f={f}>
      <Stage>
        <TechOfficeSet camX={camX} wallSign="GOOD COACH">
          <OfficeDesk x={600} y={610} w={720} />
          <Guy f={f} x={500} y={845} s={1.08} {...STAFF_STYLE} mouth="smile" armR={75} id="s16" />
          <Guy f={f} x={1420} y={845} s={1.08} {...BOSS_STYLE} flip mouth="smile" brows="up" armR={55} id="b16" />
        </TechOfficeSet>
      </Stage>
    </Cam>
  );
};

/** Beat 17: N9 - Bukan bos nilai diri sendiri (Flat-Lay X) */
export const SelfGradeX: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.selfGradeX;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  const st = pop(t, 18, 8);
  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.0]} to={[960, 540, 1.12]} drift={0} f={f}>
      <Stage>
        <FlatLayDesk>
          <g transform="translate(960 540) rotate(-2)">
            <rect x={-260} y={-320} width={520} height={640} rx={12} fill="#fbfbf7" stroke={O} strokeWidth={5} />
            <text x={0} y={-230} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={36} fill="#1e293b">
              NILAI DIRI SENDIRI
            </text>
            <text x={0} y={-70} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={110} fill="#16a34a">
              100
            </text>
            <text x={0} y={30} textAnchor="middle" fontFamily={sans} fontWeight={700} fontSize={28} fill="#64748b">
              "SAYA SEMPURNA"
            </text>
            <g opacity={st}>
              <RedStamp x={0} y={160} text="BUKAN INI!" rot={-8} scale={0.55 + 0.45 * st} width={340} />
            </g>
          </g>
        </FlatLayDesk>
      </Stage>
    </Cam>
  );
};
