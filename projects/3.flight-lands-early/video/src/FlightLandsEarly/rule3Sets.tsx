import React from "react";
import { O, sans, sign } from "./kit";

/** Rear Galley Interior: stainless steel coffee warmers, overhead stowage, jumpseat, rear service door */
export const RearGalley: React.FC<{
  doorOpen?: number; // 0 = closed, 1 = open
  latchAngle?: number;
  children?: React.ReactNode;
}> = ({ doorOpen = 0, latchAngle = 0, children }) => (
  <g>
    <rect width={1920} height={1080} fill="#0c1524" />
    {/* Stainless steel galley counter & coffee warmers (left) */}
    <rect x={80} y={120} width={760} height={310} rx={12} fill="#36485e" stroke={O} strokeWidth={6} />
    <rect x={120} y={150} width={310} height={240} rx={8} fill="#465b73" stroke={O} strokeWidth={4} />
    <rect x={460} y={150} width={340} height={240} rx={8} fill="#465b73" stroke={O} strokeWidth={4} />
    {/* Overhead stowage silver latch */}
    <rect x={495} y={320} width={54} height={28} rx={4} fill="#9eb0c2" stroke={O} strokeWidth={3.5} />

    {/* Countertop & coffee warmers */}
    <rect x={60} y={580} width={800} height={500} fill="#253447" stroke={O} strokeWidth={6} />
    <rect x={60} y={580} width={800} height={36} fill="#5c7087" stroke={O} strokeWidth={5} />
    {/* Twin coffee pots */}
    {[180, 340].map((cx, i) => (
      <g key={i}>
        <rect x={cx} y={470} width={110} height={110} rx={10} fill="#182230" stroke={O} strokeWidth={5} />
        <rect x={cx + 18} y={505} width={74} height={55} rx={6} fill="#3b2618" stroke={O} strokeWidth={3} />
      </g>
    ))}

    {/* Brushed steel rear service door (right) */}
    <rect x={1060} y={110} width={660} height={930} rx={18} fill="#04080f" stroke={O} strokeWidth={6} />
    <g transform={`translate(${1060 + doorOpen * 120} 110) scale(${1 - doorOpen * 0.85} 1)`}>
      <rect x={0} y={0} width={660} height={930} rx={18} fill="#4c5e73" stroke={O} strokeWidth={7} />
      <rect x={36} y={36} width={588} height={858} rx={10} fill="#5a6d82" stroke={O} strokeWidth={4} />
      {/* Frosted square porthole glass */}
      <rect x={225} y={155} width={210} height={210} rx={18} fill="#152336" stroke={O} strokeWidth={7} />
      <rect x={243} y={173} width={174} height={174} rx={10} fill="#1e314a" opacity={0.85} />
      {/* Heavy silver lever handle */}
      <g transform={`translate(145 545) rotate(${latchAngle})`}>
        <rect x={-30} y={-35} width={60} height={70} rx={10} fill="#8b9db0" stroke={O} strokeWidth={5} />
        <rect x={-12} y={-16} width={170} height={32} rx={10} fill="#b0c0d1" stroke={O} strokeWidth={5} />
      </g>
    </g>
    {children}
  </g>
);

