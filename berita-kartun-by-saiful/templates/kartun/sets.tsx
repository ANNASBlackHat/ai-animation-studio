import React from "react";
import { Guy, type GuyProps, O } from "./guy";
import { ChipIcon, Cloud, Plant, rnd, sign, Skyline, Tree } from "./kit";

/* ===================== LIVING ROOM (night) ===================== */
export const LivingRoom: React.FC<{ f: number; screen: React.ReactNode; tvGlow?: number; children?: React.ReactNode }> = ({ f, screen, tvGlow = 1, children }) => (
  <g>
    <defs>
      <linearGradient id="lrWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2b3654" />
        <stop offset="1" stopColor="#3a4566" />
      </linearGradient>
      <radialGradient id="lamp" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="rgba(255,214,140,0.55)" />
        <stop offset="1" stopColor="rgba(255,214,140,0)" />
      </radialGradient>
      <radialGradient id="tvlight" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="rgba(160,200,255,0.45)" />
        <stop offset="1" stopColor="rgba(160,200,255,0)" />
      </radialGradient>
      <clipPath id="lrWin">
        <rect x={130} y={170} width={380} height={380} />
      </clipPath>
    </defs>
    <rect width={1920} height={1080} fill="url(#lrWall)" />
    {/* wallpaper stripes */}
    {new Array(24).fill(0).map((_, i) => (
      <rect key={i} x={i * 80} y={0} width={40} height={820} fill="rgba(255,255,255,0.025)" />
    ))}
    {/* window with night city */}
    <g clipPath="url(#lrWin)">
      <rect x={130} y={170} width={380} height={380} fill="#16203a" />
      <circle cx={430} cy={240} r={30} fill="#f4ecc8" />
      <Skyline y={560} mode="night" seed="lrw" h={300} x0={110} x1={530} f={f} />
    </g>
    <rect x={130} y={170} width={380} height={380} fill="none" stroke={O} strokeWidth={8} />
    <path d="M 320 170 V 550 M 130 360 H 510" stroke={O} strokeWidth={6} />
    <path d="M 100 150 C 130 300, 120 450, 150 580 L 90 580 L 80 150 Z" fill="#7a3446" stroke={O} strokeWidth={4} />
    <path d="M 540 150 C 510 300, 520 450, 490 580 L 550 580 L 560 150 Z" fill="#7a3446" stroke={O} strokeWidth={4} />
    <rect x={70} y={140} width={500} height={14} rx={6} fill="#5b4632" stroke={O} strokeWidth={4} />
    {/* picture frames + clock */}
    <rect x={700} y={230} width={150} height={110} fill="#e8d9b5" stroke={O} strokeWidth={5} />
    <path d="M 712 330 L 760 270 L 790 300 L 815 280 L 838 330 Z" fill="#6aa86a" stroke={O} strokeWidth={3} />
    <circle cx={990} cy={250} r={44} fill="#f3ead6" stroke={O} strokeWidth={5} />
    <path d={`M 990 250 L ${990 + Math.sin(f / 30) * 26} ${250 - Math.cos(f / 30) * 26} M 990 250 L 1006 262`} stroke={O} strokeWidth={4} strokeLinecap="round" />
    {/* floor */}
    <rect x={0} y={820} width={1920} height={260} fill="#5a4334" stroke={O} strokeWidth={4} />
    {new Array(9).fill(0).map((_, i) => (
      <path key={i} d={`M 0 ${850 + i * 30} H 1920`} stroke="rgba(0,0,0,0.12)" strokeWidth={3} />
    ))}
    <ellipse cx={760} cy={960} rx={520} ry={70} fill="#8b5a48" stroke={O} strokeWidth={4} />
    <ellipse cx={760} cy={960} rx={440} ry={50} fill="none" stroke="#a8735e" strokeWidth={5} />
    {/* floor lamp */}
    <circle cx={140} cy={420} r={260} fill="url(#lamp)" />
    <path d="M 140 820 V 470" stroke={O} strokeWidth={8} />
    <ellipse cx={140} cy={822} rx={46} ry={10} fill="#3b3028" stroke={O} strokeWidth={4} />
    <path d="M 90 470 L 110 390 H 170 L 190 470 Z" fill="#f2d08a" stroke={O} strokeWidth={5} strokeLinejoin="round" />
    {/* TV glow on room */}
    <circle cx={1300} cy={560} r={900} fill="url(#tvlight)" opacity={tvGlow * (0.85 + 0.15 * Math.sin(f * 0.7))} />
    {/* couch back */}
    <path d="M 300 820 V 640 C 300 600, 330 586, 370 586 H 870 C 910 586, 940 600, 940 640 V 820 Z" fill="#8a3d4a" stroke={O} strokeWidth={5} />
    <path d="M 620 600 V 760" stroke="rgba(0,0,0,0.2)" strokeWidth={4} />
    {children}
    {/* couch seat + arms (in front of sitter) */}
    <rect x={330} y={760} width={580} height={80} rx={18} fill="#a14a58" stroke={O} strokeWidth={5} />
    <path d="M 250 860 V 700 C 250 670, 270 656, 300 656 C 330 656, 350 670, 350 700 V 860 Z" fill="#8a3d4a" stroke={O} strokeWidth={5} />
    <path d="M 890 860 V 700 C 890 670, 910 656, 940 656 C 970 656, 990 670, 990 700 V 860 Z" fill="#8a3d4a" stroke={O} strokeWidth={5} />
    <rect x={250} y={840} width={740} height={40} rx={8} fill="#6e2f3a" stroke={O} strokeWidth={5} />
    <path d="M 290 880 V 905 M 950 880 V 905" stroke={O} strokeWidth={8} />
    {/* TV + cabinet */}
    <rect x={1160} y={770} width={620} height={120} rx={8} fill="#6d4c35" stroke={O} strokeWidth={5} />
    <path d="M 1470 780 V 880 M 1180 830 H 1760" stroke="rgba(0,0,0,0.25)" strokeWidth={4} />
    <circle cx={1440} cy={830} r={5} fill={O} />
    <circle cx={1500} cy={830} r={5} fill={O} />
    <rect x={1440} y={735} width={60} height={40} fill="#2a2a2e" stroke={O} strokeWidth={4} />
    <rect x={1180} y={380} width={580} height={360} rx={14} fill="#1f1f24" stroke={O} strokeWidth={6} />
    <svg x={1206} y={404} width={528} height={312} viewBox="0 0 528 312" overflow="hidden">
      {screen}
    </svg>
    <rect x={1206} y={404} width={528} height={312} fill="none" stroke="#0b0b0d" strokeWidth={4} />
    <Plant x={1830} y={880} s={1.1} />
  </g>
);

