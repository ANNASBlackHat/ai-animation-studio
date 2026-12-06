import React from "react";
import { interpolate } from "remotion";
import { MAYA, FOUNDER } from "./cast";
import { Guy, O } from "./guy";
import { Cam, clamp, ease, easeIO, hand, lerp, ParallaxLayer, pop, snapIn, Stage, staggerPop, tickerVal, uiFont } from "./kit";
import { Burger, CheeseCourier, JsonPacket, TagLabel } from "./props";
import { DeskFlatLay, KitchenStage, ServerRoom, StartupOffice, ServiceBot, StudioStage } from "./sets";
import { isCueSpeaking, SC, T } from "./timing";

type P = { f: number };
const inWin = (f: number, w: readonly [number, number]) => f >= w[0] && f < w[1];

/* ======================= 1. COLD OPEN BLUEPRINT (Top-Down Flat-Lay) ======================= */
export const BlueprintScene: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.blueprint)) return null;
  const t = f - SC.blueprint[0];
  const dur = SC.blueprint[1] - SC.blueprint[0];
  const split = ease(f, T(0.15), 10);
  const snap = snapIn(t, dur - 9, 7);
  const z = lerp(1.0, 1.36, snap);
  const cx = lerp(960, 1140, snap);
  const cy = lerp(540, 410, snap);
  const count = t < 18 ? 1 : tickerVal(t, 18, 52, 1, 47);

  const nodes = [
    { label: "AUTH", x: -320, y: -90, col: "#fca5a5" },
    { label: "BILLING", x: 0, y: -115, col: "#fde047" },
    { label: "USERS", x: 320, y: -90, col: "#93c5fd" },
    { label: "QUEUE", x: -300, y: 120, col: "#c4b5fd" },
    { label: "CACHE", x: 20, y: 135, col: "#fdba74" },
    { label: "NOTIFY", x: 320, y: 115, col: "#6ee7b7" },
  ];

  return (
    <Cam t={0} dur={1} from={[cx, cy, z]} f={f}>
      <Stage>
        <DeskFlatLay f={f}>
          {/* Header & live counter */}
          <text x={-480} y={-270} fontFamily={uiFont} fontWeight={800} fontSize={36} fill="#1e3a8a">
            ARCHITECTURE.PLAN
          </text>
          <g transform="translate(310 -280)">
            <rect x={-180} y={-40} width={360} height={68} rx={10} fill={count > 1 ? "#dc2626" : "#16a34a"} stroke={O} strokeWidth={4} />
            <text x={0} y={6} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={34} fill="#fff">
              SERVICES: {count}
            </text>
          </g>

          {/* Initial single APP.TS box that fades/cracks into 47 microservices */}
          {split < 0.8 && (
            <g opacity={1 - split} transform={`scale(${1 + split * 0.2})`}>
              <rect x={-160} y={-80} width={320} height={160} rx={16} fill="#bbf7d0" stroke="#16a34a" strokeWidth={5} />
              <text x={0} y={12} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={44} fill="#14532d">
                APP.TS
              </text>
            </g>
          )}

          {/* Tangled arrows + staggered service boxes */}
          {split > 0.05 &&
            nodes.map((n, i) => {
              const p = staggerPop(f, T(0.35), 7, i);
              if (p <= 0.01) return null;
              return (
                <g key={n.label}>
                  <path d={`M 0 10 L ${n.x} ${n.y}`} stroke="#dc2626" strokeWidth={4} strokeDasharray="10 8" opacity={p * 0.85} />
                  <g transform={`translate(${n.x} ${n.y}) scale(${p})`}>
                    <rect x={-110} y={-44} width={220} height={88} rx={10} fill={n.col} stroke={O} strokeWidth={4} />
                    <text x={0} y={11} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={30} fill={O}>
                      {n.label}
                    </text>
                  </g>
                </g>
              );
            })}
        </DeskFlatLay>
      </Stage>
    </Cam>
  );
};

