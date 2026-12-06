import React from "react";
import { interpolate, random } from "remotion";
import { clamp, mono, O, sans, sign } from "./kit";
import { Guy } from "./guy";
import { FROZEN } from "./cast";

/** Gold rope stanchion post. */
export const Stanchion: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip = false }) => (
  <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
    <defs>
      <linearGradient id={`stan-${x}`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#f3d68a" />
        <stop offset="45%" stopColor="#e0b24c" />
        <stop offset="100%" stopColor="#a97e28" />
      </linearGradient>
    </defs>
    <ellipse cx={0} cy={4} rx={26} ry={8} fill="rgba(0,0,0,0.22)" />
    <rect x={-16} y={-236} width={32} height={236} rx={4} fill={`url(#stan-${x})`} stroke={O} strokeWidth={3.5} />
    <circle cx={0} cy={-252} r={20} fill="#ecc964" stroke={O} strokeWidth={3.5} />
    <path d="M -6 -232 L -6 -8" stroke="rgba(255,255,255,0.4)" strokeWidth={4} strokeLinecap="round" />
  </g>
);

/** Red velvet rope sagging between two stanchion tops. */
export const VelvetRope: React.FC<{ x1: number; x2: number; y: number; sag?: number; h?: number }> = ({ x1, x2, y, sag = 46, h = 44 }) => (
  <path
    d={`M ${x1} ${y} C ${(x1 + x2) / 2} ${y + sag}, ${(x1 + x2) / 2} ${y + sag}, ${x2} ${y}`}
    fill="none"
    stroke="#a01620"
    strokeWidth={h * 0.4}
    strokeLinecap="round"
  />
);

/** Row of stanchions + velvet rope (a gallery barrier). */
export const VelvetRopeRow: React.FC<{ from: number; to: number; y: number; count?: number }> = ({ from, to, y, count = 4 }) => {
  const posts = new Array(count).fill(0).map((_, i) => from + ((to - from) * i) / (count - 1));
  return (
    <g>
      {posts.map((px, i) => (
        <g key={i}>
          {i < posts.length - 1 && <VelvetRope x1={px} x2={posts[i + 1]} y={y - 252} sag={40} h={30} />}
          <Stanchion x={px} y={y} />
        </g>
      ))}
    </g>
  );
};

/** Small white exhibit plaque (blank = awaiting a name, per the rule). */
export const ExhibitPlaque: React.FC<{ x: number; y: number; s?: number; rot?: number; lines?: string[] }> = ({ x, y, s = 1, rot = -3, lines }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-58} y={-34} width={116} height={68} rx={4} fill="#f4f1ea" stroke={O} strokeWidth={3.5} />
    <rect x={-50} y={-26} width={100} height={52} rx={2} fill="none" stroke="#c9c2b4" strokeWidth={1.6} />
    {lines
      ? lines.map((t, i) => (
          <text key={i} x={-44} y={-6 + i * 16} fontFamily={mono} fontSize={12} fill="#4a4640">
            {t}
          </text>
        ))
      : <line x1={-34} y1={0} x2={34} y2={0} stroke="#bdb6a8" strokeWidth={2} />}
  </g>
);

