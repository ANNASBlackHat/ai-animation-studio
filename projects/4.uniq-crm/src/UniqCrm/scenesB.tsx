import React from "react";
import { interpolate } from "remotion";
import { BOSS_STYLE, CUSTOMER_STYLE, LOCAL_BOSS_STYLE } from "./cast";
import { Guy } from "./guy";
import { Cam, clamp, ease, hand, mono, O, pop, sans, sign, Stage, staggerPop, TextCard } from "./kit";
import { CoffeeCupBank, GoldCoin, PhoneWallet, RedStamp, TornPaperDivider, UniqPosTerminal } from "./props";
import { CafeCounter, FlatLayDesk, GreenCafeSet, LocalCafeSet, StreetSet } from "./sets";
import { CARD_B_LINE1, CARD_B_LINE2, isSpeaking, SC } from "./timing";

type SProps = { f: number };

/** Beat 18a & 18b: Cup transforms into Phone ("bank kecil di aplikasi") */
export const PhoneBank: React.FC<SProps> = ({ f }) => {
  const [a1, b1] = SC.cupTransform;
  const [a2, b2] = SC.phoneBank;
  if (f < a1 || f >= b2) return null;
  const inVault = f >= a2;
  const t = f - a1;
  const dur = b2 - a1;
  const morph = ease(f - a1, 4, 18);
  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.05]} to={[960, 520, inVault ? 1.32 : 1.18]} f={f}>
      <Stage>
        <GreenCafeSet menuText="BANK MINI">
          <CafeCounter x={520} y={620} w={880} />
          <g opacity={1 - morph}>
            <CoffeeCupBank x={960} y={615} s={1.15} saldoText="APP" f={f} />
          </g>
          <g opacity={morph} transform={`scale(${0.8 + 0.2 * morph})`} style={{ transformOrigin: "960px 520px" }}>
            <PhoneWallet x={960} y={490} s={1.15} title="APLIKASI" badgeColor="#15803d" vaultMode={inVault} />
          </g>
          {inVault &&
            [-150, 150].map((dx, i) => (
              <GoldCoin key={i} x={960 + dx} y={480 - pop(f - a2, 4 + i * 4, 8) * 30} r={26} />
            ))}
        </GreenCafeSet>
      </Stage>
    </Cam>
  );
};

/** Beat 19a & 19b: Self-Talk on Street ("Top-up seratus ribu... eh, balik lagi deh") */
export const StreetTurn: React.FC<SProps> = ({ f }) => {
  const [a1, b1] = SC.streetWalk;
  const [a2, b2] = SC.streetTurn;
  if (f < a1 || f >= b2) return null;
  const turning = f >= a2;
  const t = f - a1;
  const dur = b2 - a1;
  const talkC = isSpeaking(f, "customer");
  const walkX = turning ? interpolate(f - a2, [0, b2 - a2], [1140, 620], clamp) : interpolate(f - a1, [0, b1 - a1], [700, 1140], clamp);
  const camX = interpolate(walkX, [620, 1140], [-120, 140], clamp);
  return (
    <Cam t={t} dur={dur} from={[960, 560, 1.0]} to={[940, 550, 1.12]} f={f}>
      <Stage>
        <StreetSet camX={camX}>
          <Guy
            f={f}
            x={walkX}
            y={845}
            s={1.12}
            flip={turning}
            {...CUSTOMER_STYLE}
            talk={talkC}
            walk={f}
            armR={85}
            mouth={turning ? "smile" : "flat"}
            brows="up"
            id="c19"
            handR={<PhoneWallet x={0} y={0} s={0.28} title="SALDO" amount="80rb" badge="PAKAI" />}
          />
        </StreetSet>
      </Stage>
    </Cam>
  );
};

