import React from "react";
import { O, ParallaxLayer, Plant, sans, sign } from "./kit";
import { CeilingSpotlight, DustShoePlate, FrozenVisitorRow, GlassExitDoor, MugShelf, Plinth, PostcardRack, VelvetRopeRow } from "./props";

const Wall = "#e7dcc4";
const WallShade = "#dbcdae";
const Marble = "#d6c8ad";
const MarbleLine = "#c1b090";
const Glass = "#c7dcdf";

/** Shared marble floor with tile seams (foreground plane). */
const MarbleFloor: React.FC<{ camX?: number; camY?: number }> = ({ camX = 0, camY = 0 }) => (
  <ParallaxLayer depth={1.0} camX={camX} camY={camY}>
    <rect x={-300} y={820} width={2520} height={260} fill={Marble} stroke={O} strokeWidth={4} />
    {[-120, 240, 600, 960, 1320, 1680, 2040].map((lx) => (
      <line key={lx} x1={lx} y1={820} x2={lx - 60} y2={1080} stroke={MarbleLine} strokeWidth={3} />
    ))}
  </ParallaxLayer>
);

/* ------------------------------------------------------------------ Location 1 */
/** Main Lobby & Sculpture Hall — bright limestone, skylight, marble, velvet ropes. */
export const LobbySet: React.FC<{ camX?: number; wallSign?: string; children?: React.ReactNode }> = ({ camX = 0, wallSign = "MAIN HALL", children }) => (
  <g>
    <ParallaxLayer depth={0.35} camX={camX}>
      <rect x={-300} y={0} width={2520} height={820} fill={WallShade} />
      {/* Skylight roof panes */}
      {[180, 560, 940, 1320, 1700].map((gx) => (
        <rect key={gx} x={gx} y={0} width={210} height={150} fill={Glass} opacity={0.65} stroke="#c3d3d8" strokeWidth={3} />
      ))}
      <rect x={-300} y={0} width={2520} height={150} fill="#f3f1eb" opacity={0.14} />
      <rect x={-300} y={0} width={2520} height={820} fill="#f3f1eb" opacity={0.12} />
    </ParallaxLayer>

    <ParallaxLayer depth={0.65} camX={camX}>
      <rect x={-300} y={0} width={300} height={820} fill={Wall} stroke={O} strokeWidth={3} />
      <rect x={1920} y={0} width={300} height={820} fill={Wall} stroke={O} strokeWidth={3} />
      {/* Fluted pilasters */}
      {[360, 1560].map((px) => (
        <g key={px}>
          <rect x={px} y={150} width={64} height={560} fill={WallShade} stroke={O} strokeWidth={3} />
          {[172, 176 + 60, 296, 356, 416].map((ly) => (
            <line key={ly} x1={px + 8} y1={ly} x2={px + 56} y2={ly} stroke="#cbc3b2" strokeWidth={2} />
          ))}
          <rect x={px - 10} y={704} width={84} height={20} fill={WallShade} stroke={O} strokeWidth={3} />
        </g>
      ))}
      {/* Coat-check counter */}
      <rect x={640} y={600} width={640} height={220} fill="#c9b48c" stroke={O} strokeWidth={4} />
      <rect x={620} y={572} width={680} height={34} rx={6} fill="#d8c49a" stroke={O} strokeWidth={4} />
      <rect x={690} y={392} width={540} height={92} rx={10} fill="#2f3f6b" stroke={O} strokeWidth={4} />
      <text x={960} y={452} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={34} fill="#f2ede1">
        COAT CHECK
      </text>
      {/* Hall sign inside zoom-safe zone */}
      <rect x={812} y={200} width={296} height={74} rx={10} fill="#f8f4ea" stroke={O} strokeWidth={4} />
      <text x={960} y={250} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={34} fill="#3a3428">
        {wallSign}
      </text>
    </ParallaxLayer>

    <MarbleFloor camX={camX} />
    <ParallaxLayer depth={1.0} camX={camX}>
      <path d="M 720 1080 L 1200 1080 L 1080 820 L 840 820 Z" fill="#8f2430" stroke={O} strokeWidth={4} />
      <Plinth x={300} y={820} s={1} />
      <Plinth x={1660} y={820} s={1.05} />
      <VelvetRopeRow from={430} to={820} y={860} count={3} />
      <VelvetRopeRow from={1180} to={1560} y={860} count={3} />
      <Plant x={1820} y={820} s={1.0} />
      <Plant x={500} y={820} s={0.85} />
      {children}
    </ParallaxLayer>
  </g>
);