/** Gray audio-guide lanyard box worn on the chest (pass as `<Guy front=.../>`). */
export const AudioGuideLanyard: React.FC<{ x?: number; y?: number; s?: number; chiming?: boolean }> = ({ x = 0, y = -150, s = 1, chiming = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -42 -74 Q -12 -24 -12 0 M 42 -74 Q 12 -24 12 0" stroke="#8a8f96" strokeWidth={5} fill="none" strokeLinecap="round" />
    <rect x={-17} y={-4} width={34} height={44} rx={6} fill="#b9bec6" stroke={O} strokeWidth={3} />
    <rect x={-11} y={2} width={22} height={14} rx={3} fill="#5b6169" />
    <circle cx={0} cy={24} r={4} fill={chiming ? "#e0b24c" : "#6f757d"} stroke={O} strokeWidth={1.6} />
  </g>
);

/** Coat-check plastic tag (e.g. #44). */
export const CoatTag: React.FC<{ x: number; y: number; s?: number; rot?: number; n?: string }> = ({ x, y, s = 1, rot = -8, n = "44" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-34} y={-22} width={68} height={44} rx={6} fill="#3f7bd6" stroke={O} strokeWidth={3} />
    <circle cx={-24} cy={-8} r={4} fill="#fff" />
    <text x={6} y={10} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={26} fill="#fff">
      {n}
    </text>
  </g>
);

/** Hand-held DSLR camera with strap. */
export const DSLR: React.FC<{ x: number; y: number; s?: number; rot?: number; flash?: number }> = ({ x, y, s = 1, rot = 0, flash = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {flash > 0 && <circle cx={28} cy={-18} r={26 + flash * 40} fill="#fffbe8" opacity={0.9 - flash * 0.6} />}
    <rect x={-54} y={-32} width={108} height={64} rx={8} fill="#26282c" stroke={O} strokeWidth={3.5} />
    <circle cx={28} cy={0} r={26} fill="#3a3d42" stroke={O} strokeWidth={3.5} />
    <circle cx={28} cy={0} r={16} fill="#15171a" stroke="#5a5e64" strokeWidth={2.5} />
    <circle cx={28} cy={0} r={7} fill="#7fd1e6" opacity={0.5} />
    <rect x={-40} y={-44} width={30} height={14} rx={3} fill="#4a4d52" stroke={O} strokeWidth={2.5} />
  </g>
);

/** Guard's walkie-talkie (off) + badge + laminated red tour map. */
export const WalkieTalkie: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-14} y={-40} width={28} height={80} rx={6} fill="#2f3338" stroke={O} strokeWidth={3} />
    <rect x={-8} y={-30} width={16} height={10} rx={2} fill="#5b6169" />
    <path d="M 0 -40 V -58" stroke={O} strokeWidth={3.5} />
    <circle cx={0} cy={-60} r={3} fill="#e0b24c" />
  </g>
);

export const GuardBadge: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 -12 L 11 0 L 0 22 L -11 0 Z" fill="#d9b23a" stroke={O} strokeWidth={2.5} />
    <circle cx={0} cy={2} r={3} fill={O} />
  </g>
);

export const LaminatedMap: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = -6 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-46} y={-60} width={92} height={120} rx={6} fill="#f4f1ea" stroke={O} strokeWidth={3.5} />
    <rect x={-40} y={-54} width={80} height={108} rx={3} fill="#fbf9f4" />
    {[0, 1, 2].map((i) => (
      <rect key={i} x={-30} y={-40 + i * 30} width={60} height={20} rx={3} fill="#c0392b" opacity={0.85} stroke={O} strokeWidth={1.5} />
    ))}
    <circle cx={14} cy={30} r={5} fill="#2f3f6b" stroke={O} strokeWidth={2} />
  </g>
);

/** Green LED lobby visitor counter (42 -> 11). */
export const VisitorCounter: React.FC<{ x: number; y: number; f: number; startF: number; dur: number; from: number; to: number; s?: number; label?: string }> = ({
  x,
  y,
  f,
  startF,
  dur,
  from,
  to,
  s = 1,
  label = "VISITORS INSIDE",
}) => {
  const k = interpolate(f, [startF, startF + Math.max(1, dur)], [0, 1], clamp);
  const val = Math.round(from + (to - from) * k);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-150} y={-58} width={300} height={116} rx={10} fill="#10140f" stroke={O} strokeWidth={4} />
      <text x={0} y={-20} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={20} fill="#9fb39a" letterSpacing="0.14em">
        {label}
      </text>
      <text x={0} y={34} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={52} fill="#7dff6a">
        {String(val).padStart(2, "0")}
      </text>
    </g>
  );
};

const ClockHands: React.FC<{ h: number; m: number; cx: number; cy: number; len: number }> = ({ h, m, cx, cy, len }) => {
  const ha = ((h % 12) / 12) * Math.PI * 2 - Math.PI / 2;
  const ma = (m / 60) * Math.PI * 2 - Math.PI / 2;
  return (
    <g stroke={O} strokeLinecap="round">
      <line x1={cx} y1={cy} x2={cx + Math.cos(ha) * len * 0.5} y2={cy + Math.sin(ha) * len * 0.5} strokeWidth={7} />
      <line x1={cx} y1={cy} x2={cx + Math.cos(ma) * len * 0.78} y2={cy + Math.sin(ma) * len * 0.78} strokeWidth={5} />
    </g>
  );
};

