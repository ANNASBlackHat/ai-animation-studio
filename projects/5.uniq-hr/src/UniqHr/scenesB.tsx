import React from "react";
import { interpolate } from "remotion";
import { BOSS_STYLE, LOCAL_BOSS_STYLE, STAFF_STYLE } from "./cast";
import { Guy } from "./guy";
import { Cam, clamp, O, pop, sans, sign, Stage, staggerPop, TextCard } from "./kit";
import { FeedbackTablet, MirrorRing360, RedStamp, TornPaperDivider, UniqHrTerminal } from "./props";
import { DataLabSet, FlatLayDesk, LocalOfficeSet, OfficeDesk, TechOfficeSet } from "./sets";
import { CARD_B_LINE1, CARD_B_LINE2, isSpeaking, SC } from "./timing";

type SProps = { f: number };

/** Beat 18 & 19: Cermin 360° dari timnya */
export const MirrorStage: React.FC<SProps> = ({ f }) => {
  const [a1, b1] = SC.mirror360;
  const [a2, b2] = SC.mirrorTeam;
  if (f < a1 || f >= b2) return null;
  const inTeam = f >= a2;
  const t = inTeam ? f - a2 : f - a1;
  const dur = inTeam ? b2 - a2 : b1 - a1;
  return (
    <Cam t={t} dur={dur} from={[960, 540, inTeam ? 1.0 : 1.2]} to={[960, 540, inTeam ? 1.12 : 1.0]} f={f}>
      <Stage>
        <DataLabSet>
          <MirrorRing360 x={960} y={540} r={220} f={f} />
          <Guy f={f} x={960} y={710} s={1.0} {...BOSS_STYLE} mouth="o" brows="up" id="b18" />
          {inTeam &&
            [
              { x: 430, y: 845, c: "#2563eb", id: "t1" },
              { x: 1490, y: 845, c: "#16a34a", id: "t2" },
            ].map((m, i) => {
              const k = staggerPop(f - a2, 2, 5, i);
              return (
                <g key={m.id} opacity={k}>
                  <Guy f={f} x={m.x} y={m.y} s={1.06} skin="#e0aa7e" outfit="hoodie" color={m.c} mouth="smile" armR={90} id={m.id} />
                </g>
              );
            })}
        </DataLabSet>
      </Stage>
    </Cam>
  );
};

/** Beat 20 & 21: Boss Self-Talk ("Eh, nilai dari anak buahku kok segini?") + Tablet closeup */
export const BossSelfTalk: React.FC<SProps> = ({ f }) => {
  const [a1, b1] = SC.bossSelfTalk;
  const [a2, b2] = SC.tabletLow;
  if (f < a1 || f >= b2) return null;
  const inTablet = f >= a2;
  const talkB = isSpeaking(f, "boss");
  if (inTablet) {
    return (
      <Cam t={f - a2} dur={b2 - a2} from={[960, 540, 1.04]} to={[960, 540, 1.16]} drift={0} f={f}>
        <Stage>
          <FlatLayDesk>
            <FeedbackTablet x={960} y={540} s={1.35} score={62} lowMode />
          </FlatLayDesk>
        </Stage>
      </Cam>
    );
  }
  return (
    <Cam t={f - a1} dur={b1 - a1} from={[1060, 530, 1.18]} to={[1060, 520, 1.3]} f={f}>
      <Stage>
        <TechOfficeSet wallSign="360° FEEDBACK">
          <Guy f={f} x={1080} y={845} s={1.12} {...BOSS_STYLE} talk={talkB} mouth="o" brows="worried" armR={75} id="b20" />
          <FeedbackTablet x={880} y={620} s={0.55} rot={-6} score={62} lowMode />
        </TechOfficeSet>
      </Stage>
    </Cam>
  );
};

/** Beat 22: N11 - Begitu lihat feedback jujur, manajer berubah */
export const BossImprove: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.bossImprove;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  const score = Math.round(interpolate(t, [6, dur - 8], [62, 91], clamp));
  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.0]} to={[960, 530, 1.14]} f={f}>
      <Stage>
        <TechOfficeSet wallSign="COACH LEVEL UP!">
          <OfficeDesk x={620} y={610} w={720} />
          <Guy f={f} x={500} y={845} s={1.08} {...STAFF_STYLE} mouth="grin" armR={80} id="s22" />
          <Guy f={f} x={1420} y={845} s={1.08} {...BOSS_STYLE} flip mouth="smile" brows="up" id="b22" />
          <FeedbackTablet x={960} y={510} s={0.72} score={score} lowMode={score < 78} />
        </TechOfficeSet>
      </Stage>
    </Cam>
  );
};

/** Beat 23: Black Kinetic-Type Card B ("Bukan bosnya yang salah." -> "Sistem feedback-nya.") */
export const CardB: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.cardB;
  if (f < a || f >= b) return null;
  const split = a + Math.round((b - a) * 0.56);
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