/* ------------------------------------------------------------------ Location 2 */
/** Portrait & Mirror Gallery — tall oil portraits, glass cases, overhead crowd counter. */
export const PortraitGallerySet: React.FC<{ camX?: number; children?: React.ReactNode }> = ({ camX = 0, children }) => (
  <g>
    <ParallaxLayer depth={0.35} camX={camX}>
      <rect x={-300} y={0} width={2520} height={820} fill="#e6dccb" />
      {[140, 480, 820, 1160, 1500, 1840].map((px) => (
        <rect key={px} x={px} y={120} width={250} height={360} fill="#cdbfa6" stroke="#b4a688" strokeWidth={3} opacity={0.7} />
      ))}
      <rect x={-300} y={0} width={2520} height={820} fill="#f3f1eb" opacity={0.14} />
    </ParallaxLayer>

    <ParallaxLayer depth={0.65} camX={camX}>
      <rect x={-300} y={0} width={2520} height={820} fill={Wall} stroke={O} strokeWidth={3} />
      {/* Framed oil portraits */}
      {[300, 760, 1220, 1600].map((px, i) => (
        <g key={px}>
          <rect x={px} y={220} width={210} height={300} rx={6} fill="#8a6a3a" stroke={O} strokeWidth={5} />
          <rect x={px + 14} y={234} width={182} height={272} fill={["#6b7a8f", "#8a6a5a", "#5a6b6a", "#7a6a8a"][i % 4]} stroke={O} strokeWidth={2.5} />
          <ellipse cx={px + 105} cy={360} rx={44} ry={52} fill="#e8cdb0" stroke={O} strokeWidth={2.5} />
          <path d={`M ${px + 60} 500 C ${px + 70} 430, ${px + 140} 430, ${px + 150} 500 Z`} fill="#3a3a44" stroke={O} strokeWidth={2.5} />
        </g>
      ))}
      {/* Overhead crowd counter plate */}
      <rect x={760} y={96} width={400} height={92} rx={10} fill="#10140f" stroke={O} strokeWidth={4} />
    </ParallaxLayer>

    <MarbleFloor camX={camX} />
    <ParallaxLayer depth={1.0} camX={camX}>
      {/* Glass display cabinets */}
      {[280, 1500].map((cx) => (
        <g key={cx}>
          <rect x={cx} y={560} width={280} height={200} rx={6} fill="#cfe0e4" opacity={0.5} stroke={O} strokeWidth={4} />
          <rect x={cx + 10} y={572} width={260} height={176} fill="none" stroke="#a9c2c8" strokeWidth={2} />
          <ellipse cx={cx + 140} cy={560} rx={140} ry={22} fill="#f4f1ea" opacity={0.6} />
          <path d={`M ${cx + 10} 600 L ${cx + 90} 700`} stroke="rgba(255,255,255,0.55)" strokeWidth={8} strokeLinecap="round" />
        </g>
      ))}
      {children}
    </ParallaxLayer>
  </g>
);