/** Round museum wall clock; `time` in "H:MM" (24h). */
export const MuseumClock: React.FC<{ x: number; y: number; s?: number; time: string; warn?: boolean }> = ({ x, y, s = 1, time, warn = false }) => {
  const [hh, mm] = time.split(":").map(Number);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx={0} cy={0} r={64} fill="#f4f1ea" stroke={O} strokeWidth={5} />
      <circle cx={0} cy={0} r={54} fill="none" stroke={warn ? "#c0392b" : "#c9c2b4"} strokeWidth={3} />
      {new Array(12).fill(0).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <circle key={i} cx={Math.cos(a) * 46} cy={Math.sin(a) * 46} r={2.4} fill={O} />;
      })}
      <ClockHands h={hh} m={mm} cx={0} cy={0} len={64} />
      <circle cx={0} cy={0} r={4.5} fill={O} />
      <text x={0} y={32} textAnchor="middle" fontFamily={mono} fontSize={13} fill={warn ? "#c0392b" : "#6f6a60"}>
        {time}
      </text>
    </g>
  );
};

/** Motion-sensor ceiling spotlight; `on` 0..1 fades the cone + floor pool. */
export const CeilingSpotlight: React.FC<{ x: number; y: number; on: number; s?: number; poolY?: number }> = ({ x, y, on, s = 1, poolY = 900 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={0.15 + on * 0.85}>
    <rect x={-26} y={-12} width={52} height={16} rx={4} fill="#3a3d42" stroke={O} strokeWidth={3} />
    {on > 0.02 && (
      <g style={{ mixBlendMode: "screen" }} opacity={on}>
        <path d={`M -18 4 L 18 4 L 150 ${poolY - y} L -150 ${poolY - y} Z`} fill="#fff3cf" opacity={0.22} />
        <ellipse cx={0} cy={poolY - y} rx={150} ry={46} fill="#fff1c8" opacity={0.4} />
      </g>
    )}
  </g>
);

/** Thermal label printer + a fresh exhibit card emerging (Rule 4 payoff). */
export const ThermalPrinter: React.FC<{ x: number; y: number; s?: number; progress?: number; lines?: string[] }> = ({
  x,
  y,
  s = 1,
  progress = 1,
  lines = ["BLUE JACKET", "ENTERED 2:14 PM", ""],
}) => {
  const p = Math.max(0, Math.min(1, progress));
  const out = p * 72;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-120} y={-70} width={240} height={92} rx={12} fill="#d7d2c6" stroke={O} strokeWidth={4} />
      <rect x={-96} y={-56} width={192} height={26} rx={5} fill="#3a3d42" stroke={O} strokeWidth={2.5} />
      <circle cx={96} cy={-30} r={6} fill="#7dff6a" />
      <g transform={`translate(0 ${18 + out * 0.4})`} opacity={0.2 + p * 0.8}>
        <rect x={-70} y={0} width={140} height={72} rx={4} fill="#fdfcf8" stroke={O} strokeWidth={3} />
        {lines.map((t, i) => (
          <text key={i} x={-56} y={22 + i * 18} fontFamily={mono} fontSize={14} fill={i === 2 ? "#c0392b" : "#3a3831"}>
            {t}
          </text>
        ))}
      </g>
    </g>
  );
};

/** Small red child's sneaker (the Rule 4 bait). */
export const ChildSneaker: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -46 8 C -50 -12, -24 -20, -6 -22 C 22 -25, 44 -14, 50 4 C 52 12, 46 18, 38 18 L -38 18 C -46 18, -46 12, -46 8 Z" fill="#d1283a" stroke={O} strokeWidth={3.5} strokeLinejoin="round" />
    <path d="M -6 -22 C -2 -6, 6 -4, 14 -4" stroke="#9c1f2c" strokeWidth={3} fill="none" />
    <line x1={-40} y1={18} x2={42} y2={18} stroke="#f2ede4" strokeWidth={5} />
    <circle cx={6} cy={-2} r={3} fill="#f2ede4" />
  </g>
);

