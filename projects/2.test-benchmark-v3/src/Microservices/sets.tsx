import React from "react";
import { Cloud, hand, mono, O, ParallaxLayer, Plant, rnd, sans } from "./kit";
import { CoffeeMug, DeskChair, KitchenStall, ServerRack, SplitFlapBoard, WallCalendar, Whiteboard } from "./props";

/* ===================== 1. STARTUP OFFICE (Home-Base 4-Layer Set) ===================== */
export const StartupOffice: React.FC<{
  f: number;
  camX?: number;
  boardMode?: "chaos" | "monolith";
  billText?: string;
  billColor?: string;
  trashCount?: number;
  calendarXs?: number;
  doorGlass?: boolean;
  children?: React.ReactNode;
}> = ({
  f,
  camX = 0,
  boardMode = "chaos",
  billText = "$4,200/mo",
  billColor = "#dc2626",
  trashCount = 3,
  calendarXs = 4,
  doorGlass = false,
  children,
}) => (
  <g>
    {/* Warm bright office base wall (lum ~145) */}
    <rect width={1920} height={1080} fill="#ebe6da" />

    {/* LAYER 0: Far background through office glass wall (desaturated, no dark strokes + glass veil) */}
    <ParallaxLayer depth={0.35} camX={camX}>
      <rect x={140} y={140} width={760} height={470} fill="#dde6e8" />
      {/* Far cubicles & teal SUPPORT/ENG signs */}
      <rect x={180} y={420} width={220} height={190} fill="#c4cfd4" />
      <rect x={440} y={400} width={250} height={210} fill="#bcc8ce" />
      <rect x={230} y={195} width={170} height={46} rx={6} fill="#76a3a6" opacity={0.65} />
      <text x={315} y={226} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={22} fill="#f8fafc" opacity={0.85}>
        DEVOPS
      </text>
      <rect x={530} y={205} width={150} height={44} rx={6} fill="#76a3a6" opacity={0.65} />
      <text x={605} y={235} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={22} fill="#f8fafc" opacity={0.85}>
        CLOUD
      </text>
      {/* Far coworkers silhouettes */}
      <circle cx={300} cy={385} r={28} fill="#a3b1b8" />
      <rect x={272} y={415} width={56} height={70} rx={18} fill="#8b9da6" />
      <circle cx={585} cy={372} r={26} fill="#a3b1b8" />
      <rect x={559} y={400} width={52} height={68} rx={16} fill="#7c9099" />
      {/* Glass atmospheric veil for clean 2D depth */}
      <rect x={140} y={140} width={760} height={470} fill="#f3f1eb" opacity={0.38} />
    </ParallaxLayer>

    {/* LAYER 1: Midground wall & architecture */}
    <ParallaxLayer depth={0.65} camX={camX}>
      {/* Glass wall mullions */}
      <rect x={140} y={140} width={760} height={470} fill="none" stroke="#857b6e" strokeWidth={7} />
      <path d="M 393 140 V 610 M 646 140 V 610" stroke="#857b6e" strokeWidth={4} />
      <rect x={130} y={606} width={780} height={18} fill="#cfc6b4" stroke={O} strokeWidth={3} />

      {/* Whiteboard inside zoom safe-box (x: 960..1400, y: 245..475) */}
      <Whiteboard x={960} y={245} w={440} h={225} mode={boardMode} />

      {/* Wall Calendar (inside safe-box) */}
      <WallCalendar x={1445} y={245} month="NOV" year="2026" xs={calendarXs} />

      {/* Live Cloud Bill Wall Ticker (shifted left so Maya at x=560-640 never overlaps it) */}
      <g transform="translate(220 245)">
        <rect x={4} y={6} width={350} height={106} rx={10} fill="rgba(0,0,0,0.16)" />
        <rect x={0} y={0} width={350} height={106} rx={10} fill="#18181b" stroke={O} strokeWidth={4.5} />
        <text x={175} y={32} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={20} fill="#a1a1aa" letterSpacing="0.08em">
          MONTHLY CLOUD BILL
        </text>
        <text x={175} y={84} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={44} fill={billColor}>
          {billText}
        </text>
      </g>
    </ParallaxLayer>

    {/* LAYER 2: Floor & Foreground Hero Furniture */}
    <ParallaxLayer depth={1.0} camX={camX}>
      {/* Wood floor */}
      <rect x={-300} y={760} width={2520} height={320} fill="#cbb99e" stroke={O} strokeWidth={4.5} />
      {new Array(7).fill(0).map((_, i) => (
        <path key={i} d={`M -300 ${805 + i * 44} H 2220`} stroke="rgba(43,38,34,0.10)" strokeWidth={3} />
      ))}

      {/* Plant */}
      <Plant x={1730} y={790} s={1.15} />

      {/* Trash can with overflowing paper balls */}
      <g transform="translate(260 795)">
        <ellipse cx={0} cy={4} rx={42} ry={8} fill="rgba(0,0,0,0.2)" />
        <path d="M -32 -84 H 32 L 24 0 H -24 Z" fill="#71717a" stroke={O} strokeWidth={4} />
        {new Array(trashCount).fill(0).map((_, i) => (
          <circle
            key={i}
            cx={((i % 3) - 1) * 18 + (i > 3 ? 28 : 0)}
            cy={i > 3 ? -6 : -88 - Math.floor(i / 3) * 14}
            r={12}
            fill="#f5f5f4"
            stroke={O}
            strokeWidth={3}
          />
        ))}
      </g>

      {/* Executive desk */}
      <DeskChair x={1330} y={795} s={1.05} />
      {children}

      {/* Foreground Desk (drawn in front of seated characters' knees) */}
      <g transform="translate(1050 675)">
        <rect x={0} y={20} width={520} height={140} fill="rgba(0,0,0,0.08)" />
        <rect x={28} y={24} width={28} height={120} fill="#5c4433" stroke={O} strokeWidth={4} />
        <rect x={464} y={24} width={28} height={120} fill="#5c4433" stroke={O} strokeWidth={4} />
        <rect x={0} y={0} width={520} height={30} rx={6} fill="#9c724d" stroke={O} strokeWidth={4.5} />
        <path d="M 10 8 H 510" stroke="rgba(255,255,255,0.22)" strokeWidth={3} strokeLinecap="round" />
        {/* Laptop + Coffee Mug (1 mug total!) */}
        <path d="M 120 0 L 146 -64 H 256 L 234 0 Z" fill="#cbd5e1" stroke={O} strokeWidth={4} strokeLinejoin="round" />
        <rect x={100} y={-8} width={150} height={10} rx={3} fill="#94a3b8" stroke={O} strokeWidth={3} />
        <CoffeeMug f={f} x={410} y={0} s={0.95} color="#f5f5f4" />
      </g>

      {/* Optional glass office doorway frame for OTS shot */}
      {doorGlass && (
        <g>
          <rect x={0} y={0} width={310} height={1080} fill="rgba(220,234,238,0.22)" />
          <rect x={302} y={0} width={26} height={1080} fill="#78716c" stroke={O} strokeWidth={4.5} />
          <rect x={274} y={490} width={14} height={120} rx={5} fill="#d4d4d8" stroke={O} strokeWidth={3.5} />
        </g>
      )}
    </ParallaxLayer>
  </g>
);