/* ------------------------------------------------------------------ Location 3 */
/** Dark Antiquities Wing — lit corridor beside a pitch-black arch; sensor lights snap on. */
export const AntiquitiesWingSet: React.FC<{ camX?: number; lights?: number; children?: React.ReactNode }> = ({ camX = 0, lights = 1, children }) => (
  <g>
    <ParallaxLayer depth={0.35} camX={camX}>
      <rect x={-300} y={0} width={2520} height={820} fill="#2b2c30" />
      <rect x={-300} y={0} width={1100} height={820} fill="#4a4b50" />
    </ParallaxLayer>

    <ParallaxLayer depth={0.65} camX={camX}>
      {/* Lit corridor (left) */}
      <rect x={-300} y={0} width={1080} height={820} fill={Wall} stroke={O} strokeWidth={3} />
      {[120, 480, 840].map((px) => (
        <rect key={px} x={px} y={160} width={220} height={520} fill="#e4dccc" stroke={O} strokeWidth={3} />
      ))}
      {/* Pitch-black arch (right) */}
      <path d="M 1120 820 L 1120 360 C 1120 220, 1400 220, 1400 360 L 1400 820 Z" fill="#0b0c10" stroke={O} strokeWidth={5} />
      <rect x={1400} y={0} width={820} height={820} fill="#141519" stroke={O} strokeWidth={3} />
      <text x={1600} y={250} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={30} fill="#5a5c64">
        ANTIQUITIES
      </text>
    </ParallaxLayer>

    <MarbleFloor camX={camX} />
    <ParallaxLayer depth={1.0} camX={camX}>
      {/* Sensor light fixtures over the dark wing */}
      <CeilingSpotlight x={1180} y={60} on={lights} poolY={860} />
      <CeilingSpotlight x={1400} y={60} on={Math.max(0, lights - 0.35)} poolY={860} />
      <CeilingSpotlight x={1620} y={60} on={Math.max(0, lights - 0.7)} poolY={860} />
      <VelvetRopeRow from={1120} to={1420} y={880} count={3} />
      {children}
    </ParallaxLayer>
  </g>
);

/* ------------------------------------------------------------------ Location 4 */
/** Restoration & Staff Corridor — fluorescent, crates, tarp, workshop windows. */
export const StaffCorridorSet: React.FC<{ camX?: number; children?: React.ReactNode }> = ({ camX = 0, children }) => (
  <g>
    <ParallaxLayer depth={0.35} camX={camX}>
      <rect x={-300} y={0} width={2520} height={820} fill="#c9cfc4" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <rect key={i} x={i * 300 - 200} y={0} width={150} height={140} fill="#eef2ef" stroke="#c6cdc9" strokeWidth={3} />
      ))}
    </ParallaxLayer>

    <ParallaxLayer depth={0.65} camX={camX}>
      <rect x={-300} y={0} width={2520} height={820} fill="#cbd0c4" stroke={O} strokeWidth={3} />
      {/* EMPLOYEES ONLY door (center) */}
      <rect x={820} y={200} width={280} height={620} rx={4} fill="#3d7a91" stroke={O} strokeWidth={5} />
      <rect x={840} y={230} width={240} height={110} fill="#c9d0cc" stroke={O} strokeWidth={3} />
      <text x={960} y={300} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={26} fill="#2b3330">
        EMPLOYEES
      </text>
      <text x={960} y={330} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={20} fill="#2b3330">
        ONLY
      </text>
      <circle cx={1060} cy={560} r={9} fill="#3a3d42" stroke={O} strokeWidth={2.5} />
      {/* Fluorescent ceiling strips */}
      {[360, 700, 1040, 1380, 1720].map((lx) => (
        <rect key={lx} x={lx - 70} y={20} width={140} height={18} rx={5} fill="#fdfbe8" stroke={O} strokeWidth={3} />
      ))}
      {/* Workshop window into restoration room (right) */}
      <rect x={1240} y={300} width={560} height={280} rx={6} fill="#cfe0e4" opacity={0.55} stroke={O} strokeWidth={5} />
      <rect x={1240} y={300} width={560} height={280} rx={6} fill="none" stroke="#a9c2c8" strokeWidth={2.5} />
      <path d="M 1260 320 L 1420 560" stroke="rgba(255,255,255,0.6)" strokeWidth={10} strokeLinecap="round" />
    </ParallaxLayer>

    <ParallaxLayer depth={1.0} camX={camX}>
      <rect x={-300} y={820} width={2520} height={260} fill="#b6bbb0" stroke={O} strokeWidth={4} />
      {/* Crates + tarp + paint cans */}
      {[[240, 720], [520, 760], [1680, 730], [1880, 770]].map(([cx, cy], i) => (
        <g key={i}>
          <rect x={cx - 70} y={cy - 120} width={140} height={120} fill="#a06b3a" stroke={O} strokeWidth={4} />
          <path d={`M ${cx - 70} ${cy - 120} L ${cx + 70} ${cy} M ${cx + 70} ${cy - 120} L ${cx - 70} ${cy}`} stroke="#8a6a42" strokeWidth={4} />
        </g>
      ))}
      {/* Canvas tarp (sneaker slides out from under it) */}
      <path d="M 620 860 C 700 800, 880 800, 960 860 L 960 900 L 620 900 Z" fill="#a49d88" stroke={O} strokeWidth={4} />
      {[[380, 848], [1450, 848], [1560, 852]].map(([px, py], i) => (
        <g key={i}>
          <rect x={px - 22} y={py - 46} width={44} height={46} rx={4} fill={["#2f6b8f", "#54806a", "#8a6a2f"][i % 3]} stroke={O} strokeWidth={3} />
          <path d={`M ${px + 22} ${py - 40} C ${px + 40} ${py - 40}, ${px + 40} ${py - 18}, ${px + 22} ${py - 18}`} fill="none" stroke={O} strokeWidth={3} />
        </g>
      ))}
      {children}
    </ParallaxLayer>
  </g>
);