/** Beat 24: Torn-Paper Split-Screen ("Tapi kamu nggak perlu jadi Google") */
export const SplitOffices: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.splitOffices;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.0]} to={[980, 540, 1.1]} f={f}>
      <Stage>
        <defs>
          <clipPath id="leftOff24">
            <rect x={0} y={0} width={960} height={1080} />
          </clipPath>
          <clipPath id="rightOff24">
            <rect x={960} y={0} width={960} height={1080} />
          </clipPath>
        </defs>
        <g clipPath="url(#leftOff24)">
          <TechOfficeSet camX={480} wallSign="TECH RAKSASA">
            <OfficeDesk x={640} y={620} w={640} />
          </TechOfficeSet>
          <rect x={0} y={0} width={960} height={1080} fill="#f3f1eb" opacity={0.35} />
        </g>
        <g clipPath="url(#rightOff24)">
          <LocalOfficeSet camX={-480}>
            <OfficeDesk x={600} y={600} w={700} color="#b45309" />
            <UniqHrTerminal x={950} y={580} s={0.95} mode="logo" />
          </LocalOfficeSet>
        </g>
        <TornPaperDivider x={960} />
      </Stage>
    </Cam>
  );
};

/** Beat 25: LocalOfficeSet ("Kantor kecil juga bisa punya cermin yang sama") */
export const LocalOffice: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.localOffice;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  const camX = interpolate(t, [0, dur], [-100, 140], clamp);
  return (
    <Cam t={t} dur={dur} from={[920, 540, 1.0]} to={[980, 540, 1.12]} f={f}>
      <Stage>
        <LocalOfficeSet camX={camX}>
          <Guy f={f} x={1180} y={760} s={1.08} {...LOCAL_BOSS_STYLE} seated mouth="smile" brows="up" id="b25" />
          <OfficeDesk x={620} y={590} w={840} color="#b45309" />
          <UniqHrTerminal x={920} y={575} s={0.95} mode="mirror" />
        </LocalOfficeSet>
      </Stage>
    </Cam>
  );
};

/** Beat 26, 27, 28: UNIQ HR System Terminal Reveal */
export const PosReveal: React.FC<SProps> = ({ f }) => {
  const [a1, b1] = SC.posCards;
  const [a2, b2] = SC.posMerge;
  const [a3, b3] = SC.uniqReveal;
  if (f < a1 || f >= b3) return null;

  const mode = f >= a3 ? "logo" : f >= a2 ? "merge" : "cards";
  const localT = f >= a3 ? f - a3 : f >= a2 ? f - a2 : f - a1;
  const localDur = f >= a3 ? b3 - a3 : f >= a2 ? b2 - a2 : b1 - a1;
  const zFrom = f >= a3 ? 1.22 : f >= a2 ? 1.14 : 1.04;
  const zTo = f >= a3 ? 1.34 : f >= a2 ? 1.22 : 1.14;

  return (
    <Cam t={localT} dur={localDur} from={[960, 520, zFrom]} to={[960, 510, zTo]} drift={0} f={f}>
      <Stage>
        <LocalOfficeSet>
          <OfficeDesk x={440} y={680} w={1040} color="#b45309" />
          <UniqHrTerminal x={960} y={665} s={1.34} mode={mode} f={f} popStart={a1 + 4} />
        </LocalOfficeSet>
      </Stage>
    </Cam>
  );
};

/** Beat 29 & 30: 2D Rack-Focus Callback */
export const RackCallback: React.FC<SProps> = ({ f }) => {
  const [a1, b1] = SC.rackStaff;
  const [a2, b2] = SC.rackBoss;
  const [a3, b3] = SC.rackBossZoom;
  if (f < a1 || f >= b3) return null;

  const bossFocused = f >= a2;
  const inZoom = f >= a3;
  const talkS = isSpeaking(f, "staff");
  const talkB = isSpeaking(f, "boss");
  const focusK = interpolate(f, [a2 - 3, a2 + 6], [0, 1], clamp);

  const localT = inZoom ? f - a3 : bossFocused ? f - a2 : f - a1;
  const localDur = inZoom ? b3 - a3 : bossFocused ? b2 - a2 : b1 - a1;
  const zFrom = inZoom ? 1.24 : bossFocused ? 1.1 : 1.0;
  const zTo = inZoom ? 1.36 : bossFocused ? 1.24 : 1.1;

  return (
    <Cam t={localT} dur={localDur} from={[960, 540, zFrom]} to={[bossFocused ? 1080 : 920, 530, zTo]} f={f}>
      <Stage>
        <LocalOfficeSet>
          <g opacity={0.45 + 0.55 * focusK}>
            <Guy f={f} x={1180} y={760} s={1.12} {...LOCAL_BOSS_STYLE} seated talk={talkB} mouth="smile" brows="up" id="b29" />
            <OfficeDesk x={620} y={590} w={840} color="#b45309" />
            <UniqHrTerminal x={920} y={575} s={0.8} mode="logo" />
          </g>
          {focusK < 0.98 && <rect x={0} y={0} width={1920} height={1080} fill="#f3f1eb" opacity={(1 - focusK) * 0.32} />}
          <g opacity={1 - 0.55 * focusK}>
            <Guy f={f} x={500} y={860} s={1.18} {...STAFF_STYLE} talk={talkS} mouth="open" brows="up" armR={70} id="s29" />
          </g>
        </LocalOfficeSet>
      </Stage>
    </Cam>
  );
};

