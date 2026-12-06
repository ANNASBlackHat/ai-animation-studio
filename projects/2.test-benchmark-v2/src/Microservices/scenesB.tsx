import React from "react";
import { MAYA, FOUNDER } from "./cast";
import { Guy, O } from "./guy";
import { Cam, ease, easeIO, hand, lerp, LowerThirdBadge, pop, snapIn, Stage, staggerPop, tickerVal, uiFont } from "./kit";
import { BalanceScale, Burger, SplitFlapBoard, TagLabel } from "./props";
import { KitchenStage, StartupOffice, StudioStage } from "./sets";
import { isCueSpeaking, SC, T } from "./timing";

type P = { f: number };
const inWin = (f: number, w: readonly [number, number]) => f >= w[0] && f < w[1];

/* ======================= 13. PRIME VIDEO CASE STUDY ======================= */
export const PrimeCaseScene: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.primeCase)) return null;
  const t = f - SC.primeCase[0];
  const dur = SC.primeCase[1] - SC.primeCase[0];
  const merge = easeIO(t, 28, 22);
  const swarm = [
    [-260, -140, "S3 STEP"],
    [-80, -180, "LAMBDA"],
    [130, -140, "QUEUE"],
    [-200, 70, "DETECTOR"],
    [90, 90, "STORAGE"],
  ] as const;

  return (
    <>
      <Cam t={t} dur={dur} from={[960, 540, 1.0]} to={[960, 520, 1.12]} f={f}>
        <Stage>
          <StudioStage>
            <text x={960} y={135} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={42} fill="#f8fafc">
              VIDEO MONITORING ARCHITECTURE
            </text>
            {/* Left-to-Right Snap: Swarm merges into 1 clean Monolith */}
            <g transform="translate(960 460)">
              {merge < 0.92 && (
                <g opacity={1 - merge}>
                  {swarm.map(([sx, sy, lbl], i) => (
                    <g key={lbl} transform={`translate(${lerp(sx, 0, merge)} ${lerp(sy, 0, merge)})`}>
                      <rect x={-96} y={-40} width={192} height={80} rx={10} fill="#ef4444" stroke={O} strokeWidth={4} />
                      <text x={0} y={8} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={22} fill="#fff">
                        {lbl}
                      </text>
                      {i < swarm.length - 1 && <path d="M 0 0 L 0 0" stroke="#fca5a5" />}
                    </g>
                  ))}
                </g>
              )}
              {merge > 0.25 && (
                <g transform={`scale(${lerp(0.6, 1.15, merge)})`} opacity={Math.min(1, (merge - 0.25) * 2)}>
                  <rect x={-230} y={-105} width={460} height={210} rx={18} fill="#0d9488" stroke="#ccfbf1" strokeWidth={5} />
                  <text x={0} y={-10} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={42} fill="#fff">
                    SINGLE MONOLITH
                  </text>
                  <text x={0} y={42} textAnchor="middle" fontFamily={uiFont} fontWeight={700} fontSize={24} fill="#99f6e4">
                    ZERO NETWORK HOPS
                  </text>
                </g>
              )}
            </g>
          </StudioStage>
        </Stage>
      </Cam>
      <Stage>
        <LowerThirdBadge f={f} at={SC.primeCase[0] + 6} badge="CASE STUDY · 2023" title="Amazon Prime Video" subtitle="Audio/Video Monitoring Service Refactor" />
      </Stage>
    </>
  );
};