/* ======================= 2. BIG TECH MIRAGE STAGE ======================= */
export const MirageScene: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.mirage)) return null;
  const t = f - SC.mirage[0];
  const dur = SC.mirage[1] - SC.mirage[0];
  const tagPop = pop(t, 12, 9);
  return (
    <Cam t={t} dur={dur} from={[960, 480, 1.2]} to={[960, 540, 1.0]} f={f}>
      <Stage>
        <StudioStage>
          {/* Glowing Big Tech Scale Pedestal */}
          <g transform="translate(960 660)">
            <ellipse cx={0} cy={150} rx={360} ry={34} fill="rgba(56,189,248,0.2)" />
            <rect x={-260} y={-40} width={520} height={190} rx={14} fill="#1e293b" stroke="#38bdf8" strokeWidth={5} />
            <text x={0} y={36} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={44} fill="#f8fafc">
              BIG TECH SCALE
            </text>
            <text x={0} y={96} textAnchor="middle" fontFamily={uiFont} fontWeight={700} fontSize={28} fill="#38bdf8">
              INFINITE MICROSERVICES
            </text>
            {/* Floating cloud stack */}
            {[-180, 0, 180].map((cx, i) => (
              <g key={i} transform={`translate(${cx} ${-160 + Math.sin(f / 8 + i) * 8})`}>
                <rect x={-64} y={-42} width={128} height={84} rx={12} fill="#0284c7" stroke="#e0f2fe" strokeWidth={3.5} />
                <text x={0} y={10} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={22} fill="#fff">
                  NODE {i + 1}
                </text>
              </g>
            ))}
          </g>
          {/* "$0 FREE?" floating price tag */}
          <g transform={`translate(1320 260) rotate(6) scale(${tagPop})`}>
            <rect x={-140} y={-55} width={280} height={110} rx={14} fill="#22c55e" stroke={O} strokeWidth={5} />
            <text x={0} y={18} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={54} fill="#fff">
              FREE?*
            </text>
          </g>
          {/* Small Startup Founder looking up in awe */}
          <Guy f={f} x={430} y={840} s={0.95} {...FOUNDER} look={0.8} lookY={-0.6} eyes="wide" mouth="grin" brows="up" armR={135} />
        </StudioStage>
      </Stage>
    </Cam>
  );
};

/* ======================= 3-5. STARTUP OFFICE HOOK (Wide -> Medium -> Tight) ======================= */
export const OfficeHookScene: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.officeHook)) return null;
  const t = f - SC.officeHook[0];
  const dur = SC.officeHook[1] - SC.officeHook[0];
  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.0]} to={[960, 535, 1.04]} f={f}>
      <Stage>
        <StartupOffice f={f}>
          <Guy f={f} x={610} y={825} {...MAYA} seated stressed look={0.8} mouth="flat" brows="worried" talk={isCueSpeaking(f, "MAYA")} armR={18} />
          <Guy f={f} x={1320} y={825} {...FOUNDER} seated look={-0.8} mouth="smile" talk={isCueSpeaking(f, "FOUNDER")} armL={35} />
        </StartupOffice>
      </Stage>
    </Cam>
  );
};

export const OfficeMayaScene: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.officeMaya)) return null;
  const t = f - SC.officeMaya[0];
  const dur = SC.officeMaya[1] - SC.officeMaya[0];
  const b1 = staggerPop(f, T(8.35), 1, 0);
  const b2 = staggerPop(f, T(9.25), 1, 0);
  // Progressive scale step-in onto Maya (z>=1.66 keeps Founder cleanly off-screen right)
  return (
    <Cam t={t} dur={dur} from={[585, 545, 1.66]} to={[580, 540, 1.68]} f={f}>
      <Stage>
        <StartupOffice f={f}>
          <Guy f={f} x={610} y={825} {...MAYA} seated stressed look={0.7} mouth="frown" brows="worried" talk={isCueSpeaking(f, "MAYA")} armL={48} armR={42} />
          <Guy f={f} x={1320} y={825} {...FOUNDER} seated look={-0.8} mouth="smile" />
          {/* Staggered badges over Maya's desk */}
          {b1 > 0.01 && (
            <g transform={`translate(450 430) scale(${b1})`}>
              <TagLabel x={0} y={0} text="12 TEAMS" bg="#fecaca" fg="#991b1b" rot={-4} />
            </g>
          )}
          {b2 > 0.01 && (
            <g transform={`translate(760 440) scale(${b2})`}>
              <TagLabel x={0} y={0} text="4 QUEUES" bg="#fde047" fg={O} rot={3} />
            </g>
          )}
        </StartupOffice>
      </Stage>
    </Cam>
  );
};