/** Beat 31: Boss listens to team feedback ("Tapi sekarang aku dengerin feedback tim") */
export const FeedbackFlow: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.feedbackFlow;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  const talkB = isSpeaking(f, "boss");
  const st = pop(t, 6, 8);
  return (
    <Cam t={t} dur={dur} from={[1040, 530, 1.2]} to={[960, 530, 1.28]} f={f}>
      <Stage>
        <LocalOfficeSet>
          <Guy f={f} x={1180} y={760} s={1.12} {...LOCAL_BOSS_STYLE} seated talk={talkB} mouth="grin" armL={55} id="b31" />
          <OfficeDesk x={620} y={590} w={840} color="#b45309" />
          <UniqHrTerminal x={930} y={575} s={0.85} mode="logo" />
          <Guy f={f} x={520} y={850} s={1.12} {...STAFF_STYLE} mouth="smile" brows="up" armR={85} id="s31" />
          <g opacity={st}>
            <RedStamp x={740} y={420} text="+ FEEDBACK TIM" rot={-4} scale={0.5 + 0.3 * st} color="#16a34a" width={360} />
          </g>
        </LocalOfficeSet>
      </Stage>
    </Cam>
  );
};

/** Beat 32: Dry Silence Drop hold */
export const SilenceDrop: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.silenceDrop;
  if (f < a || f >= b) return null;
  return (
    <Cam t={f - a} dur={b - a} from={[960, 530, 1.1]} to={[960, 530, 1.1]} drift={0} f={f}>
      <Stage>
        <LocalOfficeSet>
          <OfficeDesk x={520} y={610} w={880} color="#b45309" />
          <UniqHrTerminal x={960} y={595} s={1.1} mode="logo" />
        </LocalOfficeSet>
      </Stage>
    </Cam>
  );
};

/** Beat 33: Hero Promo Card ("Gratis tiga bulan sistem HR") */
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
          <UniqHrTerminal x={700} y={630} s={1.12} mode="logo" />
          <g opacity={st}>
            <RedStamp x={1230} y={520} text="GRATIS 3 BULAN HR" rot={-5} scale={0.55 + 0.45 * st} color="#0284c7" width={520} />
          </g>
        </FlatLayDesk>
      </Stage>
    </Cam>
  );
};

/** Beat 34a: Happy Office Crowd */
export const OfficeCrowd: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.officeCrowd;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.18]} to={[960, 540, 1.0]} f={f}>
      <Stage>
        <LocalOfficeSet>
          <Guy f={f} x={1220} y={760} s={1.06} {...LOCAL_BOSS_STYLE} seated mouth="grin" id="b34" />
          <OfficeDesk x={620} y={590} w={840} color="#b45309" />
          <UniqHrTerminal x={960} y={575} s={0.85} mode="logo" />
          <Guy f={f} x={380} y={845} s={1.06} {...STAFF_STYLE} mouth="smile" armR={75} id="s34a" />
          <Guy f={f} x={580} y={845} s={1.04} skin="#e0aa7e" hair="bob" outfit="sweater" color="#ea580c" mouth="grin" armL={60} id="s34b" />
          <Guy f={f} x={1560} y={845} s={1.05} skin="#f3cfae" hair="short" outfit="tee" color="#16a34a" mouth="smile" id="s34c" />
        </LocalOfficeSet>
      </Stage>
    </Cam>
  );
};

/** Beat 34b: Final UNIQ HR System End-Card */
export const OutroCard: React.FC<SProps> = ({ f }) => {
  const [a, b] = SC.outroCard;
  if (f < a || f >= b) return null;
  const t = f - a;
  const dur = b - a;
  const k = pop(t, 2, 10);
  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.0]} to={[960, 540, 1.05]} drift={0} f={f}>
      <Stage>
        <LocalOfficeSet>
          <rect x={0} y={0} width={1920} height={1080} fill="#0f172a" opacity={0.84} />
          <g transform={`translate(960 490) scale(${0.85 + 0.15 * k})`} opacity={k}>
            <rect x={-360} y={-150} width={720} height={140} rx={24} fill="#0284c7" stroke="#ffffff" strokeWidth={5} />
            <text x={0} y={-56} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={78} fill="#ffffff" letterSpacing="0.06em">
              UNIQ
            </text>
            <text x={0} y={54} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={44} fill="#e0f2fe" letterSpacing="0.04em">
              HR SYSTEM · 360° REVIEW
            </text>
            <text x={0} y={140} textAnchor="middle" fontFamily={sign} fontSize={50} fill="#fde047">
              Satu Platform. Kontrol Tak Terbatas.
            </text>
          </g>
        </LocalOfficeSet>
      </Stage>
    </Cam>
  );
};
