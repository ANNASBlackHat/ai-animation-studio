import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { BotSprite, CAST, Guy } from "./guy";
import {
  Cam,
  clamp,
  ease,
  easeIO,
  hand,
  lerp,
  MangaSpeedlines,
  mono,
  O,
  OtsShoulder,
  ParallaxLayer,
  pop,
  sans,
  Stage,
  TextCard,
} from "./kit";
import { BalanceScale, ReceiptPaper, ServerRack } from "./props";
import { ComparisonStage, FlatLayDesk, KitchenStreet, ServerCorridor, StartupOffice } from "./sets";
import { CARD_B_WORDS, isSpeaking, SC } from "./timing";

type P = { f: number };
const inWin = (f: number, w: readonly [number, number]) => f >= w[0] && f < w[1];

/* ======================= 9. MAYA CHECKOUT FREEZE ======================= */
export const MayaCheckout: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.mayaCheckout)) return null;
  const t = f - SC.mayaCheckout[0];
  const dur = SC.mayaCheckout[1] - SC.mayaCheckout[0];
  const mayaTalk = isSpeaking(f, "maya");
  const spinRot = (f * 18) % 360;

  return (
    <Cam t={t} dur={dur} from={[700, 560, 1.28]} to={[680, 560, 1.36]} f={f}>
      <Stage>
        <StartupOffice f={f} boardMode="chaos" billText="$24,800/mo" billColor="#ef4444" trashCount={5} calendarXs={6}>
          <Guy
            f={f}
            {...CAST.maya}
            x={580}
            y={820}
            s={1.08}
            look={1}
            brows="down"
            mouth="frown"
            stressed
            talk={mayaTalk}
            armR={80}
          />
          {/* Frozen checkout monitor on small side desk */}
          <g transform="translate(860 640)">
            <rect x={-110} y={-130} width={220} height={150} rx={10} fill="#18181b" stroke={O} strokeWidth={4.5} />
            <rect x={-96} y={-116} width={192} height={122} rx={4} fill="#0f172a" />
            <text x={0} y={-82} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={20} fill="#e2e8f0">
              CHECKOUT
            </text>
            <g transform={`translate(0 -42) rotate(${spinRot})`}>
              <circle cx={0} cy={0} r={22} fill="none" stroke="#334155" strokeWidth={6} />
              <path d="M 0 -22 A 22 22 0 0 1 22 0" fill="none" stroke="#fbbf24" strokeWidth={6} strokeLinecap="round" />
            </g>
            <rect x={-18} y={20} width={36} height={34} fill="#3f3f46" stroke={O} strokeWidth={3.5} />
            <rect x={-54} y={50} width={108} height={14} rx={4} fill="#52525b" stroke={O} strokeWidth={3.5} />
          </g>
        </StartupOffice>
      </Stage>
    </Cam>
  );
};

/* ======================= 10. BOT EXTREME MACRO SHAKE -> MANGA IMPACT -> CRACKED SCREEN ======================= */
export const BotRetry: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.botRetry)) return null;
  const t = f - SC.botRetry[0];
  const dur = SC.botRetry[1] - SC.botRetry[0];
  const ms = Math.round(lerp(690, 899, ease(t, 0, dur)));
  const botTalk = isSpeaking(f, "bot");

  // Bot torso chest LED is at (960, 695) — true extreme macro z >= 3.2!
  return (
    <Cam t={t} dur={dur} from={[960, 695, 3.25]} to={[960, 695, 3.55]} shake={20} drift={0} f={f}>
      <Stage>
        <ServerCorridor f={f} camX={0} hot>
          <BotSprite
            f={f}
            x={960}
            y={810}
            s={1.08}
            ledText={t > dur * 0.55 ? "RETRY!" : `${ms}ms`}
            ledColor="#ef4444"
            talk={botTalk}
            steam={1}
            alert
          />
          {/* Ultra-subtle glass reflection sheen (opacity <= 0.07) */}
          <path d="M 915 660 L 945 715 H 922 L 902 660 Z" fill="#ffffff" opacity={0.07} />
        </ServerCorridor>
      </Stage>
    </Cam>
  );
};

export const MangaTimeout: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.mangaTimeout)) return null;
  return <MangaSpeedlines f={f} label="TIMEOUT!" />;
};

