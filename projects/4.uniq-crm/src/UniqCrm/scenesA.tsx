import React from "react";
import { interpolate } from "remotion";
import { BOSS_STYLE, CUSTOMER_STYLE } from "./cast";
import { Guy } from "./guy";
import { Cam, clamp, ease, easeIO, hand, MangaSpeedlines, mono, O, OtsShoulder, ParallaxLayer, pop, sans, sign, Stage, staggerPop, TextCard } from "./kit";
import {
  CoffeeCupBank,
  GoldCoin,
  MemberCard,
  MoneyBag,
  PhoneWallet,
  RedStamp,
  SplitFlapBoard,
  TickerCounter,
  TornPaperDivider,
} from "./props";
import { CafeCounter, FlatLayDesk, GreenCafeSet, VaultSet } from "./sets";
import { CARD_A_WORDS, isSpeaking, SC } from "./timing";

type SProps = { f: number };

/** Beat 1: Starbucks pegang duit kamu (2.5D Parallax Wide Green Cafe) */
export const CupCollect: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.cupCollect;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  const camX = interpolate(t, [0, dur], [-80, 140], clamp);
  return (
    <Cam t={t} dur={dur} from={[920, 560, 1.0]} to={[980, 560, 1.1]} f={f}>
      <Stage>
        <GreenCafeSet camX={camX}>
          <CafeCounter x={620} y={590} w={760} />
          <Guy f={f} x={430} y={845} s={1.08} {...CUSTOMER_STYLE} armR={75} mouth="o" brows="up" id="c1" />
          <CoffeeCupBank x={1060} y={590} s={0.94} saldoText="Rp 100rb+" f={f} />
          {[0, 1, 2, 3, 4].map((i) => {
            const k = ease((t - i * 4) % 24, 0, 18);
            const cx = 530 + k * 460;
            const cy = 620 - Math.sin(k * Math.PI) * 240 - (1 - k) * 30;
            return <GoldCoin key={i} x={cx} y={cy} r={20} />;
          })}
        </GreenCafeSet>
      </Stage>
    </Cam>
  );
};

/** Beat 2: Triliunan rupiah (Closeup Cup Ticker) */
export const CupTicker: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.cupTicker;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.1]} to={[960, 530, 1.24]} snap={{ at: dur - 7, dur: 7, zoom: 1.38 }} f={f}>
      <Stage>
        <GreenCafeSet>
          <CafeCounter x={520} y={640} w={880} />
          <CoffeeCupBank
            x={960}
            y={635}
            s={1.34}
            f={f}
            saldoNode={<TickerCounter f={t} startF={2} dur={dur - 8} from={0} to={26} prefix="Rp " suffix=" T" x={0} y={-114} size={28} color="#15803d" />}
          />
          {[-140, -60, 70, 150].map((dx, i) => {
            const k = staggerPop(t, 4, 5, i);
            return <GoldCoin key={i} x={960 + dx} y={615 - k * 15} r={24} />;
          })}
        </GreenCafeSet>
      </Stage>
    </Cam>
  );
};

/** Beat 3: Tanpa bayar bunga (0% BUNGA Stamp) */
export const ZeroStamp: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.zeroStamp;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  const st = pop(t, 6, 8);
  const shake = t >= 8 && t < 16 ? 10 : 0;
  return (
    <Cam t={t} dur={dur} from={[960, 520, 1.25]} to={[960, 520, 1.32]} shake={shake} f={f}>
      <Stage>
        <GreenCafeSet>
          <CafeCounter x={520} y={620} w={880} />
          <CoffeeCupBank x={960} y={615} s={1.5} saldoText="Rp 26 T" f={f} />
          <g opacity={st}>
            <RedStamp x={960} y={420} text="0% BUNGA" rot={-7} scale={0.6 + 0.55 * st} width={360} />
          </g>
        </GreenCafeSet>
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

/** Beat 5: D1 - OTS Counter Shot ("Duit aku kok masih di kamu?") */
export const GagOts: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.gagOts;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  const talkC = isSpeaking(f, "customer");
  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.05]} to={[1000, 530, 1.18]} f={f}>
      <Stage>
        <GreenCafeSet>
          <Guy f={f} x={1150} y={760} s={1.08} {...BOSS_STYLE} seated mouth="smile" brows="flat" armR={-20} id="b5" />
          <CafeCounter x={780} y={590} w={820} />
          <PhoneWallet x={960} y={495} s={0.45} title="DOMPET" amount="Rp 100rb" badge="AKTIF" />
          {/* Foreground OTS silhouette of Customer */}
          <OtsShoulder x={-30} y={talkC ? -4 : 0} />
        </GreenCafeSet>
      </Stage>
    </Cam>
  );
};

