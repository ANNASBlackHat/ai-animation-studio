import React from "react";
import { interpolate } from "remotion";
import { Guy, O, SKIN } from "./guy";
import { JENSEN, JENSEN_YOUNG, SPOKES } from "./cast";
import { Cam, ChipIcon, clamp, ease, easeIO, lerp, Placard, pop, sign, Skyline, Stage } from "./kit";
import { HQ, LivingRoom, NewsScreen, Pigeon, PressRoom, Reporters, Street } from "./sets";
import { SC, W } from "./timing";

type P = { f: number };
const inWin = (f: number, w: readonly [number, number]) => f >= w[0] && f < w[1];

/* ======================= 1. TV: BREAKING NEWS ======================= */
export const TvIntro: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.tv)) return null;
  const t = f - SC.tv[0];
  const on = interpolate(t, [0, 4], [0, 1], clamp);
  const banner = t < 8 ? 0 : lerp(1.5, 1, pop(t, 8, 8));
  const pull = easeIO(t, 26, 40);
  const cx = lerp(1470, 960, pull);
  const cy = lerp(560, 560, pull);
  const z = lerp(2.75, 1.0, pull);
  const shocked = t > 40;
  return (
    <Cam t={0} dur={1} from={[cx, cy, z]} f={f}>
      <Stage>
        <LivingRoom
          f={f}
          tvGlow={on}
          screen={
            <g opacity={on}>
              <NewsScreen f={f} banner={banner} />
              {t < 5 && <rect width={528} height={312} fill="#fff" opacity={1 - t / 5} />}
            </g>
          }
        >
          <Guy f={f} x={600} y={800} {...{ hair: "short", hairColor: "#2a211b", outfit: "hoodie", color: "#3f6e5a", skin: SKIN.brown, id: "viewer" }} seated look={1} eyes={shocked ? "wide" : "dot"} mouth={shocked ? "o" : "flat"} brows={shocked ? "up" : "flat"} armR={shocked ? 60 : 30} armLenR={60} handR={<rect x={-8} y={-30} width={16} height={34} rx={4} fill="#2a2a2e" stroke={O} strokeWidth={3} />} />
        </LivingRoom>
      </Stage>
    </Cam>
  );
};

