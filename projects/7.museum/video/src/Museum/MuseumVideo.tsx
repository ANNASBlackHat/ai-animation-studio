import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Cam, ColorGrade, DustMotes, Finish, SkylightBeam, Stage, storyFrame } from "./kit";
import { GUARD, MANNEQUIN, PANIC_A, PANIC_B, PROTAGONIST, TOURIST } from "./cast";
import { Guy } from "./guy";
import { AntiquitiesWingSet, GiftShopSet, LobbySet, PortraitGallerySet, StaffCorridorSet } from "./sets";
import { ChildSneaker, DSLR, MuseumClock, ThermalPrinter, VisitorCounter } from "./props";

/**
 * TEMPORARY preview composition for the shared kit (5 locations, ~13s).
 * Replace with the act-based build once the VO + words.json + scene storyboard land.
 * Each of the 5 beats proves a set + character + prop combination renders cleanly.
 */
const D = 78; // story frames per preview beat (2.6s)
export const MUSEUM_DURATION = D * 5;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Beat 1 — Main Lobby: guard steers the protagonist past the ropes. */
const BeatLobby: React.FC<{ f: number }> = ({ f }) => {
  if (f >= D) return null;
  const lf = f;
  const xp = interpolate(lf, [0, D], [1160, 940], clamp);
  return (
    <Cam t={lf} dur={D} from={[960, 560, 1.04]} to={[980, 545, 1.18]} f={lf}>
      <Stage bg="#efe9dc">
        <SkylightBeam x={640} w={460} lean={180} opacity={0.32} />
        <LobbySet camX={interpolate(lf, [0, D], [0, 90], clamp)}>
          <Guy {...PROTAGONIST} f={lf} x={xp} y={908} s={0.92} walk={-lf} mouth="flat" armL={-18} armR={-24} />
          <Guy {...GUARD} f={lf} x={xp + 128} y={908} s={0.95} walk={-lf} armR={40} />
        </LobbySet>
      </Stage>
      <DustMotes f={lf} count={16} area={[300, 0, 1300, 820]} />
      <ColorGrade mode="sun" />
      <Finish f={lf} />
    </Cam>
  );
};

/** Beat 2 — Portrait Gallery: tourist films, a frozen visitor stiffens, counter drops. */
const BeatPortrait: React.FC<{ f: number }> = ({ f }) => {
  if (f < D || f >= 2 * D) return null;
  const lf = f - D;
  return (
    <Cam t={lf} dur={D} from={[900, 560, 1.0]} to={[960, 540, 1.16]} f={lf}>
      <Stage bg="#efe9dc">
        <PortraitGallerySet camX={interpolate(lf, [0, D], [0, 120], clamp)}>
          <VisitorCounter x={960} y={148} f={lf} startF={24} dur={34} from={42} to={11} s={0.72} />
          <Guy {...TOURIST} f={lf} x={720} y={910} s={0.94} mouth="grin" talk armR={132} armLenR={86} handR={<DSLR x={0} y={0} s={0.62} rot={-18} />} />
          <Guy {...PROTAGONIST} f={lf} x={1280} y={910} s={0.92} mouth="o" lookY={-0.4} armL={-16} armR={-16} />
          <Guy {...PROTAGONIST} f={lf} id="frozen1" x={1650} y={905} s={0.9} still eyes="blank" mouth="flat" hair="bob" color="#7a5a72" />
        </PortraitGallerySet>
      </Stage>
      <ColorGrade mode="day" />
      <Finish f={lf} />
    </Cam>
  );
};