/* ======================= 15. -90% CLOUD BILL STAGE ======================= */
export const BillDropScene: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.billDrop)) return null;
  const t = f - SC.billDrop[0];
  const dur = SC.billDrop[1] - SC.billDrop[0];
  const pct = tickerVal(t, 8, dur - 20, 0, 90);
  const cost = tickerVal(t, 8, dur - 20, 48000, 4800);
  const snap = snapIn(t, dur - 8, 6);
  const z = lerp(1.0, 1.24, snap);

  return (
    <Cam t={0} dur={1} from={[960, 480, z]} f={f}>
      <Stage>
        <StudioStage>
          <SplitFlapBoard x={960} y={330} title="INFRASTRUCTURE BILL" value={`-${pct}%`} valueColor={pct >= 80 ? "#22c55e" : "#facc15"} />
          {/* Shrinking Cost Bar */}
          <g transform="translate(960 640)">
            <rect x={-360} y={-55} width={720} height={110} rx={14} fill="#0f172a" stroke="#475569" strokeWidth={4} />
            <rect x={-340} y={-35} width={lerp(680, 68, pct / 90)} height={70} rx={8} fill={pct >= 80 ? "#22c55e" : "#ef4444"} />
            <text x={0} y={14} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={42} fill="#fff">
              ${cost.toLocaleString()} / MO
            </text>
          </g>
        </StudioStage>
      </Stage>
    </Cam>
  );
};

/* ======================= 16. FOUNDER SHOCK REACTION ======================= */
export const FounderShockScene: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.founderShock)) return null;
  const t = f - SC.founderShock[0];
  const dur = SC.founderShock[1] - SC.founderShock[0];
  const mugTilt = lerp(0, -18, pop(t, 4, 8));
  return (
    <Cam t={t} dur={dur} from={[1300, 565, 1.56]} to={[1315, 560, 1.62]} f={f}>
      <Stage>
        <StartupOffice f={f} boardTitle="PRIME VIDEO: -90%" boardBadge="COST DROPPED" boardBadgeColor="#16a34a">
          <Guy f={f} x={610} y={825} {...MAYA} seated look={0.8} mouth="smile" />
          <Guy
            f={f}
            x={1320}
            y={825}
            {...FOUNDER}
            seated
            tilt={-6}
            look={-0.6}
            eyes="wide"
            brows="up"
            mouth="o"
            talk={isCueSpeaking(f, "FOUNDER")}
            armL={120}
            handL={
              <g transform={`rotate(${mugTilt})`}>
                <rect x={-16} y={-34} width={32} height={36} rx={5} fill="#fbbf24" stroke={O} strokeWidth={3.5} />
              </g>
            }
          />
          <g transform="translate(1065 535)">
            <TagLabel x={0} y={0} text="-90%?!!" bg="#fef08a" fg="#dc2626" rot={-5} />
          </g>
        </StartupOffice>
      </Stage>
    </Cam>
  );
};

/* ======================= 17. IN-MEMORY CLEAN COUNTER ======================= */
export const InMemoryScene: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.inMemory)) return null;
  const t = f - SC.inMemory[0];
  const dur = SC.inMemory[1] - SC.inMemory[0];
  const slide = easeIO(t, 12, dur - 24);
  const burgerX = lerp(650, 1280, slide);
  return (
    <Cam t={t} dur={dur} from={[920, 560, 1.08]} to={[1000, 560, 1.12]} f={f}>
      <Stage>
        <KitchenStage panX={lerp(20, -25, slide)} singleKitchen>
          {/* Clean Green Banner */}
          <g transform="translate(960 205)">
            <rect x={-350} y={-58} width={700} height={116} rx={14} fill="#16a34a" stroke={O} strokeWidth={5} />
            <text x={0} y={-4} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={40} fill="#fff">
              IN-MEMORY MONOLITH
            </text>
            <text x={0} y={38} textAnchor="middle" fontFamily={uiFont} fontWeight={700} fontSize={26} fill="#dcfce7">
              0.2 ms · NO NETWORK HOPS
            </text>
          </g>
          {/* Single Chef sliding complete burger directly across counter */}
          <Guy f={f} x={520} y={700} id="monoChef" hair="short" hairColor="#2b2622" outfit="shirt" color="#f8fafc" look={1} mouth="grin" armR={68} />
          <Burger x={burgerX} y={672} s={1.25} />
          <Guy f={f} x={1420} y={700} id="happyUser" hair="curly" hairColor="#3b2a20" outfit="hoodie" color="#0284c7" look={-1} mouth="grin" armL={60} />
        </KitchenStage>
      </Stage>
    </Cam>
  );
};