/** anchor desk TV studio content (528x312 local) */
export const NewsScreen: React.FC<{ f: number; banner: number; children?: React.ReactNode }> = ({ f, banner, children }) => (
  <g>
    <rect width={528} height={312} fill="#2b5c9a" />
    <rect y={0} width={528} height={312} fill="url(#tvlight)" opacity={0.3} />
    {new Array(7).fill(0).map((_, i) => (
      <rect key={i} x={i * 80 - 10} y={20} width={60} height={150} fill="rgba(255,255,255,0.07)" />
    ))}
    <Guy f={f} x={264} y={300} s={0.62} id="anchor" hair="short" hairColor="#3a2a20" outfit="suit" color="#2d3550" accent="#c23b3b" talk shadow={false} seated />
    <rect x={120} y={226} width={290} height={90} fill="#3d3d47" stroke={O} strokeWidth={3} />
    {children}
    {banner > 0 && (
      <g transform={`translate(264 262) scale(${banner}) translate(-264 -262)`}>
        <rect x={0} y={232} width={528} height={60} fill="#d43a3a" stroke={O} strokeWidth={3} />
        <rect x={0} y={292} width={528} height={20} fill="#f4f1e8" />
        <text x={264} y={276} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={40} fill="#fff">
          BREAKING NEWS
        </text>
        <rect x={((f * 3) % 600) - 100} y={296} width={80} height={12} fill="rgba(0,0,0,0.25)" />
        <rect x={((f * 3 + 300) % 600) - 100} y={296} width={120} height={12} fill="rgba(0,0,0,0.25)" />
      </g>
    )}
  </g>
);

