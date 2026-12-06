import React from "react";
import { interpolate } from "remotion";
import { CEO, FOUNDER, MAYA } from "./cast";
import { GuyPro, O, PacketBot } from "./guyPro";
import {
  CamPro,
  clamp,
  ease,
  easeIO,
  FocusLayer,
  hand,
  lerp,
  LowerThirdBadge,
  MangaImpact,
  OtsShoulder,
  pop,
  rnd,
  sign,
  Stage,
  staggerPop,
  Steam,
  TickerCounter,
  WhipPanOverlay,
} from "./kit";
import { PagerProp, ReceiptCard, StartupOffice } from "./sets";
import { SC, W } from "./timing";

type P = { f: number };
const inWin = (f: number, w: readonly [number, number]) => f >= w[0] && f < w[1];

/* ======================= S9: CODEBASE VS NETWORK HOPS (TORN SPLIT) ======================= */
export const S9CodebaseSplit: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.s9_codebase_split)) return null;
  const t = f - SC.s9_codebase_split[0];
  const dur = SC.s9_codebase_split[1] - SC.s9_codebase_split[0];
  const rightActive = f >= W(24.1);
  const hopPhase = ((f - W(24.2)) % 36) / 36;
  const pan = easeIO(f, W(23.8), 16);
  const cx = lerp(740, 1140, pan);

  return (
    <CamPro t={t} dur={dur} from={[cx, 540, 1.08]} to={[cx, 540, 1.06]} curve="linear" f={f}>
      <Stage>
        {/* Left: Monolith nanosecond call */}
        <rect x={0} y={0} width={960} height={1080} fill="#ecfdf5" />
        <g transform="translate(480 490)">
          <rect x={-300} y={-230} width={600} height={460} rx={20} fill="#d1fae5" stroke={O} strokeWidth={6} />
          <text x={0} y={-155} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={44} fill="#065f46">
            ONE CODEBASE
          </text>
          <rect x={-230} y={-95} width={200} height={110} rx={10} fill="#fff" stroke={O} strokeWidth={4} />
          <text x={-130} y={-30} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={32} fill={O}>
            auth()
          </text>
          <rect x={30} y={-95} width={200} height={110} rx={10} fill="#fff" stroke={O} strokeWidth={4} />
          <text x={130} y={-30} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={32} fill={O}>
            bill()
          </text>
          {/* Instant arrow */}
          <path d="M -25 -40 H 25" stroke="#16a34a" strokeWidth={8} strokeLinecap="round" />
          <rect x={-190} y={65} width={380} height={90} rx={12} fill="#16a34a" stroke={O} strokeWidth={4} />
          <text x={0} y={122} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={42} fill="#fff">
            0.0001 ms
          </text>
        </g>

        {/* Right: Microservices network hops */}
        <rect x={960} y={0} width={960} height={1080} fill="#fef2f2" />
        <g transform="translate(1440 490)" opacity={rightActive ? 1 : 0.45}>
          <text x={0} y={-285} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={44} fill="#991b1b">
            NETWORK HOPS
          </text>
          {[
            { x: -290, y: -130, lbl: "API", ms: "50ms" },
            { x: 0, y: -130, lbl: "AUTH", ms: "80ms" },
            { x: 290, y: -130, lbl: "BILLING", ms: "120ms" },
            { x: 0, y: 140, lbl: "AUDIT", ms: "190ms" },
          ].map((s, i) => {
            const p = rightActive ? staggerPop(f, W(24.2), i, 4, 8) : 0.85;
            return (
              <g key={i} transform={`translate(${s.x} ${s.y}) scale(${p})`}>
                <rect x={-96} y={-58} width={192} height={116} rx={12} fill="#fff" stroke={O} strokeWidth={5} />
                <text x={0} y={-8} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={30} fill={O}>
                  {s.lbl}
                </text>
                <text x={0} y={34} textAnchor="middle" fontFamily={hand} fontSize={28} fill="#dc2626">
                  +{s.ms}
                </text>
              </g>
            );
          })}
          {/* Dotted HTTP lines + traveling packet */}
          <path d="M -190 -130 H -100 M 100 -130 H 190 M 290 -70 L 100 140" stroke="#dc2626" strokeWidth={5} strokeDasharray="10 8" fill="none" />
          {rightActive && (
            <circle cx={lerp(-290, 290, hopPhase)} cy={-130} r={14} fill="#ef4444" stroke={O} strokeWidth={3} />
          )}
        </g>

        {/* Torn paper divider */}
        <path
          d="M 960 0 L 948 140 L 972 280 L 950 420 L 970 560 L 948 700 L 972 840 L 952 980 L 960 1080"
          stroke={O}
          strokeWidth={10}
          fill="none"
          strokeLinejoin="round"
        />
      </Stage>
    </CamPro>
  );
};