/** Beat 20: Back at counter ("Kamu pasti balik lagi buat ngabisin") */
export const ReturnCounter: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.returnCounter;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  const receiptH = interpolate(t, [6, dur - 4], [40, 260], clamp);
  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.05]} to={[1020, 530, 1.24]} f={f}>
      <Stage>
        <GreenCafeSet>
          <Guy f={f} x={1180} y={760} s={1.08} {...BOSS_STYLE} seated mouth="grin" brows="up" id="b20" />
          <CafeCounter x={740} y={590} w={860} />
          <Guy f={f} x={560} y={845} s={1.1} {...CUSTOMER_STYLE} armR={85} mouth="smile" id="c20" />
          {/* Cash register + growing receipt */}
          <rect x={850} y={485} width={150} height={95} rx={10} fill="#334155" stroke={O} strokeWidth={4} />
          <rect x={890} y={580} width={72} height={receiptH} rx={4} fill="#fbfbf7" stroke={O} strokeWidth={3} />
          <text x={926} y={608} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={14} fill={O}>
            STRUK
          </text>
        </GreenCafeSet>
      </Stage>
    </Cam>
  );
};

/** Beat 21: Black Kinetic-Type Card B ("Itu bukan kebetulan." -> "Itu desain.") */
export const CardB: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.cardB;
  if (f < a || f >= b) return null;
  const split = a + Math.round((b - a) * 0.58);
  return (
    <TextCard
      f={f}
      lines={[
        { words: CARD_B_LINE1, from: a, to: split, underlineLast: true },
        { words: CARD_B_LINE2, from: split, to: b, underlineLast: true },
      ]}
    />
  );
};

/** Beat 22: Torn-Paper Split-Screen ("Tapi kamu nggak perlu jadi Starbucks") */
export const SplitCafes: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.splitCafes;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.0]} to={[980, 540, 1.1]} f={f}>
      <Stage>
        <defs>
          <clipPath id="leftCafe22">
            <rect x={0} y={0} width={960} height={1080} />
          </clipPath>
          <clipPath id="rightCafe22">
            <rect x={960} y={0} width={960} height={1080} />
          </clipPath>
        </defs>
        <g clipPath="url(#leftCafe22)">
          <GreenCafeSet camX={480} menuText="RAKSASA">
            <CoffeeCupBank x={960} y={680} s={1.1} saldoText="Rp 26 T" f={f} />
          </GreenCafeSet>
          <rect x={0} y={0} width={960} height={1080} fill="#f3f1eb" opacity={0.35} />
        </g>
        <g clipPath="url(#rightCafe22)">
          <LocalCafeSet camX={-480}>
            <CafeCounter x={600} y={600} w={700} color="#b45309" />
            <UniqPosTerminal x={950} y={580} s={0.95} showLogo />
          </LocalCafeSet>
        </g>
        <TornPaperDivider x={960} />
      </Stage>
    </Cam>
  );
};

/** Beat 23: Home-Base Local Cafe ("Kafe kecil juga bisa punya bank sendiri") */
export const LocalCafe: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.localCafe;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  const camX = interpolate(t, [0, dur], [-100, 140], clamp);
  return (
    <Cam t={t} dur={dur} from={[920, 540, 1.0]} to={[980, 540, 1.12]} f={f}>
      <Stage>
        <LocalCafeSet camX={camX}>
          <Guy f={f} x={1180} y={760} s={1.08} {...LOCAL_BOSS_STYLE} seated mouth="smile" brows="up" id="b23" />
          <CafeCounter x={620} y={590} w={840} color="#b45309" />
          <UniqPosTerminal x={920} y={575} s={0.95} f={t} popStart={100} />
        </LocalCafeSet>
      </Stage>
    </Cam>
  );
};

/** Beat 24a, 24b, 24c, 25: POS Closeup (SALDO, POIN, VOUCHER -> UNIQ CRM & LOYALTY) */
export const PosReveal: React.FC<SProps> = ({ f }) => {
  const [a1, b1] = SC.posCards;
  const [a2, b2] = SC.posMerge;
  const [a3, b3] = SC.posReceipt;
  const [a4, b4] = SC.uniqReveal;
  if (f < a1 || f >= b4) return null;

  const showLogo = f >= a3;
  const t = f - a1;
  const dur = b4 - a1;
  const zFrom = f >= a4 ? 1.24 : f >= a3 ? 1.18 : f >= a2 ? 1.12 : 1.04;
  const zTo = f >= a4 ? 1.36 : f >= a3 ? 1.24 : f >= a2 ? 1.18 : 1.12;
  const localT = f >= a4 ? f - a4 : f >= a3 ? f - a3 : f >= a2 ? f - a2 : t;
  const localDur = f >= a4 ? b4 - a4 : f >= a3 ? b3 - a3 : f >= a2 ? b2 - a2 : b1 - a1;

  return (
    <Cam t={localT} dur={localDur} from={[960, 500, zFrom]} to={[960, 490, zTo]} drift={0} f={f}>
      <Stage>
        <LocalCafeSet>
          <CafeCounter x={440} y={680} w={1040} color="#b45309" />
          <UniqPosTerminal x={960} y={665} s={1.34} showLogo={showLogo} f={f} popStart={a1 + 4} />
        </LocalCafeSet>
      </Stage>
    </Cam>
  );
};