/* ===================== HQ EXTERIOR (day) ===================== */
/** Modern company HQ (green glass triangles). `sign` = plain-text company name on the wall (no logos). */
export const HQ: React.FC<{ f: number; door?: number; sign?: string; children?: React.ReactNode; front?: React.ReactNode }> = ({ f, door = 0, sign: label = "HQ", children, front }) => {
  const tris: React.ReactNode[] = [];
  const x0 = 180;
  const y0 = 250;
  const tw = 120;
  const th = 110;
  for (let r = 0; r < 4; r++)
    for (let c = 0; c < 13; c++) {
      const x = x0 + c * tw;
      const y = y0 + r * th;
      const up = (r + c) % 2 === 0;
      const col = ["#8fd1b5", "#77c4a5", "#a6dcc6", "#6db898"][Math.floor(rnd(`tri${r}${c}`) * 4)];
      tris.push(<path key={`${r}-${c}`} d={up ? `M ${x} ${y + th} L ${x + tw / 2} ${y} L ${x + tw} ${y + th} Z` : `M ${x} ${y} L ${x + tw} ${y} L ${x + tw / 2} ${y + th} Z`} fill={col} stroke="#3f6b5a" strokeWidth={3} />);
      if (!up) tris.push(<path key={`h${r}-${c}`} d={`M ${x + 20} ${y + 12} L ${x + 50} ${y + 12}`} stroke="rgba(255,255,255,0.6)" strokeWidth={4} strokeLinecap="round" />);
    }
  return (
    <g>
      <defs>
        <linearGradient id="hqSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9fd3ec" />
          <stop offset="1" stopColor="#e4f2f3" />
        </linearGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#hqSky)" />
      <Cloud x={300 + f * 0.3} y={130} s={1.1} />
      <Cloud x={1500 + f * 0.2} y={100} s={0.8} />
      <Skyline y={700} mode="day" seed="hqsky" h={360} tone="#b9cad8" />
      {/* building */}
      <rect x={150} y={210} width={1620} height={600} fill="#eef0ea" stroke={O} strokeWidth={6} />
      <rect x={130} y={190} width={1660} height={40} fill="#d9ddd6" stroke={O} strokeWidth={6} />
      {tris}
      <rect x={180} y={250} width={1560} height={440} fill="none" stroke={O} strokeWidth={5} />
      {/* entrance */}
      <rect x={810} y={560} width={300} height={250} fill="#2e4d46" stroke={O} strokeWidth={6} />
      <g transform={`translate(812 0) scale(${1 - door * 0.75} 1) translate(-812 0)`}>
        <rect x={812} y={570} width={148} height={240} fill="#9fd6c4" stroke={O} strokeWidth={5} opacity={0.9} />
        <path d="M 940 680 V 720" stroke={O} strokeWidth={6} strokeLinecap="round" />
      </g>
      <g transform={`translate(1108 0) scale(${1 - door * 0.75} 1) translate(-1108 0)`}>
        <rect x={960} y={570} width={148} height={240} fill="#9fd6c4" stroke={O} strokeWidth={5} opacity={0.9} />
        <path d="M 980 680 V 720" stroke={O} strokeWidth={6} strokeLinecap="round" />
      </g>
      <rect x={780} y={530} width={360} height={36} fill="#d9ddd6" stroke={O} strokeWidth={5} />
      {/* name wall */}
      <rect x={330} y={700} width={360} height={110} fill="#3a3f3c" stroke={O} strokeWidth={5} />
      <text x={510} y={775} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={64} fill="#8fd46e">
        {label}
      </text>
      {/* plaza */}
      <rect x={0} y={810} width={1920} height={270} fill="#d8d0c0" stroke={O} strokeWidth={5} />
      {new Array(8).fill(0).map((_, i) => (
        <path key={i} d={`M ${i * 280 - 100} 1080 L ${i * 240 + 80} 810`} stroke="rgba(0,0,0,0.08)" strokeWidth={4} />
      ))}
      <path d="M 0 900 H 1920" stroke="rgba(0,0,0,0.08)" strokeWidth={4} />
      <Tree x={90} y={840} s={1.2} />
      <Tree x={1840} y={840} s={1.3} />
      {children}
      {front}
    </g>
  );
};