/* ------------------------------------------------------------------ Location 5 */
/** Gift Shop & Glass Exit Turnstiles — racks, mug shelves, sunlit glass doors. */
export const GiftShopSet: React.FC<{ camX?: number; children?: React.ReactNode }> = ({ camX = 0, children }) => (
  <g>
    <ParallaxLayer depth={0.35} camX={camX}>
      <rect x={-300} y={0} width={2520} height={820} fill="#e8eef1" />
      {/* Street + sky beyond the glass */}
      <rect x={-300} y={300} width={2520} height={260} fill="#a9cdda" />
      <rect x={-300} y={560} width={2520} height={260} fill="#aca185" />
      {[200, 560, 1000, 1440, 1780].map((bx) => (
        <rect key={bx} x={bx} y={340} width={200} height={220} fill="#9fc0d4" stroke="#8bb0c4" strokeWidth={3} />
      ))}
      <rect x={-300} y={0} width={2520} height={820} fill="#f3f1eb" opacity={0.12} />
    </ParallaxLayer>

    <ParallaxLayer depth={0.65} camX={camX}>
      <rect x={-300} y={0} width={300} height={820} fill={Wall} stroke={O} strokeWidth={3} />
      <rect x={1920} y={0} width={300} height={820} fill={Wall} stroke={O} strokeWidth={3} />
      <rect x={-300} y={0} width={2520} height={120} fill={Wall} stroke={O} strokeWidth={3} />
      {/* Big glass exit panels with mullions */}
      {[640, 1360].map((gx) => (
        <g key={gx}>
          <rect x={gx - 12} y={120} width={24} height={700} fill="#b9c6c9" stroke={O} strokeWidth={3} />
        </g>
      ))}
      <rect x={330} y={120} width={300} height={700} fill={Glass} opacity={0.2} stroke={O} strokeWidth={4} />
      <rect x={1290} y={120} width={300} height={700} fill={Glass} opacity={0.2} stroke={O} strokeWidth={4} />
      {/* Gift-shop wall sign */}
      <rect x={780} y={80} width={360} height={72} rx={10} fill="#2f6b57" stroke={O} strokeWidth={4} />
      <text x={960} y={128} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={32} fill="#f2ede1">
        GIFT SHOP
      </text>
    </ParallaxLayer>

    <ParallaxLayer depth={1.0} camX={camX}>
      <rect x={-300} y={820} width={2520} height={260} fill="#cfc2a6" stroke={O} strokeWidth={4} />
      {/* Exit doors foreground */}
      <g transform="translate(660 820)">
        <GlassExitDoor x={0} y={0} s={0.82} locked pushBar />
      </g>
      <g transform="translate(1260 820)">
        <GlassExitDoor x={0} y={0} s={0.82} locked={false} pushBar />
      </g>
      <PostcardRack x={280} y={820} s={0.9} spin={0} />
      <PostcardRack x={420} y={820} s={0.9} spin={2} />
      <MugShelf x={1660} y={812} s={0.92} rows={3} />
      {children}
    </ParallaxLayer>
  </g>
);