/* ===================== 2. 12 KITCHENS STREET (Metaphor Stage) ===================== */
const KITCHEN_ROLES = ["BUN", "GRILL", "CHEESE", "SAUCE", "FRY", "SALT", "WRAP", "TRAY", "ORDER", "PAY", "TAX", "BAG"];

export const KitchenStreet: React.FC<{
  f: number;
  camX: number;
  mode: "one" | "twelve";
  stallsVisible?: number; // 1..12
  shutters?: number; // 0..1 for K2..K12 closing
  courierX?: number;
}> = ({ f, camX, mode, stallsVisible = 12, shutters = 0, courierX }) => (
  <g>
    <defs>
      <linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#93c5fd" />
        <stop offset="100%" stopColor="#e0f2fe" />
      </linearGradient>
    </defs>
    <rect width={1920} height={1080} fill="url(#skyDay)" />

    {/* LAYER 0: Far clouds & desaturated skyline */}
    <ParallaxLayer depth={0.35} camX={camX}>
      <Cloud x={260 + f * 0.25} y={130} s={1.0} />
      <Cloud x={1150 + f * 0.18} y={110} s={0.85} />
      <Cloud x={1820 + f * 0.22} y={150} s={1.05} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
        const bw = 190 + (i % 3) * 60;
        const bh = 240 + (i % 4) * 70;
        return <rect key={i} x={-120 + i * 240} y={640 - bh} width={bw} height={bh} fill="#b8cbd9" opacity={0.65} />;
      })}
      <rect x={-200} y={240} width={2800} height={420} fill="#f3f1eb" opacity={0.28} />
    </ParallaxLayer>

    {/* LAYER 1: Midground brick plaza wall & banner */}
    <ParallaxLayer depth={0.65} camX={camX}>
      <rect x={-300} y={560} width={2900} height={160} fill="#d6cbb8" stroke={O} strokeWidth={4} />
      {mode === "one" ? (
        <g transform="translate(960 220)">
          <rect x={-295} y={-44} width={590} height={84} rx={12} fill="#14532d" stroke={O} strokeWidth={4.5} />
          <text x={0} y={12} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={40} fill="#dcfce7">
            ONE KITCHEN · MONOLITH
          </text>
        </g>
      ) : (
        <g transform="translate(990 185)">
          <rect x={-320} y={-42} width={640} height={80} rx={12} fill="#991b1b" stroke={O} strokeWidth={4.5} />
          <text x={0} y={12} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={36} fill="#fef2f2">
            12 KITCHENS ACROSS TOWN
          </text>
        </g>
      )}
    </ParallaxLayer>

    {/* LAYER 2: Street & Stalls */}
    <ParallaxLayer depth={1.0} camX={camX}>
      {/* Sidewalk + Road */}
      <rect x={-400} y={710} width={3200} height={175} fill="#d6d0c4" stroke={O} strokeWidth={4.5} />
      <rect x={-400} y={885} width={3200} height={195} fill="#52525b" stroke={O} strokeWidth={4.5} />
      {new Array(14).fill(0).map((_, i) => (
        <rect key={i} x={-260 + i * 220} y={975} width={110} height={14} rx={4} fill="#facc15" />
      ))}

      {mode === "one" ? (
        <g>
          <KitchenStall x={960} y={780} num={1} role="ALL IN ONE" s={1.45} awningColor="#16a34a" />
        </g>
      ) : (
        <g>
          {/* Back row: K7..K12 */}
          {KITCHEN_ROLES.slice(6, 12).map((role, idx) => {
            const num = idx + 7;
            if (num > stallsVisible) return null;
            return (
              <KitchenStall
                key={num}
                x={270 + idx * 290}
                y={715}
                num={num}
                role={role}
                s={0.82}
                shutter={shutters}
                awningColor="#b91c1c"
              />
            );
          })}
          {/* Front row: K1..K6 */}
          {KITCHEN_ROLES.slice(0, 6).map((role, idx) => {
            const num = idx + 1;
            if (num > stallsVisible) return null;
            return (
              <KitchenStall
                key={num}
                x={190 + idx * 290}
                y={855}
                num={num}
                role={role}
                s={0.94}
                shutter={num === 1 ? 0 : shutters}
                awningColor={num === 1 ? "#16a34a" : "#dc2626"}
              />
            );
          })}
          {/* Dashed red network hop arcs between stalls */}
          {shutters < 0.2 &&
            [0, 1, 2, 3, 4].map((i) => (
              <path
                key={i}
                d={`M ${190 + i * 290} 670 Q ${335 + i * 290} 540 ${480 + i * 290} 670`}
                stroke="#ef4444"
                strokeWidth={5}
                strokeDasharray="12 8"
                fill="none"
              />
            ))}
          {/* Courier bike dashing on road */}
          {courierX !== undefined && (
            <g transform={`translate(${courierX} 965)`}>
              <ellipse cx={0} cy={14} rx={48} ry={8} fill="rgba(0,0,0,0.35)" />
              <circle cx={-34} cy={0} r={18} fill="#18181b" stroke="#e4e4e7" strokeWidth={4} />
              <circle cx={34} cy={0} r={18} fill="#18181b" stroke="#e4e4e7" strokeWidth={4} />
              <path d="M -34 0 L -8 -28 H 24 L 34 0 M -8 -28 L -14 -44" stroke="#f97316" strokeWidth={6} fill="none" strokeLinecap="round" />
              <rect x={-46} y={-48} width={34} height={28} rx={4} fill="#dc2626" stroke={O} strokeWidth={3.5} />
              <text x={-29} y={-28} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={14} fill="#fff">
                HOP
              </text>
            </g>
          )}
        </g>
      )}
    </ParallaxLayer>
  </g>
);