/** Beat 6a: D2 - Step-in Bos ("Tenang. Kamu cuma minjemin.") */
export const GagBoss: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.gagBoss;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  const talkB = isSpeaking(f, "boss");
  const slideX = interpolate(t, [10, 28], [1220, 960], clamp);
  return (
    <Cam t={t} dur={dur} from={[1080, 520, 1.28]} to={[1060, 510, 1.36]} f={f}>
      <Stage>
        <GreenCafeSet>
          <Guy f={f} x={1120} y={770} s={1.15} {...BOSS_STYLE} seated talk={talkB} mouth="grin" brows="up" armL={45} id="b6" />
          <CafeCounter x={720} y={590} w={880} />
          <MemberCard x={slideX} y={548} s={0.55} rot={-3} amount="Rp 100.000" />
        </GreenCafeSet>
      </Stage>
    </Cam>
  );
};

/** Beat 6b: Customer squinting suspiciously */
export const GagCustomerWait: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.gagCustomerWait;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  return (
    <Cam t={t} dur={dur} from={[580, 530, 1.22]} to={[560, 520, 1.32]} f={f}>
      <Stage>
        <GreenCafeSet>
          <CafeCounter x={720} y={590} w={880} />
          <Guy f={f} x={520} y={845} s={1.15} {...CUSTOMER_STYLE} mouth="flat" brows="down" armR={65} id="c6b" />
          <MemberCard x={810} y={550} s={0.5} rot={2} amount="Rp 100.000" />
        </GreenCafeSet>
      </Stage>
    </Cam>
  );
};

/** Beat 7a: B&W Manga Impact Frame ("MINJEMIN?!") */
export const MangaMinjemin: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.mangaMinjemin;
  if (f < a || f >= b) return null;
  return <MangaSpeedlines f={f} label="MINJEMIN?!" />;
};

/** Beat 7b: Tight shocked Customer reaction */
export const GagShock: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.gagShock;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  const talkC = isSpeaking(f, "customer");
  return (
    <Cam t={t} dur={dur} from={[520, 480, 1.35]} to={[520, 470, 1.48]} shake={6} f={f}>
      <Stage>
        <GreenCafeSet>
          <CafeCounter x={740} y={590} w={860} />
          <Guy f={f} x={520} y={845} s={1.18} {...CUSTOMER_STYLE} talk={talkC} eyes="wide" mouth="o" brows="up" armL={120} armR={125} id="c7b" />
          <text x={665} y={430} fontFamily={sans} fontWeight={800} fontSize={78} fill="#dc2626" stroke={O} strokeWidth={3}>
            ?!
          </text>
        </GreenCafeSet>
      </Stage>
    </Cam>
  );
};

/** Beat 8: Top-Down Flat-Lay Desk (Tiap top-up...) */
export const FlatTopup: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.flatTopup;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  const coinK = ease(t, 4, 16);
  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.0]} to={[960, 540, 1.08]} drift={0} f={f}>
      <Stage>
        <FlatLayDesk>
          <PhoneWallet x={960} y={540} s={1.45} title="STARBUCKS APP" amount="Rp 100.000" badge="TOP UP" />
          {[0, 1, 2].map((i) => (
            <GoldCoin key={i} x={520 + coinK * 320 + i * 24} y={540 + (i - 1) * 55} r={34} />
          ))}
        </FlatLayDesk>
      </Stage>
    </Cam>
  );
};

/** Beat 9: Top-Down Flat-Lay Desk (...kamu ngasih pinjaman gratis) */
export const FlatLoan: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.flatLoan;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  const st = pop(t, 8, 8);
  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.08]} to={[960, 540, 1.16]} drift={0} f={f}>
      <Stage>
        <FlatLayDesk>
          <PhoneWallet x={720} y={540} s={1.28} rot={-4} title="STARBUCKS APP" amount="Rp 100.000" badge="TERIMA" />
          {/* Mini loan contract */}
          <g transform="translate(1240 540) rotate(3)">
            <rect x={-210} y={-260} width={420} height={520} rx={8} fill="#fbfbf7" stroke={O} strokeWidth={4.5} />
            <text x={0} y={-190} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={36} fill={O}>
              BUKTI TOP-UP
            </text>
            <line x1={-150} y1={-140} x2={150} y2={-140} stroke="#cbd5e1" strokeWidth={5} />
            <line x1={-150} y1={-90} x2={120} y2={-90} stroke="#cbd5e1" strokeWidth={5} />
            <line x1={-150} y1={-40} x2={140} y2={-40} stroke="#cbd5e1" strokeWidth={5} />
            <g opacity={st}>
              <RedStamp x={0} y={80} text="PINJAMAN GRATIS" rot={-9} scale={0.55 + 0.45 * st} width={360} />
            </g>
          </g>
        </FlatLayDesk>
      </Stage>
    </Cam>
  );
};