export const CrackedScreen: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.crackedScreen)) return null;
  const t = f - SC.crackedScreen[0];
  const dur = SC.crackedScreen[1] - SC.crackedScreen[0];
  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.15]} to={[960, 540, 1.05]} shake={8} drift={0} f={f}>
      <Stage>
        <rect width={1920} height={1080} fill="#ebe6da" />
        <rect x={0} y={800} width={1920} height={280} fill="#9c724d" stroke={O} strokeWidth={5} />
        {/* Smoke curls */}
        {[0, 1, 2].map((i) => {
          const cyc = (f * 0.08 + i * 0.33) % 1;
          return (
            <circle
              key={i}
              cx={960 + (i - 1) * 80 + Math.sin(cyc * 5) * 18}
              cy={240 - cyc * 140}
              r={26 + cyc * 24}
              fill="rgba(148,163,184,0.65)"
              opacity={1 - cyc}
            />
          );
        })}
        {/* Cracked Monitor */}
        <g transform="translate(960 540)">
          <rect x={-36} y={200} width={72} height={70} fill="#3f3f46" stroke={O} strokeWidth={5} />
          <rect x={-130} y={258} width={260} height={26} rx={6} fill="#52525b" stroke={O} strokeWidth={5} />
          <rect x={-360} y={-230} width={720} height={440} rx={18} fill="#18181b" stroke={O} strokeWidth={6} />
          <rect x={-330} y={-200} width={660} height={380} rx={6} fill="#450a0a" />
          <text x={0} y={-25} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={74} fill="#f87171">
            504 TIMEOUT
          </text>
          <text x={0} y={45} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={32} fill="#fca5a5">
            CHECKOUT FAILED · 12 HOPS
          </text>
          {/* Crack lines */}
          <path d="M -330 -200 L -80 -20 L -150 90 L -40 180 M -80 -20 L 140 -110 L 290 -180 M -80 -20 L 120 75 L 260 150" stroke="#e2e8f0" strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
      </Stage>
    </Cam>
  );
};

/* ======================= 11. BLACK BREATHER CARD B ======================= */
export const CardB: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.cardB)) return null;
  return <TextCard f={f} lines={[{ words: CARD_B_WORDS, from: SC.cardB[0], to: SC.cardB[1], underlineLast: true }]} />;
};

/* ======================= 12. PRIME VIDEO COMPARISON STAGE & SPLIT-SCREEN RACK FOCUS ======================= */
export const PrimeStage: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.primeStage)) return null;
  const t = f - SC.primeStage[0];
  const dur = SC.primeStage[1] - SC.primeStage[0];
  const tilt = lerp(-14, 14, easeIO(t, 8, dur - 14));

  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.0]} to={[960, 520, 1.12]} drift={0} f={f}>
      <Stage>
        <ComparisonStage boardTop="AMAZON PRIME VIDEO" boardBottom="42 SERVICES -> ONE MONOLITH" boardAccent="#4ade80">
          <BalanceScale x={960} y={810} tiltDeg={tilt} />
        </ComparisonStage>
      </Stage>
    </Cam>
  );
};