/* ======================= 18. NUANCED BALANCE SCALE STAGE ======================= */
export const ScaleStageScene: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.scaleStage)) return null;
  const t = f - SC.scaleStage[0];
  const dur = SC.scaleStage[1] - SC.scaleStage[0];
  const flipStart = T(46.85) - SC.scaleStage[0];
  const tilt = lerp(-12, 14, easeIO(t, flipStart, 18));
  return (
    <Cam t={t} dur={dur} from={[960, 500, 1.18]} to={[960, 530, 1.0]} f={f}>
      <Stage>
        <StudioStage>
          <text x={960} y={135} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={42} fill="#f8fafc">
            PICK THE RIGHT TOOL FOR YOUR SIZE
          </text>
          <BalanceScale x={960} y={800} tiltDeg={tilt} />
        </StudioStage>
      </Stage>
    </Cam>
  );
};

/* ======================= 19. OFFICE CALLBACK (Q4 -> 1 DEPLOY) ======================= */
export const OfficeCallbackScene: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.officeCallback)) return null;
  const t = f - SC.officeCallback[0];
  const dur = SC.officeCallback[1] - SC.officeCallback[0];
  const mayaCut = f >= T(50.35);
  // Step-in cut onto Maya (z>=1.66 keeps Founder cleanly off-screen right)
  const fromCam: [number, number, number] = mayaCut ? [585, 545, 1.66] : [1040, 530, 1.08];
  const toCam: [number, number, number] = mayaCut ? [580, 540, 1.68] : [1080, 530, 1.12];

  return (
    <Cam t={mayaCut ? f - T(50.35) : t} dur={mayaCut ? SC.officeCallback[1] - T(50.35) : T(50.35) - SC.officeCallback[0]} from={fromCam} to={toCam} f={f}>
      <Stage>
        <StartupOffice
          f={f}
          boardTitle="1 MODULAR MONOLITH"
          boardBadge="SHIPPED BEFORE LUNCH"
          boardBadgeColor="#16a34a"
          calendarLabel="Q4"
          latencyText="4 ms"
          latencyColor="#22c55e"
          trashOverflow={false}
        >
          <Guy f={f} x={610} y={825} {...MAYA} seated look={0.8} mouth="grin" brows="up" talk={isCueSpeaking(f, "MAYA")} armR={115} />
          <Guy f={f} x={1320} y={825} {...FOUNDER} seated look={-0.8} mouth="flat" talk={isCueSpeaking(f, "FOUNDER")} armL={45} />
          {mayaCut && (
            <g transform={`translate(760 430) scale(${pop(f, T(51.85), 8)})`}>
              <TagLabel x={0} y={0} text="1 DEPLOY" bg="#bbf7d0" fg="#166534" rot={-3} />
            </g>
          )}
        </StartupOffice>
      </Stage>
    </Cam>
  );
};

/* ======================= 20. OFFICE FINALE & HOOK CALLBACK ======================= */
export const OfficeFinaleScene: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.officeFinale)) return null;
  const t = f - SC.officeFinale[0];
  const dur = SC.officeFinale[1] - SC.officeFinale[0];
  const pullStart = T(55.7) - SC.officeFinale[0];
  const pull = easeIO(t, pullStart, Math.max(12, dur - pullStart - 6));
  const cx = lerp(1305, 960, pull);
  const cy = lerp(540, 540, pull);
  const z = lerp(1.56, 1.0, pull);

  return (
    <Cam t={0} dur={1} from={[cx, cy, z]} f={f}>
      <Stage>
        <StartupOffice
          f={f}
          boardTitle="1 MODULAR MONOLITH"
          boardBadge="SHIPPED BEFORE LUNCH"
          boardBadgeColor="#16a34a"
          calendarLabel="Q4"
          latencyText="4 ms"
          latencyColor="#22c55e"
          trashOverflow={false}
        >
          <Guy f={f} x={610} y={825} {...MAYA} seated look={0.8} mouth="grin" />
          <Guy f={f} x={1320} y={825} {...FOUNDER} seated look={-0.7} mouth="smile" brows="up" talk={isCueSpeaking(f, "FOUNDER")} />
        </StartupOffice>
      </Stage>
    </Cam>
  );
};