/* ======================= S10: PACKET BOT SELF-TALK + TIMEOUT MANGA IMPACT ======================= */
export const S10PacketRun: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.s10_packet_run)) return null;
  const t = f - SC.s10_packet_run[0];
  const dur = SC.s10_packet_run[1] - SC.s10_packet_run[0];
  const impactStart = W(30.35);
  const impactEnd = impactStart + 7; // 0.23s B&W manga impact frame

  if (f >= impactStart && f < impactEnd) {
    return <MangaImpact f={f} label="TIMEOUT 504!" sub="RETRYING ALL 40..." />;
  }

  const broken = f >= impactEnd;
  const botX = lerp(340, 1480, easeIO(t, 4, impactStart - SC.s10_packet_run[0]));
  const ms = Math.round(lerp(12, 840, easeIO(t, 4, dur - 12)));
  const shake = broken ? 14 : 0;

  return (
    <CamPro
      t={t}
      dur={dur}
      from={[botX * 0.45 + 500, 560, 1.05]}
      to={[broken ? 1420 : 1200, 540, broken ? 1.48 : 1.18]}
      curve="linear"
      shake={shake}
      f={f}
    >
      <Stage>
        <rect width={1920} height={1080} fill="#f1f5f9" />
        {/* Far BG blurred server racks */}
        <g style={{ filter: "blur(6px)", opacity: 0.5 }}>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={180 + i * 360} y={140} width={180} height={560} rx={8} fill="#94a3b8" />
          ))}
        </g>

        {/* Floor track */}
        <rect x={0} y={800} width={1920} height={280} fill="#cbd5e1" stroke={O} strokeWidth={5} />

        {/* 3 Service Booths: AUTH, BILLING, AUDIT */}
        {[
          { x: 420, name: "AUTH", col: "#3b82f6" },
          { x: 960, name: "BILLING", col: "#8b5cf6" },
          { x: 1500, name: "AUDIT", col: "#ef4444" },
        ].map((b, i) => (
          <g key={i} transform={`translate(${b.x} 430)`}>
            <rect x={-130} y={-140} width={260} height={220} rx={14} fill="#fff" stroke={O} strokeWidth={5} />
            <rect x={-130} y={-140} width={260} height={64} rx={10} fill={b.col} stroke={O} strokeWidth={5} />
            <text x={0} y={-96} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={36} fill="#fff">
              {b.name}
            </text>
            <text x={0} y={24} textAnchor="middle" fontFamily={hand} fontSize={32} fill={broken && i === 2 ? "#dc2626" : "#475569"}>
              {broken && i === 2 ? "CRASHED!" : "WAITING..."}
            </text>
          </g>
        ))}

        {/* Packet Bot running across booths with steam & live LED */}
        <PacketBot
          f={f}
          x={broken ? 1420 : botX}
          y={800}
          s={1.08}
          ledTop={`${ms}ms`}
          ledBot={broken ? "ERR 504" : `$${Math.round(lerp(1, 420, t / dur))}`}
          ledColor={ms > 400 || broken ? "#f87171" : "#4ade80"}
          steam={t > 24}
          panic={t > 36}
          talk
        />

        {/* Cracked glass overlay on timeout */}
        {broken && (
          <g stroke="#dc2626" strokeWidth={6} fill="none" opacity={0.85}>
            <path d="M 1420 500 L 1320 390 M 1420 500 L 1540 380 M 1420 500 L 1570 590 M 1420 500 L 1280 580" />
          </g>
        )}
      </Stage>
    </CamPro>
  );
};