export const OfficeFounderScene: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.officeFounder)) return null;
  const t = f - SC.officeFounder[0];
  const dur = SC.officeFounder[1] - SC.officeFounder[0];
  const stamp = pop(f, T(12.25), 8);
  // Progressive tighter step-in framing Founder + Whiteboard (keeps Maya cleanly off-screen left)
  return (
    <Cam t={t} dur={dur} from={[1305, 520, 1.58]} to={[1315, 520, 1.62]} f={f}>
      <Stage>
        <StartupOffice f={f} boardBadge={stamp > 0.2 ? "SCALE-READY!" : "PENDING..."} boardBadgeColor="#16a34a">
          <Guy f={f} x={610} y={825} {...MAYA} seated stressed look={0.8} mouth="flat" />
          <Guy f={f} x={1320} y={825} {...FOUNDER} seated look={-0.7} mouth="grin" brows="up" talk={isCueSpeaking(f, "FOUNDER")} armL={120} />
        </StartupOffice>
      </Stage>
    </Cam>
  );
};

/* ======================= 6-8. 12-KITCHEN METAPHOR STAGE ======================= */
export const KitchenRelayScene: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.kitchenRelay)) return null;
  const t = f - SC.kitchenRelay[0];
  const dur = SC.kitchenRelay[1] - SC.kitchenRelay[0];
  const panX = lerp(-150, 150, easeIO(t, 0, dur));
  const boxX = lerp(420, 1500, easeIO(t, 6, dur - 10));
  return (
    <Cam t={0} dur={1} from={[960, 540, 1.0]} f={f}>
      <Stage>
        <KitchenStage panX={panX}>
          {/* Chef 1 on left passing bun box */}
          <Guy f={f} x={340} y={700} id="chef1" hair="short" hairColor="#2b2622" outfit="shirt" color="#f8fafc" look={1} mouth="open" armR={75} />
          {/* Chef 2 on right waiting */}
          <Guy f={f} x={1560} y={700} id="chef2" hair="curly" hairColor="#4a2e1f" outfit="shirt" color="#f8fafc" look={-1} mouth="flat" armL={70} />
          {/* Travelling burger box */}
          <g transform={`translate(${boxX} 670)`}>
            <rect x={-72} y={-58} width={144} height={58} rx={8} fill="#d97706" stroke={O} strokeWidth={4} />
            <text x={0} y={-20} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={22} fill="#fff">
              {"BUN -> K7"}
            </text>
          </g>
        </KitchenStage>
      </Stage>
    </Cam>
  );
};

export const CheeseCourierScene: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.cheeseCourier)) return null;
  const t = f - SC.cheeseCourier[0];
  const dur = SC.cheeseCourier[1] - SC.cheeseCourier[0];
  const scootX = lerp(480, 940, ease(t, 0, 18));
  return (
    <Cam t={t} dur={dur} from={[960, 580, 1.12]} to={[1020, 600, 1.28]} f={f}>
      <Stage>
        <KitchenStage panX={20}>
          <CheeseCourier x={scootX} y={880} />
          {/* YAML TOLL GATE */}
          <g transform="translate(1320 880)">
            <ellipse cx={0} cy={4} rx={80} ry={12} fill="rgba(0,0,0,0.22)" />
            <rect x={-48} y={-260} width={96} height={260} rx={8} fill="#334155" stroke={O} strokeWidth={4.5} />
            <rect x={-38} y={-246} width={76} height={56} rx={6} fill="#dc2626" stroke={O} strokeWidth={3} />
            <text x={0} y={-210} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={22} fill="#fff">
              YAML
            </text>
            {/* Red/white barrier arm */}
            <g transform="translate(-40 -150) rotate(-6)">
              <rect x={-260} y={-14} width={260} height={28} rx={6} fill="#ef4444" stroke={O} strokeWidth={3.5} />
              {[-220, -150, -80].map((bx) => (
                <rect key={bx} x={bx} y={-14} width={32} height={28} fill="#fff" />
              ))}
            </g>
          </g>
        </KitchenStage>
      </Stage>
    </Cam>
  );
};