/** Beat 26 & 27: 2D Rack-Focus Callback ("Duit aku kok masih di kamu?" -> "Tenang. Kamu cuma minjemin.") */
export const RackCallback: React.FC<SProps> = ({ f }) => {
  const [a1, b1] = SC.rackCustomer;
  const [a2, b2] = SC.rackBoss;
  const [a3, b3] = SC.rackBossZoom;
  if (f < a1 || f >= b3) return null;

  const bossFocused = f >= a2;
  const inZoom = f >= a3;
  const talkC = isSpeaking(f, "customer");
  const talkB = isSpeaking(f, "boss");
  const focusK = interpolate(f, [a2 - 3, a2 + 6], [0, 1], clamp);

  const localT = inZoom ? f - a3 : bossFocused ? f - a2 : f - a1;
  const localDur = inZoom ? b3 - a3 : bossFocused ? b2 - a2 : b1 - a1;
  const zFrom = inZoom ? 1.26 : bossFocused ? 1.1 : 1.0;
  const zTo = inZoom ? 1.38 : bossFocused ? 1.26 : 1.1;

  return (
    <Cam t={localT} dur={localDur} from={[960, 540, zFrom]} to={[bossFocused ? 1080 : 920, 530, zTo]} f={f}>
      <Stage>
        <LocalCafeSet>
          {/* Background plane: Boss behind counter */}
          <g opacity={0.45 + 0.55 * focusK}>
            <Guy f={f} x={1180} y={760} s={1.12} {...LOCAL_BOSS_STYLE} seated talk={talkB} mouth="smile" brows="up" id="b26" />
            <CafeCounter x={620} y={590} w={840} color="#b45309" />
            <UniqPosTerminal x={920} y={575} s={0.8} showLogo />
          </g>
          {/* Soft veil over background when Customer is in focus */}
          {focusK < 0.98 && <rect x={0} y={0} width={1920} height={1080} fill="#f3f1eb" opacity={(1 - focusK) * 0.32} />}

          {/* Foreground plane: Customer on left */}
          <g opacity={1 - 0.55 * focusK}>
            <Guy f={f} x={500} y={860} s={1.18} {...CUSTOMER_STYLE} talk={talkC} mouth="open" brows="up" armR={70} id="c26" />
          </g>
        </LocalCafeSet>
      </Stage>
    </Cam>
  );
};

/** Beat 28a & 28b: Bonus Top-Up ("Tapi tiap top-up, kamu dapat bonus.") */
export const BonusFlow: React.FC<SProps> = ({ f }) => {
  const [a1, b1] = SC.bonusTablet;
  const [a2, b2] = SC.bonusPhone;
  if (f < a1 || f >= b2) return null;
  const inPhone = f >= a2;
  const t = inPhone ? f - a2 : f - a1;
  const dur = inPhone ? b2 - a2 : b1 - a1;
  const talkB = isSpeaking(f, "boss");
  const flyK = ease(f - a2, 0, 18);
  return (
    <Cam t={t} dur={dur} from={[inPhone ? 760 : 1060, 530, 1.24]} to={[inPhone ? 680 : 980, 530, 1.32]} f={f}>
      <Stage>
        <LocalCafeSet>
          <Guy f={f} x={1180} y={760} s={1.12} {...LOCAL_BOSS_STYLE} seated talk={talkB} mouth="grin" armL={55} id="b28" />
          <CafeCounter x={620} y={590} w={840} color="#b45309" />
          <UniqPosTerminal x={930} y={575} s={0.85} showLogo />
          <Guy f={f} x={520} y={850} s={1.12} {...CUSTOMER_STYLE} mouth="smile" brows="up" armR={85} id="c28" />
          <PhoneWallet x={645} y={620} s={0.48} title="UNIQ" amount="+BONUS!" badge="POIN" badgeColor="#0284c7" />
          {inPhone && (
            <g transform={`translate(${920 - flyK * 270} ${490 - Math.sin(flyK * Math.PI) * 120})`}>
              <GoldCoin x={0} y={0} r={26} label="★" />
            </g>
          )}
        </LocalCafeSet>
      </Stage>
    </Cam>
  );
};

