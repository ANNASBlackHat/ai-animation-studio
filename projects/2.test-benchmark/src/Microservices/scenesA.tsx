import React from "react";
import { interpolate } from "remotion";
import { CEO, EXTRA_DEV, FOUNDER, MAYA } from "./cast";
import { GuyPro, O } from "./guyPro";
import {
  CamPro,
  clamp,
  Cloud,
  Crate,
  ease,
  easeIO,
  FocusLayer,
  hand,
  lerp,
  LowerThirdBadge,
  OtsShoulder,
  ParallaxLayer,
  pop,
  rnd,
  sign,
  Skyline,
  Stage,
  staggerPop,
  TickerCounter,
  WhipPanOverlay,
} from "./kit";
import { PagerProp, StartupOffice } from "./sets";
import { SC, W } from "./timing";

type P = { f: number };
const inWin = (f: number, w: readonly [number, number]) => f >= w[0] && f < w[1];

/* ======================= S1: APP EXPLODES INTO 40 MICROSERVICES ======================= */
export const S1Explode: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.s1_explode)) return null;
  const t = f - SC.s1_explode[0];
  const dur = SC.s1_explode[1] - SC.s1_explode[0];
  const split = easeIO(f, W(1.55), 18);
  const snap = easeIO(f, W(3.05), 10);
  const crateScale = pop(t, 4, 10) * (1 - split * 0.85);
  const zoom = lerp(1.0, 1.12, easeIO(t, 0, dur - 18)) + snap * 0.24;

  // 40 tangled microservice boxes arranged in a swirling web around the whiteboard & desk area
  const boxes = new Array(40).fill(0).map((_, i) => {
    const col = i % 8;
    const row = Math.floor(i / 8);
    const angle = (i / 40) * Math.PI * 2;
    const tx = 560 + col * 114 + (rnd(`bx${i}`) - 0.5) * 28;
    const ty = 175 + row * 68 + (rnd(`by${i}`) - 0.5) * 20;
    const sx = 960 + Math.cos(angle) * 40;
    const sy = 440 + Math.sin(angle) * 30;
    const p = staggerPop(f, W(1.6), i, 0.75, 6);
    const x = lerp(sx, tx, split);
    const y = lerp(sy, ty, split);
    const fill = ["#ef4444", "#3b82f6", "#f59e0b", "#8b5cf6", "#10b981"][i % 5];
    return { x, y, p, fill, i };
  });

  return (
    <CamPro t={0} dur={1} from={[960, 480, zoom]} f={f}>
      <Stage>
        <StartupOffice
          f={f}
          year="2026"
          month="JAN"
          crossed={4}
          trashOverflow={1}
          boardContent={
            <g>
              <text x={30} y={48} fontFamily={hand} fontSize={32} fill="#64748b">
                ARCHITECTURE v4.2
              </text>
              {/* Red tangled arrows */}
              {split > 0.25 &&
                boxes.slice(0, 22).map((b, idx) => {
                  const nb = boxes[(idx * 7 + 3) % boxes.length];
                  return (
                    <line
                      key={idx}
                      x1={b.x - 760}
                      y1={b.y - 110}
                      x2={nb.x - 760}
                      y2={nb.y - 110}
                      stroke="#dc2626"
                      strokeWidth={2.5}
                      opacity={0.45 * split}
                    />
                  );
                })}
            </g>
          }
        >
          {/* Central APP crate before splitting */}
          {crateScale > 0.05 && (
            <g transform={`translate(960 560) scale(${crateScale * 1.45})`}>
              <Crate x={0} y={0} />
              <rect x={-70} y={-110} width={140} height={42} rx={6} fill="#18181b" />
              <text x={0} y={-80} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={28} fill="#4ade80">
                APP
              </text>
            </g>
          )}

          {/* 40 microservice boxes */}
          {boxes.map((b) =>
            b.p > 0.02 ? (
              <g key={b.i} transform={`translate(${b.x} ${b.y}) scale(${b.p})`}>
                <rect x={-38} y={-22} width={76} height={44} rx={7} fill={b.fill} stroke={O} strokeWidth={3.5} />
                <text x={0} y={6} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={18} fill="#fff">
                  SVC-{b.i + 1}
                </text>
              </g>
            ) : null,
          )}

          {/* Live SERVICES counter badge */}
          <g transform={`translate(1360 560) scale(${pop(f, W(1.5), 9)})`}>
            <rect x={-160} y={-46} width={320} height={92} rx={12} fill="#18181b" stroke={O} strokeWidth={5} />
            <text x={0} y={-10} textAnchor="middle" fontFamily={hand} fontSize={24} fill="#94a3b8">
              MICROSERVICES
            </text>
            <text x={0} y={32} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={42} fill="#f87171">
              <TickerCounter f={f} from={1} to={40} startF={W(1.65)} dur={28} />
            </text>
          </g>
        </StartupOffice>
      </Stage>
    </CamPro>
  );
};