/* ======================= 2. DINER 1993 ======================= */
export const Diner: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.diner)) return null;
  const t = f - SC.diner[0];
  const dur = SC.diner[1] - SC.diner[0];
  const sketch = easeIO(t, 6, dur - 14);
  const neon = 0.75 + 0.25 * (Math.floor(f / 5) % 7 === 0 ? 0 : 1);
  const talkA = t < dur * 0.45;
  return (
    <Cam t={t} dur={dur} from={[960, 560, 1.0]} to={[960, 650, 1.22]} f={f}>
      <Stage>
        <defs>
          <radialGradient id="pend" cx="0.5" cy="0" r="1">
            <stop offset="0" stopColor="rgba(255,220,150,0.5)" />
            <stop offset="1" stopColor="rgba(255,220,150,0)" />
          </radialGradient>
        </defs>
        <rect width={1920} height={1080} fill="#efe2c6" />
        <rect y={560} width={1920} height={520} fill="#3f7a6e" />
        <rect y={552} width={1920} height={16} fill="#c9ccd0" stroke={O} strokeWidth={4} />
        {/* window */}
        <rect x={330} y={150} width={1260} height={380} fill="#1b2443" stroke={O} strokeWidth={8} />
        <Skyline y={530} mode="night" seed="diner" h={260} x0={330} x1={1590} f={f} />
        <rect x={330} y={150} width={1260} height={380} fill="rgba(120,160,220,0.12)" />
        <path d="M 750 150 V 530 M 1170 150 V 530" stroke={O} strokeWidth={6} />
        <g opacity={neon}>
          <text x={540} y={280} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={72} fill="#ff6b8a" style={{ filter: "drop-shadow(0 0 10px #ff4f7a)" }}>
            DINER
          </text>
        </g>
        {/* calendar 1993 */}
        <g transform="translate(120 190) rotate(-3)">
          <rect width={160} height={190} fill="#fbf7ee" stroke={O} strokeWidth={5} />
          <rect width={160} height={44} fill="#c23b3b" stroke={O} strokeWidth={5} />
          <text x={80} y={130} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={56} fill={O}>
            1993
          </text>
        </g>
        {/* pendant lamps */}
        {[640, 1280].map((x) => (
          <g key={x}>
            <path d={`M ${x} 0 V 90`} stroke={O} strokeWidth={4} />
            <path d={`M ${x - 60} 150 Q ${x} 70 ${x + 60} 150 Z`} fill="#d9a441" stroke={O} strokeWidth={5} />
            <path d={`M ${x - 60} 150 L ${x - 260} 760 H ${x + 260} L ${x + 60} 150 Z`} fill="url(#pend)" />
          </g>
        ))}
        {/* booth backs */}
        <path d="M 330 900 V 560 C 330 530, 350 520, 380 520 H 560 C 590 520, 610 530, 610 560 V 900 Z" fill="#b8403f" stroke={O} strokeWidth={6} />
        <path d="M 1310 900 V 560 C 1310 530, 1330 520, 1360 520 H 1540 C 1570 520, 1590 530, 1590 560 V 900 Z" fill="#b8403f" stroke={O} strokeWidth={6} />
        {/* the three founders */}
        <Guy f={f} x={720} y={840} {...{ hair: "short", hairColor: "#3b2a20", outfit: "sweater", color: "#c08a3a", skin: SKIN.light, id: "co1" }} eyes="glasses" seated look={0.7} talk={talkA} mouth="smile" />
        <Guy f={f} x={1200} y={840} {...{ hair: "curly", hairColor: "#2a1e18", outfit: "shirt", color: "#8fb3d9", skin: SKIN.light, id: "co2" }} seated look={-0.7} talk={!talkA} mouth="smile" />
        <Guy f={f} x={960} y={800} {...JENSEN_YOUNG} seated look={0} lookY={1} mouth="smile" armR={-8 + Math.sin(f / 3) * 6} armLenR={70} handR={<path d="M -4 6 L 10 30" stroke="#c23b3b" strokeWidth={6} strokeLinecap="round" />} />
        {/* table */}
        <rect x={540} y={720} width={840} height={36} rx={8} fill="#e9e6df" stroke={O} strokeWidth={6} />
        <rect x={540} y={750} width={840} height={12} fill="#b9bcc0" stroke={O} strokeWidth={4} />
        <rect x={940} y={760} width={40} height={180} fill="#9a9da2" stroke={O} strokeWidth={5} />
        <rect x={0} y={900} width={1920} height={180} fill="#d8d0c0" stroke={O} strokeWidth={5} />
        {new Array(32).fill(0).map((_, i) => (
          <rect key={i} x={(i % 16) * 120 + (Math.floor(i / 16) % 2) * 60} y={900 + Math.floor(i / 16) * 60} width={60} height={60} fill="#2b2622" opacity={0.8} />
        ))}
        {/* mugs + pie */}
        {[650, 1270].map((x) => (
          <g key={x}>
            <rect x={x - 26} y={670} width={52} height={54} rx={6} fill="#f2efe8" stroke={O} strokeWidth={5} />
            <path d={`M ${x + 26} 682 c 22 0, 22 30, 0 30`} fill="none" stroke={O} strokeWidth={5} />
            <path d={`M ${x - 10} 650 c -8 -14, 8 -18, 0 -32`} stroke="rgba(255,255,255,0.7)" strokeWidth={4} fill="none" />
          </g>
        ))}
        {/* napkin sketch */}
        <g transform="translate(960 705) scale(1 0.42)">
          <rect x={-90} y={-60} width={180} height={120} fill="#fbfbf7" stroke={O} strokeWidth={6} />
          <rect x={-34} y={-34} width={68} height={68} fill="none" stroke="#3a5fa0" strokeWidth={6} strokeDasharray={272} strokeDashoffset={272 * (1 - Math.min(1, sketch * 1.6))} />
          {[-22, 0, 22].map((p, i) => (
            <path key={i} d={`M ${p} -34 V -52 M ${p} 34 V 52 M -34 ${p} H -52 M 34 ${p} H 52`} stroke="#3a5fa0" strokeWidth={5} opacity={sketch > 0.6 + i * 0.1 ? 1 : 0} />
          ))}
        </g>
      </Stage>
    </Cam>
  );
};