/* ===================== 3. SERVER CORRIDOR (Bot Micro-Play) ===================== */
export const ServerCorridor: React.FC<{
  f: number;
  camX: number;
  hot?: boolean;
  children?: React.ReactNode;
}> = ({ f, camX, hot = false, children }) => (
  <g>
    <rect width={1920} height={1080} fill="#e2e8f0" />
    {/* LAYER 0: Far corridor */}
    <ParallaxLayer depth={0.35} camX={camX}>
      <rect x={120} y={140} width={1900} height={620} fill="#cbd5e1" />
      {[320, 820, 1320, 1780].map((x, i) => (
        <rect key={i} x={x} y={240} width={140} height={420} rx={6} fill="#94a3b8" opacity={0.55} />
      ))}
      <rect x={0} y={0} width={2400} height={820} fill="#f1f5f9" opacity={0.42} />
    </ParallaxLayer>
    {/* LAYER 1: Overhead cable tray + sign */}
    <ParallaxLayer depth={0.65} camX={camX}>
      <rect x={-200} y={110} width={2600} height={36} fill="#475569" stroke={O} strokeWidth={4} />
      <path d="M -200 164 H 2400" stroke="#dc2626" strokeWidth={5} strokeDasharray="18 12" />
      <g transform="translate(960 220)">
        <rect x={-240} y={-34} width={480} height={68} rx={8} fill="#0f172a" stroke={O} strokeWidth={4} />
        <text x={0} y={10} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={28} fill={hot ? "#f87171" : "#38bdf8"}>
          MICROSERVICE MESH · 12 HOPS
        </text>
      </g>
    </ParallaxLayer>
    {/* LAYER 2: Floor & Racks */}
    <ParallaxLayer depth={1.0} camX={camX}>
      <rect x={-300} y={810} width={2700} height={270} fill="#cbd5e1" stroke={O} strokeWidth={4.5} />
      <ServerRack f={f} x={300} y={810} label="AUTH" hot={hot} />
      <ServerRack f={f} x={760} y={810} label="CART" hot={hot} />
      <ServerRack f={f} x={1220} y={810} label="TAX" hot={hot} />
      <ServerRack f={f} x={1680} y={810} label="BILLING" hot={hot} />
      {children}
    </ParallaxLayer>
  </g>
);