/* ======================= S11: TOP-DOWN FLAT-LAY DESK (CLOUD BILL) ======================= */
export const S11FlatLayBill: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.s11_flatlay_bill)) return null;
  const t = f - SC.s11_flatlay_bill[0];
  const dur = SC.s11_flatlay_bill[1] - SC.s11_flatlay_bill[0];
  const receiptPop = pop(t, 2, 9);
  const amount = Math.round(lerp(18400, 48210, easeIO(t, 4, dur - 12)));
  const fmt = `$${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
  const whip = interpolate(f, [SC.s11_flatlay_bill[1] - 7, SC.s11_flatlay_bill[1]], [0, 1], clamp);

  return (
    <>
      <CamPro t={t} dur={dur} from={[960, 540, 1.0]} to={[960, 540, 1.12]} curve="easeIO" f={f}>
        <Stage>
          {/* Top-down oak wood desk surface */}
          <rect width={1920} height={1080} fill="#d6b48c" />
          {new Array(10).fill(0).map((_, i) => (
            <path key={i} d={`M 0 ${i * 110} H 1920`} stroke="rgba(120,75,35,0.16)" strokeWidth={4} />
          ))}

          {/* Keyboard edge at bottom */}
          <g transform="translate(960 990)">
            <rect x={-420} y={-90} width={840} height={180} rx={14} fill="#334155" stroke={O} strokeWidth={5} />
            {new Array(12).fill(0).map((_, i) => (
              <rect key={i} x={-380 + i * 64} y={-62} width={52} height={48} rx={6} fill="#e2e8f0" stroke={O} strokeWidth={2.5} />
            ))}
          </g>

          {/* Top-down Coffee Mug */}
          <g transform="translate(360 360)">
            <circle cx={14} cy={14} r={88} fill="rgba(0,0,0,0.2)" />
            <circle cx={0} cy={0} r={86} fill="#faf8f2" stroke={O} strokeWidth={5} />
            <circle cx={0} cy={0} r={66} fill="#4a2c18" />
            <path d="M 86 -16 H 126 C 140 -16, 140 16, 126 16 H 86" fill="none" stroke={O} strokeWidth={12} strokeLinecap="round" />
            <Steam x={0} y={-10} f={f} />
          </g>

          {/* Tilted Cloud Bill Receipt */}
          <g transform={`translate(960 510) scale(${receiptPop * 1.25})`}>
            <ReceiptCard x={0} y={0} rot={-3} title="CLOUD BILL / MO" amount={fmt} sub="NAT GATEWAY + RETRIES" danger />
          </g>

          {/* Buzzing Red Pager top-right */}
          <g transform="translate(1520 340) scale(1.6)">
            <PagerProp x={0} y={0} f={f} alert rot={14} />
          </g>
        </Stage>
      </CamPro>
      <WhipPanOverlay progress={whip} dir="right" />
    </>
  );
};

/* ======================= S12: DARK DATA SPOTLIGHT STAGE (PRIME VIDEO -90%) ======================= */
export const S12PrimeVideo: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.s12_prime_video)) return null;
  const t = f - SC.s12_prime_video[0];
  const dur = SC.s12_prime_video[1] - SC.s12_prime_video[0];
  const merge = easeIO(f, W(34.6), 30);
  const badgeP = pop(t, 4, 9);
  const bigStatP = pop(f, W(36.1), 10);
  const costPct = Math.round(lerp(100, 10, easeIO(f, W(35.8), 36)));

  return (
    <CamPro t={t} dur={dur} from={[960, 560, 1.0]} to={[960, 520, 1.15]} curve="linear" f={f}>
      <Stage>
        <defs>
          <linearGradient id="darkCone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="rgba(56,189,248,0.04)" />
            <stop offset="1" stopColor="rgba(74,222,128,0.22)" />
          </linearGradient>
        </defs>
        <rect width={1920} height={1080} fill="#0d1320" />
        {/* Spotlight cone */}
        <path d="M 740 0 L 440 860 H 1480 L 1180 0 Z" fill="url(#darkCone)" />
        <rect x={0} y={840} width={1920} height={240} fill="#161f33" stroke="#334155" strokeWidth={4} />
        <ellipse cx={960} cy={855} rx={420} ry={34} fill="rgba(74,222,128,0.25)" />

        {/* 16 scattered microservice boxes funneling into 1 glowing Monolith core */}
        {new Array(16).fill(0).map((_, i) => {
          const sx = 320 + (i % 8) * 180;
          const sy = 190 + Math.floor(i / 8) * 140;
          const x = lerp(sx, 960, merge);
          const y = lerp(sy, 610, merge);
          const op = 1 - merge * 0.9;
          return op > 0.05 ? (
            <g key={i} transform={`translate(${x} ${y}) scale(${1 - merge * 0.4})`} opacity={op}>
              <rect x={-48} y={-30} width={96} height={60} rx={8} fill="#ef4444" stroke="#090d16" strokeWidth={4} />
            </g>
          ) : null;
        })}

        {/* Central Monolith Server emerging */}
        <g transform={`translate(960 660) scale(${0.6 + merge * 0.5})`}>
          <rect x={-160} y={-240} width={320} height={410} rx={18} fill="#065f46" stroke="#4ade80" strokeWidth={6} />
          <rect x={-126} y={-190} width={252} height={70} rx={8} fill="#022c22" />
          <text x={0} y={-142} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={34} fill="#4ade80">
            MONOLITH
          </text>
          {[0, 1, 2].map((r) => (
            <rect key={r} x={-110} y={-85 + r * 74} width={220} height={46} rx={6} fill="#047857" stroke="#6ee7b7" strokeWidth={3} />
          ))}
        </g>

        {/* Giant -90% Cost Counter */}
        <g transform={`translate(1480 390) scale(${bigStatP})`}>
          <rect x={-230} y={-130} width={460} height={260} rx={16} fill="#0f172a" stroke="#4ade80" strokeWidth={6} />
          <text x={0} y={-60} textAnchor="middle" fontFamily={hand} fontSize={34} fill="#94a3b8">
            INFRA COST
          </text>
          <text x={0} y={32} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={88} fill="#4ade80">
            {costPct}%
          </text>
          <text x={0} y={96} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={38} fill="#fde047">
            -90% SAVED
          </text>
        </g>

        <LowerThirdBadge name="PRIME VIDEO" org="Audio/Video Monitoring · Case Study" accent="#38bdf8" p={badgeP} x={90} y={890} />
      </Stage>
    </CamPro>
  );
};

/* ======================= S13: WAIT. MONOLITHS AREN'T ILLEGAL? ======================= */
export const S13Illegal: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.s13_illegal)) return null;
  const t = f - SC.s13_illegal[0];
  const dur = SC.s13_illegal[1] - SC.s13_illegal[0];
  if (t < 6) {
    return <MangaImpact f={f} label="ILLEGAL?!" />;
  }
  return (
    <CamPro t={t} dur={dur} from={[960, 560, 1.32]} to={[960, 540, 1.4]} curve="linear" f={f}>
      <Stage>
        <StartupOffice
          f={f}
          year="2026"
          month="MAR"
          crossed={8}
          boardContent={
            <text x={405} y={240} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={74} fill="#16a34a">
              1 MONOLITH?!
            </text>
          }
        >
          <GuyPro f={f} x={920} y={845} s={1.04} {...FOUNDER} talk eyes="wide" brows="up" mouth="o" look={1} armL={130} armR={130} />
          <GuyPro f={f} x={1320} y={845} s={1.0} {...MAYA} flip look={-1} mouth="smile" />
        </StartupOffice>
      </Stage>
    </CamPro>
  );
};

/* ======================= S14: BORING AND FAST (1.55x MAYA REVERSE-SHOT) ======================= */
export const S14BoringFast: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.s14_boring_fast)) return null;
  const t = f - SC.s14_boring_fast[0];
  const dur = SC.s14_boring_fast[1] - SC.s14_boring_fast[0];
  const checkPop = pop(f, W(43.2), 10);

  return (
    <CamPro t={t} dur={dur} from={[1220, 560, 1.52]} to={[1240, 550, 1.62]} curve="linear" f={f}>
      <Stage>
        <StartupOffice
          f={f}
          year="2026"
          month="MAR"
          crossed={8}
          boardContent={
            <g transform="translate(405 220)">
              <rect x={-190} y={-90} width={380} height={180} rx={16} fill="#dcfce7" stroke="#16a34a" strokeWidth={6} />
              <text x={0} y={-10} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={44} fill="#15803d">
                BORING &amp; FAST
              </text>
              <text x={0} y={48} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={36} fill={O}>
                4 ms latency
              </text>
            </g>
          }
          front={
            <g transform="translate(615 0)">
              <OtsShoulder side="left" blur={6} />
            </g>
          }
        >
          <GuyPro
            f={f}
            x={1280}
            y={845}
            s={1.04}
            {...MAYA}
            flip
            talk
            mouth="smile"
            brows="flat"
            look={-1}
            armR={50}
            handR={
              <g transform={`scale(${-checkPop} ${checkPop})`}>
                <rect x={-48} y={-36} width={96} height={64} rx={8} fill="#16a34a" stroke={O} strokeWidth={4} />
                <path d="M -22 -4 L -6 12 L 24 -18" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            }
          />
        </StartupOffice>
      </Stage>
    </CamPro>
  );
};

/* ======================= S15: BALANCE SCALE -> IRIS INTO MODULAR MONOLITH ======================= */
export const S15ScaleModular: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.s15_scale_modular)) return null;
  const t = f - SC.s15_scale_modular[0];
  const dur = SC.s15_scale_modular[1] - SC.s15_scale_modular[0];
  const irisStart = W(48.0);
  const inIris = f >= irisStart;
  const irisProg = easeIO(f, irisStart, 12);

  if (!inIris) {
    const tilt = lerp(-10, -16, easeIO(t, 4, 24));
    return (
      <CamPro t={t} dur={dur} from={[960, 540, 1.0]} to={[960, 520, 1.1]} curve="linear" f={f}>
        <Stage>
          <rect width={1920} height={1080} fill="#f3f1eb" />
          <rect x={0} y={830} width={1920} height={250} fill="#d6cbb8" stroke={O} strokeWidth={5} />
          {/* Fulcrum */}
          <polygon points="960,640 880,830 1040,830" fill="#475569" stroke={O} strokeWidth={6} />
          {/* Balance Beam */}
          <g transform={`translate(960 640) rotate(${tilt})`}>
            <rect x={-480} y={-16} width={960} height={32} rx={8} fill="#1e293b" stroke={O} strokeWidth={5} />
            {/* Heavy Left: 1,000-ENG POLITICS */}
            <g transform="translate(-390 -16)">
              <rect x={-160} y={-180} width={320} height={180} rx={12} fill="#ef4444" stroke={O} strokeWidth={5} />
              <text x={0} y={-105} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={36} fill="#fff">
                1,000 ENGS
              </text>
              <text x={0} y={-55} textAnchor="middle" fontFamily={hand} fontSize={30} fill="#fee2e2">
                ORG POLITICS
              </text>
            </g>
            {/* Light Right: 5-ENG STARTUP */}
            <g transform="translate(390 -16)">
              <rect x={-150} y={-120} width={300} height={120} rx={12} fill="#16a34a" stroke={O} strokeWidth={5} />
              <text x={0} y={-68} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={34} fill="#fff">
                5-ENG STARTUP
              </text>
              <text x={0} y={-24} textAnchor="middle" fontFamily={hand} fontSize={28} fill="#dcfce7">
                NEEDS SPEED
              </text>
            </g>
          </g>
        </Stage>
      </CamPro>
    );
  }

  // Modular Monolith Blueprint with circular iris reveal
  const m1 = pop(f, W(48.3), 8);
  const m2 = pop(f, W(48.7), 8);
  const m3 = pop(f, W(49.1), 8);
  const rocketY = lerp(60, -140, easeIO(f, W(49.5), 24));

  return (
    <CamPro t={t} dur={dur} from={[960, 540, 1.05]} to={[960, 510, 1.14]} curve="linear" f={f}>
      <Stage>
        <defs>
          <clipPath id="irisMod">
            <circle cx={960} cy={540} r={lerp(80, 1300, irisProg)} />
          </clipPath>
        </defs>
        <rect width={1920} height={1080} fill="#f3f1eb" />
        <g clipPath="url(#irisMod)">
          <rect width={1920} height={1080} fill="#ecfdf5" />
          <text x={960} y={175} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={64} fill="#065f46">
            MODULAR MONOLITH
          </text>
          {/* Single clean chassis containing 3 neat modules */}
          <g transform="translate(960 560)">
            <ellipse cx={0} cy={290} rx={320} ry={26} fill="rgba(0,0,0,0.16)" />
            <rect x={-260} y={-270} width={520} height={540} rx={24} fill="#064e3b" stroke={O} strokeWidth={7} />
            {[
              { y: -155, lbl: "AUTH MODULE", col: "#34d399", p: m1 },
              { y: 0, lbl: "BILLING MODULE", col: "#10b981", p: m2 },
              { y: 155, lbl: "CORE MODULE", col: "#059669", p: m3 },
            ].map((m, i) => (
              <g key={i} transform={`translate(0 ${m.y}) scale(${m.p})`}>
                <rect x={-205} y={-58} width={410} height={116} rx={12} fill={m.col} stroke={O} strokeWidth={5} />
                <text x={0} y={14} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={36} fill="#fff">
                  {m.lbl}
                </text>
              </g>
            ))}
          </g>
          {/* Fast ship badge */}
          <g transform={`translate(1480 ${540 + rocketY})`}>
            <rect x={-140} y={-56} width={280} height={112} rx={14} fill="#16a34a" stroke={O} strokeWidth={5} />
            <text x={0} y={-4} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={36} fill="#fff">
              SHIPS 10x
            </text>
            <text x={0} y={36} textAnchor="middle" fontFamily={hand} fontSize={28} fill="#dcfce7">
              ZERO NETWORK TAX
            </text>
          </g>
        </g>
      </Stage>
    </CamPro>
  );
};

/* ======================= S16: CALLBACK CEO (MUTATED OFFICE) ======================= */
export const S16CallbackCeo: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.s16_callback_ceo)) return null;
  const t = f - SC.s16_callback_ceo[0];
  const dur = SC.s16_callback_ceo[1] - SC.s16_callback_ceo[0];

  return (
    <CamPro t={t} dur={dur} from={[520, 560, 1.22]} to={[515, 550, 1.28]} curve="linear" f={f}>
      <Stage>
        <StartupOffice
          f={f}
          year="2026"
          month="APR"
          crossed={12}
          trashOverflow={0}
          boardContent={
            <g transform="translate(405 220)">
              <rect x={-230} y={-95} width={460} height={190} rx={16} fill="#dcfce7" stroke="#16a34a" strokeWidth={6} />
              <text x={0} y={-10} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={48} fill="#15803d">
                1 CLEAN MONOLITH
              </text>
              <text x={0} y={48} textAnchor="middle" fontFamily={hand} fontSize={34} fill={O}>
                ZERO PAGERS · 4ms
              </text>
            </g>
          }
        >
          <GuyPro f={f} x={450} y={805} s={1.06} {...CEO} seated talk mouth="smile" brows="up" look={1} />
          <GuyPro f={f} x={1220} y={840} s={1.0} {...MAYA} flip look={-1} mouth="smile" />
        </StartupOffice>
      </Stage>
    </CamPro>
  );
};

/* ======================= S17: CALLBACK MAYA + WIDE PULL-BACK PAYOFF ======================= */
export const S17CallbackMaya: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.s17_callback_maya)) return null;
  const t = f - SC.s17_callback_maya[0];
  const dur = SC.s17_callback_maya[1] - SC.s17_callback_maya[0];
  const pull = easeIO(f, W(55.4), 32);
  const cx = lerp(1205, 960, pull);
  const cy = lerp(560, 540, pull);
  const z = lerp(1.55, 1.0, pull);
  const pillPop = pop(f, W(55.9), 10);

  return (
    <CamPro t={0} dur={1} from={[cx, cy, z]} f={f}>
      <Stage>
        <StartupOffice
          f={f}
          year="2026"
          month="APR"
          crossed={12}
          trashOverflow={0}
          boardContent={
            <g transform="translate(405 220)">
              <rect x={-230} y={-95} width={460} height={190} rx={16} fill="#dcfce7" stroke="#16a34a" strokeWidth={6} />
              <text x={0} y={-10} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={48} fill="#15803d">
                1 CLEAN MONOLITH
              </text>
              <text x={0} y={48} textAnchor="middle" fontFamily={hand} fontSize={34} fill={O}>
                ZERO PAGERS · 4ms
              </text>
            </g>
          }
          front={
            pull < 0.7 ? (
              <g transform="translate(615 0)">
                <OtsShoulder side="left" blur={6} />
              </g>
            ) : undefined
          }
        >
          {/* CEO smiling when pulled back */}
          {pull > 0.25 && <GuyPro f={f} x={450} y={805} s={1.06} {...CEO} seated mouth="grin" look={1} />}

          {/* Calm refreshed Maya (NO eyebags!), sipping warm steaming coffee, green monitor */}
          <GuyPro
            f={f}
            x={1285}
            y={845}
            s={1.04}
            {...MAYA}
            flip
            talk={f >= W(53.6) && f < W(56.4)}
            mouth="smile"
            brows="flat"
            look={-1}
            armR={42}
            handR={
              <g transform="scale(-1 1)">
                <rect x={-16} y={-28} width={32} height={36} rx={4} fill="#faf8f2" stroke={O} strokeWidth={3.5} />
                <Steam x={0} y={-32} f={f} />
              </g>
            }
          />

          {/* Green peaceful laptop */}
          <g transform="translate(960 720)">
            <rect x={-95} y={120} width={190} height={18} rx={4} fill="#64748b" stroke={O} strokeWidth={4} />
            <rect x={-8} y={138} width={16} height={106} fill="#475569" stroke={O} strokeWidth={4} />
            <rect x={-82} y={0} width={164} height={116} rx={8} fill="#1e293b" stroke={O} strokeWidth={4} />
            <rect x={-70} y={12} width={140} height={86} rx={4} fill="#064e3b" />
            <text x={0} y={48} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={26} fill="#4ade80">
              ALL GREEN
            </text>
            <text x={0} y={82} textAnchor="middle" fontFamily={hand} fontSize={24} fill="#dcfce7">
              4ms · $120/mo
            </text>
          </g>

          {/* Discarded red pager in trash */}
          <g transform="translate(1660 725) rotate(22) scale(0.65)">
            <PagerProp x={0} y={0} f={f} alert={false} />
          </g>

          {/* Payoff title pill */}
          {pillPop > 0.02 && (
            <g transform={`translate(960 955) scale(${pillPop})`}>
              <rect x={-310} y={-44} width={620} height={88} rx={44} fill="#18181b" stroke="#4ade80" strokeWidth={5} />
              <text x={0} y={14} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={40} fill="#4ade80">
                MODULAR MONOLITHS WIN
              </text>
            </g>
          )}
        </StartupOffice>
      </Stage>
    </CamPro>
  );
};