/** Spinning postcard rack (Rule 5 aisle). */
export const PostcardRack: React.FC<{ x: number; y: number; s?: number; spin?: number }> = ({ x, y, s = 1, spin = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <linearGradient id={`rack-${x}`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#c9c2b4" />
        <stop offset="50%" stopColor="#e7e1d4" />
        <stop offset="100%" stopColor="#b3ac9d" />
      </linearGradient>
    </defs>
    <ellipse cx={0} cy={4} rx={54} ry={12} fill="rgba(0,0,0,0.2)" />
    {[-2, -1, 0, 1, 2].map((r) => {
      const ry = -46 + r * 70;
      const cols = ["#c0392b", "#2f6b8f", "#54806a", "#b8860b", "#6b4a7a"];
      return (
        <g key={r} transform={`translate(0 ${ry})`}>
          <path d={`M -50 0 L 50 0 L 44 -64 L -44 -64 Z`} fill={`url(#rack-${x})`} stroke={O} strokeWidth={3} />
          {[-30, 0, 30].map((cx, i) => (
            <rect key={i} x={cx - 12} y={-56} width={24} height={34} rx={2} fill={cols[(Math.abs(r) + i + Math.round(spin)) % 5]} stroke="#f2ede4" strokeWidth={1.5} />
          ))}
        </g>
      );
    })}
    <rect x={-6} y={-46 + 5 * 70} width={12} height={54} fill="#8a8f96" stroke={O} strokeWidth={3} />
  </g>
);

/** Mug display shelf (Rule 5 aisle). */
export const MugShelf: React.FC<{ x: number; y: number; s?: number; rows?: number }> = ({ x, y, s = 1, rows = 3 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-120} y={-rows * 70} width={240} height={rows * 70 + 8} fill="#e0d8c8" stroke={O} strokeWidth={4} />
    {new Array(rows).fill(0).map((_, r) => (
      <g key={r} transform={`translate(0 ${-r * 70})`}>
        <line x1={-120} y1={0} x2={120} y2={0} stroke={O} strokeWidth={4} />
        {[-84, -42, 0, 42, 84].map((mx, i) => (
          <g key={i} transform={`translate(${mx} -6)`}>
            <path d="M -16 0 L -16 -30 L 16 -30 L 16 0 Z" fill={["#c0392b", "#2f6b8f", "#54806a", "#d9b23a", "#6b4a7a"][(r + i) % 5]} stroke={O} strokeWidth={2.5} />
            <path d="M 16 -24 C 26 -24, 26 -8, 16 -8" fill="none" stroke={O} strokeWidth={2.5} />
          </g>
        ))}
      </g>
    ))}
  </g>
);

/** Glass exit door with a horizontal push-bar; `locked` red-tints the bar. */
export const GlassExitDoor: React.FC<{ x: number; y: number; s?: number; pushBar?: boolean; locked?: boolean }> = ({ x, y, s = 1, pushBar = true, locked = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-420} width={300} height={420} fill="#d8e6ea" opacity={0.5} stroke={O} strokeWidth={5} />
    <rect x={-150} y={-420} width={12} height={420} fill="#b9c6c9" stroke={O} strokeWidth={3} />
    <rect x={138} y={-420} width={12} height={420} fill="#b9c6c9" stroke={O} strokeWidth={3} />
    <path d="M -140 -410 L 30 -120" stroke="rgba(255,255,255,0.55)" strokeWidth={10} strokeLinecap="round" />
    <path d="M 20 -410 L 130 -250" stroke="rgba(255,255,255,0.4)" strokeWidth={7} strokeLinecap="round" />
    {pushBar && <rect x={-130} y={-190} width={260} height={18} rx={9} fill="#3a3d42" stroke={O} strokeWidth={3.5} />}
  </g>
);

/** Marble plinth/pedestal; `dust` hardens grey plaster around the base (Rule 4 reveal). */
export const Plinth: React.FC<{ x: number; y: number; s?: number; dust?: boolean }> = ({ x, y, s = 1, dust = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-70} y={-70} width={140} height={64} rx={6} fill="#e7e1d4" stroke={O} strokeWidth={4} />
    <rect x={-58} y={-24} width={116} height={24} fill="#d8d1c2" stroke={O} strokeWidth={3} />
    <ellipse cx={0} cy={-70} rx={70} ry={16} fill="#f0ebdf" stroke={O} strokeWidth={3.5} />
    {dust && (
      <g>
        <path d="M -70 -6 C -40 -14, 40 -14, 70 -6 L 70 2 C 40 -6, -40 -6, -70 2 Z" fill="#cfcabc" stroke={O} strokeWidth={2.5} />
        <path d="M -40 -16 l -8 -10 M 0 -20 l 0 -12 M 40 -16 l 8 -10" stroke="#cfcabc" strokeWidth={3} strokeLinecap="round" />
      </g>
    )}
  </g>
);

/** Marble bust sculpture. */
export const MarbleBust: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip = false }) => (
  <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
    <path d="M -44 0 C -44 -30, -22 -44, 0 -44 C 22 -44, 44 -30, 44 0 Z" fill="#efe9dc" stroke={O} strokeWidth={3.5} />
    <circle cx={0} cy={-84} r={38} fill="#f2ede1" stroke={O} strokeWidth={4} />
    <path d="M -38 -92 C -40 -120, -18 -132, 2 -130 C 28 -128, 40 -112, 38 -90 C 30 -104, 12 -112, -6 -110 C -24 -108, -34 -100, -38 -92 Z" fill="#dcd5c6" stroke={O} strokeWidth={3.5} />
    <path d="M -14 -80 L -14 -70 M 14 -80 L 14 -70" stroke="#c9c2b4" strokeWidth={2.5} strokeLinecap="round" />
  </g>
);

