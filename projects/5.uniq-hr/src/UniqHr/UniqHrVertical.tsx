import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, hand, sans, storyFrame } from "./kit";
import { DURATION, SC } from "./timing";
import { UniqHrVideo } from "./UniqHrVideo";

type FrameSpec = { scale: number; focusX: number; bg: string; hideChrome?: boolean };

function getVerticalSpec(f: number): FrameSpec {
  const inRange = (w: readonly [number, number]) => f >= w[0] && f < w[1];

  if (inRange(SC.cardA) || inRange(SC.cardB)) {
    return { scale: 1.25, focusX: 960, bg: "#000000", hideChrome: true };
  }
  if (inRange(SC.mangaSenior)) {
    return { scale: 1.35, focusX: 960, bg: "#f8f7f3", hideChrome: true };
  }
  if (inRange(SC.outroCard)) {
    return { scale: 1.06, focusX: 960, bg: "#0f172a", hideChrome: true };
  }
  if (inRange(SC.hookOffice)) {
    const p = interpolate(f, [SC.hookOffice[0], SC.hookOffice[1]], [840, 940], clamp);
    return { scale: 0.96, focusX: p, bg: "#e8edf2" };
  }
  if (inRange(SC.dataChart) || inRange(SC.dataStamp) || inRange(SC.selfGradeX) || inRange(SC.tabletLow)) {
    return { scale: 1.05, focusX: 960, bg: "#d6b892" };
  }
  if (inRange(SC.promoCard)) {
    return { scale: 0.88, focusX: 960, bg: "#d6b892" };
  }
  if (inRange(SC.gagOts)) {
    return { scale: 1.02, focusX: 960, bg: "#e8edf2" };
  }
  if (inRange(SC.gagBoss)) {
    return { scale: 1.16, focusX: 1020, bg: "#e8edf2" };
  }
  if (inRange(SC.gagStaffWait) || inRange(SC.gagShock)) {
    return { scale: 1.2, focusX: 560, bg: "#e8edf2" };
  }
  if (inRange(SC.dataLab)) {
    return { scale: 0.92, focusX: 880, bg: "#eef2ff" };
  }
  if (inRange(SC.askRank)) {
    return { scale: 1.1, focusX: 720, bg: "#e8edf2" };
  }
  if (inRange(SC.rankBoard) || inRange(SC.rankEight) || inRange(SC.rankBuncit) || inRange(SC.rankTop)) {
    return { scale: 1.05, focusX: 1000, bg: "#eef2ff" };
  }
  if (inRange(SC.splitShock) || inRange(SC.splitOffices)) {
    return { scale: 0.82, focusX: 960, bg: "#f3f1eb" };
  }
  if (inRange(SC.goodCoach) || inRange(SC.bossImprove)) {
    return { scale: 0.88, focusX: 960, bg: "#e8edf2" };
  }
  if (inRange(SC.mirror360) || inRange(SC.mirrorTeam)) {
    return { scale: 0.84, focusX: 960, bg: "#eef2ff" };
  }
  if (inRange(SC.bossSelfTalk)) {
    return { scale: 1.18, focusX: 980, bg: "#e8edf2" };
  }
  if (inRange(SC.localOffice) || inRange(SC.rackStaff) || inRange(SC.rackBoss) || inRange(SC.rackBossZoom) || inRange(SC.feedbackFlow) || inRange(SC.officeCrowd)) {
    return { scale: 0.88, focusX: 940, bg: "#f4efe6" };
  }
  // posCards, posMerge, uniqReveal, silenceDrop
  return { scale: 1.15, focusX: 960, bg: "#f4efe6" };
}

export const UniqHrVertical: React.FC = () => {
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
        <UniqHrVideo />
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
                background: "#1e293b",
                color: "#ffffff",
                fontFamily: sans,
                fontWeight: 800,
                fontSize: 30,
                padding: "14px 34px",
                borderRadius: 999,
                border: "3px solid #0f172a",
                letterSpacing: "0.04em",
              }}
            >
              GOOGLE PROJECT OXYGEN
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
              UNIQ HR System · Gratis 3 Bulan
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