/* ======================= S2: HOOK CEO (MEDIUM 1.22x) ======================= */
export const S2HookCeo: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.s2_hook_ceo)) return null;
  const t = f - SC.s2_hook_ceo[0];
  const dur = SC.s2_hook_ceo[1] - SC.s2_hook_ceo[0];
  return (
    <CamPro t={t} dur={dur} from={[520, 560, 1.22]} to={[510, 550, 1.28]} curve="linear" f={f}>
      <Stage>
        <StartupOffice
          f={f}
          year="2026"
          month="FEB"
          crossed={6}
          trashOverflow={3}
          boardContent={
            <g>
              <text x={40} y={60} fontFamily={sign} fontWeight={700} fontSize={36} fill="#dc2626">
                40 MICROSERVICES (DECOUPLED!)
              </text>
              {new Array(12).fill(0).map((_, i) => (
                <g key={i} transform={`translate(${65 + (i % 4) * 190} ${130 + Math.floor(i / 4) * 95})`}>
                  <rect x={-55} y={-26} width={110} height={52} rx={7} fill={["#3b82f6", "#ef4444", "#f59e0b", "#8b5cf6"][i % 4]} stroke={O} strokeWidth={3} />
                  <path d="M 55 0 H 125" stroke="#dc2626" strokeWidth={3} strokeDasharray="6 4" />
                </g>
              ))}
            </g>
          }
        >
          <GuyPro f={f} x={450} y={805} s={1.06} {...CEO} seated talk mouth="grin" brows="up" look={1} armR={-30} />
          <GuyPro f={f} x={1220} y={840} s={1.0} {...MAYA} eyebags flip look={-1} mouth="flat" brows="worried" />
        </StartupOffice>
      </Stage>
    </CamPro>
  );
};

/* ======================= S3: HOOK MAYA REVERSE-SHOT (1.55x + OTS + RACK FOCUS) ======================= */
export const S3HookMaya: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.s3_hook_maya)) return null;
  const t = f - SC.s3_hook_maya[0];
  const dur = SC.s3_hook_maya[1] - SC.s3_hook_maya[0];
  // Rack focus: OTS shoulder starts slightly sharp, blurs out smoothly in 8f to focus on Maya
  const rackBlur = lerp(1.5, 7.5, easeIO(t, 2, 10));
  const rattle = Math.sin(f * 2.3) * 3;
  const pct = Math.min(99, Math.floor(88 + ((f * 0.4) % 12)));

  return (
    <CamPro t={t} dur={dur} from={[1200, 565, 1.52]} to={[1215, 555, 1.62]} curve="linear" f={f}>
      <Stage>
        <StartupOffice
          f={f}
          year="2026"
          month="FEB"
          crossed={6}
          trashOverflow={4}
          boardContent={
            <g>
              <text x={40} y={60} fontFamily={sign} fontWeight={700} fontSize={36} fill="#dc2626">
                40 MICROSERVICES (DECOUPLED!)
              </text>
              {new Array(12).fill(0).map((_, i) => (
                <rect key={i} x={20 + (i % 4) * 190} y={104 + Math.floor(i / 4) * 95} width={110} height={52} rx={7} fill={["#3b82f6", "#ef4444", "#f59e0b", "#8b5cf6"][i % 4]} stroke={O} strokeWidth={3} />
              ))}
            </g>
          }
          front={
            <g transform="translate(615 0)">
              <OtsShoulder side="left" blur={rackBlur} />
            </g>
          }
        >
          <FocusLayer blur={0}>
            {/* Maya with eyebags, counter-flipped pager in hand, rattling laptop on stand */}
            <GuyPro
              f={f}
              x={1285}
              y={845}
              s={1.04}
              {...MAYA}
              eyebags
              flip
              talk={f >= W(6.06) && f < W(9.0)}
              brows="worried"
              mouth="flat"
              look={-1}
              armR={55}
              armLenR={72}
              handR={
                <g transform="scale(-1 1)">
                  <PagerProp x={0} y={-24} f={f} alert rot={10} />
                </g>
              }
            />
            {/* Laptop on cart */}
            <g transform={`translate(${960 + rattle} 720)`}>
              <rect x={-95} y={120} width={190} height={18} rx={4} fill="#64748b" stroke={O} strokeWidth={4} />
              <rect x={-8} y={138} width={16} height={106} fill="#475569" stroke={O} strokeWidth={4} />
              <rect x={-82} y={0} width={164} height={116} rx={8} fill="#1e293b" stroke={O} strokeWidth={4} />
              <rect x={-70} y={12} width={140} height={86} rx={4} fill="#0f172a" />
              <text x={0} y={48} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={22} fill="#fbbf24">
                LOADING...
              </text>
              <text x={0} y={82} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={28} fill="#ef4444">
                {pct}%
              </text>
            </g>
          </FocusLayer>
        </StartupOffice>
      </Stage>
    </CamPro>
  );
};