/** Document Mode: Folded NTSB Incident Bulletin (Flight 209, November 2013) */
export const NTSBBulletinDoc: React.FC<{
  showStamp?: boolean;
  underlineFlight?: boolean;
  scrollY?: number;
}> = ({ showStamp = true, underlineFlight = true, scrollY = 0 }) => (
  <g>
    <rect width={1920} height={1080} fill="#dfd7c8" />
    <g transform={`translate(0 ${-scrollY})`}>
      {/* Creased cream-colored government sheet */}
      <rect x={360} y={70} width={1200} height={1240} rx={8} fill="#f7f2e7" stroke={O} strokeWidth={6} />
      {/* Horizontal fold creases */}
      <line x1={360} y1={430} x2={1560} y2={430} stroke="rgba(43,38,34,0.14)" strokeWidth={4} />
      <line x1={360} y1={810} x2={1560} y2={810} stroke="rgba(43,38,34,0.14)" strokeWidth={4} />

      {/* Header */}
      <text x={440} y={175} fontFamily={sans} fontWeight={800} fontSize={34} fill="#1e293b" letterSpacing="0.08em">
        NATIONAL TRANSPORTATION SAFETY BOARD
      </text>
      <text x={440} y={222} fontFamily={sans} fontWeight={700} fontSize={26} fill="#64748b" letterSpacing="0.06em">
        INCIDENT BULLETIN · ARCHIVED RECORD
      </text>
      <line x1={440} y1={250} x2={1480} y2={250} stroke="#cbd5e1" strokeWidth={4} />

      {/* NOVEMBER 2013 stamp top-right */}
      {showStamp && (
        <g transform="translate(1320 175) rotate(-6)">
          <rect x={-170} y={-40} width={340} height={80} rx={8} fill="none" stroke="#b91c1c" strokeWidth={5} />
          <text x={0} y={12} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={32} fill="#b91c1c" letterSpacing="0.06em">
            NOVEMBER 2013
          </text>
        </g>
      )}

      {/* FLIGHT 209 */}
      <text x={440} y={345} fontFamily={sans} fontWeight={800} fontSize={62} fill="#0f172a">
        FLIGHT 209
      </text>
      {underlineFlight && <path d="M 440 364 Q 630 374 820 362" fill="none" stroke="#d97706" strokeWidth={9} strokeLinecap="round" />}

      {/* Body lines */}
      <text x={440} y={495} fontFamily={sans} fontWeight={700} fontSize={32} fill="#334155">
        TOUCHDOWN: 02:11 AM (-80 MIN EARLY)
      </text>
      <text x={440} y={555} fontFamily={sans} fontWeight={600} fontSize={28} fill="#475569">
        RADAR STATUS: SILENT / NO TRANSPONDER RETURN
      </text>
      <text x={440} y={615} fontFamily={sans} fontWeight={600} fontSize={28} fill="#475569">
        RECOVERED: 05:40 AM · UNUSED PERIMETER STRIP
      </text>
      <text x={440} y={675} fontFamily={sans} fontWeight={700} fontSize={30} fill="#0f172a">
        CABIN FINDING: 42 UNBUCKLED BELTS · 0 OCCUPANTS
      </text>

      {/* Blurred / redacted final paragraph at bottom */}
      <g opacity={0.35}>
        <rect x={440} y={860} width={960} height={24} rx={4} fill="#64748b" />
        <rect x={440} y={905} width={880} height={24} rx={4} fill="#64748b" />
        <rect x={440} y={950} width={720} height={24} rx={4} fill="#64748b" />
      </g>
    </g>
  </g>
);

/** Animated Green-on-Black ATC Radar Sweep UI (inside Doc Mode) */
export const ATCRadarUI: React.FC<{ f: number; blipProgress: number; vanished?: boolean }> = ({
  f,
  blipProgress,
  vanished = false,
}) => {
  const sweepDeg = (f * 6) % 360;
  const blipX = 520 + blipProgress * 560;
  return (
    <g>
      <rect width={1920} height={1080} fill="#040c08" />
      {/* Concentric radar rings */}
      {[180, 320, 460].map((r, i) => (
        <circle key={i} cx={960} cy={540} r={r} fill="none" stroke="#14532d" strokeWidth={3} />
      ))}
      <line x1={460} y1={540} x2={1460} y2={540} stroke="#14532d" strokeWidth={2} />
      <line x1={960} y1={40} x2={960} y2={1040} stroke="#14532d" strokeWidth={2} />

      {/* Dashed runway threshold line */}
      <line x1={960} y1={140} x2={960} y2={940} stroke="#22c55e" strokeWidth={4} strokeDasharray="14 12" />

      {/* Rotating sweep line */}
      <g transform={`translate(960 540) rotate(${sweepDeg})`}>
        <line x1={0} y1={0} x2={460} y2={0} stroke="#4ade80" strokeWidth={5} />
      </g>

      {/* Plane blip crossing early (-80 MIN) */}
      {!vanished && (
        <g transform={`translate(${blipX} 540)`}>
          <circle cx={0} cy={0} r={14} fill="#4ade80" />
          <text x={24} y={8} fontFamily={sans} fontWeight={800} fontSize={28} fill="#4ade80">
            FLT 209 (-80 MIN)
          </text>
        </g>
      )}
      {vanished && (
        <text x={960} y={110} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={34} fill="#4ade80">
          SIGNAL LOST · 02:11 AM – SUNRISE
        </text>
      )}
    </g>
  );
};

/** Grainy monochrome aerial tarmac photo (Doc Mode) */
export const AerialStripDoc: React.FC = () => (
  <g>
    <rect width={1920} height={1080} fill="#dfd7c8" />
    <rect x={320} y={130} width={1280} height={820} rx={12} fill="#1f2428" stroke={O} strokeWidth={8} />
    {/* Cracked unused strip */}
    <polygon points="360,820 1560,260 1560,460 360,920" fill="#3a4046" />
    <line x1={420} y1={850} x2={1480} y2={360} stroke="#525a63" strokeWidth={6} strokeDasharray="36 28" />
    {/* Tiny empty plane silhouette from above */}
    <g transform="translate(960 550) rotate(-25)">
      <rect x={-160} y={-22} width={320} height={44} rx={22} fill="#cbd5e1" stroke={O} strokeWidth={4} />
      <polygon points="-20,-22 50,-160 90,-160 40,-22" fill="#cbd5e1" stroke={O} strokeWidth={4} />
      <polygon points="-20,22 50,160 90,160 40,22" fill="#cbd5e1" stroke={O} strokeWidth={4} />
    </g>
    <text x={370} y={200} fontFamily={sans} fontWeight={800} fontSize={30} fill="#cbd5e1">
      EXHIBIT A · PERIMETER STRIP (05:40 AM)
    </text>
  </g>
);