export const LatencyStackScene: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.latencyStack)) return null;
  const t = f - SC.latencyStack[0];
  const dur = SC.latencyStack[1] - SC.latencyStack[0];
  const ms = tickerVal(t, 4, dur - 14, 12, 890);
  const blocks = ["AUTH +120ms", "QUEUE +190ms", "JSON +140ms", "BILL +210ms", "RETRY +230ms"];
  return (
    <Cam t={t} dur={dur} from={[960, 560, 1.24]} to={[960, 520, 1.0]} f={f}>
      <Stage>
        <KitchenStage panX={40}>
          {/* Empty plate on left */}
          <g transform="translate(480 676)">
            <ellipse cx={0} cy={0} rx={120} ry={24} fill="#f8fafc" stroke={O} strokeWidth={4.5} />
            <ellipse cx={0} cy={0} rx={82} ry={14} fill="none" stroke="#cbd5e1" strokeWidth={3} />
            <text x={0} y={-48} textAnchor="middle" fontFamily={hand} fontSize={40} fill="#dc2626">
              STILL WAITING...
            </text>
          </g>
          {/* Towering Latency Blocks on right */}
          {blocks.map((lbl, i) => {
            const p = staggerPop(t, 4, 6, i);
            if (p <= 0.01) return null;
            return (
              <g key={lbl} transform={`translate(1220 ${640 - i * 74}) scale(${p})`}>
                <rect x={-175} y={-32} width={350} height={64} rx={8} fill="#ef4444" stroke={O} strokeWidth={4} />
                <text x={0} y={10} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={28} fill="#fff">
                  {lbl}
                </text>
              </g>
            );
          })}
          {/* Live ms counter */}
          <g transform="translate(520 340)">
            <rect x={-190} y={-68} width={380} height={136} rx={14} fill="#09090b" stroke={O} strokeWidth={5} />
            <text x={0} y={-20} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={22} fill="#94a3b8">
              TOTAL LATENCY
            </text>
            <text x={0} y={44} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={62} fill="#ef4444">
              {ms} ms
            </text>
          </g>
        </KitchenStage>
      </Stage>
    </Cam>
  );
};

/* ======================= 9-12. SERVER ROOM MICRO-PLAY & BOT CRISIS ======================= */
export const BotPromptScene: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.botPrompt)) return null;
  const t = f - SC.botPrompt[0];
  const dur = SC.botPrompt[1] - SC.botPrompt[0];
  return (
    <Cam t={t} dur={dur} from={[920, 560, 1.08]} to={[960, 560, 1.14]} f={f}>
      <Stage>
        <ServerRoom f={f}>
          <Guy f={f} x={560} y={840} {...MAYA} look={1} mouth="flat" talk={isCueSpeaking(f, "MAYA")} armR={75} handR={<rect x={-10} y={-28} width={52} height={34} rx={4} fill="#334155" stroke={O} strokeWidth={3} />} />
          <ServiceBot f={f} x={1220} y={840} s={1.15} ledTop="STATUS" ledMain="READY" ledColor="#22c55e" />
          <TagLabel x={610} y={410} text="SAVE USER" bg="#dbeafe" fg="#1e3a8a" rot={-2} />
        </ServerRoom>
      </Stage>
    </Cam>
  );
};