/** Beat 28c: Dry Silence Drop hold (0.50s clean pause before Promo) */
export const SilenceDrop: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.silenceDrop;
  if (f < a || f >= b) return null;
  return (
    <Cam t={f - a} dur={b - a} from={[960, 530, 1.1]} to={[960, 530, 1.1]} drift={0} f={f}>
      <Stage>
        <LocalCafeSet>
          <CafeCounter x={520} y={610} w={880} color="#b45309" />
          <UniqPosTerminal x={960} y={595} s={1.1} showLogo />
        </LocalCafeSet>
      </Stage>
    </Cam>
  );
};

/** Beat 29: Promo Card ("Gratis bulan pertama.") */
export const PromoCard: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.promoCard;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  const st = pop(t, 3, 9);
  return (
    <Cam t={t} dur={dur} from={[960, 530, 1.05]} to={[960, 520, 1.2]} drift={0} f={f}>
      <Stage>
        <FlatLayDesk>
          <UniqPosTerminal x={720} y={630} s={1.15} showLogo />
          <g opacity={st}>
            <RedStamp x={1220} y={520} text="GRATIS BULAN PERTAMA" rot={-5} scale={0.55 + 0.45 * st} color="#0284c7" width={540} />
          </g>
        </FlatLayDesk>
      </Stage>
    </Cam>
  );
};

/** Beat 30a: Happy Crowd in KOPI KITA */
export const CafeCrowd: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.cafeCrowd;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.18]} to={[960, 540, 1.0]} f={f}>
      <Stage>
        <LocalCafeSet>
          <Guy f={f} x={1220} y={760} s={1.06} {...LOCAL_BOSS_STYLE} seated mouth="grin" id="b30" />
          <CafeCounter x={620} y={590} w={840} color="#b45309" />
          <UniqPosTerminal x={960} y={575} s={0.85} showLogo />
          <Guy f={f} x={380} y={845} s={1.06} {...CUSTOMER_STYLE} mouth="smile" armR={75} id="c30a" />
          <Guy f={f} x={580} y={845} s={1.04} skin="#e0aa7e" hair="bob" outfit="sweater" color="#ea580c" mouth="grin" armL={60} id="c30b" />
          <Guy f={f} x={1560} y={845} s={1.05} skin="#f3cfae" hair="short" outfit="tee" color="#16a34a" mouth="smile" id="c30c" />
        </LocalCafeSet>
      </Stage>
    </Cam>
  );
};

/** Beat 30b: Final UNIQ CRM & Loyalty End-Card */
export const OutroCard: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.outroCard;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  const k = pop(t, 2, 10);
  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.0]} to={[960, 540, 1.05]} drift={0} f={f}>
      <Stage>
        <LocalCafeSet>
          <rect x={0} y={0} width={1920} height={1080} fill="#0f172a" opacity={0.84} />
          <g transform={`translate(960 490) scale(${0.85 + 0.15 * k})`} opacity={k}>
            <rect x={-360} y={-150} width={720} height={140} rx={24} fill="#0284c7" stroke="#ffffff" strokeWidth={5} />
            <text x={0} y={-56} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={78} fill="#ffffff" letterSpacing="0.06em">
              UNIQ
            </text>
            <text x={0} y={54} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={44} fill="#e0f2fe" letterSpacing="0.04em">
              CRM & LOYALTY
            </text>
            <text x={0} y={140} textAnchor="middle" fontFamily={hand} fontSize={54} fill="#fde047">
              Satu Platform. Kontrol Tak Terbatas.
            </text>
          </g>
        </LocalCafeSet>
      </Stage>
    </Cam>
  );
};