const TornPaperSplit: React.FC<{
  f: number;
  active: "founder" | "maya";
  focusMix: number; // 0 = founder focused, 1 = maya focused
}> = ({ f, active, focusMix }) => {
  const founderTalk = isSpeaking(f, "founder");
  const mayaTalk = isSpeaking(f, "maya");
  const founderVeil = lerp(0, 0.44, focusMix);
  const mayaVeil = lerp(0.44, 0, focusMix);
  const fScale = lerp(1.03, 0.98, focusMix);
  const mScale = lerp(0.98, 1.04, focusMix);

  return (
    <Stage>
      <defs>
        <clipPath id="leftHalf">
          <path d="M 0 0 H 960 L 942 140 L 978 290 L 946 460 L 976 630 L 944 800 L 972 960 L 955 1080 H 0 Z" />
        </clipPath>
        <clipPath id="rightHalf">
          <path d="M 960 0 H 1920 V 1080 H 955 L 972 960 L 944 800 L 976 630 L 946 460 L 978 290 L 942 140 Z" />
        </clipPath>
      </defs>

      {/* LEFT SIDE: FOUNDER IN OFFICE */}
      <g clipPath="url(#leftHalf)">
        <g transform={`translate(480 540) scale(${fScale}) translate(-480 -540)`}>
          <rect x={0} y={0} width={1000} height={1080} fill="#ebe6da" />
          <rect x={0} y={770} width={1000} height={310} fill="#cbb99e" stroke={O} strokeWidth={4} />
          <rect x={130} y={180} width={480} height={110} rx={10} fill="#18181b" stroke={O} strokeWidth={4} />
          <text x={370} y={248} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={36} fill="#ef4444">
            BILL: $48,900
          </text>
          <Guy
            f={f}
            {...CAST.founder}
            x={460}
            y={840}
            s={1.32}
            look={1}
            stressed
            eyes={active === "founder" ? "wide" : "dot"}
            brows="up"
            mouth="o"
            talk={founderTalk}
            armR={115}
            handR={<rect x={-10} y={-34} width={20} height={42} rx={5} fill="#18181b" stroke={O} strokeWidth={3} />}
          />
          <rect x={140} y={720} width={660} height={150} rx={8} fill="#7c5a3b" stroke={O} strokeWidth={4.5} />
          <rect x={140} y={720} width={660} height={34} rx={8} fill="#9c724d" stroke={O} strokeWidth={4.5} />
        </g>
        {/* Soft 2D rack-focus atmospheric veil */}
        <rect x={0} y={0} width={1000} height={1080} fill="#f3f1eb" opacity={founderVeil} />
      </g>

      {/* RIGHT SIDE: MAYA VIDEO/PHONE CALL */}
      <g clipPath="url(#rightHalf)">
        <g transform={`translate(1440 540) scale(${mScale}) translate(-1440 -540)`}>
          <rect x={920} y={0} width={1000} height={1080} fill="#dde8e2" />
          <rect x={920} y={770} width={1000} height={310} fill="#b9a992" stroke={O} strokeWidth={4} />
          {/* Chart badge behind Maya */}
          <rect x={1190} y={175} width={500} height={150} rx={12} fill="#14532d" stroke={O} strokeWidth={4.5} />
          <text x={1440} y={240} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={44} fill="#4ade80">
            -90% CLOUD COST
          </text>
          <text x={1440} y={292} textAnchor="middle" fontFamily={hand} fontSize={34} fill="#dcfce7">
            Prime Video Monolith
          </text>
          <Guy
            f={f}
            {...CAST.maya}
            x={1430}
            y={840}
            s={1.32}
            look={-1}
            brows="flat"
            mouth="smile"
            talk={mayaTalk}
            armL={115}
            handL={<rect x={-10} y={-34} width={20} height={42} rx={5} fill="#18181b" stroke={O} strokeWidth={3} />}
          />
          <rect x={1110} y={720} width={660} height={150} rx={8} fill="#7c5a3b" stroke={O} strokeWidth={4.5} />
          <rect x={1110} y={720} width={660} height={34} rx={8} fill="#9c724d" stroke={O} strokeWidth={4.5} />
        </g>
        {/* Soft 2D rack-focus atmospheric veil */}
        <rect x={920} y={0} width={1000} height={1080} fill="#f3f1eb" opacity={mayaVeil} />
      </g>

      {/* Torn Paper Jagged Divider */}
      <path
        d="M 960 -10 L 942 140 L 978 290 L 946 460 L 976 630 L 944 800 L 972 960 L 955 1090"
        fill="none"
        stroke="#ffffff"
        strokeWidth={18}
        strokeLinejoin="round"
      />
      <path
        d="M 960 -10 L 942 140 L 978 290 L 946 460 L 976 630 L 944 800 L 972 960 L 955 1090"
        fill="none"
        stroke={O}
        strokeWidth={5}
        strokeLinejoin="round"
      />
    </Stage>
  );
};

export const SplitFounder: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.splitFounder)) return null;
  const t = f - SC.splitFounder[0];
  const dur = SC.splitFounder[1] - SC.splitFounder[0];
  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.0]} to={[930, 540, 1.04]} drift={0} f={f}>
      <TornPaperSplit f={f} active="founder" focusMix={0} />
    </Cam>
  );
};