/** Typewriter/print document sheet (Document Mode) with optional red stamp. */
export const DocumentSheet: React.FC<{
  x: number;
  y: number;
  s?: number;
  rot?: number;
  title?: string;
  lines?: string[];
  accent?: string;
}> = ({ x, y, s = 1, rot = -3, title = "INCIDENT REPORT — 1994", lines = ["3 COATS UNCLAIMED", "NO EXIT LOGGED", "WING B — CCTV STILLS"], accent = "#c0392b" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-140} y={-180} width={280} height={360} rx={4} fill="#efe7d2" stroke={O} strokeWidth={4} />
    <rect x={-140} y={-180} width={280} height={52} rx={4} fill="#d8ccae" stroke={O} strokeWidth={3} />
    <text x={0} y={-146} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={18} fill="#3a3428">
      {title}
    </text>
    {lines.map((t, i) => (
      <text key={i} x={-118} y={-96 + i * 34} fontFamily={mono} fontSize={17} fill="#4a4436">
        {t}
      </text>
    ))}
    {[0, 1, 2].map((i) => (
      <rect key={i} x={-118 + i * 84} y={24} width={70} height={62} fill="#b9b3a2" stroke={O} strokeWidth={2.5} />
    ))}
    <g transform="translate(74 122) rotate(-7)">
      <rect x={-66} y={-30} width={132} height={60} fill="none" stroke={accent} strokeWidth={3} />
      <text x={0} y={-2} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={13} fill={accent}>
        [ || ]
      </text>
      <text x={0} y={18} textAnchor="middle" fontFamily={mono} fontSize={12} fill={accent}>
        B.P.C. // EXEMPT
      </text>
    </g>
  </g>
);

/** DSLR viewfinder camera HUD overlay — white brackets + readouts. `focus` 0=soft .. 1=locked (no CSS blur). */
export const DslrViewfinder: React.FC<{
  f: number;
  focus?: number;
  timer?: string;
  shutter?: string;
  aperture?: string;
  green?: number;
}> = ({ f, focus = 1, timer, shutter = "1/125", aperture = "f/2.8", green = 0 }) => {
  const k = Math.max(0, Math.min(1, focus));
  const bx = 620 + k * 60;
  const by = 300 + k * 60;
  const bw = 680 - k * 120;
  const bh = 480 - k * 120;
  const c = 56;
  const rec = f % 24 < 12;
  return (
    <g>
      {k < 1 && <rect x={0} y={0} width={1920} height={1080} fill="#f4f1ea" opacity={(1 - k) * 0.4} />}
      <rect x={bx} y={by} width={bw} height={bh} fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth={3} />
      {[[bx, by, 1, 1], [bx + bw, by, -1, 1], [bx, by + bh, 1, -1], [bx + bw, by + bh, -1, -1]].map(([px, py, sx, sy], i) => (
        <path
          key={i}
          d={`M ${px} ${py + sy * c} L ${px} ${py} L ${px + sx * c} ${py}`}
          fill="none"
          stroke={green > 0.5 ? "#7dff6a" : "#f6f3ec"}
          strokeWidth={7}
          strokeLinecap="round"
        />
      ))}
      <g fontFamily={mono} fontWeight={700} fill="#f6f3ec">
        <text x={bx} y={by - 22} fontSize={30}>
          {shutter}
        </text>
        <text x={bx + bw} y={by - 22} textAnchor="end" fontSize={30}>
          {aperture}
        </text>
        <text x={bx} y={by + bh + 46} fontSize={30}>
          ISO 400
        </text>
        {timer ? (
          <text x={bx + bw} y={by + bh + 46} textAnchor="end" fontSize={38} fill="#d98a2b">
            {timer}
          </text>
        ) : null}
      </g>
      <circle cx={960} cy={540} r={13} fill="none" stroke={green > 0.5 ? "#7dff6a" : "rgba(255,255,255,0.6)"} strokeWidth={3} />
      <line x1={947} y1={540} x2={973} y2={540} stroke={green > 0.5 ? "#7dff6a" : "rgba(255,255,255,0.6)"} strokeWidth={2.5} />
      <line x1={960} y1={527} x2={960} y2={553} stroke={green > 0.5 ? "#7dff6a" : "rgba(255,255,255,0.6)"} strokeWidth={2.5} />
      <circle cx={1860} cy={60} r={11} fill={green > 0.5 ? "#7dff6a" : "#d98a2b"} opacity={rec ? 1 : 0.25} />
      {green > 0.02 && <rect x={0} y={0} width={1920} height={1080} fill="#7dff6a" opacity={green * 0.15} />}
      <rect x={13} y={13} width={1894} height={1054} fill="none" stroke="#0d0f12" strokeWidth={26} opacity={0.45} />
    </g>
  );
};