export const BotCascadeScene: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.botCascade)) return null;
  const t = f - SC.botCascade[0];
  const dur = SC.botCascade[1] - SC.botCascade[0];
  const botX = lerp(1120, 1340, easeIO(t, 0, dur));
  const ms = tickerVal(t, 0, dur, 12, 840);
  const packets = [
    { label: "{AUTH}", dx: -240, dy: -210, rot: -14, col: "#fde047" },
    { label: "{BILL}", dx: 210, dy: -250, rot: 12, col: "#fca5a5" },
    { label: "{CACHE}", dx: -160, dy: -360, rot: 8, col: "#93c5fd" },
    { label: "{RETRY}", dx: 180, dy: -390, rot: -10, col: "#fdba74" },
  ];
  return (
    <Cam t={t} dur={dur} from={[960, 550, 1.08]} to={[1030, 545, 1.15]} f={f}>
      <Stage>
        <ServerRoom f={f} alert>
          <Guy f={f} x={480} y={840} {...MAYA} stressed look={1} eyes="wide" mouth="open" brows="worried" />
          <ServiceBot f={f} x={botX} y={840} s={1.2} talk={isCueSpeaking(f, "BOT")} ledTop="PINGING..." ledMain={`${ms} ms`} ledColor="#f59e0b" overheat />
          {packets.map((pk, i) => {
            const p = staggerPop(t, 4, 8, i);
            if (p <= 0.01) return null;
            return <JsonPacket key={pk.label} x={botX + pk.dx * p} y={660 + pk.dy * p} rot={pk.rot} label={pk.label} color={pk.col} s={p * 1.15} />;
          })}
        </ServerRoom>
      </Stage>
    </Cam>
  );
};

export const BotMacroScene: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.botMacro)) return null;
  const t = f - SC.botMacro[0];
  const dur = SC.botMacro[1] - SC.botMacro[0];
  const ms = tickerVal(t, 0, dur - 6, 1200, 4200);
  // True Extreme Macro (3.4x) centered tightly on Bot chest LED + controlled shake
  return (
    <Cam t={0} dur={1} from={[1340, 700, 3.4]} f={f} shake={14}>
      <Stage>
        <ServerRoom f={f} alert>
          <ServiceBot f={f} x={1340} y={840} s={1.2} talk={isCueSpeaking(f, "BOT")} ledTop="RETRY x12" ledMain={`${ms} ms`} ledColor="#ef4444" overheat />
          {/* Subtle reflection of Maya panicking on chest screen glass */}
          <g opacity={0.18} transform="translate(1310 680) scale(0.18)">
            <circle cx={0} cy={-262} r={66} fill="#fff" />
            <path d="M -40 -204 C -50 -172, -66 -126, -66 -98 H 66 C 66 -126, 50 -172, 40 -204 Z" fill="#fff" />
          </g>
        </ServerRoom>
      </Stage>
    </Cam>
  );
};

export const MayaRowScene: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.mayaRow)) return null;
  const t = f - SC.mayaRow[0];
  const dur = SC.mayaRow[1] - SC.mayaRow[0];
  const cardPop = pop(t, 6, 8);
  return (
    <Cam t={t} dur={dur} from={[620, 560, 1.42]} to={[600, 540, 1.48]} f={f}>
      <Stage>
        <ServerRoom f={f} alert>
          <Guy f={f} x={560} y={840} {...MAYA} stressed look={1} eyes="wide" brows="down" talk={isCueSpeaking(f, "MAYA")} armL={135} armR={125} />
          {/* Falling JSON envelopes */}
          {[0, 1, 2, 3, 4].map((i) => {
            const yy = 160 + ((t * 14 + i * 160) % 720);
            return <JsonPacket key={i} x={320 + i * 135} y={yy} rot={i * 18 - 30} label="{ERR}" color="#fecaca" s={0.9} />;
          })}
          {/* Tiny 1 DATABASE ROW card */}
          <g transform={`translate(880 540) scale(${cardPop})`}>
            <rect x={-160} y={-70} width={320} height={140} rx={12} fill="#fef9c3" stroke={O} strokeWidth={4.5} />
            <text x={0} y={-20} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={26} fill="#dc2626">
              1 DATABASE ROW
            </text>
            <rect x={-125} y={4} width={250} height={42} rx={6} fill="#fff" stroke={O} strokeWidth={3} />
            <text x={0} y={32} textAnchor="middle" fontFamily={uiFont} fontWeight={700} fontSize={20} fill={O}>
              ID: 42 | NAME: &quot;ADA&quot;
            </text>
          </g>
        </ServerRoom>
      </Stage>
    </Cam>
  );
};
