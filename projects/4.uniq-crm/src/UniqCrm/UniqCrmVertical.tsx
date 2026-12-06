import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, hand, sans, storyFrame } from "./kit";
import { DURATION, SC } from "./timing";
import { UniqCrmVideo } from "./UniqCrmVideo";

type FrameSpec = { scale: number; focusX: number; bg: string; hideChrome?: boolean };

function getVerticalSpec(f: number): FrameSpec {
  const inRange = (w: readonly [number, number]) => f >= w[0] && f < w[1];

  if (inRange(SC.cardA) || inRange(SC.cardB)) {
    return { scale: 1.25, focusX: 960, bg: "#000000", hideChrome: true };
  }
  if (inRange(SC.mangaMinjemin)) {
    return { scale: 1.35, focusX: 960, bg: "#f8f7f3", hideChrome: true };
  }
  if (inRange(SC.outroCard)) {
    return { scale: 1.06, focusX: 960, bg: "#0f172a", hideChrome: true };
  }
  if (inRange(SC.cupCollect)) {
    const p = interpolate(f, [SC.cupCollect[0], SC.cupCollect[1]], [760, 960], clamp);
    return { scale: 0.96, focusX: p, bg: "#e6e9e4" };
  }
  if (inRange(SC.cupTicker) || inRange(SC.zeroStamp)) {
    return { scale: 1.15, focusX: 960, bg: "#e6e9e4" };
  }
  if (inRange(SC.gagOts)) {
    return { scale: 1.02, focusX: 960, bg: "#e6e9e4" };
  }
  if (inRange(SC.gagBoss)) {
    return { scale: 1.16, focusX: 1020, bg: "#e6e9e4" };
  }
  if (inRange(SC.gagCustomerWait) || inRange(SC.gagShock)) {
    return { scale: 1.2, focusX: 560, bg: "#e6e9e4" };
  }
  if (inRange(SC.flatTopup) || inRange(SC.flatLoan) || inRange(SC.burnProfit)) {
    return { scale: 0.88, focusX: 960, bg: "#d6b892" };
  }
  if (inRange(SC.askHowBig)) {
    return { scale: 1.06, focusX: 720, bg: "#e6e9e4" };
  }
  if (inRange(SC.vaultStage)) {
    return { scale: 0.95, focusX: 940, bg: "#dbe2ea" };
  }
  if (inRange(SC.splitShock) || inRange(SC.splitZoom)) {
    return { scale: 0.72, focusX: 960, bg: "#f3f1eb" };
  }
  if (inRange(SC.splitCafes)) {
    return { scale: 0.82, focusX: 960, bg: "#f3f1eb" };
  }
  if (inRange(SC.boardTriliun) || inRange(SC.boardZero)) {
    return { scale: 1.12, focusX: 960, bg: "#e6e9e4" };
  }
  if (inRange(SC.unusedCards)) {
    return { scale: 0.88, focusX: 960, bg: "#e6e9e4" };
  }
  if (inRange(SC.coffeeBait)) {
    return { scale: 0.92, focusX: 880, bg: "#e6e9e4" };
  }
  if (inRange(SC.cupTransform) || inRange(SC.phoneBank)) {
    return { scale: 1.18, focusX: 960, bg: "#e6e9e4" };
  }
  if (inRange(SC.streetWalk) || inRange(SC.streetTurn)) {
    const p = inRange(SC.streetTurn)
      ? interpolate(f, [SC.streetTurn[0], SC.streetTurn[1]], [1060, 720], clamp)
      : interpolate(f, [SC.streetWalk[0], SC.streetWalk[1]], [760, 1060], clamp);
    return { scale: 1.04, focusX: p, bg: "#dbeafe" };
  }
  if (inRange(SC.returnCounter)) {
    return { scale: 0.94, focusX: 900, bg: "#e6e9e4" };
  }
  if (inRange(SC.promoCard)) {
    return { scale: 0.86, focusX: 960, bg: "#d6b892" };
  }
  if (inRange(SC.localCafe) || inRange(SC.rackCustomer) || inRange(SC.rackBoss) || inRange(SC.rackBossZoom) || inRange(SC.bonusTablet) || inRange(SC.bonusPhone) || inRange(SC.cafeCrowd)) {
    return { scale: 0.88, focusX: 940, bg: "#f4efe6" };
  }
  // posCards, posMerge, posReceipt, uniqReveal, silenceDrop
  return { scale: 1.15, focusX: 960, bg: "#f4efe6" };
}

export const UniqCrmVertical: React.FC = () => {
  const { fps } = useVideoConfig();
  const f = storyFrame(useCurrentFrame(), fps);
  const spec = getVerticalSpec(f);
  const progress = Math.min(1, Math.max(0, f / DURATION));

  const tx = 540 - spec.focusX * spec.scale;
  const ty = 960 - 540 * spec.scale;

  return (
    <AbsoluteFill style={{ background: spec.bg, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 1920,
          height: 1080,
          transformOrigin: "0 0",
          transform: `translate(${tx}px, ${ty}px) scale(${spec.scale})`,
        }}
      >
        <UniqCrmVideo />
      </div>

      {!spec.hideChrome && (
        <>
          <div
            style={{
              position: "absolute",
              top: 56,
              left: 60,
              right: 60,
              display: "flex",
              justifyContent: "center",
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                background: "#15803d",
                color: "#ffffff",
                fontFamily: sans,
                fontWeight: 800,
                fontSize: 30,
                padding: "14px 34px",
                borderRadius: 999,
                border: "3px solid #14532d",
                letterSpacing: "0.04em",
              }}
            >
              STARBUCKS ITU SEBENARNYA BANK?
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              bottom: 64,
              left: 60,
              right: 60,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 18,
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                fontFamily: hand,
                fontSize: 44,
                color: "#0f172a",
                background: "rgba(255,255,255,0.92)",
                padding: "10px 32px",
                borderRadius: 16,
                border: "3px solid #2b2622",
              }}
            >
              UNIQ CRM & Loyalty · Gratis Bulan Pertama
            </div>
            <div style={{ width: "100%", height: 10, background: "rgba(15,23,42,0.18)", borderRadius: 5, overflow: "hidden" }}>
              <div style={{ width: `${progress * 100}%`, height: "100%", background: "#0284c7" }} />
            </div>
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};