/** Top-down architectural dot-map overlay: moving blue dots vs frozen white visitor dots. */
export const DotMapOverlay: React.FC<{ lf: number; movers?: number; frozen?: number; label?: string }> = ({
  lf,
  movers = 2,
  frozen = 44,
  label = "GALLERY · TOP DOWN",
}) => (
  <g transform="translate(960 540)">
    <rect x={-560} y={-320} width={1120} height={640} rx={12} fill="#f4f1ea" stroke={O} strokeWidth={6} />
    {[-280, 0, 280].map((x) => (
      <line key={x} x1={x} y1={-320} x2={x} y2={320} stroke="#d8ccb0" strokeWidth={3} />
    ))}
    {[-160, 160].map((y) => (
      <line key={y} x1={-560} y1={y} x2={560} y2={y} stroke="#d8ccb0" strokeWidth={3} />
    ))}
    {new Array(frozen).fill(0).map((_, i) => {
      const fx = -520 + random(`dmfx${i}`) * 1040;
      const fy = -280 + random(`dmfy${i}`) * 560;
      return <circle key={i} cx={fx} cy={fy} r={9} fill="#fbfaf6" stroke="#b9b09a" strokeWidth={2.5} />;
    })}
    {new Array(movers).fill(0).map((_, i) => {
      const t = lf * 0.9 + i * 120;
      const px = Math.sin(t / 42) * 430;
      const py = Math.cos(t / 58) * 200;
      const ring = (lf % 30) / 30;
      return (
        <g key={i}>
          <circle cx={px} cy={py} r={16 + ring * 22} fill="none" stroke="#26406e" strokeWidth={2} opacity={Math.max(0, 1 - ring) * 0.5} />
          <circle cx={px} cy={py} r={15} fill="#26406e" stroke={O} strokeWidth={3} />
          <circle cx={px} cy={py} r={15} fill="none" stroke="#8fb0e0" strokeWidth={2} />
        </g>
      );
    })}
    <text x={0} y={-352} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={30} fill="#3a3428">
      {label}
    </text>
  </g>
);

/** Cloth acquisition ledger (1978 reveal). */
export const AcquisitionLedger: React.FC<{ x: number; y: number; s?: number; rot?: number; open?: boolean }> = ({ x, y, s = 1, rot = -4, open = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-150} y={-110} width={300} height={220} rx={6} fill="#5a3a2a" stroke={O} strokeWidth={4.5} />
    <rect x={-150} y={-110} width={18} height={220} fill="#43291d" stroke={O} strokeWidth={3} />
    {open && (
      <g>
        <rect x={-120} y={-96} width={130} height={192} rx={3} fill="#efe7d2" stroke={O} strokeWidth={2.5} />
        <rect x={16} y={-96} width={130} height={192} rx={3} fill="#efe7d2" stroke={O} strokeWidth={2.5} />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <line x1={-108} y1={-70 + i * 30} x2={-4} y2={-70 + i * 30} stroke="#b9b19d" strokeWidth={2} />
            <line x1={28} y1={-70 + i * 30} x2={132} y2={-70 + i * 30} stroke="#b9b19d" strokeWidth={2} />
          </g>
        ))}
        <text x={-64} y={-100} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={15} fill="#7a3a2a">
          1978
        </text>
      </g>
    )}
  </g>
);