/** Beat 3 — Dark Antiquities Wing: sensor lights snap on beside the black arch. */
const BeatAntiquities: React.FC<{ f: number }> = ({ f }) => {
  if (f < 2 * D || f >= 3 * D) return null;
  const lf = f - 2 * D;
  const lights = interpolate(lf, [0, 26], [0.2, 1], clamp);
  const xp = interpolate(lf, [0, D], [700, 900], clamp);
  return (
    <Cam t={lf} dur={D} from={[860, 560, 1.06]} to={[1040, 560, 1.2]} f={lf}>
      <Stage bg="#2b2c30">
        <AntiquitiesWingSet camX={interpolate(lf, [0, D], [0, 70], clamp)} lights={lights}>
          <Guy {...PROTAGONIST} f={lf} x={xp} y={908} s={0.92} walk={-lf} mouth="o" lookY={-0.3} armL={-20} armR={-26} />
          <Guy {...GUARD} f={lf} x={xp + 120} y={908} s={0.95} walk={-lf} armR={50} />
        </AntiquitiesWingSet>
      </Stage>
      <ColorGrade mode="dark" />
      <Finish f={lf} vignette={0.42} />
    </Cam>
  );
};

/** Beat 4 — Staff Corridor: the sneaker slides out; the printer spits a fresh card. */
const BeatCorridor: React.FC<{ f: number }> = ({ f }) => {
  if (f < 3 * D || f >= 4 * D) return null;
  const lf = f - 3 * D;
  const xp = interpolate(lf, [0, D], [1200, 880], clamp);
  const sneakerX = interpolate(lf, [8, 40], [980, 820], clamp);
  const print = interpolate(lf, [16, 46], [0, 1], clamp);
  return (
    <Cam t={lf} dur={D} from={[960, 560, 1.04]} to={[900, 545, 1.16]} f={lf}>
      <Stage bg="#e9ece7">
        <StaffCorridorSet camX={interpolate(lf, [0, D], [0, 80], clamp)}>
          <Guy {...PROTAGONIST} f={lf} x={xp} y={908} s={0.92} walk={-lf} mouth="flat" armL={-18} armR={-22} />
          <ChildSneaker x={sneakerX} y={892} s={0.6} rot={-6} />
          <g transform="translate(1500 700)">
            <ThermalPrinter x={0} y={0} s={0.85} progress={print} />
          </g>
        </StaffCorridorSet>
      </Stage>
      <ColorGrade mode="corridor" />
      <Finish f={lf} />
    </Cam>
  );
};

/** Beat 5 — Gift Shop: circling the racks while two visitors freeze at the locked doors. */
const BeatGiftShop: React.FC<{ f: number }> = ({ f }) => {
  if (f < 4 * D) return null;
  const lf = f - 4 * D;
  const xp = interpolate(lf, [0, D], [520, 900], clamp);
  const panic = interpolate(lf, [10, 46], [0, 1], clamp);
  return (
    <Cam t={lf} dur={D} from={[900, 560, 1.02]} to={[980, 540, 1.16]} f={lf}>
      <Stage bg="#f2ede2">
        <SkylightBeam x={1180} w={360} lean={120} opacity={0.18} />
        <GiftShopSet camX={interpolate(lf, [0, D], [0, 110], clamp)}>
          <MuseumClock x={960} y={190} s={0.9} time={lf > 40 ? "4:59" : "4:58"} warn={lf > 40} />
          <Guy {...PROTAGONIST} f={lf} x={xp} y={912} s={0.9} walk={lf} mouth="o" armL={-20} armR={-20} />
          <Guy {...PANIC_A} f={lf} x={700} y={905} s={0.9} mouth="open" armL={120} armR={120} still={panic > 0.5} />
          <Guy {...PANIC_B} f={lf} x={1240} y={905} s={0.9} mouth="open" armL={120} armR={120} still={panic > 0.5} />
          <Guy {...MANNEQUIN} f={lf} x={1240} y={905} s={0.9} />
        </GiftShopSet>
      </Stage>
      <DustMotes f={lf} count={14} area={[500, 0, 1000, 820]} />
      <ColorGrade mode="sun" />
      <Finish f={lf} />
    </Cam>
  );
};

export const MuseumVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = storyFrame(frame, fps);
  return (
    <AbsoluteFill style={{ background: "#0b0b0d" }}>
      <BeatLobby f={f} />
      <BeatPortrait f={f} />
      <BeatAntiquities f={f} />
      <BeatCorridor f={f} />
      <BeatGiftShop f={f} />
    </AbsoluteFill>
  );
};