/* ===================== 4. PRIME VIDEO COMPARISON STAGE (Spotlight Room) ===================== */
export const ComparisonStage: React.FC<{
  boardTop: string;
  boardBottom: string;
  boardAccent?: string;
  children?: React.ReactNode;
}> = ({ boardTop, boardBottom, boardAccent = "#22c55e", children }) => (
  <g>
    <defs>
      <radialGradient id="stageSpot" cx="0.5" cy="0.1" r="0.85">
        <stop offset="0%" stopColor="rgba(254,243,199,0.28)" />
        <stop offset="100%" stopColor="rgba(15,23,42,0)" />
      </radialGradient>
    </defs>
    {/* Grounded dark wood auditorium room with bright spotlight cone */}
    <rect width={1920} height={1080} fill="#1e293b" />
    {/* Wood acoustic slats */}
    {new Array(24).fill(0).map((_, i) => (
      <rect key={i} x={i * 80} y={0} width={36} height={820} fill="rgba(255,255,255,0.035)" />
    ))}
    {/* Spotlight cone */}
    <path d="M 520 0 L 180 1080 H 1740 L 1400 0 Z" fill="url(#stageSpot)" />
    {/* Stage floor */}
    <rect x={0} y={810} width={1920} height={270} fill="#44403c" stroke={O} strokeWidth={5} />
    <path d="M 0 845 H 1920" stroke="rgba(255,255,255,0.12)" strokeWidth={3} />

    {/* Hanging Split-Flap Board */}
    <SplitFlapBoard x={960} y={145} topLine={boardTop} bottomLine={boardBottom} accent={boardAccent} />
    {children}
  </g>
);

/* ===================== 5. FLAT-LAY DESK (Top-Down) ===================== */
export const FlatLayDesk: React.FC<{ f: number; children?: React.ReactNode }> = ({ f, children }) => (
  <g>
    <defs>
      <linearGradient id="woodTop" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#d6b48a" />
        <stop offset="100%" stopColor="#b88e5e" />
      </linearGradient>
    </defs>
    <rect width={1920} height={1080} fill="url(#woodTop)" />
    {[140, 320, 520, 740, 940].map((y, i) => (
      <path key={i} d={`M 0 ${y} Q 960 ${y + (i % 2 ? 18 : -18)} 1920 ${y}`} stroke="rgba(90,55,25,0.15)" strokeWidth={4} fill="none" />
    ))}
    {/* Top-down keyboard edge */}
    <g transform="translate(180 780) rotate(-6)">
      <rect x={0} y={0} width={540} height={190} rx={14} fill="#334155" stroke={O} strokeWidth={5} />
      {new Array(3).fill(0).map((_, r) =>
        new Array(11).fill(0).map((__, c) => (
          <rect key={`${r}-${c}`} x={24 + c * 46} y={24 + r * 48} width={38} height={38} rx={5} fill="#e2e8f0" stroke={O} strokeWidth={2.5} />
        )),
      )}
    </g>
    {/* Top-down coffee cup */}
    <g transform="translate(1540 310)">
      <circle cx={8} cy={12} r={86} fill="rgba(0,0,0,0.2)" />
      <path d="M 78 -16 C 118 -16, 118 24, 78 24" fill="none" stroke="#f5f5f4" strokeWidth={18} strokeLinecap="round" />
      <circle cx={0} cy={0} r={82} fill="#f5f5f4" stroke={O} strokeWidth={5} />
      <circle cx={0} cy={0} r={62} fill="#5c3a21" stroke={O} strokeWidth={3.5} />
      <path d={`M -20 ${-16 + Math.sin(f / 8) * 3} Q 0 -30 22 -14`} stroke="rgba(255,255,255,0.35)" strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
    {children}
  </g>
);