/* ======================= 3. KEYNOTE STAGE ======================= */
export const Keynote: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.stage)) return null;
  const t = f - SC.stage[0];
  const dur = SC.stage[1] - SC.stage[0];
  const yearsIn = ease(f, W(4.61), 10);
  const fill = easeIO(f, W(3.44), W(4.61) - W(3.44) + 8);
  return (
    <Cam t={t} dur={dur} from={[960, 520, 1.2]} to={[960, 560, 1.0]} f={f}>
      <Stage>
        <defs>
          <linearGradient id="spot" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="rgba(255,250,220,0.0)" />
            <stop offset="1" stopColor="rgba(255,250,220,0.35)" />
          </linearGradient>
        </defs>
        <rect width={1920} height={1080} fill="#12161f" />
        {/* big screen */}
        <rect x={250} y={90} width={1420} height={560} rx={14} fill="#0b1a14" stroke={O} strokeWidth={8} />
        {new Array(14).fill(0).map((_, i) => (
          <path key={i} d={`M ${260 + i * 105} 100 V 640`} stroke="rgba(118,211,138,0.08)" strokeWidth={3} />
        ))}
        <g style={{ filter: "drop-shadow(0 0 30px rgba(118,211,138,0.7))" }}>
          <ChipIcon x={960} y={250} s={1.6} glow />
        </g>
        <g opacity={yearsIn}>
          <rect x={560} y={400} width={800} height={22} rx={11} fill="rgba(255,255,255,0.15)" />
          <rect x={560} y={400} width={800 * fill} height={22} rx={11} fill="#76d38a" />
          <text x={540} y={482} textAnchor="start" fontFamily={sign} fontWeight={700} fontSize={56} fill="#e8f5ec">
            1993
          </text>
          <text x={1380} y={482} textAnchor="end" fontFamily={sign} fontWeight={700} fontSize={56} fill="#e8f5ec">
            2026
          </text>
        </g>
        {/* stage floor */}
        <path d="M 0 760 H 1920 V 1080 H 0 Z" fill="#232733" stroke={O} strokeWidth={5} />
        <path d="M 0 780 H 1920" stroke="#3b4252" strokeWidth={6} />
        <path d="M 760 0 L 640 900 H 1280 L 1160 0 Z" fill="url(#spot)" />
        <ellipse cx={960} cy={890} rx={260} ry={40} fill="rgba(255,250,220,0.25)" />
        <Guy f={f} x={960} y={890} s={1.1} {...JENSEN} talk armL={115 + Math.sin(f / 9) * 8} armR={115 + Math.cos(f / 9) * 8} />
        {/* audience heads */}
        {new Array(12).fill(0).map((_, i) => (
          <g key={i}>
            <Guy f={f} x={80 + i * 165} y={1420} s={1.25} back id={`aud${i}`} hair={(["short", "bob", "curly", "messy", "bald"] as const)[i % 5]} hairColor="#15171c" color="#15171c" outfit="tee" shadow={false} armR={i % 4 === 1 ? 160 : null} armLenR={90} handR={i % 4 === 1 ? <rect x={-14} y={-40} width={28} height={44} rx={5} fill="#cfe9ff" stroke={O} strokeWidth={3} /> : undefined} />
          </g>
        ))}
      </Stage>
    </Cam>
  );
};

/* ======================= 4. EXIT with box ======================= */
const Box: React.FC = () => (
  <g>
    <path d="M 20 -150 C 0 -196, 20 -216, 30 -226 C 40 -206, 60 -196, 40 -150" fill="#5aa85a" stroke={O} strokeWidth={4} />
    <rect x={-30} y={-176} width={30} height={40} fill="#f3ead6" stroke={O} strokeWidth={4} />
    <rect x={-72} y={-150} width={144} height={92} fill="#c9925a" stroke={O} strokeWidth={5} />
    <path d="M -72 -150 L -56 -168 H 56 L 72 -150" fill="#b07b47" stroke={O} strokeWidth={5} strokeLinejoin="round" />
  </g>
);