/** Stylized blueprint of 42 seats, every seatbelt buckle drawn wide open; 0 passengers */
export const Empty42BeltsDoc: React.FC = () => (
  <g>
    <rect width={1920} height={1080} fill="#dfd7c8" />
    <rect x={240} y={130} width={1440} height={820} rx={16} fill="#f7f2e7" stroke={O} strokeWidth={7} />
    <text x={960} y={220} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={40} fill="#0f172a">
      CABIN SCHEMATIC · 42 UNBUCKLED BELTS · 0 PASSENGERS
    </text>
    {Array.from({ length: 7 }).map((_, col) =>
      Array.from({ length: 6 }).map((__, row) => {
        const x = 390 + col * 175;
        const y = 300 + row * 95;
        return (
          <g key={`${col}-${row}`} transform={`translate(${x} ${y})`}>
            <rect x={-45} y={-22} width={36} height={32} rx={4} fill="none" stroke="#1e293b" strokeWidth={4} />
            <rect x={9} y={-22} width={36} height={32} rx={4} fill="none" stroke="#1e293b" strokeWidth={4} />
          </g>
        );
      }),
    )}
  </g>
);

/** Phone Lockscreen UI: FREE_AIRPORT_B-12 Wi-Fi modal + MOM 2:14 AM text */
export const PhoneLockscreenUI: React.FC<{
  showModal?: boolean;
  showMom?: boolean;
  emptyThread?: boolean;
}> = ({ showModal = true, showMom = true, emptyThread = false }) => (
  <g>
    <rect width={1920} height={1080} fill="#070d16" />
    <rect x={685} y={80} width={550} height={920} rx={52} fill="#182232" stroke={O} strokeWidth={8} />
    <rect x={715} y={115} width={490} height={850} rx={36} fill="#0b1322" stroke="#2d4363" strokeWidth={4} />

    {/* Frozen 2:14 AM clock */}
    <text x={960} y={240} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={86} fill="#e2e8f0">
      2:14 AM
    </text>

    {emptyThread ? (
      <g>
        <rect x={755} y={310} width={410} height={480} rx={20} fill="#0f1b2e" stroke="#233754" strokeWidth={3} />
        <text x={960} y={365} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={28} fill="#94a3b8">
          MOM
        </text>
        <text x={960} y={470} textAnchor="middle" fontFamily={sans} fontWeight={600} fontSize={24} fill="#475569">
          NO SENT MESSAGES SINCE TAKEOFF
        </text>
        <rect x={785} y={560} width={320} height={90} rx={18} fill="#1e293b" />
        <text x={810} y={615} fontFamily={sans} fontWeight={700} fontSize={24} fill="#f8fafc">
          Are you off the plane yet?
        </text>
      </g>
    ) : (
      <>
        {showModal && (
          <g>
            <rect x={755} y={290} width={410} height={240} rx={22} fill="#13243b" stroke="#38bdf8" strokeWidth={4} />
            <text x={960} y={348} textAnchor="middle" fontFamily={sans} fontWeight={700} fontSize={24} fill="#94a3b8">
              WI-FI NETWORK AVAILABLE
            </text>
            <text x={960} y={405} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={32} fill="#38bdf8">
              FREE_AIRPORT_B-12
            </text>
            <line x1={755} y1={455} x2={1165} y2={455} stroke="#233a59" strokeWidth={3} />
            <text x={860} y={502} textAnchor="middle" fontFamily={sans} fontWeight={700} fontSize={26} fill="#64748b">
              Cancel
            </text>
            <text x={1060} y={502} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={26} fill="#38bdf8">
              Join
            </text>
          </g>
        )}

        {showMom && (
          <g>
            <rect x={755} y={575} width={410} height={155} rx={22} fill="#162233" stroke="#334155" strokeWidth={3} />
            <text x={785} y={625} fontFamily={sans} fontWeight={800} fontSize={26} fill="#f8fafc">
              MOM
            </text>
            <text x={1135} y={625} textAnchor="end" fontFamily={sans} fontWeight={700} fontSize={22} fill="#38bdf8">
              2:14 AM
            </text>
            <text x={785} y={680} fontFamily={sans} fontWeight={600} fontSize={25} fill="#cbd5e1">
              Are you off the plane yet?
            </text>
          </g>
        )}
      </>
    )}
    <text x={960} y={910} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={28} fill="#475569">
      TOUCH TO UNLOCK
    </text>
  </g>
);