/** Beat 10: D4 - "Segede apa sih?" */
export const AskHowBig: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.askHowBig;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  const talkC = isSpeaking(f, "customer");
  return (
    <Cam t={t} dur={dur} from={[920, 540, 1.04]} to={[960, 510, 1.18]} f={f}>
      <Stage>
        <GreenCafeSet menuText="TOTAL DANA:  ???">
          <CafeCounter x={680} y={600} w={760} />
          <Guy f={f} x={520} y={845} s={1.1} {...CUSTOMER_STYLE} talk={talkC} mouth="open" brows="up" armR={95} look={1} id="c10" />
        </GreenCafeSet>
      </Stage>
    </Cam>
  );
};

/** Beat 11: N5 - Vault Stage ($1.6 Miliar Dolar) */
export const VaultStage: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.vaultStage;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  return (
    <Cam t={t} dur={dur} from={[1060, 560, 1.24]} to={[960, 540, 1.0]} f={f}>
      <Stage>
        <VaultSet>
          {/* Stack of $ money bags */}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const k = staggerPop(t, 2, 4, i);
            const row = Math.floor(i / 3);
            const col = i % 3;
            return (
              <g key={i} opacity={k} transform={`translate(0 ${(1 - k) * -40})`}>
                <MoneyBag x={860 + col * 145} y={815 - row * 125} s={1.15} label="$" />
              </g>
            );
          })}
          <rect x={760} y={240} width={520} height={120} rx={16} fill="#18181b" stroke={O} strokeWidth={4.5} />
          <text x={1020} y={322} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={56} fill="#fde047">
            $1.6 MILIAR
          </text>
        </VaultSet>
      </Stage>
    </Cam>
  );
};

/** Beat 12a & 12b: Torn-Paper Split-Screen (Customer Shock vs $1.6B Vault) */
export const SplitShock: React.FC<SProps> = ({ f }) => {
  const [a1, b1] = SC.splitShock;
  const [a2, b2] = SC.splitZoom;
  if (f < a1 || f >= b2) return null;
  const inSecond = f >= a2;
  const t = f - a1;
  const talkC = isSpeaking(f, "customer");
  const zFrom = inSecond ? 1.12 : 1.0;
  const zTo = inSecond ? 1.24 : 1.12;
  return (
    <Cam t={inSecond ? f - a2 : t} dur={inSecond ? b2 - a2 : b1 - a1} from={[960, 540, zFrom]} to={[960, 540, zTo]} shake={inSecond ? 5 : 0} f={f}>
      <Stage>
        {/* Left half: Customer shocked */}
        <defs>
          <clipPath id="leftSplit12">
            <rect x={0} y={0} width={960} height={1080} />
          </clipPath>
          <clipPath id="rightSplit12">
            <rect x={960} y={0} width={960} height={1080} />
          </clipPath>
        </defs>
        <g clipPath="url(#leftSplit12)">
          <GreenCafeSet>
            <Guy f={f} x={480} y={845} s={1.2} {...CUSTOMER_STYLE} talk={talkC} eyes="wide" mouth="o" brows="up" armL={135} armR={135} id="c12" />
            <text x={630} y={390} fontFamily={sans} fontWeight={800} fontSize={72} fill="#dc2626">
              HAH?!
            </text>
          </GreenCafeSet>
        </g>
        <g clipPath="url(#rightSplit12)">
          <VaultSet>
            <MoneyBag x={1350} y={810} s={1.35} label="$" />
            <MoneyBag x={1520} y={810} s={1.35} label="$" />
            <MoneyBag x={1435} y={670} s={1.35} label="$" />
            <rect x={1180} y={280} width={500} height={110} rx={14} fill="#18181b" stroke={O} strokeWidth={4} />
            <text x={1430} y={355} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={50} fill="#fde047">
              $1.600.000.000
            </text>
          </VaultSet>
        </g>
        <TornPaperDivider x={960} />
      </Stage>
    </Cam>
  );
};