export const Exit: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.exit)) return null;
  const t = f - SC.exit[0];
  const dur = SC.exit[1] - SC.exit[0];
  const door = easeIO(t, 0, 8);
  const x = lerp(960, 1330, interpolate(t, [2, dur], [0, 1], clamp));
  return (
    <Cam t={t} dur={dur} from={[1060, 600, 1.35]} to={[1180, 620, 1.42]} f={f}>
      <Stage>
        <HQ f={f} door={door} sign="NVIDIA">
          <Guy f={f} x={x} y={880} {...JENSEN} walk={t} look={1} mouth="flat" brows="worried" front={<Box />} armL={12} armR={12} armLenL={66} armLenR={66} />
        </HQ>
      </Stage>
    </Cam>
  );
};

/* ======================= 5. PRESS CONFERENCE ======================= */
export const Press: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.press)) return null;
  const t = f - SC.press[0];
  const dur = SC.press[1] - SC.press[0];
  const day = f >= W(13.32) ? "12" : "11";
  const flip = interpolate(f, [W(13.32) - 3, W(13.32) + 3], [0, 1], clamp);
  const portrait = ease(f, W(15.37), 10);
  return (
    <Cam t={t} dur={dur} from={[960, 560, 1.0]} to={[1000, 500, 1.12]} f={f}>
      <Stage>
        <PressRoom f={f} day={day} portrait={portrait} portraitCast={JENSEN} reporters={<Reporters f={f} />}>
          {flip > 0 && flip < 1 && <rect x={1440} y={294} width={250} height={196 * (1 - flip)} fill="#efe8da" stroke={O} strokeWidth={4} />}
          <Guy f={f} x={960} y={790} {...SPOKES} talk={t > 4} mouth="flat" look={t > dur * 0.6 ? -0.6 : 0} armL={null} armR={null} />
        </PressRoom>
      </Stage>
    </Cam>
  );
};