export const SplitMaya: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.splitMaya)) return null;
  const t = f - SC.splitMaya[0];
  const dur = SC.splitMaya[1] - SC.splitMaya[0];
  const focusMix = easeIO(t, 0, 10);
  return (
    <Cam t={t} dur={dur} from={[930, 540, 1.04]} to={[1020, 540, 1.08]} drift={0} f={f}>
      <TornPaperSplit f={f} active="maya" focusMix={focusMix} />
    </Cam>
  );
};

export const PrimeSnap: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.primeSnap)) return null;
  const t = f - SC.primeSnap[0];
  const dur = SC.primeSnap[1] - SC.primeSnap[0];
  return (
    <Cam
      t={t}
      dur={dur}
      from={[960, 340, 1.25]}
      to={[960, 310, 1.32]}
      snap={{ at: Math.max(1, dur - 7), dur: 7, zoom: 1.56, cx: 960, cy: 255 }}
      drift={0}
      f={f}
    >
      <Stage>
        <ComparisonStage boardTop="PRIME VIDEO · ONE MONOLITH" boardBottom="COST: -90% SAVED" boardAccent="#22c55e">
          <BalanceScale x={960} y={810} tiltDeg={16} />
        </ComparisonStage>
      </Stage>
    </Cam>
  );
};

/* ======================= 13. CALLBACK: CLOSING 11 EXTRA KITCHENS & ONE SIMPLE BOX ======================= */
export const CloseKitchens: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.closeKitchens)) return null;
  const t = f - SC.closeKitchens[0];
  const dur = SC.closeKitchens[1] - SC.closeKitchens[0];
  const camX = lerp(110, -40, easeIO(t, 0, dur));
  const shutters = ease(t, 4, dur - 14);
  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.0]} to={[920, 560, 1.06]} drift={0} f={f}>
      <Stage>
        <KitchenStreet f={f} camX={camX} mode="twelve" stallsVisible={12} shutters={shutters} />
      </Stage>
    </Cam>
  );
};

export const OneBox: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.oneBox)) return null;
  const t = f - SC.oneBox[0];
  const dur = SC.oneBox[1] - SC.oneBox[0];
  const popIn = pop(t, 4, 12);

  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.0]} to={[960, 520, 1.12]} drift={0} f={f}>
      <Stage>
        <rect width={1920} height={1080} fill="#ebe6da" />
        <rect x={0} y={790} width={1920} height={290} fill="#cbb99e" stroke={O} strokeWidth={4.5} />
        <g transform={`translate(960 790) scale(${popIn})`}>
          <ServerRack f={f} x={0} y={0} label="MONOLITH" s={1.25} />
        </g>
        <text x={960} y={190} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={54} fill="#15803d">
          ONE SIMPLE BOX
        </text>
        <text x={960} y={248} textAnchor="middle" fontFamily={hand} fontSize={40} fill="#3f3f46">
          zero hops · 10x simpler deploys
        </text>
      </Stage>
    </Cam>
  );
};

/* ======================= 14. OTS DOORWAY -> TRUE SILENCE DROP -> WIDE PAYOFF -> OUTRO ======================= */
export const OtsDoor: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.otsDoor)) return null;
  const t = f - SC.otsDoor[0];
  const dur = SC.otsDoor[1] - SC.otsDoor[0];
  const founderTalk = isSpeaking(f, "founder");

  return (
    <Cam t={t} dur={dur} from={[980, 550, 1.24]} to={[940, 545, 1.28]} f={f}>
      <Stage>
        <StartupOffice f={f} boardMode="monolith" billText="$4,890/mo" billColor="#22c55e" trashCount={0} calendarXs={7} doorGlass>
          <Guy
            f={f}
            {...CAST.maya}
            x={720}
            y={820}
            s={1.08}
            look={-1}
            mouth="smile"
            brows="flat"
            armL={48}
            handL={
              <g transform="translate(-75 -95) scale(0.30)">
                <ReceiptPaper x={0} y={0} rot={-6} title="NEW BILL" lines={[["1 MONOLITH", "$4,890"]]} total="-90%" totalColor="#16a34a" />
              </g>
            }
          />
        </StartupOffice>
        {/* Connected OTS Silhouette of Founder looking into room */}
        <OtsShoulder x={0} y={founderTalk ? Math.sin(f * 0.6) * 2 : 0} />
      </Stage>
    </Cam>
  );
};

