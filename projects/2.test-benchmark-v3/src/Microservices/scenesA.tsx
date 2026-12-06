import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { BotSprite, CAST, Guy } from "./guy";
import {
  Cam,
  clamp,
  Cloud,
  ease,
  easeIO,
  hand,
  lerp,
  mono,
  O,
  ParallaxLayer,
  pop,
  sans,
  Stage,
  staggerPop,
  TextCard,
  WhipPan,
} from "./kit";
import { BalanceScale, BurgerProp, ReceiptPaper, TickerCounter } from "./props";
import { FlatLayDesk, KitchenStreet, ServerCorridor, StartupOffice } from "./sets";
import { CARD_A_WORDS, isSpeaking, SC } from "./timing";

type P = { f: number };
const inWin = (f: number, w: readonly [number, number]) => f >= w[0] && f < w[1];

/* ======================= 1. INTRO: ONE MONOLITH CUBE -> CRACKS ======================= */
export const IntroBox: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.introBox)) return null;
  const t = f - SC.introBox[0];
  const dur = SC.introBox[1] - SC.introBox[0];
  const cubePop = pop(t, 0, 10);
  const crack = ease(t, 28, 12);
  const shake = crack > 0.05 && crack < 0.9 ? 10 : 0;

  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.0]} to={[960, 540, 1.24]} drift={0} shake={shake} f={f}>
      <Stage>
        <defs>
          <linearGradient id="studioWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#efeae0" />
            <stop offset="100%" stopColor="#dfd7c6" />
          </linearGradient>
          <linearGradient id="monoCube" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4ade80" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>
        </defs>
        <rect width={1920} height={1080} fill="url(#studioWall)" />
        {/* Grounded tabletop */}
        <rect x={0} y={760} width={1920} height={320} fill="#c8b69b" stroke={O} strokeWidth={4.5} />
        <ellipse cx={960} cy={765} rx={210} ry={22} fill="rgba(0,0,0,0.18)" />
        {/* Monolith Cube */}
        <g transform={`translate(960 560) scale(${cubePop})`}>
          <g transform={`translate(${-crack * 14} 0) rotate(${-crack * 5})`}>
            <rect x={-165} y={-165} width={165} height={330} rx={18} fill="url(#monoCube)" stroke={O} strokeWidth={6} />
            <path d="M -146 -145 V 145" stroke="rgba(255,255,255,0.28)" strokeWidth={5} strokeLinecap="round" />
          </g>
          <g transform={`translate(${crack * 14} 0) rotate(${crack * 5})`}>
            <rect x={0} y={-165} width={165} height={330} rx={18} fill="url(#monoCube)" stroke={O} strokeWidth={6} />
          </g>
          <text x={0} y={-18} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={44} fill="#ffffff">
            ONE APP
          </text>
          <text x={0} y={36} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={26} fill="#dcfce7">
            MONOLITH
          </text>
          {/* Crack jagged line */}
          {crack > 0.02 && (
            <path
              d="M 0 -165 L -16 -90 L 18 -20 L -14 55 L 12 125 L 0 165"
              stroke="#fef08a"
              strokeWidth={7}
              fill="none"
              strokeLinecap="round"
              strokeDasharray="400"
              strokeDashoffset={400 * (1 - crack)}
            />
          )}
        </g>
      </Stage>
    </Cam>
  );
};