/* ======================= 6. BOARDROOM: empty CEO seat ======================= */
export const Board: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.board)) return null;
  const t = f - SC.board[0];
  const dur = SC.board[1] - SC.board[0];
  const fall = interpolate(f, [W(17.83), W(17.83) + 7], [0, 1], { ...clamp, easing: (x) => x * x });
  const bounce = f > W(17.83) + 7 && f < W(17.83) + 12 ? Math.sin((f - W(17.83) - 7) * 1.2) * 4 : 0;
  const turn = ease(f, W(18.35), 8);
  const members = [
    { x: 330, hair: "bald", hc: "#bdbdbd", col: "#2d3550", skin: SKIN.light, eyes: "glasses" },
    { x: 520, hair: "bob", hc: "#a57a45", col: "#5a3d5c", skin: SKIN.tan, eyes: "dot" },
    { x: 710, hair: "short", hc: "#d9d9d9", col: "#3a3a40", skin: SKIN.light, eyes: "dot" },
    { x: 900, hair: "curly", hc: "#1c1512", col: "#2f5a4a", skin: SKIN.dark, eyes: "glasses" },
    { x: 1090, hair: "short", hc: "#4a3626", col: "#4a3a2a", skin: SKIN.brown, eyes: "dot" },
    { x: 1280, hair: "bald", hc: "#6b5a4a", col: "#2d3550", skin: SKIN.tan, eyes: "dot" },
  ] as const;
  return (
    <Cam t={t} dur={dur} from={[960, 560, 1.0]} to={[1250, 600, 1.3]} f={f}>
      <Stage>
        <defs>
          <linearGradient id="bspot" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="rgba(255,245,210,0)" />
            <stop offset="1" stopColor="rgba(255,245,210,0.45)" />
          </linearGradient>
        </defs>
        <rect width={1920} height={1080} fill="#d9cdb8" />
        {new Array(12).fill(0).map((_, i) => (
          <rect key={i} x={i * 170 + 10} y={560} width={150} height={300} rx={6} fill="#c6b79d" stroke="rgba(0,0,0,0.12)" strokeWidth={4} />
        ))}
        <rect x={260} y={110} width={1400} height={380} fill="#a9cbe0" stroke={O} strokeWidth={8} />
        <Skyline y={490} mode="day" seed="board" h={300} x0={260} x1={1660} />
        <path d="M 610 110 V 490 M 960 110 V 490 M 1310 110 V 490" stroke={O} strokeWidth={6} />
        <rect x={240} y={486} width={1440} height={22} fill="#b9a789" stroke={O} strokeWidth={5} />
        {members.map((m, i) => (
          <g key={i}>
            <path d={`M ${m.x - 70} 720 V 560 C ${m.x - 70} 530, ${m.x + 70} 530, ${m.x + 70} 560 V 720 Z`} fill="#4a3426" stroke={O} strokeWidth={5} />
            <Guy f={f} x={m.x} y={790} s={0.92} id={`bm${i}`} hair={m.hair} hairColor={m.hc} outfit="suit" color={m.col} skin={m.skin} eyes={m.eyes} seated look={turn * 1} brows={turn > 0.5 ? "worried" : "flat"} mouth={turn > 0.5 ? "o" : "flat"} />
          </g>
        ))}
        {/* empty CEO chair */}
        <path d="M 1430 740 V 470 C 1430 420, 1630 420, 1630 470 V 740 Z" fill="#2a1d16" stroke={O} strokeWidth={6} />
        <path d="M 1460 700 V 490 C 1460 460, 1600 460, 1600 490 V 700" fill="none" stroke="#4a3426" strokeWidth={6} />
        <path d="M 1450 0 L 1330 900 H 1730 L 1610 0 Z" fill="url(#bspot)" />
        {/* table */}
        <rect x={200} y={720} width={1560} height={40} rx={10} fill="#6b4630" stroke={O} strokeWidth={6} />
        <rect x={220} y={756} width={1520} height={150} fill="#583826" stroke={O} strokeWidth={6} />
        {/* papers & water */}
        {members.map((m, i) => (
          <g key={i}>
            <rect x={m.x - 40} y={712} width={60} height={12} fill="#f4f1ea" stroke={O} strokeWidth={3} />
            <rect x={m.x + 30} y={680} width={22} height={36} fill="rgba(200,230,255,0.7)" stroke={O} strokeWidth={3} />
          </g>
        ))}
        {/* CEO nameplate falls */}
        <g transform={`translate(1530 ${722 - bounce}) skewX(${fall * -30}) scale(1 ${1 - 0.82 * fall}) translate(-60 -50)`}>
          <path d="M 0 50 L 12 0 H 108 L 120 50 Z" fill="#2b2622" stroke={O} strokeWidth={4} />
          <text x={60} y={38} textAnchor="middle" fontFamily={sign} fontWeight={700} fontSize={34} fill="#e9d38a">
            CEO
          </text>
        </g>
        <rect x={0} y={900} width={1920} height={180} fill="#7a6a58" stroke={O} strokeWidth={5} />
      </Stage>
    </Cam>
  );
};

/* ======================= 7. WAVE: official version ======================= */
export const Wave: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.wave)) return null;
  const t = f - SC.wave[0];
  const dur = SC.wave[1] - SC.wave[0];
  const wav = Math.sin(t / 3) * 18;
  return (
    <Cam t={t} dur={dur} from={[1150, 620, 1.55]} to={[1180, 640, 1.65]} f={f}>
      <Stage>
        <HQ f={f} door={0.2} sign="NVIDIA">
          <Guy f={f} x={1180} y={880} {...JENSEN} look={-0.3} mouth="smile" eyes="closed" armR={150 + wav} armL={25} armLenL={58} front={<g transform="translate(-30 30) scale(0.7)"><rect x={-80} y={-210} width={160} height={110} fill="#c9925a" stroke={O} strokeWidth={5} /></g>} />
          <Guy f={f} x={900} y={850} s={0.85} {...SPOKES} look={0.8} mouth="smile" armR={140 - wav * 0.5} />
        </HQ>
      </Stage>
    </Cam>
  );
};