/* ===================== PRESS ROOM ===================== */
/** Press room: step-and-repeat wall, podium, wall calendar (month + day), portrait screen of the person in the news. */
export const PressRoom: React.FC<{ f: number; day: string; month?: string; portrait?: number; portraitCast?: Partial<GuyProps>; children?: React.ReactNode; reporters?: React.ReactNode }> = ({ f, day, month = "NOV", portrait = 0, portraitCast, children, reporters }) => (
  <g>
    <rect width={1920} height={1080} fill="#2f4570" />
    {/* step & repeat backdrop */}
    {new Array(10).fill(0).map((_, r) =>
      new Array(16).fill(0).map((__, c) => (
        <g key={`${r}-${c}`} transform={`translate(${c * 130 + (r % 2) * 65} ${r * 90 + 40})`} opacity={0.18}>
          <rect x={-16} y={-16} width={32} height={32} rx={4} fill="#9fd6b0" />
          <rect x={-7} y={-7} width={14} height={14} fill="#2f4570" />
        </g>
      )),
    )}
    <rect x={0} y={780} width={1920} height={300} fill="#5b4a3d" stroke={O} strokeWidth={5} />
    {/* portrait screen */}
    <rect x={230} y={230} width={330} height={240} rx={10} fill="#16181f" stroke={O} strokeWidth={6} />
    <svg x={244} y={244} width={302} height={212} viewBox="0 0 302 212" overflow="hidden" opacity={0.35 + portrait * 0.65}>
      <rect width={302} height={212} fill="#cfe9dc" />
      <Guy f={f} {...portraitCast} x={151} y={318} s={0.7} id="portrait" mouth="smile" shadow={false} bob={0} />
    </svg>
    <rect x={380} y={470} width={30} height={310} fill="#3a3a40" stroke={O} strokeWidth={4} />
    {/* calendar */}
    <g transform="translate(1440 220)">
      <rect x={0} y={0} width={250} height={270} rx={8} fill="#f6f1e6" stroke={O} strokeWidth={6} />
      <rect x={0} y={0} width={250} height={74} rx={8} fill="#d24a3e" stroke={O} strokeWidth={6} />
      <text x={125} y={54} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={46} fill="#fff">
        {month}
      </text>
      <text x={125} y={228} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={140} fill={O}>
        {day}
      </text>
      <rect x={50} y={-18} width={14} height={36} rx={6} fill="#999" stroke={O} strokeWidth={4} />
      <rect x={186} y={-18} width={14} height={36} rx={6} fill="#999" stroke={O} strokeWidth={4} />
    </g>
    {children}
    {/* podium */}
    <path d="M 820 640 H 1100 L 1080 900 H 840 Z" fill="#8a5a3a" stroke={O} strokeWidth={6} strokeLinejoin="round" />
    <rect x={800} y={620} width={320} height={34} rx={6} fill="#a26d47" stroke={O} strokeWidth={6} />
    <rect x={900} y={720} width={120} height={80} rx={8} fill="#2f4570" stroke={O} strokeWidth={4} />
    <ChipIcon x={960} y={760} s={0.4} />
    {[920, 960, 1000].map((x, i) => (
      <g key={i}>
        <path d={`M ${x} 620 L ${x + (i - 1) * 22} 598`} stroke={O} strokeWidth={5} />
        <rect x={x + (i - 1) * 22 - 9} y={580} width={18} height={26} rx={9} fill={["#333", "#c23b3b", "#333"][i]} stroke={O} strokeWidth={4} />
      </g>
    ))}
    {reporters}
  </g>
);