/* ======================= 2. FORTY TINY MICROSERVICES ======================= */
export const FortyNodes: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.fortyNodes)) return null;
  const t = f - SC.fortyNodes[0];
  const dur = SC.fortyNodes[1] - SC.fortyNodes[0];
  const cols = 8;
  const rows = 5; // 8 * 5 = 40 exact micro-nodes!

  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.18]} to={[960, 540, 1.0]} drift={0} f={f}>
      <Stage>
        <rect width={1920} height={1080} fill="#ebe6da" />
        <rect x={0} y={840} width={1920} height={240} fill="#cbb99e" stroke={O} strokeWidth={4.5} />
        <text x={960} y={135} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={48} fill="#18181b">
          40 MICROSERVICES
        </text>
        {/* Spaghetti lines between nodes */}
        {new Array(39).fill(0).map((_, i) => {
          const r1 = Math.floor(i / cols);
          const c1 = i % cols;
          const r2 = Math.floor(((i * 7 + 3) % 40) / cols);
          const c2 = (i * 7 + 3) % cols;
          const x1 = 330 + c1 * 180;
          const y1 = 235 + r1 * 130;
          const x2 = 330 + c2 * 180;
          const y2 = 235 + r2 * 130;
          const vis = ease(t, Math.floor(i * 0.5), 6);
          return (
            <path
              key={`l${i}`}
              d={`M ${x1} ${y1} Q ${(x1 + x2) / 2} ${Math.min(y1, y2) - 35} ${x2} ${y2}`}
              stroke="#ef4444"
              strokeWidth={2.5}
              opacity={0.45 * vis}
              fill="none"
            />
          );
        })}
        {/* 40 staggered nodes */}
        {new Array(40).fill(0).map((_, i) => {
          const r = Math.floor(i / cols);
          const c = i % cols;
          const x = 330 + c * 180;
          const y = 235 + r * 130;
          const sc = staggerPop(t, 0, 0.55, i, 7);
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${sc})`}>
              <rect x={-54} y={-32} width={108} height={64} rx={10} fill="#fee2e2" stroke={O} strokeWidth={3.5} />
              <text x={0} y={7} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={20} fill="#991b1b">
                SVC-{i + 1}
              </text>
            </g>
          );
        })}
      </Stage>
    </Cam>
  );
};

/* ======================= 3. SCALE TO THE MOON (ROCKET STAGE) ======================= */
export const RocketMoon: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.rocket)) return null;
  const t = f - SC.rocket[0];
  const dur = SC.rocket[1] - SC.rocket[0];
  const launch = easeIO(t, 4, dur - 10);
  const rocketY = lerp(740, 260, launch);

  return (
    <Cam
      t={t}
      dur={dur}
      from={[960, 580, 1.0]}
      to={[960, 440, 1.15]}
      snap={{ at: Math.max(1, dur - 7), dur: 7, zoom: 1.45, cx: 960, cy: 320 }}
      drift={0}
      f={f}
    >
      <Stage>
        <defs>
          <linearGradient id="duskSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
        </defs>
        <rect width={1920} height={1080} fill="url(#duskSky)" />
        {/* Moon */}
        <circle cx={1380} cy={250} r={105} fill="#fef3c7" stroke={O} strokeWidth={5} />
        <circle cx={1345} cy={225} r={18} fill="#fde68a" />
        <circle cx={1415} cy={275} r={24} fill="#fde68a" />
        {/* Far clouds & pad */}
        <Cloud x={340} y={240} s={0.9} c="#cbd5e1" />
        <rect x={0} y={840} width={1920} height={240} fill="#334155" stroke={O} strokeWidth={5} />
        <rect x={820} y={660} width={36} height={180} fill="#64748b" stroke={O} strokeWidth={4} />
        <rect x={760} y={810} width={400} height={34} fill="#475569" stroke={O} strokeWidth={4} />
        {/* Exhaust plume */}
        <ellipse cx={960} cy={rocketY + 125} rx={42 + Math.sin(f) * 8} ry={80} fill="#fb923c" opacity={0.85} />
        <ellipse cx={960} cy={rocketY + 100} rx={24} ry={50} fill="#fef08a" />
        {/* Rocket */}
        <g transform={`translate(960 ${rocketY})`}>
          <path d="M -48 60 L -78 110 H -36 Z M 48 60 L 78 110 H 36 Z" fill="#dc2626" stroke={O} strokeWidth={4.5} />
          <path d="M 0 -130 C 48 -60, 52 20, 44 84 H -44 C -52 20, -48 -60, 0 -130 Z" fill="#f8fafc" stroke={O} strokeWidth={5} />
          <circle cx={0} cy={-25} r={22} fill="#38bdf8" stroke={O} strokeWidth={4} />
          <text x={0} y={48} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={26} fill="#18181b">
            SCALE
          </text>
        </g>
      </Stage>
    </Cam>
  );
};

/* ======================= 4. FLAT-LAY DESK: EXPLODING CLOUD BILL ======================= */
export const FlatBill: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.flatBill)) return null;
  const t = f - SC.flatBill[0];
  const dur = SC.flatBill[1] - SC.flatBill[0];
  const slideY = lerp(220, -40, ease(t, 0, 18));
  const billAmt = Math.round(lerp(420, 48900, ease(t, 4, dur - 10)));

  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.0]} to={[960, 500, 1.12]} drift={0} f={f}>
      <Stage>
        <FlatLayDesk f={f}>
          <g transform={`translate(740 ${160 + slideY})`}>
            <ReceiptPaper
              x={0}
              y={0}
              rot={-3}
              w={460}
              title="AWS CLOUD INVOICE"
              lines={[
                ["42 MICROSERVICES", "$12,400"],
                ["NAT GATEWAY HOPS", "$18,900"],
                ["INTER-AZ TRAFFIC", "$17,600"],
              ]}
              total={`$${billAmt.toLocaleString("en-US")}`}
              totalColor="#dc2626"
              stamp={t > dur * 0.55 ? "OVER BUDGET" : undefined}
            />
          </g>
        </FlatLayDesk>
      </Stage>
    </Cam>
  );
};

/* ======================= 5. BLACK BREATHER CARD A ======================= */
export const CardA: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.cardA)) return null;
  return <TextCard f={f} lines={[{ words: CARD_A_WORDS, from: SC.cardA[0], to: SC.cardA[1] }]} />;
};

/* ======================= 6. HOOK OFFICE: MAYA & FOUNDER (+ WHIP PAN OUT) ======================= */
const OneKitchenContent: React.FC<{ f: number; camX: number }> = ({ f, camX }) => (
  <Stage>
    <KitchenStreet f={f} camX={camX} mode="one" />
    <ParallaxLayer depth={1.0} camX={camX}>
      <Guy f={f} {...CAST.chef} x={840} y={820} s={1.08} look={1} mouth="smile" armR={55} />
      <BurgerProp x={960} y={705} s={1.6} />
    </ParallaxLayer>
  </Stage>
);

export const HookMaya: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.hookMaya)) return null;
  const t = f - SC.hookMaya[0];
  const dur = SC.hookMaya[1] - SC.hookMaya[0];
  const mayaTalk = isSpeaking(f, "maya");

  return (
    <Cam t={t} dur={dur} from={[960, 560, 1.0]} to={[820, 550, 1.14]} f={f}>
      <Stage>
        <StartupOffice f={f} boardMode="chaos" billText="$4,200/mo" billColor="#f59e0b" trashCount={3} calendarXs={4}>
          <Guy
            f={f}
            {...CAST.maya}
            x={520}
            y={820}
            s={1.06}
            look={1}
            brows="worried"
            mouth="frown"
            talk={mayaTalk}
            armR={mayaTalk ? 65 : 42}
            handR={<rect x={-18} y={-24} width={38} height={26} rx={4} fill="#cbd5e1" stroke={O} strokeWidth={3} />}
          />
          <Guy f={f} {...CAST.founder} x={1330} y={760} s={1.0} seated look={-1} mouth="grin" brows="up" />
        </StartupOffice>
      </Stage>
    </Cam>
  );
};

export const HookFounder: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.hookFounder)) return null;
  const t = f - SC.hookFounder[0];
  const dur = SC.hookFounder[1] - SC.hookFounder[0];
  const whipFrames = 7;
  const inWhip = t >= dur - whipFrames;
  const founderTalk = isSpeaking(f, "founder");
  const billVal = Math.round(lerp(4200, 9800, ease(t, 0, dur - 8)));

  const founderScene = (
    <Cam t={t} dur={dur} from={[1310, 520, 1.48]} to={[1335, 510, 1.54]} f={f}>
      <Stage>
        <StartupOffice
          f={f}
          boardMode="chaos"
          billText={`$${billVal.toLocaleString("en-US")}/mo`}
          billColor="#ef4444"
          trashCount={4}
          calendarXs={5}
        >
          <Guy f={f} {...CAST.maya} x={520} y={820} s={1.06} look={1} brows="worried" mouth="flat" />
          <Guy
            f={f}
            {...CAST.founder}
            x={1330}
            y={760}
            s={1.0}
            seated
            look={-1}
            mouth="grin"
            brows="up"
            talk={founderTalk}
            armL={founderTalk ? 95 : 48}
          />
        </StartupOffice>
      </Stage>
    </Cam>
  );

  if (inWhip) {
    const p = (t - (dur - whipFrames)) / whipFrames;
    return <WhipPan progress={p} dir={1} outgoing={founderScene} incoming={<OneKitchenContent f={f} camX={-120} />} />;
  }
  return founderScene;
};

/* ======================= 7. ONE KITCHEN -> 12 KITCHENS -> TRAFFIC HOP ======================= */
export const OneKitchen: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.oneKitchen)) return null;
  const t = f - SC.oneKitchen[0];
  const dur = SC.oneKitchen[1] - SC.oneKitchen[0];
  const camX = lerp(-120, 120, easeIO(t, 0, dur));
  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.0]} to={[960, 540, 1.06]} drift={0} f={f}>
      <OneKitchenContent f={f} camX={camX} />
    </Cam>
  );
};

export const TwelveKitchens: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.twelveKitchens)) return null;
  const t = f - SC.twelveKitchens[0];
  const dur = SC.twelveKitchens[1] - SC.twelveKitchens[0];
  const camX = lerp(-60, 110, easeIO(t, 0, dur));
  const count = Math.min(12, Math.max(1, Math.floor(lerp(1, 13, ease(t, 2, 42)))));
  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.0]} to={[960, 560, 1.04]} drift={0} f={f}>
      <Stage>
        <KitchenStreet f={f} camX={camX} mode="twelve" stallsVisible={count} />
      </Stage>
    </Cam>
  );
};

export const BurgerBun: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.burgerBun)) return null;
  const t = f - SC.burgerBun[0];
  const dur = SC.burgerBun[1] - SC.burgerBun[0];
  const bounce = pop(t, 4, 10);
  return (
    <Cam t={t} dur={dur} from={[360, 740, 1.38]} to={[400, 760, 1.46]} drift={0} f={f}>
      <Stage>
        <KitchenStreet f={f} camX={0} mode="twelve" stallsVisible={12} courierX={240} />
        <g transform={`translate(240 770) scale(${bounce})`}>
          <BurgerProp x={0} y={0} s={1.35} />
        </g>
      </Stage>
    </Cam>
  );
};

const BotCorridorContent: React.FC<{ f: number; camX: number; botX: number; led: string; talk: boolean }> = ({
  f,
  camX,
  botX,
  led,
  talk,
}) => (
  <Stage>
    <ServerCorridor f={f} camX={camX}>
      <BotSprite f={f} x={botX} y={810} s={1.08} ledText={led} talk={talk} />
    </ServerCorridor>
  </Stage>
);

export const TrafficHop: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.trafficHop)) return null;
  const t = f - SC.trafficHop[0];
  const dur = SC.trafficHop[1] - SC.trafficHop[0];
  const whipFrames = 7;
  const inWhip = t >= dur - whipFrames;
  const courierX = lerp(240, 1780, easeIO(t, 0, dur - 4));
  const camX = lerp(0, 260, easeIO(t, 0, dur));

  const hopScene = (
    <Cam t={t} dur={dur} from={[960, 560, 1.05]} to={[980, 580, 1.1]} drift={0} f={f}>
      <Stage>
        <KitchenStreet f={f} camX={camX} mode="twelve" stallsVisible={12} courierX={courierX} />
      </Stage>
    </Cam>
  );

  if (inWhip) {
    const p = (t - (dur - whipFrames)) / whipFrames;
    return <WhipPan progress={p} dir={1} outgoing={hopScene} incoming={<BotCorridorContent f={f} camX={0} botX={320} led="120ms" talk={false} />} />;
  }
  return hopScene;
};

/* ======================= 8. BOT CALLING LOGIN / CART / TAX ======================= */
export const BotCalling: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.botCalling)) return null;
  const t = f - SC.botCalling[0];
  const dur = SC.botCalling[1] - SC.botCalling[0];
  const prog = easeIO(t, 0, dur);
  const botX = lerp(320, 1340, prog);
  const camX = lerp(0, 240, prog);
  const msVal = Math.round(lerp(120, 640, prog));
  const botTalk = isSpeaking(f, "bot");
  const steam = interpolate(t, [dur * 0.4, dur], [0, 0.75], clamp);

  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.0]} to={[960, 540, 1.12]} drift={0} f={f}>
      <Stage>
        <ServerCorridor f={f} camX={camX} hot={t > dur * 0.6}>
          <BotSprite f={f} x={botX} y={810} s={1.08} ledText={`${msVal}ms`} ledColor="#fbbf24" talk={botTalk} steam={steam} />
        </ServerCorridor>
      </Stage>
    </Cam>
  );
};