/* ======================= 8. NEWSPAPERS: "didepak" ======================= */
export const Papers: React.FC<P> = ({ f }) => {
  if (!inWin(f, SC.papers)) return null;
  const t = f - SC.papers[0];
  const dur = SC.papers[1] - SC.papers[0];
  const crowd = [
    { x: 620, hair: "short", hc: "#3b2a20", col: "#a0563c", skin: SKIN.light, at: 21.37, txt: "DIDEPAK?" },
    { x: 820, hair: "bob", hc: "#c48a3a", col: "#3f6e5a", skin: SKIN.tan, at: 21.6, txt: "DIDEPAK!" },
    { x: 1020, hair: "curly", hc: "#1c1512", col: "#5a6b8a", skin: SKIN.dark, at: 21.87, txt: "DIDEPAK?" },
    { x: 1220, hair: "bald", hc: "#8a7a6a", col: "#8e2b3a", skin: SKIN.light, at: 22.28, txt: "DIDEPAK!" },
    { x: 1420, hair: "messy", hc: "#5a3a26", col: "#d9a441", skin: SKIN.brown, at: 22.72, txt: "DIDEPAK?" },
    { x: 1620, hair: "short", hc: "#2a211b", col: "#2f4570", skin: SKIN.tan, at: 23.0, txt: "DIDEPAK!" },
  ] as const;
  const hero = pop(f, W(23.46), 10);
  return (
    <Cam t={t} dur={dur} from={[760, 600, 1.18]} to={[1240, 600, 1.12]} f={f}>
      <Stage>
        <Street f={f}>
          {/* newsstand */}
          <g>
            <rect x={150} y={560} width={360} height={260} fill="#3e7a5a" stroke={O} strokeWidth={6} />
            <path d="M 120 560 H 540 L 510 500 H 150 Z" fill="#d24a3e" stroke={O} strokeWidth={6} />
            {[0, 1, 2, 3, 4].map((i) => (
              <rect key={i} x={170 + i * 66} y={590} width={56} height={80} fill={["#f1ede2", "#e8c35a", "#f1ede2", "#9fc4e0", "#f1ede2"][i]} stroke={O} strokeWidth={4} />
            ))}
            {[0, 1, 2, 3, 4].map((i) => (
              <rect key={i} x={170 + i * 66} y={690} width={56} height={80} fill={["#e88a6a", "#f1ede2", "#b9d98a", "#f1ede2", "#e8c35a"][i]} stroke={O} strokeWidth={4} />
            ))}
          </g>
          {crowd.map((c, i) => {
            const p = pop(f, W(c.at), 10);
            return (
              <Guy
                key={i}
                f={f}
                x={c.x}
                y={900 + (i % 2) * 24}
                id={`cr${i}`}
                hair={c.hair}
                hairColor={c.hc}
                outfit={i % 2 ? "sweater" : "hoodie"}
                color={c.col}
                skin={c.skin}
                eyes={i % 3 === 0 ? "glasses" : "dot"}
                mouth={p > 0.5 ? (i % 2 ? "o" : "open") : "flat"}
                brows={p > 0.5 ? "up" : "flat"}
                look={i < 3 ? 0.5 : -0.5}
                armL={p > 0 ? 22 : null}
                armR={p > 0 ? 22 : null}
                armLenL={52}
                armLenR={52}
                front={
                  p > 0 ? (
                    <g transform={`translate(0 ${-78 + (1 - p) * 60}) scale(${p})`}>
                      <Placard x={0} y={0} text={c.txt} stick={false} paper w={180} h={118} fs={38} />
                    </g>
                  ) : undefined
                }
              />
            );
          })}
          <Pigeon x={560} y={1010} f={f} />
          <Pigeon x={1760} y={1000} f={f} flip />
          {hero > 0 && (
            <g transform={`translate(1240 980) scale(${hero}) rotate(-4)`}>
              <Placard x={0} y={0} text="DIDEPAK!" stick={false} paper w={420} h={230} fs={96} />
            </g>
          )}
        </Street>
      </Stage>
    </Cam>
  );
};