export const SilenceDrop: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.silenceDrop)) return null;
  const t = f - SC.silenceDrop[0];
  const dur = SC.silenceDrop[1] - SC.silenceDrop[0];
  const pull = easeIO(t, 0, dur);
  // Hide OTS completely when pull > 0.15 before revealing Founder in-room so two copies never appear!
  const showOts = pull <= 0.15;

  return (
    <Cam t={t} dur={dur} from={[940, 545, 1.28]} to={[960, 540, 1.0]} drift={0} f={f}>
      <Stage>
        <StartupOffice f={f} boardMode="monolith" billText="$4,890/mo" billColor="#22c55e" trashCount={0} calendarXs={7} doorGlass={showOts}>
          <Guy
            f={f}
            {...CAST.maya}
            x={720}
            y={820}
            s={1.08}
            look={1}
            mouth="smile"
            brows="up"
            armR={48}
            handR={
              <g transform="translate(15 -95) scale(0.30)">
                <ReceiptPaper x={0} y={0} rot={4} title="NEW BILL" lines={[["1 MONOLITH", "$4,890"]]} total="-90%" totalColor="#16a34a" />
              </g>
            }
          />
          {!showOts && <Guy f={f} {...CAST.founder} x={1330} y={760} s={1.0} seated look={-1} eyes="wide" mouth="o" brows="up" />}
        </StartupOffice>
        {showOts && <OtsShoulder x={0} y={0} opacity={1 - pull / 0.15} />}
      </Stage>
    </Cam>
  );
};

export const FinalePayoff: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.finalePayoff)) return null;
  const t = f - SC.finalePayoff[0];
  const dur = SC.finalePayoff[1] - SC.finalePayoff[0];
  const mayaTalk = isSpeaking(f, "maya");

  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.0]} to={[960, 530, 1.06]} f={f}>
      <Stage>
        <StartupOffice f={f} boardMode="monolith" billText="$4,890/mo" billColor="#22c55e" trashCount={0} calendarXs={7}>
          <Guy
            f={f}
            {...CAST.maya}
            x={720}
            y={820}
            s={1.08}
            look={1}
            mouth="smile"
            brows="flat"
            talk={mayaTalk}
            armR={mayaTalk ? 62 : 48}
            handR={
              <g transform="translate(15 -95) scale(0.30)">
                <ReceiptPaper x={0} y={0} rot={4} title="NEW BILL" lines={[["1 MONOLITH", "$4,890"]]} total="-90%" totalColor="#16a34a" />
              </g>
            }
          />
          <Guy f={f} {...CAST.founder} x={1330} y={760} s={1.0} seated look={-1} eyes="wide" mouth="o" brows="up" />
        </StartupOffice>
      </Stage>
    </Cam>
  );
};

export const Outro: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.outro)) return null;
  const t = f - SC.outro[0];
  const dur = SC.outro[1] - SC.outro[0];
  const stampPop = pop(t, 4, 10);

  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.0]} to={[960, 540, 1.05]} drift={0} f={f}>
      <Stage>
        <FlatLayDesk f={f}>
          <g transform={`translate(730 220)`}>
            <ReceiptPaper
              x={0}
              y={0}
              rot={-2}
              w={460}
              title="ARCHITECTURE AUDIT"
              lines={[
                ["KITCHENS CLOSED", "11 OF 12"],
                ["DEPLOY TIME", "10x FASTER"],
                ["MONTHLY BILL", "$4,890"],
              ]}
              total="-90% COST"
              totalColor="#16a34a"
            />
            {stampPop > 0.1 && (
              <g transform={`translate(230 420) rotate(-6) scale(${stampPop})`}>
                <rect x={-165} y={-40} width={330} height={80} rx={10} fill="#dcfce7" stroke="#16a34a" strokeWidth={6} />
                <text x={0} y={14} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={38} fill="#15803d">
                  ONE MONOLITH
                </text>
              </g>
            )}
          </g>
        </FlatLayDesk>
      </Stage>
    </Cam>
  );
};