/** Coat-check hook rail with three unclaimed winter coats (Rule 2 · 1994 incident cutaway). */
export const CoatRack: React.FC<{ x: number; y: number; s?: number; opacity?: number }> = ({ x, y, s = 1, opacity = 1 }) => {
  const coats = [
    { n: "17", c: "#34404f", c2: "#46566b" },
    { n: "18", c: "#4a3a2c", c2: "#5e4a36" },
    { n: "19", c: "#3a4a3e", c2: "#4d6150" },
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity}>
      <rect x={-270} y={-58} width={540} height={14} rx={4} fill="#5f574a" stroke={O} strokeWidth={4} />
      {coats.map((co, i) => {
        const cx = -170 + i * 170;
        return (
          <g key={i}>
            <path d={`M ${cx} -52 L ${cx} -30`} stroke="#8a8f96" strokeWidth={6} />
            <path d={`M ${cx - 12} -30 q 12 12 24 0`} fill="none" stroke="#8a8f96" strokeWidth={5} />
            <rect x={cx - 11} y={-30} width={22} height={28} rx={5} fill="#ded6c4" stroke={O} strokeWidth={3} />
            <text x={cx} y={-8} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={13} fill="#3a3428">
              {co.n}
            </text>
            <path
              d={`M ${cx - 58} -34 C ${cx - 78} 40, ${cx - 66} 154, ${cx - 48} 214 L ${cx + 48} 214 C ${cx + 66} 154, ${cx + 78} 40, ${cx + 58} -34 C ${cx + 32} -50, ${cx - 32} -50, ${cx - 58} -34 Z`}
              fill={co.c}
              stroke={O}
              strokeWidth={4}
              strokeLinejoin="round"
            />
            <path d={`M ${cx} -34 L ${cx} 214`} stroke={co.c2} strokeWidth={5} />
            <path d={`M ${cx - 44} 64 q 44 -16 88 0`} fill="none" stroke={co.c2} strokeWidth={5} />
            <path d={`M ${cx - 40} -30 C ${cx - 30} 10, ${cx - 30} 30, ${cx - 34} 44`} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth={4} strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
};

/* ============================================================ Chapter 5 (Rule 4) */

const CardInk: React.FC<{ text: string; y: number; k: number }> = ({ text, y, k }) => {
  const l = Math.max(0, Math.min(1, k));
  return (
    <g>
      <text x={-244} y={y} fontFamily={mono} fontWeight={700} fontSize={58} fill="#27231d" letterSpacing="0.01em">
        {text}
      </text>
      {l < 1 && <rect x={-244 + 528 * l} y={y - 50} width={528 * (1 - l)} height={64} fill="#fdfcf8" />}
    </g>
  );
};

/** Large thermal-printed white exhibit card: BLUE JACKET / ENTERED: 2:14 PM / ____. k1,k2,k3 = per-line print progress. */
export const ExhibitCard: React.FC<{ x: number; y: number; s?: number; rot?: number; k1?: number; k2?: number; k3?: number; stall?: boolean }> = ({
  x,
  y,
  s = 1,
  rot = 0,
  k1 = 1,
  k2 = 1,
  k3 = 1,
  stall = false,
}) => {
  const l3 = Math.max(0, Math.min(1, k3));
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <rect x={-308} y={-198} width={616} height={396} rx={12} fill="#fdfcf8" stroke={O} strokeWidth={8} />
      <rect x={-286} y={-176} width={572} height={352} rx={4} fill="none" stroke="#e4dfd2" strokeWidth={3} />
      <rect x={-286} y={-176} width={572} height={12} rx={3} fill="#d9d3c2" />
      <CardInk text="BLUE JACKET" y={-52} k={k1} />
      <CardInk text="ENTERED: 2:14 PM" y={36} k={k2} />
      {/* blank line awaiting a final time stamp */}
      <line x1={-244} y1={112} x2={-244 + 528 * l3} y2={112} stroke="#27231d" strokeWidth={8} strokeLinecap="round" />
      {stall && <line x1={-244 + 528 * l3} y1={112} x2={-244 + 528 * l3 + 30} y2={112} stroke="#27231d" strokeWidth={8} strokeDasharray="5 12" opacity={0.5} />}
    </g>
  );
};

/** Wooden floor plate with a pair of shoes fused down by hardened grey plaster dust. Red is NEVER used here. */
export const DustShoePlate: React.FC<{ x: number; y: number; s?: number; variant?: "sneaker" | "leather"; dust?: number }> = ({
  x,
  y,
  s = 1,
  variant = "sneaker",
  dust = 1,
}) => {
  const d = Math.max(0, Math.min(1, dust));
  const col = variant === "sneaker" ? "#dcdcd2" : "#3a2f26";
  const trim = variant === "sneaker" ? "#9aa09a" : "#221a14";
  const Shoe: React.FC<{ fx: number }> = ({ fx }) => (
    <g transform={`translate(${fx} 0)`}>
      <path d="M -70 6 C -74 -14, -40 -26, -8 -28 C 34 -31, 66 -16, 74 6 C 78 18, 66 26, 52 26 L -58 26 C -68 26, -70 14, -70 6 Z" fill={col} stroke={O} strokeWidth={4} strokeLinejoin="round" />
      <line x1={-62} y1={26} x2={66} y2={26} stroke={trim} strokeWidth={variant === "sneaker" ? 6 : 4} />
      {variant === "leather" && <path d="M -20 -28 C -14 -8, 6 -6, 18 -6" stroke="#6a5a48" strokeWidth={3} fill="none" />}
      {variant === "sneaker" && <path d="M -8 -28 C -4 -12, 8 -10, 18 -10" stroke="#b7bdb7" strokeWidth={3} fill="none" />}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* wooden floor plate */}
      <rect x={-230} y={-56} width={460} height={112} rx={6} fill="#b08a5a" stroke={O} strokeWidth={5} />
      {[-150, -30, 90].map((gx) => (
        <line key={gx} x1={gx} y1={-56} x2={gx - 20} y2={56} stroke="#8f6f45" strokeWidth={3} opacity={0.7} />
      ))}
      <Shoe fx={-96} />
      <Shoe fx={104} />
      {/* hardened grey dust fused around the soles + heels */}
      <g opacity={0.85 * d}>
        <path d="M -176 26 C -150 6, -30 8, -20 28 L -20 40 C -90 52, -170 48, -176 40 Z" fill="#c8c6bc" stroke={O} strokeWidth={2.5} />
        <path d="M 22 28 C 20 8, 150 6, 180 26 L 182 40 C 120 52, 30 52, 22 40 Z" fill="#c8c6bc" stroke={O} strokeWidth={2.5} />
        <path d="M -150 20 l -12 -14 M -96 14 l -6 -16 M 96 14 l 6 -16 M 150 20 l 12 -14" stroke="#c8c6bc" strokeWidth={4} strokeLinecap="round" />
        {new Array(16).fill(0).map((_, i) => (
          <circle key={i} cx={-206 + random(`dsp${x}${i}`) * 412} cy={-40 + random(`dsy${x}${i}`) * 74} r={1.5 + random(`dsr${x}${i}`) * 2.4} fill="#dcdad0" opacity={0.4 + random(`dso${x}${i}`) * 0.4} />
        ))}
      </g>
    </g>
  );
};

/** Row of rigid frozen visitors (torso→toe). `track` slides every pupil in unison to follow the blue jacket. */
export const FrozenVisitorRow: React.FC<{ x: number; y: number; s?: number; track?: number; count?: number; spacing?: number; idBase: string }> = ({
  x,
  y,
  s = 1,
  track = 0,
  count = 4,
  spacing = 176,
  idBase,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {new Array(count).fill(0).map((_, i) => {
      const c = FROZEN[i % FROZEN.length];
      return (
        <Guy
          key={i}
          {...c}
          id={`${idBase}-${i}`}
          f={0}
          x={(i - (count - 1) / 2) * spacing}
          y={0}
          still
          look={track}
          lookY={0.06}
          mouth="flat"
          brows="flat"
          armL={-15}
          armR={-15}
        />
      );
    })}
  </g>
);

/* ============================================================ Chapter 6 (Rule 5) */

/** Overhead magnetic door lock: amber LED (locked) crossfades to green (clear); steel bolt slides. `state` 0..1. */
export const MagLock: React.FC<{ x: number; y: number; s?: number; state?: number }> = ({ x, y, s = 1, state = 0 }) => {
  const g = Math.max(0, Math.min(1, state));
  const amber = 1 - g;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-76} y={-36} width={152} height={72} rx={10} fill="#3a3d42" stroke={O} strokeWidth={5} />
      <rect x={-62} y={-24} width={124} height={22} rx={4} fill="#15171a" stroke={O} strokeWidth={2.5} />
      <text x={0} y={-7} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={15} fill="#c9c2b4">
        MAG-LOCK
      </text>
      {/* amber = locked */}
      <circle cx={-44} cy={18} r={11} fill="#2c2a20" stroke={O} strokeWidth={3} />
      {amber > 0.02 && <circle cx={-44} cy={18} r={11} fill="#d9a13a" opacity={amber} style={{ mixBlendMode: "screen" }} />}
      {/* green = clear */}
      <circle cx={44} cy={18} r={11} fill="#2c2a20" stroke={O} strokeWidth={3} />
      {g > 0.02 && <circle cx={44} cy={18} r={11} fill="#7dff6a" opacity={g} style={{ mixBlendMode: "screen" }} />}
      {/* steel bolt slides clear as state goes green */}
      <rect x={-9} y={34} width={18} height={40 - g * 32} rx={3} fill="#b9bec6" stroke={O} strokeWidth={3} />
    </g>
  );
};