/* ======================= S5: NETFLIX 800+ SERVICES ======================= */
export const S5Netflix: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.s5_netflix)) return null;
  const t = f - SC.s5_netflix[0];
  const dur = SC.s5_netflix[1] - SC.s5_netflix[0];
  const whip = interpolate(f, [SC.s5_netflix[1] - 8, SC.s5_netflix[1]], [0, 1], clamp);
  const badgeP = pop(t, 6, 10);

  return (
    <>
      <CamPro t={t} dur={dur} from={[960, 560, 1.0]} to={[960, 500, 1.15]} curve="linear" f={f}>
        <Stage>
          <defs>
            <linearGradient id="nfSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#dbeafe" />
              <stop offset="1" stopColor="#f1f5f9" />
            </linearGradient>
          </defs>
          <rect width={1920} height={1080} fill="url(#nfSky)" />
          <Cloud x={280 + f * 0.4} y={140} s={1.0} />
          <Cloud x={1560 + f * 0.3} y={180} s={0.9} />
          <g style={{ filter: "blur(6px)", opacity: 0.7 }}>
            <Skyline y={840} mode="day" seed="nfbg" h={380} tone="#cbd5e1" f={f} />
          </g>
          {/* Ground */}
          <rect x={0} y={830} width={1920} height={250} fill="#cbd5e1" stroke={O} strokeWidth={5} />
          {/* Giant Enterprise Tower */}
          <g transform="translate(960 830)">
            <ellipse cx={0} cy={10} rx={360} ry={28} fill="rgba(0,0,0,0.18)" />
            <rect x={-300} y={-680} width={600} height={680} rx={12} fill="#1e293b" stroke={O} strokeWidth={6} />
            <rect x={-270} y={-640} width={540} height={110} rx={8} fill="#dc2626" stroke={O} strokeWidth={4} />
            <text x={0} y={-565} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={62} fill="#fff">
              800+ SERVICES
            </text>
            {/* Glowing server grid */}
            {new Array(24).fill(0).map((_, i) => {
              const gx = -240 + (i % 6) * 84;
              const gy = -490 + Math.floor(i / 6) * 105;
              const p = staggerPop(t, 4, i, 1.2, 6);
              return (
                <g key={i} transform={`translate(${gx} ${gy}) scale(${p})`}>
                  <rect width={64} height={82} rx={6} fill="#334155" stroke={O} strokeWidth={3} />
                  <circle cx={18} cy={22} r={5} fill={(Math.floor(f / 5) + i) % 3 === 0 ? "#4ade80" : "#38bdf8"} />
                  <path d="M 12 46 H 52 M 12 60 H 44" stroke="#94a3b8" strokeWidth={4} strokeLinecap="round" />
                </g>
              );
            })}
          </g>

          {/* Swarm of engineers around base */}
          {new Array(8).fill(0).map((_, i) => {
            const dx = 320 + i * 180 + Math.sin(f * 0.08 + i) * 14;
            return <GuyPro key={i} f={f} x={dx} y={910} s={0.58} {...EXTRA_DEV(i)} walk={f + i * 7} />;
          })}

          <LowerThirdBadge name="BIG TECH BLUEPRINT" org="1,000+ Engineers · Global Scale" accent="#dc2626" p={badgeP} x={90} y={890} />
        </Stage>
      </CamPro>
      <WhipPanOverlay progress={whip} dir="left" />
    </>
  );
};

