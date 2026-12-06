import React from "react";
import { GateB12Sign } from "./cabinSets";
import { O, sans } from "./kit";

/** Dawn horizon: wet grass field + real glass airport terminal glowing warm behind parked jets */
export const DawnTerminalHorizon: React.FC = () => (
  <g>
    {/* Crisp dawn sky */}
    <rect width={1920} height={640} fill="#93b4d4" />
    <rect y={420} width={1920} height={220} fill="#cbdcf0" />
    {/* Wet grass field */}
    <rect y={640} width={1920} height={440} fill="#2d4234" stroke={O} strokeWidth={6} />
    {/* Real glass airport terminal a mile away */}
    <rect x={480} y={480} width={960} height={160} rx={10} fill="#334155" stroke={O} strokeWidth={5} />
    <rect x={510} y={505} width={900} height={110} rx={6} fill="#fde68a" opacity={0.85} />
    {[0, 1, 2, 3, 4].map((i) => (
      <line key={i} x1={680 + i * 160} y1={505} x2={680 + i * 160} y2={615} stroke="#475569" strokeWidth={4} />
    ))}
    {/* Parked jets in front of terminal */}
    {[620, 960, 1290].map((px, i) => (
      <g key={i} transform={`translate(${px} 620)`}>
        <rect x={-55} y={-22} width={110} height={22} rx={10} fill="#f8fafc" stroke={O} strokeWidth={3} />
        <polygon points="-45,-22 -60,-52 -35,-52 -20,-22" fill="#38bdf8" stroke={O} strokeWidth={2.5} />
      </g>
    ))}
  </g>
);

/** Lone aircraft isolated on cracked, weed-splitting runway strip near perimeter fence */
export const AbandonedRunwayStrip: React.FC<{ openDoor?: boolean }> = ({ openDoor = true }) => (
  <g>
    <rect width={1920} height={620} fill="#9ab5d1" />
    <rect y={620} width={1920} height={460} fill="#3f4752" stroke={O} strokeWidth={6} />
    {/* Cracks & weeds */}
    <path d="M 180 760 L 420 790 L 560 755 M 1120 840 L 1460 810 L 1640 860" fill="none" stroke="#1e242b" strokeWidth={6} />
    {[240, 520, 1340, 1580].map((wx, i) => (
      <path key={i} d={`M ${wx} 820 L ${wx - 15} 770 M ${wx} 820 L ${wx + 12} 765`} stroke="#3f6212" strokeWidth={6} strokeLinecap="round" />
    ))}
    {/* Chain-link perimeter fence behind tail */}
    <line x1={80} y1={500} x2={820} y2={500} stroke="#475569" strokeWidth={6} />
    {[120, 260, 400, 540, 680, 820].map((fx, i) => (
      <line key={i} x1={fx} y1={500} x2={fx} y2={625} stroke="#475569" strokeWidth={6} />
    ))}
    {/* Isolated jetliner */}
    <path d="M 320 480 Q 980 410 1560 465 L 1650 515 Q 1620 580 1500 585 L 360 560 Z" fill="#cbd5e1" stroke={O} strokeWidth={6} />
    <path d="M 410 480 L 290 250 L 400 250 L 530 465 Z" fill="#94a3b8" stroke={O} strokeWidth={6} />
    <path d="M 920 545 L 700 665 L 1010 575 Z" fill="#94a3b8" stroke={O} strokeWidth={5} />
    {/* Landing gear */}
    <rect x={920} y={580} width={22} height={110} fill="#334155" stroke={O} strokeWidth={4} />
    <circle cx={931} cy={695} r={24} fill="#1e242b" stroke={O} strokeWidth={4} />
    <rect x={1440} y={585} width={18} height={105} fill="#334155" stroke={O} strokeWidth={4} />
    <circle cx={1449} cy={695} r={22} fill="#1e242b" stroke={O} strokeWidth={4} />
    {/* Open forward L1 door — no jet bridge, 12-foot drop */}
    {openDoor && <rect x={1360} y={482} width={44} height={82} rx={6} fill="#0f172a" stroke={O} strokeWidth={4} />}
  </g>
);

/** Weathered concrete maintenance shack with flickering GATE B-12 sign */
export const MaintenanceShack: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect width={1920} height={640} fill="#93aec9" />
    <rect y={640} width={1920} height={440} fill="#3a424d" stroke={O} strokeWidth={6} />
    {/* Concrete shack */}
    <rect x={540} y={290} width={840} height={420} rx={8} fill="#64748b" stroke={O} strokeWidth={7} />
    <rect x={510} y={260} width={900} height={45} rx={6} fill="#475569" stroke={O} strokeWidth={6} />
    {/* Rusted door */}
    <rect x={850} y={440} width={220} height={270} fill="#334155" stroke={O} strokeWidth={6} />
    <GateB12Sign f={f} x={960} y={365} scale={0.95} />
  </g>
);

/** Daylight smartphone UI: full 5G signal + Welcome. Proceed to baggage claim. */
export const DaylightPhoneBanner: React.FC = () => (
  <g>
    <rect width={1920} height={1080} fill="#cbd5e1" />
    <rect x={685} y={100} width={550} height={880} rx={48} fill="#1e293b" stroke={O} strokeWidth={8} />
    <rect x={715} y={135} width={490} height={810} rx={34} fill="#f8fafc" stroke="#94a3b8" strokeWidth={4} />
    {/* Full 5G signal bars */}
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={1080 + i * 16} y={182 - i * 6} width={10} height={12 + i * 6} rx={2} fill="#0f172a" />
    ))}
    <text x={1155} y={194} fontFamily={sans} fontWeight={800} fontSize={22} fill="#0f172a">
      5G
    </text>
    <text x={960} y={310} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={88} fill="#0f172a">
      5:58 AM
    </text>
    {/* Clean white airline push notification */}
    <rect x={745} y={410} width={430} height={175} rx={22} fill="#ffffff" stroke="#cbd5e1" strokeWidth={4} />
    <text x={780} y={465} fontFamily={sans} fontWeight={800} fontSize={24} fill="#0284c7">
      AIRLINE · NOW
    </text>
    <text x={780} y={515} fontFamily={sans} fontWeight={700} fontSize={28} fill="#0f172a">
      Welcome.
    </text>
    <text x={780} y={555} fontFamily={sans} fontWeight={700} fontSize={28} fill="#0f172a">
      Proceed to baggage claim.
    </text>
  </g>
);