/* ------------------------------------------------------------------ Location 6 */
/** Restoration Workshop interior — cold white tubes, steel counters, rows of frozen visitors on wooden floor plates. */
export const WorkshopSet: React.FC<{ camX?: number; track?: number; count?: number; children?: React.ReactNode }> = ({ camX = 0, track = 0, count = 4, children }) => (
  <g>
    <ParallaxLayer depth={0.35} camX={camX}>
      <rect x={-300} y={0} width={2520} height={820} fill="#dfe6e6" />
      <rect x={-300} y={0} width={2520} height={140} fill="#eef4f4" />
    </ParallaxLayer>

    <ParallaxLayer depth={0.65} camX={camX}>
      <rect x={-300} y={0} width={2520} height={820} fill="#cdd6d6" stroke={O} strokeWidth={3} />
      {/* row of harsh white fluorescent tubes */}
      {[200, 560, 920, 1280, 1640].map((lx) => (
        <g key={lx}>
          <rect x={lx - 80} y={16} width={160} height={16} rx={4} fill="#fdfef6" stroke={O} strokeWidth={3} />
          <rect x={lx - 150} y={16} width={300} height={300} fill="#ffffff" opacity={0.1} style={{ mixBlendMode: "screen" }} />
        </g>
      ))}
      {/* steel counters + pegboard */}
      <rect x={-300} y={520} width={2520} height={20} fill="#9fb0b4" stroke={O} strokeWidth={3} />
      <rect x={1180} y={330} width={520} height={200} fill="#8aa0a4" stroke={O} strokeWidth={4} />
      <rect x={1240} y={300} width={30} height={30} fill="#c9d2d2" stroke={O} strokeWidth={2.5} />
    </ParallaxLayer>

    <ParallaxLayer depth={1.0} camX={camX}>
      <rect x={-300} y={820} width={2520} height={260} fill="#b8c0c0" stroke={O} strokeWidth={4} />
      {/* visitors standing on thin wooden plates with hardened dust */}
      {new Array(count).fill(0).map((_, i) => (
        <DustShoePlate key={i} x={530 + i * 300} y={1004} s={0.5} variant={i % 2 === 0 ? "sneaker" : "leather"} dust={0.9} />
      ))}
      <FrozenVisitorRow x={980} y={1004} s={1.02} track={track} count={count} spacing={300} idBase="ws" />
      {children}
    </ParallaxLayer>
  </g>
);

/* ------------------------------------------------------------------ Location 7 */
/** Silhouette figure pressed against the storefront glass. */
const CrowdSil: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="#20242c">
    <circle cx={0} cy={-70} r={26} />
    <path d="M -34 -34 C -34 -8, -20 -2, 0 -2 C 20 -2, 34 -8, 34 -34 Z" />
    <rect x={-34} y={-34} width={68} height={64} rx={10} />
  </g>
);

/** Concrete step trapezoid (top edge y0, bottom edge y1). */
const CStep: React.FC<{ x1: number; x2: number; y0: number; y1: number }> = ({ x1, x2, y0, y1 }) => (
  <path d={`M ${x1} ${y0} L ${x2} ${y0} L ${x2 - 26} ${y1} L ${x1 + 26} ${y1} Z`} fill="#c9c2b2" stroke={O} strokeWidth={3} />
);

/* ------------------------------------------------------------------ Exterior street
 * Sunlit concrete steps, bus-stop sidewalk curb, wide museum storefront glass with a
 * crowd-against-glass silhouette layer + a CLOSED roller shade.
 * =================================================================== */