/* ======================= S6: 5 ENGINEERS & 10 USERS ======================= */
export const S6FiveDevs: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.s6_five_devs)) return null;
  const t = f - SC.s6_five_devs[0];
  const dur = SC.s6_five_devs[1] - SC.s6_five_devs[0];
  const manualDrop = ease(f, W(14.9), 8);
  const manualY = lerp(-240, 725, manualDrop);
  const usersPop = pop(f, W(15.25), 8);

  return (
    <CamPro t={t} dur={dur} from={[960, 560, 1.0]} to={[960, 575, 1.12]} curve="snapIn" f={f}>
      <Stage>
        <rect width={1920} height={1080} fill="#f5f1e6" />
        {/* Blurred wall backdrop */}
        <g style={{ filter: "blur(5px)", opacity: 0.55 }}>
          <rect x={140} y={110} width={1640} height={480} rx={12} fill="#e2dccb" />
        </g>
        <rect x={0} y={810} width={1920} height={270} fill="#d1c4ad" stroke={O} strokeWidth={5} />

        {/* 5 Engineers popping in one by one */}
        {[0, 1, 2, 3, 4].map((i) => {
          const p = staggerPop(f, W(14.3), i, 4, 7);
          const x = 440 + i * 260;
          return (
            <g key={i} transform={`translate(${x} 760) scale(${p}) translate(${-x} -760)`}>
              <GuyPro f={f} x={x} y={760} s={0.92} {...EXTRA_DEV(i)} brows="up" mouth="o" />
            </g>
          );
        })}

        {/* Folding Startup Table */}
        <g transform="translate(300 715)">
          <ellipse cx={660} cy={155} rx={680} ry={22} fill="rgba(0,0,0,0.18)" />
          <rect x={0} y={0} width={1320} height={36} rx={6} fill="#e5e7eb" stroke={O} strokeWidth={5} />
          <path d="M 90 36 L 60 150 M 1230 36 L 1260 150" stroke={O} strokeWidth={8} strokeLinecap="round" />
        </g>

        {/* Giant K8S Manual on left side of table (doesn't cover faces) */}
        <g transform={`translate(620 ${manualY}) rotate(-2)`}>
          <rect x={-145} y={-76} width={290} height={152} rx={8} fill="#2563eb" stroke={O} strokeWidth={6} />
          <rect x={-135} y={-66} width={270} height={132} rx={4} fill="#3b82f6" />
          <text x={0} y={-8} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={40} fill="#fff">
            K8S GUIDE
          </text>
          <text x={0} y={36} textAnchor="middle" fontFamily={hand} fontSize={28} fill="#dbeafe">
            900 PAGES · YAML
          </text>
        </g>

        {/* USERS: 10 badge on right side of table */}
        <g transform={`translate(1310 710) scale(${usersPop})`}>
          <rect x={-160} y={-64} width={320} height={128} rx={12} fill="#18181b" stroke={O} strokeWidth={5} />
          <text x={0} y={-10} textAnchor="middle" fontFamily={hand} fontSize={28} fill="#94a3b8">
            TOTAL USERS
          </text>
          <text x={0} y={42} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={54} fill="#fbbf24">
            10
          </text>
        </g>
      </Stage>
    </CamPro>
  );
};

/* ======================= S7: PIZZA KITCHEN FOUNDER (1.25x) ======================= */
export const S7PizzaFounder: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.s7_pizza_founder)) return null;
  const t = f - SC.s7_pizza_founder[0];
  const dur = SC.s7_pizza_founder[1] - SC.s7_pizza_founder[0];
  return (
    <CamPro t={t} dur={dur} from={[520, 560, 1.24]} to={[530, 550, 1.3]} curve="linear" f={f}>
      <Stage>
        <rect width={1920} height={1080} fill="#fef3c7" />
        {/* Blurred kitchen shelf */}
        <g style={{ filter: "blur(5px)", opacity: 0.7 }}>
          <rect x={120} y={180} width={1680} height={24} fill="#b45309" />
          <circle cx={340} cy={140} r={42} fill="#dc2626" />
          <circle cx={520} cy={140} r={42} fill="#16a34a" />
        </g>
        <rect x={0} y={780} width={1920} height={300} fill="#d6d3d1" stroke={O} strokeWidth={5} />
        <text x={460} y={240} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={54} fill="#b45309">
          PIZZA KITCHEN
        </text>
        <GuyPro f={f} x={520} y={840} s={1.08} {...FOUNDER} talk brows="worried" look={1} armR={80} />
        {/* Giant stopwatch */}
        <g transform="translate(860 440)">
          <circle cx={0} cy={0} r={88} fill="#fff" stroke={O} strokeWidth={6} />
          <text x={0} y={16} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={44} fill="#dc2626">
            2.0s
          </text>
        </g>
      </Stage>
    </CamPro>
  );
};