export const Reporters: React.FC<{ f: number; hands?: number; flashes?: boolean }> = ({ f, hands = 0, flashes = true }) => {
  const people = [
    { x: 140, hair: "short", hc: "#2a1e18", col: "#5a6b8a", s: 1.35 },
    { x: 430, hair: "bob", hc: "#7a4a2a", col: "#a0563c", s: 1.3 },
    { x: 720, hair: "curly", hc: "#1c1512", col: "#3f6e5a", s: 1.4 },
    { x: 1210, hair: "bald", hc: "#5a4a3a", col: "#6b5a8a", s: 1.35 },
    { x: 1500, hair: "short", hc: "#a57a45", col: "#c08a3a", s: 1.3 },
    { x: 1790, hair: "messy", hc: "#2c2c2c", col: "#3a5a7a", s: 1.4 },
  ] as const;
  return (
    <g>
      {people.map((p, i) => {
        const up = hands > 0 && i % 2 === 0;
        const camUp = i === 1 || i === 4;
        return (
          <g key={i}>
            <Guy f={f} x={p.x} y={1330} s={p.s} back id={`rep${i}`} hair={p.hair} hairColor={p.hc} color={p.col} outfit="sweater" armR={up ? 165 + Math.sin(f / 4 + i) * 6 : camUp ? 150 : null} armLenR={up ? 90 * hands : 80} shadow={false} handR={camUp && !up ? <g><rect x={-30} y={-46} width={60} height={42} rx={6} fill="#2a2a2e" stroke={O} strokeWidth={4} /><circle cx={0} cy={-25} r={11} fill="#556" stroke={O} strokeWidth={3} /></g> : undefined} />
            {flashes && camUp && (f + i * 7) % 23 < 2 && (
              <g transform={`translate(${p.x + 50 * p.s} ${1330 - 172 * p.s - 80 * p.s * 0.87 - 50})`}>
                <circle r={60} fill="rgba(255,255,240,0.9)" />
                <path d="M -90 0 H 90 M 0 -90 V 90" stroke="#fff" strokeWidth={8} strokeLinecap="round" />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};

/* ===================== CITY STREET (day) ===================== */
export const Street: React.FC<{ f: number; children?: React.ReactNode }> = ({ f, children }) => (
  <g>
    <rect width={1920} height={1080} fill="#bfe0ef" />
    <Cloud x={400 + f * 0.25} y={110} s={0.9} />
    <Cloud x={1450 + f * 0.2} y={160} s={1.1} />
    <Skyline y={560} mode="day" seed="far" h={380} tone="#c9d6e0" x0={-300} x1={2400} />
    {/* close facades */}
    {[
      [-60, 380, "#e7c9a0", "#b8423c"],
      [480, 340, "#d9d4c4", "#3e7a5a"],
      [1000, 400, "#e6d2b0", "#3b5f8f"],
      [1540, 360, "#d7c3a8", "#8f4a6a"],
    ].map(([x, top, col, aw], i) => (
      <g key={i}>
        <rect x={x as number} y={top as number} width={540} height={820 - (top as number)} fill={col as string} stroke={O} strokeWidth={5} />
        {[0, 1, 2, 3].map((c) => (
          <g key={c}>
            <rect x={(x as number) + 50 + c * 120} y={(top as number) + 50} width={70} height={100} fill="#8fb2c8" stroke={O} strokeWidth={4} />
            <path d={`M ${(x as number) + 85 + c * 120} ${(top as number) + 50} V ${(top as number) + 150}`} stroke={O} strokeWidth={3} />
          </g>
        ))}
        <path d={`M ${x} ${(top as number) + 220} h 540 l -30 60 h -480 Z`} fill={aw as string} stroke={O} strokeWidth={5} />
        {new Array(9).fill(0).map((_, k) => (
          <path key={k} d={`M ${(x as number) + 30 + k * 60} ${(top as number) + 220} l -6 60`} stroke="rgba(255,255,255,0.5)" strokeWidth={10} />
        ))}
        <rect x={(x as number) + 60} y={(top as number) + 300} width={420} height={820 - (top as number) - 300} fill="#53748a" stroke={O} strokeWidth={5} />
      </g>
    ))}
    {/* sidewalk */}
    <rect x={0} y={810} width={1920} height={270} fill="#c9c2b5" stroke={O} strokeWidth={5} />
    {new Array(10).fill(0).map((_, i) => (
      <path key={i} d={`M ${i * 220} 810 L ${i * 220 - 60} 1080`} stroke="rgba(0,0,0,0.09)" strokeWidth={4} />
    ))}
    {children}
  </g>
);

export const Pigeon: React.FC<{ x: number; y: number; f: number; flip?: boolean }> = ({ x, y, f, flip }) => {
  const peck = Math.floor((f + x) / 18) % 4 === 0 ? 8 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`} stroke={O} strokeWidth={3.5}>
      <ellipse cx={0} cy={-20} rx={26} ry={16} fill="#8c8f98" />
      <circle cx={22} cy={-36 + peck} r={11} fill="#7c7f88" />
      <path d={`M 32 ${-36 + peck} l 9 3 l -9 3`} fill="#d9a441" />
      <path d="M -26 -22 l -16 -6 l 4 12 Z" fill="#6c6f78" />
      <path d="M -4 -4 V 4 M 6 -4 V 4" />
    </g>
  );
};