export const ExteriorStreet: React.FC<{ lf?: number; camX?: number }> = ({ lf = 0, camX = lf * 0.4 }) => {
  const c1x = ((lf * 10) % 2600) - 340;
  const c2x = ((lf * 6 + 1300) % 2600) - 340;
  return (
    <g>
      {/* sky layer */}
      <ParallaxLayer depth={0.35} camX={camX}>
        <rect x={-300} y={0} width={2520} height={560} fill="#a9cdda" />
        <circle cx={1520} cy={100} r={44} fill="#fff3c4" />
        {[0, 300, 600, 900, 1200, 1500, 1800].map((bx) => (
          <rect key={bx} x={bx} y={170} width={170} height={390} fill="#9fc0d4" opacity={0.85} />
        ))}
      </ParallaxLayer>
      {/* street layer */}
      <ParallaxLayer depth={0.65} camX={camX}>
        <rect x={-300} y={700} width={2520} height={380} fill="#aca185" />
        {[400, 800, 1200, 1600].map((rx) => (
          <line key={rx} x1={rx} y1={760} x2={rx} y2={700} stroke="#ffffff" strokeWidth={6} opacity={0.55} />
        ))}
      </ParallaxLayer>
      {/* wide museum storefront glass with mullions */}
      <g>
        <rect x={560} y={120} width={800} height={580} fill="#c7dcdf" opacity={0.25} stroke={O} strokeWidth={4} />
        {[660, 760, 860, 960, 1060, 1160, 1260].map((mx) => (
          <line key={mx} x1={mx} y1={120} x2={mx} y2={700} stroke={O} strokeWidth={2} opacity={0.6} />
        ))}
        {[220, 380, 540, 700].map((my) => (
          <line key={my} x1={560} y1={my} x2={1360} y2={my} stroke={O} strokeWidth={2} opacity={0.6} />
        ))}
      </g>
      {/* CLOSED roller shade: horizontal slats over the lower facade */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect key={i} x={560} y={360 + i * 54} width={800} height={10} fill="#8a7f6a" stroke={O} strokeWidth={2} />
      ))}
      {/* crowd silhouettes pressed against the glass */}
      <CrowdSil x={600} y={640} />
      <CrowdSil x={1340} y={640} s={0.9} />
      <CrowdSil x={660} y={662} s={0.8} />
      {/* concrete steps down to the sidewalk */}
      <CStep x1={700} x2={1220} y0={700} y1={790} />
      <CStep x1={760} x2={1160} y0={790} y1={880} />
      <CStep x1={820} x2={1140} y0={880} y1={970} />
      {/* sidewalk + curb */}
      <rect x={-300} y={970} width={2520} height={110} fill="#cfc2a6" />
      <line x1={-300} y1={970} x2={2220} y2={970} stroke={O} strokeWidth={4} />
      {/* bus-stop pole + arm */}
      <rect x={237} y={970} width={6} height={110} fill={O} strokeWidth={2} />
      <line x1={240} y1={972} x2={430} y2={972} stroke={O} strokeWidth={4} />
      <rect x={386} y={960} width={88} height={44} rx={4} fill="#b9bec6" stroke={O} strokeWidth={3} />
      {/* street cars (slow crawl) */}
      <g transform={`translate(${c1x} 760)`}>
        <rect x={-40} y={-16} width={80} height={32} rx={8} fill="#4a6b8f" stroke={O} strokeWidth={3} />
        <rect x={-26} y={-8} width={24} height={18} rx={3} fill="#cfe0e4" />
        <rect x={6} y={-8} width={24} height={18} rx={3} fill="#cfe0e4" />
      </g>
      <g transform={`translate(${c2x} 810)`} opacity={0.85}>
        <rect x={-40} y={-16} width={80} height={32} rx={8} fill="#5d7a54" stroke={O} strokeWidth={3} />
        <rect x={-26} y={-8} width={24} height={18} rx={3} fill="#cfe0e4" />
        <rect x={6} y={-8} width={24} height={18} rx={3} fill="#cfe0e4" />
      </g>
    </g>
  );
};