/* ======================= S8: PIZZA KITCHEN 2.5D PARALLAX DOLLY ======================= */
export const S8PizzaMaya: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.s8_pizza_maya)) return null;
  const t = f - SC.s8_pizza_maya[0];
  const dur = SC.s8_pizza_maya[1] - SC.s8_pizza_maya[0];
  const camX = lerp(0, -240, easeIO(t, 0, dur));
  const bikeX = lerp(420, 1380, easeIO(t, 4, dur - 8));

  return (
    <CamPro t={t} dur={dur} from={[980, 560, 1.08]} to={[1020, 560, 1.18]} curve="linear" f={f}>
      <Stage>
        <rect width={1920} height={1080} fill="#fef3c7" />
        {/* Layer 0: Far BG Kitchen Wall (0.35x parallax, blurred) */}
        <ParallaxLayer camX={camX} depth={0.35} blur={5} opacity={0.8}>
          <rect x={100} y={150} width={1900} height={24} fill="#92400e" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={240 + i * 320} y={60} width={120} height={90} rx={8} fill="#fde68a" stroke={O} strokeWidth={3} />
          ))}
        </ParallaxLayer>

        {/* Layer 1: Midground Stations (0.65x parallax) */}
        <ParallaxLayer camX={camX} depth={0.65}>
          {/* Station 1: Cheese Shack */}
          <g transform="translate(320 480)">
            <rect x={-130} y={-140} width={260} height={260} rx={12} fill="#fde047" stroke={O} strokeWidth={5} />
            <text x={0} y={-60} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={36} fill={O}>
              CHEESE
            </text>
            <text x={0} y={-10} textAnchor="middle" fontFamily={hand} fontSize={30} fill="#78350f">
              SERVICE A
            </text>
          </g>
          {/* Dotted mail path */}
          <path d="M 460 460 H 1340" stroke="#dc2626" strokeWidth={6} strokeDasharray="16 12" />
          {/* Station 2: Oven */}
          <g transform="translate(1480 480)">
            <rect x={-130} y={-140} width={260} height={260} rx={12} fill="#fb923c" stroke={O} strokeWidth={5} />
            <text x={0} y={-60} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={36} fill="#fff">
              OVEN
            </text>
            <text x={0} y={-10} textAnchor="middle" fontFamily={hand} fontSize={30} fill="#7c2d12">
              SERVICE B
            </text>
          </g>
        </ParallaxLayer>

        {/* Floor */}
        <rect x={-200} y={810} width={2400} height={270} fill="#d6d3d1" stroke={O} strokeWidth={5} />

        {/* Layer 2: Foreground Delivery Scooter + Maya (1.0x parallax) */}
        <ParallaxLayer camX={camX} depth={1.0}>
          {/* Mail scooter carrying CHEESE envelope */}
          <g transform={`translate(${bikeX} 785)`}>
            <ellipse cx={0} cy={14} rx={80} ry={12} fill="rgba(0,0,0,0.22)" />
            <circle cx={-48} cy={-16} r={22} fill="#18181b" stroke={O} strokeWidth={4} />
            <circle cx={48} cy={-16} r={22} fill="#18181b" stroke={O} strokeWidth={4} />
            <rect x={-64} y={-90} width={128} height={68} rx={10} fill="#ef4444" stroke={O} strokeWidth={4} />
            <rect x={-52} y={-152} width={104} height={62} rx={6} fill="#fef08a" stroke={O} strokeWidth={4} />
            <path d="M -52 -152 L 0 -116 L 52 -152" fill="none" stroke={O} strokeWidth={3.5} />
            <text x={0} y={-100} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={22} fill="#b45309">
              CHEESE
            </text>
          </g>

          {/* Maya holding envelope */}
          <GuyPro
            f={f}
            x={1450}
            y={845}
            s={1.02}
            {...MAYA}
            eyebags
            flip
            talk
            look={-1}
            brows="flat"
            armR={55}
            handR={
              <g>
                <rect x={-30} y={-24} width={60} height={40} rx={4} fill="#fef08a" stroke={O} strokeWidth={3.5} />
                <path d="M -30 -24 L 0 -2 L 30 -24" fill="none" stroke={O} strokeWidth={3} />
              </g>
            }
          />
        </ParallaxLayer>
      </Stage>
    </CamPro>
  );
};