/** Beat 13 & 14: Split-Flap Data Board ("RP 26 TRILIUN" / "0% BUNGA") */
export const BoardStats: React.FC<SProps> = ({ f }) => {
  const [a1, b1] = SC.boardTriliun;
  const [a2, b2] = SC.boardZero;
  if (f < a1 || f >= b2) return null;
  const inZero = f >= a2;
  const t = inZero ? f - a2 : f - a1;
  const dur = inZero ? b2 - a2 : b1 - a1;
  const step = Math.floor((f - a1) / 4);
  const topLabel = step < 3 ? "RP 14 TRILIUN" : step < 6 ? "RP 21 TRILIUN" : "RP 26 TRILIUN";
  const bottomLabel = inZero ? "0% BUNGA" : "BUNGA: ---";
  return (
    <Cam t={t} dur={dur} from={[960, 540, inZero ? 1.18 : 1.0]} to={[960, inZero ? 580 : 540, inZero ? 1.35 : 1.14]} drift={0} f={f}>
      <Stage>
        <GreenCafeSet menuText="DATA RESMI">
          <rect x={0} y={350} width={1920} height={500} fill="#e7e3d8" opacity={0.92} />
          <SplitFlapBoard x={960} y={560} topText={topLabel} bottomText={bottomLabel} bottomRed={inZero} />
        </GreenCafeSet>
      </Stage>
    </Cam>
  );
};

/** Beat 15: N7 - Forgotten dusty cards (2.5D Parallax) */
export const UnusedCards: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.unusedCards;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  const camX = interpolate(t, [0, dur], [120, -140], clamp);
  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.0]} to={[960, 540, 1.08]} f={f}>
      <Stage>
        <GreenCafeSet camX={camX} menuText="SALDO NGANGGUR">
          <CafeCounter x={360} y={620} w={1200} />
          <MemberCard x={560} y={540} rot={-12} s={1.05} amount="Rp 25.000" dusty />
          <MemberCard x={960} y={525} rot={5} s={1.08} amount="Rp 12.000" dusty />
          <MemberCard x={1360} y={545} rot={-6} s={1.05} amount="Rp 40.000" dusty />
        </GreenCafeSet>
      </Stage>
    </Cam>
  );
};

/** Beat 16: N8 - Hangus, lalu dicatat jadi untung (Flat-Lay) */
export const BurnProfit: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.burnProfit;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  const st = pop(t, 16, 8);
  const fadeCard = interpolate(t, [4, 20], [1, 0.35], clamp);
  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.0]} to={[960, 540, 1.12]} drift={0} f={f}>
      <Stage>
        <FlatLayDesk>
          <g opacity={fadeCard}>
            <MemberCard x={640} y={540} rot={-8} s={1.35} amount="HANGUS!" dusty />
          </g>
          {/* Ledger */}
          <g transform="translate(1260 540) rotate(2)">
            <rect x={-230} y={-280} width={460} height={560} rx={10} fill="#fbfbf7" stroke={O} strokeWidth={4.5} />
            <text x={0} y={-210} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={38} fill="#15803d">
              LABA BERSIH
            </text>
            <line x1={-170} y1={-165} x2={170} y2={-165} stroke={O} strokeWidth={3} />
            <text x={0} y={-80} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={32} fill="#18181b">
              + Rp 2.5 TRILIUN
            </text>
            <g opacity={st}>
              <RedStamp x={0} y={70} text="UNTUNG" rot={-8} scale={0.55 + 0.45 * st} color="#16a34a" width={300} />
            </g>
          </g>
        </FlatLayDesk>
      </Stage>
    </Cam>
  );
};

/** Beat 17: N9 - Jadi kopinya cuma umpan (Fishing hook + steaming coffee cup) */
export const CoffeeBait: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.coffeeBait;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  const dropY = interpolate(t, [0, 22], [-180, 0], clamp);
  return (
    <Cam t={t} dur={dur} from={[960, 520, 1.0]} to={[960, 540, 1.16]} f={f}>
      <Stage>
        <GreenCafeSet menuText="KOPI = UMPAN">
          <Guy f={f} x={540} y={845} s={1.12} {...CUSTOMER_STYLE} mouth="o" brows="up" armR={100} look={1} id="c17" />
          <g transform={`translate(0 ${dropY})`}>
            <line x1={1180} y1={-200} x2={1180} y2={265} stroke={O} strokeWidth={5} />
            <path d="M 1180 265 C 1180 305, 1140 305, 1145 275" fill="none" stroke={O} strokeWidth={5} strokeLinecap="round" />
            <CoffeeCupBank x={1180} y={605} s={0.95} saldoText="GRATIS?" f={f} />
          </g>
        </GreenCafeSet>
      </Stage>
    </Cam>
  );
};
