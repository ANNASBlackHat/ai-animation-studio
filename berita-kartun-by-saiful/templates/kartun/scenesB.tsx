import React from "react";
import { interpolate, random } from "remotion";
import { Guy, O, SKIN } from "./guy";
import { ELON, JENSEN, PARTNER, SPOKES, SPY } from "./cast";
import { Cam, clamp, Cloud, Crate, ease, easeIO, lerp, Placard, Plant, pop, sign, Skyline, Stage, Tree } from "./kit";
import { HQ, LivingRoom, Pigeon, PressRoom, Reporters, Street } from "./sets";
import { SC, W } from "./timing";

type P = { f: number };
const inWin = (f: number, w: readonly [number, number]) => f >= w[0] && f < w[1];

const Polaroid: React.FC<{ x: number; y: number; rot: number; children: React.ReactNode; p?: number }> = ({ x, y, rot, children, p = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${p})`}>
    <rect x={-95} y={-110} width={190} height={220} fill="#fbf9f2" stroke={O} strokeWidth={5} />
    <svg x={-80} y={-95} width={160} height={150} viewBox="0 0 160 150" overflow="hidden">
      {children}
    </svg>
    <rect x={-80} y={-95} width={160} height={150} fill="none" stroke={O} strokeWidth={3} />
    <circle cx={0} cy={-104} r={10} fill="#d24a3e" stroke={O} strokeWidth={3} />
  </g>
);

const Heart: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M 0 26 C -30 6, -38 -14, -26 -26 C -16 -36, -4 -32, 0 -20 C 4 -32, 16 -36, 26 -26 C 38 -14, 30 6, 0 26 Z" fill="#e0475a" stroke={O} strokeWidth={5} strokeLinejoin="round" />
);

/* ======================= 9. CORKBOARD investigation ======================= */
export const Cork: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.cork)) return null;
  const t = f - SC.cork[0];
  const dur = SC.cork[1] - SC.cork[0];
  const folder = easeIO(f, W(25.27), 12);
  const str1 = easeIO(f, W(25.98), 14);
  const str2 = easeIO(f, W(25.98) + 8, 14);
  const h1 = pop(f, W(26.9), 10);
  const h2 = pop(f, W(26.9) + 5, 10);
  const pin = (k: number) => pop(f, SC.cork[0] + 2 + k * 4, 10);
  return (
    <Cam t={t} dur={dur} from={[960, 560, 1.0]} to={[960, 470, 1.14]} f={f}>
      <Stage>
        <defs>
          <radialGradient id="desklamp" cx="0.5" cy="0" r="1">
            <stop offset="0" stopColor="rgba(255,225,160,0.55)" />
            <stop offset="1" stopColor="rgba(255,225,160,0)" />
          </radialGradient>
        </defs>
        <rect width={1920} height={1080} fill="#2c3b37" />
        {new Array(20).fill(0).map((_, i) => (
          <rect key={i} x={i * 100} y={0} width={50} height={1080} fill="rgba(255,255,255,0.025)" />
        ))}
        {/* corkboard */}
        <rect x={380} y={120} width={1160} height={600} rx={8} fill="#7a5434" stroke={O} strokeWidth={7} />
        <rect x={404} y={144} width={1112} height={552} fill="#c99d68" />
        {new Array(60).fill(0).map((_, i) => (
          <circle key={i} cx={410 + random(`ck${i}`) * 1100} cy={150 + random(`cy${i}`) * 540} r={3} fill="rgba(90,60,30,0.35)" />
        ))}
        {/* strings */}
        <path d="M 960 300 L 640 500" stroke="#c42a2a" strokeWidth={5} strokeDasharray={380} strokeDashoffset={380 * (1 - str1)} />
        <path d="M 960 300 L 1290 500" stroke="#c42a2a" strokeWidth={5} strokeDasharray={390} strokeDashoffset={390 * (1 - str2)} />
        {/* notes */}
        <g transform="translate(520 210) rotate(-6)" opacity={pin(3)}>
          <rect width={130} height={110} fill="#f3e27a" stroke={O} strokeWidth={4} />
          <path d="M 18 34 H 110 M 18 58 H 100 M 18 82 H 80" stroke="rgba(0,0,0,0.35)" strokeWidth={5} />
        </g>
        <g transform="translate(1300 180) rotate(5)" opacity={pin(4)}>
          <rect width={150} height={120} fill="#fbf9f2" stroke={O} strokeWidth={4} />
          <path d="M 18 30 H 130 M 18 54 H 120 M 18 78 H 130 M 18 100 H 90" stroke="rgba(0,0,0,0.3)" strokeWidth={5} />
        </g>
        <Polaroid x={960} y={300} rot={-2} p={pin(0)}>
          <rect width={160} height={150} fill="#cfe9dc" />
          <Guy f={f} x={80} y={250} s={0.5} {...JENSEN} id="polJ" mouth="flat" shadow={false} bob={0} />
        </Polaroid>
        <Polaroid x={640} y={500} rot={4} p={pin(1)}>
          <rect width={160} height={150} fill="#e9d9e8" />
          <Guy f={f} x={80} y={250} s={0.5} id="polA" hair="bob" hairColor="#2a211b" color="#555" outfit="tee" skin="#3a3a3a" eyes="dot" mouth="flat" shadow={false} bob={0} />
          <text x={80} y={100} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={70} fill="#fff">
            ?
          </text>
        </Polaroid>
        <Polaroid x={1290} y={500} rot={-5} p={pin(2)}>
          <rect width={160} height={150} fill="#d9e2ee" />
          <Guy f={f} x={80} y={262} s={0.5} {...SPY} id="polS" skin="#3a3a3a" color="#3a3a3a" shadow={false} bob={0} />
          <text x={80} y={100} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={70} fill="#fff">
            ?
          </text>
        </Polaroid>
        {h1 > 0 && <Heart x={800} y={400} s={h1 * 1.1} />}
        {h2 > 0 && <Heart x={1125} y={400} s={h2 * 1.1} />}
        {/* desk */}
        <rect x={0} y={820} width={1920} height={260} fill="#5a3d2a" stroke={O} strokeWidth={6} />
        <path d="M 1560 820 L 1500 560 L 1420 530" stroke={O} strokeWidth={10} fill="none" strokeLinecap="round" />
        <path d="M 1360 500 L 1470 470 L 1500 560 L 1380 590 Z" fill="#3f6e5a" stroke={O} strokeWidth={6} strokeLinejoin="round" />
        <path d="M 1380 590 L 1100 1080 H 1900 L 1500 560 Z" fill="url(#desklamp)" />
        <ellipse cx={1560} cy={826} rx={70} ry={14} fill="#3f6e5a" stroke={O} strokeWidth={5} />
        {/* folder */}
        <g transform="translate(960 900)">
          <path d={`M -220 -60 L -200 -100 H -40 L -20 -80 H 220 V 120 H -220 Z`} fill="#e3b85a" stroke={O} strokeWidth={6} strokeLinejoin="round" />
          {[0, 1].map((i) => (
            <rect key={i} x={-180 + i * 30} y={-80 - folder * (60 + i * 30)} width={300} height={200} fill="#fbf9f2" stroke={O} strokeWidth={5} transform={`rotate(${(i ? 4 : -3) * folder})`} />
          ))}
          <path d="M -230 -40 H 230 L 210 130 H -210 Z" fill="#f0c86a" stroke={O} strokeWidth={6} strokeLinejoin="round" />
          <text x={0} y={60} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={58} fill="#7a3a2a">
            LAPORAN
          </text>
        </g>
        {/* journalist with magnifier */}
        <Guy f={f} x={220} y={1060} s={1.15} id="journo" hair="short" hairColor="#5a3a26" outfit="shirt" color="#d9c9a0" skin={SKIN.light} eyes="glasses" brows="down" mouth="flat" look={1} lookY={-0.6} armR={140} armLenR={95} handR={<g><path d="M 0 0 L 26 -26" stroke={O} strokeWidth={9} strokeLinecap="round" /><circle cx={42} cy={-42} r={28} fill="rgba(200,230,255,0.45)" stroke={O} strokeWidth={6} /></g>} />
      </Stage>
    </Cam>
  );
};

/* ======================= 10. NIGHT ALLEY: alleged spy ======================= */
export const Alley: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.alley)) return null;
  const t = f - SC.alley[0];
  const walkEnd = W(29.7) - SC.alley[0];
  const x = lerp(260, 1060, interpolate(t, [0, walkEnd], [0, 1], clamp));
  const walking = t < walkEnd;
  const look = walking ? 1 : Math.sin((t - walkEnd) / 6) > 0 ? 1 : -1;
  const peek = ease(f, W(30.1), 10);
  const flash = f >= W(30.5) && f < W(30.5) + 3;
  const zoom = easeIO(f, W(30.1), 16);
  return (
    <Cam t={0} dur={1} from={[lerp(820, 1000, zoom), lerp(560, 600, zoom), lerp(1.0, 1.4, zoom)]} f={f}>
      <Stage>
        <defs>
          <linearGradient id="lampcone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="rgba(255,220,130,0.55)" />
            <stop offset="1" stopColor="rgba(255,220,130,0.08)" />
          </linearGradient>
        </defs>
        <rect width={1920} height={1080} fill="#151c33" />
        {new Array(40).fill(0).map((_, i) => (
          <circle key={i} cx={random(`st${i}`) * 1920} cy={random(`sy${i}`) * 300} r={2} fill="#e8e6d0" opacity={0.4 + 0.4 * Math.abs(Math.sin(f / 15 + i))} />
        ))}
        <circle cx={1500} cy={150} r={60} fill="#f1ecd0" stroke={O} strokeWidth={5} />
        <Skyline y={620} mode="night" seed="alley" h={420} tone="#202a48" f={f} />
        {/* brick walls */}
        {[
          [-40, 520],
          [1440, 520],
        ].map(([x, w], k) => (
          <g key={k}>
            <rect x={x} y={140} width={w} height={760} fill="#5a3b36" stroke={O} strokeWidth={6} />
            {new Array(18).fill(0).map((_, r) =>
              new Array(7).fill(0).map((__, c) => <rect key={`${r}-${c}`} x={x + c * 80 + (r % 2) * 40} y={150 + r * 42} width={72} height={34} fill="none" stroke="rgba(0,0,0,0.25)" strokeWidth={3} />),
            )}
            {[0, 1].map((r) => (
              <rect key={r} x={x + 150} y={240 + r * 260} width={140} height={160} fill={r === 0 && k === 1 ? "#f3d27a" : "#1f2640"} stroke={O} strokeWidth={5} />
            ))}
          </g>
        ))}
        {/* street */}
        <rect x={0} y={880} width={1920} height={200} fill="#2b2f3a" stroke={O} strokeWidth={5} />
        <ellipse cx={760} cy={980} rx={160} ry={18} fill="rgba(140,160,220,0.25)" />
        {/* lamp */}
        <path d="M 1200 880 V 300 Q 1200 250, 1150 250 H 1110" stroke={O} strokeWidth={14} fill="none" />
        <path d="M 1080 240 H 1140 L 1130 280 H 1090 Z" fill="#f3d27a" stroke={O} strokeWidth={5} />
        <path d="M 1090 280 L 900 900 H 1330 L 1130 280 Z" fill="url(#lampcone)" />
        <ellipse cx={1110} cy={900} rx={220} ry={26} fill="rgba(255,220,130,0.35)" />
        {/* fog */}
        {[0, 1, 2].map((i) => (
          <ellipse key={i} cx={((f * (1 + i * 0.4) + i * 700) % 2600) - 300} cy={860 - i * 30} rx={420} ry={40} fill="rgba(200,210,240,0.10)" />
        ))}
        <Guy f={f} x={x} y={920} {...SPY} walk={walking ? t : null} look={look} mouth="flat" />
        {/* journalist peeking with camera */}
        <g transform={`translate(${lerp(-180, 0, peek)} 0)`}>
          <Guy f={f} x={260} y={1000} s={1.1} id="journo2" hair="short" hairColor="#5a3a26" outfit="shirt" color="#d9c9a0" skin={SKIN.light} eyes="glasses" brows="down" mouth="flat" look={1} armR={95} armLenR={70} handR={<g><rect x={-10} y={-34} width={64} height={46} rx={6} fill="#2a2a2e" stroke={O} strokeWidth={4} /><circle cx={30} cy={-11} r={13} fill="#556" stroke={O} strokeWidth={3} /></g>} />
          <rect x={-60} y={120} width={300} height={780} fill="#5a3b36" stroke={O} strokeWidth={6} />
        </g>
        {flash && <rect width={1920} height={1080} fill="#fff" opacity={0.7} />}
      </Stage>
    </Cam>
  );
};

/* ======================= 11. NO COMMENT ======================= */
export const NoComment: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.nocomment)) return null;
  const t = f - SC.nocomment[0];
  const dur = SC.nocomment[1] - SC.nocomment[0];
  const shrug = ease(f, W(33.16), 8);
  const hands = ease(f, W(32.0), 10);
  const dots = Math.floor((f - W(33.6)) / 6);
  return (
    <Cam t={t} dur={dur} from={[960, 520, 1.15]} to={[960, 500, 1.28]} f={f}>
      <Stage>
        <PressRoom f={f} day="12" portrait={0.3} portraitCast={JENSEN} reporters={<Reporters f={f} hands={hands} flashes={false} />}>
          <Guy f={f} x={960} y={790} {...SPOKES} mouth="flat" brows={shrug > 0.5 ? "worried" : "flat"} eyes={shrug > 0.5 ? "closed" : "dot"} armL={lerp(10, 125, shrug)} armR={lerp(10, 125, shrug)} armLenL={64} armLenR={64} talk={t < 8} />
          {f >= W(33.6) && (
            <g transform="translate(1120 360)">
              <path d="M -10 60 L -40 100 L 20 64 Z" fill="#fff" stroke={O} strokeWidth={5} strokeLinejoin="round" />
              <ellipse cx={60} cy={20} rx={120} ry={70} fill="#fff" stroke={O} strokeWidth={6} />
              {[0, 1, 2].map((i) => (
                <circle key={i} cx={20 + i * 40} cy={22} r={12} fill={O} opacity={dots > i ? 1 : 0} />
              ))}
            </g>
          )}
        </PressRoom>
      </Stage>
    </Cam>
  );
};

/* ======================= 12. BUZZ: people on phones ======================= */
export const Buzz: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.buzz)) return null;
  const t = f - SC.buzz[0];
  const dur = SC.buzz[1] - SC.buzz[0];
  const ppl = [
    { x: 330, hair: "bob", hc: "#a57a45", col: "#8e2b3a", skin: SKIN.light },
    { x: 620, hair: "short", hc: "#2a211b", col: "#3f6e5a", skin: SKIN.brown },
    { x: 910, hair: "curly", hc: "#1c1512", col: "#d9a441", skin: SKIN.dark },
    { x: 1200, hair: "messy", hc: "#5a3a26", col: "#2f4570", skin: SKIN.tan },
    { x: 1490, hair: "bald", hc: "#8a7a6a", col: "#a0563c", skin: SKIN.light },
    { x: 1760, hair: "short", hc: "#c48a3a", col: "#5a6b8a", skin: SKIN.light },
  ] as const;
  const marks = ["!", "?!", "!!", "?", "!", "!?"];
  return (
    <Cam t={t} dur={dur} from={[960, 600, 1.05]} to={[960, 580, 1.15]} f={f} shake={t > 20 ? 4 : 0}>
      <Stage>
        <Street f={f}>
          {ppl.map((p, i) => {
            const b = pop(f, W(35.3) + i * 6, 10);
            return (
              <g key={i}>
                <Guy f={f} x={p.x} y={920 + (i % 2) * 20} id={`bz${i}`} hair={p.hair} hairColor={p.hc} outfit={i % 2 ? "hoodie" : "sweater"} color={p.col} skin={p.skin} lookY={0.8} look={i % 2 ? -0.3 : 0.3} mouth={b > 0.5 ? "o" : "flat"} brows={b > 0.5 ? "up" : "flat"} armR={20} armLenR={58} handR={<g><rect x={-14} y={-36} width={28} height={46} rx={5} fill="#2a2a2e" stroke={O} strokeWidth={3} /><rect x={-9} y={-30} width={18} height={32} fill="#bfe3ff" /></g>} />
                {b > 0 && (
                  <g transform={`translate(${p.x + 70} ${560 + (i % 2) * 20}) scale(${b})`}>
                    <path d="M -20 40 L -34 70 L 4 44 Z" fill="#fff" stroke={O} strokeWidth={4} strokeLinejoin="round" />
                    <ellipse cx={0} cy={0} rx={56} ry={46} fill="#fff" stroke={O} strokeWidth={5} />
                    <text x={0} y={20} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={56} fill="#d24a3e">
                      {marks[i]}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
          <Pigeon x={140} y={1010} f={f} />
        </Street>
      </Stage>
    </Cam>
  );
};

/* ======================= 13. PETITION: Elon signs ======================= */
export const Petition: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.petition)) return null;
  const t = f - SC.petition[0];
  const dur = SC.petition[1] - SC.petition[0];
  const sig = easeIO(f, W(38.22), 26);
  const signing = f >= W(38.22) && f < W(38.22) + 26;
  const crowdUp = (i: number) => Math.sin(f / 5 + i) * 10;
  return (
    <Cam t={t} dur={dur} from={[860, 620, 1.18]} to={[760, 660, 1.32]} f={f}>
      <Stage>
        <HQ
          f={f}
          sign="NVIDIA"
          front={
            <g>
              {/* rally crowd */}
              {[
                [1080, "#8e2b3a", "short", SKIN.light, "BALIKIN JENSEN!"],
                [1300, "#3f6e5a", "bob", SKIN.tan, "WE ♥ JENSEN"],
                [1520, "#d9a441", "curly", SKIN.dark, "BALIKIN JENSEN!"],
                [1740, "#2f4570", "messy", SKIN.brown, ""],
              ].map(([x, col, hair, skin, txt], i) => (
                <g key={i}>
                  {txt && <Placard x={(x as number) + 70} y={560 + crowdUp(i)} text={txt as string} w={310} h={100} fs={32} rot={i % 2 ? 4 : -4} color="#2f6d3e" />}
                  <Guy f={f} x={x as number} y={920} id={`rl${i}`} hair={hair as "short"} hairColor="#2a211b" outfit="hoodie" color={col as string} skin={skin as string} mouth={(f + i * 9) % 30 < 15 ? "open" : "smile"} brows="up" armR={txt ? 150 : 160} armLenR={80} look={-0.6} />
                </g>
              ))}
              {/* table + petition */}
              <Guy f={f} x={640} y={900} s={1.1} {...ELON} look={0.4} lookY={0.8} mouth="smile" armR={signing ? 40 + Math.sin(f * 1.4) * 8 : 30} armLenR={80} handR={<path d="M 0 0 L 16 22" stroke="#2a2a2e" strokeWidth={7} strokeLinecap="round" />} />
              <rect x={420} y={760} width={520} height={30} rx={6} fill="#c9925a" stroke={O} strokeWidth={6} />
              <path d="M 450 790 V 900 M 910 790 V 900" stroke={O} strokeWidth={10} />
              <g transform="translate(690 706) rotate(-4)">
                <rect x={-120} y={-40} width={240} height={86} rx={4} fill="#fbf9f2" stroke={O} strokeWidth={5} />
                <text x={0} y={-12} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={24} fill="#2f6d3e">
                  PETISI: BALIKIN JENSEN
                </text>
                <path d="M -90 4 H 90 M -90 20 H 70" stroke="rgba(0,0,0,0.25)" strokeWidth={4} />
                <path d="M -80 36 C -60 18, -50 40, -36 28 C -20 14, -10 40, 6 26 C 20 16, 34 34, 60 26" stroke="#2a4fa0" strokeWidth={5} fill="none" strokeLinecap="round" strokeDasharray={200} strokeDashoffset={200 * (1 - sig)} />
              </g>
            </g>
          }
        />
      </Stage>
    </Cam>
  );
};

/* ======================= 14. WAREHOUSE: supply deals ======================= */
export const Warehouse: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.warehouse)) return null;
  const t = f - SC.warehouse[0];
  const dur = SC.warehouse[1] - SC.warehouse[0];
  const belt = t * 4;
  return (
    <Cam t={t} dur={dur} from={[760, 560, 1.12]} to={[1160, 580, 1.12]} f={f}>
      <Stage>
        <rect width={1920} height={1080} fill="#8ea3b5" />
        {new Array(40).fill(0).map((_, i) => (
          <path key={i} d={`M ${i * 50} 0 V 760`} stroke="rgba(0,0,0,0.12)" strokeWidth={4} />
        ))}
        <rect y={0} width={1920} height={70} fill="#6d8091" stroke={O} strokeWidth={5} />
        {[300, 900, 1500].map((x) => (
          <g key={x}>
            <path d={`M ${x} 70 V 120`} stroke={O} strokeWidth={4} />
            <path d={`M ${x - 50} 150 Q ${x} 100 ${x + 50} 150 Z`} fill="#d9a441" stroke={O} strokeWidth={4} />
          </g>
        ))}
        {/* shelves */}
        {[120, 560].map((sx) => (
          <g key={sx}>
            <path d={`M ${sx} 760 V 200 M ${sx + 380} 760 V 200`} stroke="#d9772b" strokeWidth={14} />
            {[330, 540, 750].map((y) => (
              <g key={y}>
                <rect x={sx - 10} y={y} width={400} height={16} fill="#d9772b" stroke={O} strokeWidth={4} />
                <Crate x={sx + 100} y={y} s={0.8} />
                <Crate x={sx + 270} y={y} s={0.8} />
              </g>
            ))}
          </g>
        ))}
        {/* open door + truck */}
        <rect x={1240} y={200} width={560} height={560} fill="#cfe2ee" stroke={O} strokeWidth={8} />
        <rect x={1300} y={300} width={460} height={420} fill="#f2f2ee" stroke={O} strokeWidth={6} />
        <rect x={1300} y={300} width={460} height={420} fill="rgba(0,0,0,0.08)" />
        <path d="M 1530 300 V 720" stroke={O} strokeWidth={4} />
        {/* floor + conveyor */}
        <rect x={0} y={760} width={1920} height={320} fill="#a9a49a" stroke={O} strokeWidth={5} />
        <rect x={600} y={780} width={1200} height={30} fill="#3a3f46" stroke={O} strokeWidth={5} />
        {new Array(4).fill(0).map((_, i) => {
          const xx = 640 + ((i * 300 + belt) % 1200);
          return <Crate key={i} x={xx} y={780} s={0.75} />;
        })}
        <Guy f={f} x={360} y={960} s={1.05} {...PARTNER} talk look={1} armL={null} armR={60} armLenR={60} handR={<g><rect x={-6} y={-40} width={56} height={70} rx={4} fill="#c9925a" stroke={O} strokeWidth={4} /><rect x={2} y={-30} width={40} height={50} fill="#fbf9f2" stroke={O} strokeWidth={3} /></g>} />
        <Guy f={f} x={lerp(900, 1300, (t % 60) / 60)} y={1000} id="worker" hair="short" hairColor="#3b2a20" outfit="tee" color="#d9a441" skin={SKIN.brown} walk={t} look={1} armL={28} armR={28} armLenL={56} armLenR={56} front={<g transform="translate(0 -90)"><Crate x={0} y={0} s={0.7} /></g>} />
      </Stage>
    </Cam>
  );
};

/* ======================= 15. HANDSHAKE + no written contract ======================= */
export const Handshake: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.handshake)) return null;
  const reach = easeIO(f, SC.handshake[0], 8) * (1 - easeIO(f, W(46.0), 10));
  const shaking = f >= W(44.33) && f < W(46.0);
  const sh = shaking ? Math.sin(f * 1.1) * 7 : 0;
  const down = easeIO(f, W(46.0), 14);
  const fly = interpolate(f, [W(46.6), W(46.6) + 26], [0, 1], clamp);
  const sparkle = pop(f, W(44.6), 10);
  return (
    <Cam t={0} dur={1} from={[960, lerp(560, 740, down), lerp(1.1, 1.45, down)]} f={f}>
      <Stage>
        <rect width={1920} height={1080} fill="#e8dfcf" />
        <rect x={200} y={140} width={560} height={380} fill="#a9cbe0" stroke={O} strokeWidth={8} />
        <Skyline y={520} mode="day" seed="hs" h={260} x0={200} x1={760} />
        <path d="M 480 140 V 520" stroke={O} strokeWidth={6} />
        <rect x={1260} y={180} width={300} height={220} fill="#f2ead6" stroke={O} strokeWidth={6} />
        <path d="M 1290 360 L 1350 280 L 1400 320 L 1450 250 L 1530 360 Z" fill="#7fbf8a" stroke={O} strokeWidth={4} />
        <rect x={0} y={800} width={1920} height={280} fill="#8a6a50" stroke={O} strokeWidth={5} />
        <Plant x={1780} y={820} s={1.3} />
        <Guy f={f} x={700} y={860} {...JENSEN} look={1} mouth={shaking ? "grin" : "smile"} armR={lerp(20, 92, reach) + sh} armLenR={lerp(70, 215, reach)} />
        <Guy f={f} x={1220} y={860} {...PARTNER} look={-1} mouth={down > 0.5 ? "grin" : "smile"} armL={lerp(20, 92, reach) - sh} armLenL={lerp(70, 215, reach)} armR={down > 0.5 ? 120 : null} />
        {sparkle > 0 && shaking && (
          <g transform={`translate(960 ${690 + sh}) scale(${sparkle})`} fill="#f3d27a" stroke={O} strokeWidth={3}>
            {[-70, 70].map((x, i) => (
              <path key={i} transform={`translate(${x} ${-40 + i * 20})`} d="M 0 -22 L 6 -6 L 22 0 L 6 6 L 0 22 L -6 6 L -22 0 L -6 -6 Z" />
            ))}
          </g>
        )}
        {/* table with blank contract */}
        <rect x={660} y={880} width={600} height={30} rx={6} fill="#c9925a" stroke={O} strokeWidth={6} />
        <path d="M 700 910 V 1080 M 1220 910 V 1080" stroke={O} strokeWidth={10} />
        <g transform={`translate(${lerp(960, 1700, fly)} ${lerp(866, 600, fly) - Math.sin(fly * Math.PI) * 120}) rotate(${fly * 220}) scale(1 ${lerp(0.35, 1, Math.min(1, fly * 3))})`}>
          <rect x={-90} y={-60} width={180} height={120} fill="#fbf9f2" stroke={O} strokeWidth={5} />
          <path d="M -60 30 H 0" stroke="rgba(0,0,0,0.25)" strokeWidth={4} />
        </g>
        <path d="M 1100 870 L 1170 840" stroke="#2a2a2e" strokeWidth={8} strokeLinecap="round" />
        {fly > 0 && (
          <g stroke="rgba(80,80,80,0.5)" strokeWidth={5} fill="none" strokeLinecap="round" opacity={1 - fly}>
            <path d="M 820 820 Q 900 800, 980 820" />
            <path d="M 860 860 Q 950 840, 1040 860" />
          </g>
        )}
      </Stage>
    </Cam>
  );
};

/* ======================= 16. CAPITOL exterior ======================= */
export const Capitol: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.capitol)) return null;
  const t = f - SC.capitol[0];
  const dur = SC.capitol[1] - SC.capitol[0];
  return (
    <Cam t={t} dur={dur} from={[960, 520, 1.0]} to={[960, 480, 1.08]} f={f}>
      <Stage>
        <rect width={1920} height={1080} fill="#a8d4ee" />
        <Cloud x={350 + f * 0.3} y={150} s={1.2} />
        <Cloud x={1500 + f * 0.2} y={120} s={0.9} />
        <g stroke={O} strokeWidth={6} strokeLinejoin="round">
          {/* dome */}
          <rect x={900} y={70} width={120} height={40} fill="#f4f1ea" />
          <path d="M 940 70 V 30 H 980 V 70" fill="#f4f1ea" />
          <path d="M 960 30 V -10" />
          <path d="M 700 330 C 700 130, 1220 130, 1220 330 Z" fill="#f4f1ea" />
          <path d="M 760 300 C 770 170, 1150 170, 1160 300" fill="none" strokeWidth={3} />
          {[790, 850, 910, 970, 1030, 1090].map((x) => (
            <path key={x} d={`M ${x + 20} 330 V 250`} strokeWidth={3} />
          ))}
          <rect x={660} y={320} width={600} height={110} fill="#ece7dc" />
          {new Array(11).fill(0).map((_, i) => (
            <rect key={i} x={680 + i * 53} y={340} width={20} height={80} fill="#f8f6f0" strokeWidth={3} />
          ))}
          {/* wings */}
          <rect x={160} y={480} width={1600} height={300} fill="#f4f1ea" />
          <path d="M 760 480 L 960 400 L 1160 480 Z" fill="#ece7dc" />
          <rect x={620} y={430} width={680} height={50} fill="#ece7dc" />
          {new Array(26).fill(0).map((_, i) => (
            <rect key={i} x={190 + i * 60} y={500} width={24} height={250} fill="#fbfaf6" strokeWidth={3} />
          ))}
          <rect x={140} y={760} width={1640} height={40} fill="#d9d3c6" />
          <path d="M 700 800 H 1220 L 1260 900 H 660 Z" fill="#e3ddd0" />
        </g>
        <rect x={0} y={900} width={1920} height={180} fill="#8fc06a" stroke={O} strokeWidth={5} />
        <Tree x={120} y={930} s={1.5} />
        <Tree x={1800} y={930} s={1.5} />
        <Tree x={420} y={950} s={1.1} />
        <Tree x={1500} y={950} s={1.1} />
      </Stage>
    </Cam>
  );
};

/* ======================= 17. SENATE HEARING ======================= */
export const Senate: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.senate)) return null;
  const t = f - SC.senate[0];
  const dur = SC.senate[1] - SC.senate[0];
  const swear = ease(f, W(48.93), 10);
  const sens = [
    { x: 420, hair: "bald", hc: "#d9d9d9", skin: SKIN.light, col: "#2d3550", eyes: "glasses" },
    { x: 690, hair: "bob", hc: "#e0e0e0", skin: SKIN.light, col: "#5a3d5c", eyes: "dot" },
    { x: 960, hair: "short", hc: "#bdbdbd", skin: SKIN.tan, col: "#3a3a40", eyes: "glasses" },
    { x: 1230, hair: "short", hc: "#4a3626", skin: SKIN.dark, col: "#2f5a4a", eyes: "dot" },
    { x: 1500, hair: "bald", hc: "#a0a0a0", skin: SKIN.light, col: "#4a3a2a", eyes: "dot" },
  ] as const;
  return (
    <Cam t={t} dur={dur} from={[960, 540, 1.0]} to={[960, 520, 1.1]} f={f}>
      <Stage>
        <rect width={1920} height={1080} fill="#7a5638" />
        {new Array(8).fill(0).map((_, i) => (
          <rect key={i} x={i * 250 + 30} y={60} width={190} height={360} rx={6} fill="#6a4a30" stroke="rgba(0,0,0,0.2)" strokeWidth={5} />
        ))}
        {[250, 1670].map((x) => (
          <g key={x}>
            <path d={`M ${x} 640 V 120`} stroke={O} strokeWidth={8} />
            <circle cx={x} cy={112} r={12} fill="#d9a441" stroke={O} strokeWidth={4} />
            <g>
              <rect x={x} y={130} width={150} height={100} fill="#f4f1ea" stroke={O} strokeWidth={4} />
              {[0, 1, 2, 3].map((k) => (
                <rect key={k} x={x} y={130 + k * 25} width={150} height={12.5} fill="#c23b3b" />
              ))}
              <rect x={x} y={130} width={64} height={54} fill="#2f4570" stroke={O} strokeWidth={3} />
            </g>
          </g>
        ))}
        {sens.map((m, i) => (
          <Guy key={i} f={f} x={m.x} y={560} s={0.86} id={`sen${i}`} hair={m.hair} hairColor={m.hc} outfit="suit" color={m.col} skin={m.skin} eyes={m.eyes} seated lookY={0.6} brows="down" mouth="flat" talk={i === 2 && t > 30} />
        ))}
        {/* dais */}
        <rect x={180} y={480} width={1560} height={44} rx={8} fill="#8f6a46" stroke={O} strokeWidth={6} />
        <rect x={200} y={520} width={1520} height={200} fill="#6b4a30" stroke={O} strokeWidth={6} />
        {sens.map((m, i) => (
          <g key={i}>
            <rect x={m.x - 70} y={446} width={140} height={34} fill="#f4f1ea" stroke={O} strokeWidth={3} />
            <path d={`M ${m.x + 50} 480 L ${m.x + 30} 420`} stroke={O} strokeWidth={4} />
          </g>
        ))}
        <rect x={0} y={720} width={1920} height={360} fill="#4e6a8a" stroke={O} strokeWidth={5} />
        {/* witness table */}
        <Guy f={f} x={960} y={1180} s={1.35} {...JENSEN} back armR={lerp(10, 168, swear)} armLenR={lerp(80, 130, swear)} shadow={false} />
        <rect x={560} y={960} width={800} height={40} rx={8} fill="#8f6a46" stroke={O} strokeWidth={6} />
        <rect x={580} y={996} width={760} height={100} fill="#6b4a30" stroke={O} strokeWidth={6} />
        <path d="M 1100 960 L 1080 880" stroke={O} strokeWidth={5} />
        <rect x={1068} y={860} width={24} height={30} rx={10} fill="#333" stroke={O} strokeWidth={4} />
        <rect x={720} y={944} width={140} height={20} fill="#f4f1ea" stroke={O} strokeWidth={3} />
      </Stage>
    </Cam>
  );
};

/* ======================= 18. PORT: chip export control ======================= */
export const Port: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.port)) return null;
  const t = f - SC.port[0];
  const dur = SC.port[1] - SC.port[0];
  const bar = easeIO(f, W(51.6), 10);
  const truckX = lerp(-300, 440, Math.min(1, interpolate(f, [SC.port[0], W(51.9)], [0, 1], clamp)));
  const wave = Math.sin(f / 10) * 6;
  const signP = pop(f, W(53.1), 10);
  return (
    <Cam t={t} dur={dur} from={[960, 560, 1.02]} to={[880, 600, 1.14]} f={f}>
      <Stage>
        <rect width={1920} height={1080} fill="#bfe0ef" />
        <Cloud x={300 + f * 0.3} y={140} s={1} />
        <Cloud x={1300 + f * 0.25} y={110} s={1.2} />
        {/* sea */}
        <rect x={1100} y={620} width={820} height={460} fill="#4a8fc0" stroke={O} strokeWidth={5} />
        {new Array(6).fill(0).map((_, i) => (
          <path key={i} d={`M ${1140 + i * 130} ${700 + (i % 3) * 90 + wave} q 20 -12 40 0 q 20 12 40 0`} stroke="#d9eef8" strokeWidth={4} fill="none" />
        ))}
        {/* ship */}
        <g transform={`translate(0 ${wave * 0.5})`}>
          <path d="M 1200 640 H 1900 L 1840 760 H 1260 Z" fill="#c23b3b" stroke={O} strokeWidth={6} strokeLinejoin="round" />
          <rect x={1200} y={624} width={700} height={22} fill="#2f2f33" stroke={O} strokeWidth={5} />
          {[0, 1, 2, 3, 4].map((i) =>
            [0, 1].map((r) => <rect key={`${i}-${r}`} x={1240 + i * 120} y={530 - r * 90} width={110} height={90} fill={["#3a7ab8", "#d9a441", "#3f8a5a", "#d9772b", "#8e2b3a"][(i + r) % 5]} stroke={O} strokeWidth={5} />),
          )}
          <rect x={1790} y={430} width={90} height={200} fill="#f4f1ea" stroke={O} strokeWidth={5} />
        </g>
        {/* crane */}
        <path d="M 1080 640 V 180 H 1500 M 1080 260 L 1200 180" stroke="#d9a441" strokeWidth={18} fill="none" />
        <path d="M 1440 180 V 330" stroke={O} strokeWidth={4} />
        {/* dock */}
        <rect x={0} y={640} width={1110} height={440} fill="#b8b0a2" stroke={O} strokeWidth={5} />
        <Crate x={980} y={700} s={0.8} />
        <Crate x={1060} y={700} s={0.6} />
        {/* truck */}
        <g transform={`translate(${truckX} 0)`}>
          <rect x={-160} y={640} width={280} height={170} fill="#e6e1d6" stroke={O} strokeWidth={6} />
          <Crate x={-90} y={640} s={0.6} />
          <Crate x={30} y={640} s={0.6} />
          <path d="M 120 690 H 200 L 240 750 V 810 H 120 Z" fill="#3f6e9e" stroke={O} strokeWidth={6} strokeLinejoin="round" />
          <rect x={150} y={700} width={50} height={40} fill="#cfe9ff" stroke={O} strokeWidth={4} />
          {[-110, 60, 190].map((x) => (
            <circle key={x} cx={x} cy={820} r={30} fill="#2b2b2f" stroke={O} strokeWidth={5} />
          ))}
        </g>
        {/* barrier + booth */}
        <rect x={760} y={560} width={150} height={250} fill="#f4f1ea" stroke={O} strokeWidth={6} />
        <rect x={780} y={590} width={110} height={80} fill="#cfe9ff" stroke={O} strokeWidth={4} />
        <path d="M 740 560 H 930 L 910 530 H 760 Z" fill="#2f4570" stroke={O} strokeWidth={5} />
        <rect x={720} y={760} width={40} height={60} fill="#555" stroke={O} strokeWidth={5} />
        <g transform={`rotate(${lerp(-80, 0, bar)} 740 770)`}>
          <rect x={280} y={760} width={460} height={22} fill="#f4f1ea" stroke={O} strokeWidth={5} />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={720 - i * 90 - 60} y={760} width={45} height={22} fill="#d24a3e" />
          ))}
        </g>
        <Guy f={f} x={980} y={900} id="guard" hair="short" hairColor="#2a211b" outfit="suit" color="#2f4570" accent="#2f4570" skin={SKIN.tan} brows="down" mouth="flat" look={-1} armL={lerp(20, 100, bar)} armLenL={74} front={<g transform="translate(-34 -150)"><path d="M 0 -18 L 16 -10 V 4 C 16 14, 8 20, 0 24 C -8 20, -16 14, -16 4 V -10 Z" fill="#d9a441" stroke={O} strokeWidth={3} /></g>} />
        {/* direction sign */}
        {signP > 0 && (
          <g transform={`translate(1120 650) scale(${signP})`}>
            <rect x={-6} y={-150} width={12} height={150} fill="#7a5a3a" stroke={O} strokeWidth={4} />
            <path d="M -70 -230 H 120 L 160 -195 L 120 -160 H -70 Z" fill="#f4f1ea" stroke={O} strokeWidth={5} strokeLinejoin="round" />
            <text x={40} y={-182} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={40} fill="#c23b3b">
              CHINA
            </text>
          </g>
        )}
      </Stage>
    </Cam>
  );
};

/* ======================= 19. CALENDAR: date not set ======================= */
export const CalendarScene: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.calendar)) return null;
  const t = f - SC.calendar[0];
  const dur = SC.calendar[1] - SC.calendar[0];
  const stopAt = W(54.87);
  const flipping = f < stopAt;
  const months = ["DES", "JAN", "FEB", "MAR", "APR", "MEI", "JUN"];
  const idx = Math.floor(t / 3) % months.length;
  const num = String(1 + Math.floor(random(`cd${Math.floor(t / 3)}`) * 28));
  const q = pop(f, stopAt, 10);
  return (
    <Cam t={t} dur={dur} from={[960, 520, 1.0]} to={[900, 480, 1.18]} f={f}>
      <Stage>
        <rect width={1920} height={1080} fill="#7a5638" />
        {new Array(8).fill(0).map((_, i) => (
          <rect key={i} x={i * 250 + 30} y={60} width={190} height={700} rx={6} fill="#6a4a30" stroke="rgba(0,0,0,0.2)" strokeWidth={5} />
        ))}
        <rect x={0} y={860} width={1920} height={220} fill="#4e6a8a" stroke={O} strokeWidth={5} />
        <g transform="translate(900 470)">
          <rect x={-260} y={-320} width={520} height={600} rx={12} fill="#fbf7ee" stroke={O} strokeWidth={8} />
          <rect x={-260} y={-320} width={520} height={140} rx={12} fill="#c23b3b" stroke={O} strokeWidth={8} />
          <text x={0} y={-222} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={88} fill="#fff">
            {flipping ? months[idx] : "???"}
          </text>
          {flipping ? (
            <text x={0} y={140} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={260} fill={O}>
              {num}
            </text>
          ) : (
            <text x={0} y={150} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={300 * q} fill="#c23b3b">
              ?
            </text>
          )}
          {flipping && (t % 3) < 2 && <rect x={-250} y={-180} width={500} height={240 * (1 - (t % 3) / 2)} fill="#efe8da" stroke={O} strokeWidth={4} />}
          {[-150, 150].map((x) => (
            <rect key={x} x={x - 10} y={-350} width={20} height={60} rx={8} fill="#999" stroke={O} strokeWidth={5} />
          ))}
        </g>
        <Guy f={f} x={1420} y={980} s={1.1} id="staffer" hair="bob" hairColor="#3b2a20" outfit="shirt" color="#9fc4e0" skin={SKIN.tan} eyes="glasses" brows="worried" mouth={flipping ? "o" : "frown"} look={-1} lookY={-0.5} armR={flipping ? 20 : 165} armLenR={flipping ? 70 : 64} armL={20} armLenL={60} handL={<rect x={-10} y={-6} width={40} height={56} rx={4} fill="#c9925a" stroke={O} strokeWidth={4} />} />
      </Stage>
    </Cam>
  );
};

/* ======================= 20. OUTRO: comment + subscribe ======================= */
export const Outro: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.outro)) return null;
  const click = W(61.03);
  const subbed = f >= click + 2;
  const remote = ease(f, W(60.42), 8);
  const bell = subbed ? Math.sin((f - click) / 2) * 18 * Math.exp(-(f - click) / 22) : 0;
  const typing = f < W(60.4);
  const push = easeIO(f, W(62.2), 50);
  const btnPress = f >= click && f < click + 4 ? 0.92 : 1;
  return (
    <Cam t={0} dur={1} from={[lerp(960, 1470, push), 560, lerp(1.0, 2.0, push)]} f={f}>
      <Stage>
        <LivingRoom
          f={f}
          screen={
            <g>
              <rect width={528} height={312} fill="#1d2a3f" />
              <g transform={`translate(264 156) scale(${btnPress})`}>
                <rect x={-170} y={-50} width={340} height={100} rx={18} fill={subbed ? "#6b6f78" : "#d43a3a"} stroke={O} strokeWidth={5} />
                <text x={subbed ? 6 : 0} y={16} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={subbed ? 46 : 52} fill="#fff">
                  {subbed ? "SUBSCRIBED" : "SUBSCRIBE"}
                </text>
              </g>
              <g transform={`translate(470 70) rotate(${bell})`}>
                <path d="M 0 -30 C -20 -30, -26 -12, -26 4 V 16 L -34 26 H 34 L 26 16 V 4 C 26 -12, 20 -30, 0 -30 Z" fill={subbed ? "#f3d27a" : "#f4f1ea"} stroke={O} strokeWidth={4} strokeLinejoin="round" />
                <circle cx={0} cy={32} r={7} fill="#f4f1ea" stroke={O} strokeWidth={3} />
              </g>
            </g>
          }
        >
          <Guy
            f={f}
            x={600}
            y={800}
            {...{ hair: "short", hairColor: "#2a211b", outfit: "hoodie", color: "#3f6e5a", skin: SKIN.brown, id: "viewer" }}
            seated
            look={typing ? 0.2 : 1}
            lookY={typing ? 0.9 : 0}
            mouth={subbed ? "grin" : "smile"}
            eyes={subbed ? "closed" : "dot"}
            armL={typing ? 12 : 12}
            armLenL={56}
            armR={typing ? 18 + Math.sin(f * 1.6) * 3 : lerp(18, 95, remote)}
            armLenR={typing ? 56 : lerp(56, 100, remote)}
            handR={
              typing ? (
                <g>
                  <rect x={-16} y={-44} width={32} height={50} rx={6} fill="#2a2a2e" stroke={O} strokeWidth={3} />
                  <rect x={-11} y={-38} width={22} height={36} fill="#bfe3ff" />
                </g>
              ) : (
                <rect x={-6} y={-12} width={44} height={18} rx={6} fill="#2a2a2e" stroke={O} strokeWidth={3} />
              )
            }
          />
          {typing && (
            <g transform={`translate(760 470) scale(${pop(f, SC.outro[0] + 2, 10)})`}>
              <path d="M -30 50 L -50 86 L 6 56 Z" fill="#fff" stroke={O} strokeWidth={4} strokeLinejoin="round" />
              <rect x={-90} y={-50} width={180} height={104} rx={20} fill="#fff" stroke={O} strokeWidth={5} />
              {[0, 1, 2].map((i) => (
                <circle key={i} cx={-40 + i * 40} cy={2} r={10} fill={O} opacity={Math.floor(f / 6) % 3 >= i ? 1 : 0.25} />
              ))}
            </g>
          )}
        </LivingRoom>
      </Stage>
    </Cam>
  );
};
