import React from "react";
import { O } from "./guy";
import { hand, sign, uiFont } from "./kit";

/** Floating JSON envelope emitted by ServiceBot or raining on Maya */
export const JsonPacket: React.FC<{ x: number; y: number; rot?: number; label: string; color?: string; s?: number }> = ({
  x,
  y,
  rot = 0,
  label,
  color = "#fef08a",
  s = 1,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-52} y={-28} width={104} height={56} rx={8} fill={color} stroke={O} strokeWidth={3.5} />
    <path d="M -52 -24 L 0 8 L 52 -24" fill="none" stroke={O} strokeWidth={3} strokeLinejoin="round" />
    <text x={0} y={20} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={18} fill={O}>
      {label}
    </text>
  </g>
);

/** Delivery Scooter carrying one slice of cheese */
export const CheeseCourier: React.FC<{ x: number; y: number; flip?: boolean }> = ({ x, y, flip = false }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
    <ellipse cx={0} cy={4} rx={105} ry={13} fill="rgba(0,0,0,0.22)" />
    {/* Rear & front wheels */}
    <circle cx={-62} cy={-26} r={26} fill="#27272a" stroke={O} strokeWidth={4.5} />
    <circle cx={68} cy={-26} r={26} fill="#27272a" stroke={O} strokeWidth={4.5} />
    <circle cx={-62} cy={-26} r={10} fill="#cbd5e1" />
    <circle cx={68} cy={-26} r={10} fill="#cbd5e1" />
    {/* Scooter body */}
    <path d="M -85 -46 C -80 -80, -30 -82, -10 -50 H 32 L 48 -118 H 66 L 78 -36 L -85 -36 Z" fill="#ef4444" stroke={O} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M 38 -118 H 76" stroke={O} strokeWidth={6} strokeLinecap="round" />
    {/* Delivery box on back */}
    <rect x={-96} y={-136} width={78} height={66} rx={8} fill="#f8fafc" stroke={O} strokeWidth={4} />
    <text x={-57} y={-95} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={16} fill="#dc2626">
      {"{JSON}"}
    </text>
    {/* Giant Cheese Slice on top */}
    <path d="M -88 -138 L -34 -168 L -20 -138 Z" fill="#facc15" stroke={O} strokeWidth={3.5} strokeLinejoin="round" />
    {/* Rider */}
    <circle cx={8} cy={-154} r={24} fill="#e0aa7e" stroke={O} strokeWidth={4} />
    <path d="M -18 -156 C -20 -190, 36 -190, 34 -156 Z" fill="#0284c7" stroke={O} strokeWidth={4} />
    <rect x={-16} y={-130} width={44} height={58} rx={12} fill="#0284c7" stroke={O} strokeWidth={4} />
    <path d="M 18 -112 L 54 -116" stroke={O} strokeWidth={6} strokeLinecap="round" />
  </g>
);

/** Airport Split-Flap Board for Prime Video -90% */
export const SplitFlapBoard: React.FC<{ x: number; y: number; title: string; value: string; valueColor?: string }> = ({
  x,
  y,
  title,
  value,
  valueColor = "#22c55e",
}) => (
  <g transform={`translate(${x} ${y})`}>
    {/* Hanging rods */}
    <path d="M -210 -240 V -110 M 210 -240 V -110" stroke="#94a3b8" strokeWidth={8} />
    <rect x={-290} y={-110} width={580} height={220} rx={16} fill="#0f172a" stroke="#475569" strokeWidth={5} />
    <text x={0} y={-58} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={26} fill="#94a3b8" letterSpacing="0.08em">
      {title}
    </text>
    <rect x={-250} y={-32} width={500} height={116} rx={10} fill="#1e293b" stroke="#334155" strokeWidth={3} />
    <path d="M -250 26 H 250" stroke="#09090b" strokeWidth={3} />
    <text x={0} y={54} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={78} fill={valueColor}>
      {value}
    </text>
  </g>
);

/** Physical Balance Scale comparing 1,000-engineer org vs 5-person startup */
export const BalanceScale: React.FC<{ x: number; y: number; tiltDeg: number }> = ({ x, y, tiltDeg }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={12} rx={170} ry={22} fill="rgba(0,0,0,0.28)" />
    {/* Base pedestal */}
    <path d="M -120 0 L -85 -46 H 85 L 120 0 Z" fill="#475569" stroke={O} strokeWidth={4.5} strokeLinejoin="round" />
    <rect x={-16} y={-360} width={32} height={314} fill="#64748b" stroke={O} strokeWidth={4.5} />
    <circle cx={0} cy={-360} r={24} fill="#cbd5e1" stroke={O} strokeWidth={4.5} />

    {/* Tilting Beam */}
    <g transform={`translate(0 -360) rotate(${tiltDeg})`}>
      <rect x={-420} y={-12} width={840} height={24} rx={8} fill="#94a3b8" stroke={O} strokeWidth={4.5} />
      {/* Left pan: 1,000 ENGINEERS (Microservices justify) */}
      <g transform={`translate(-350 0) rotate(${-tiltDeg})`}>
        <path d="M 0 0 L -85 160 M 0 0 L 85 160" stroke="#cbd5e1" strokeWidth={4} />
        <path d="M -110 160 H 110 L 84 196 H -84 Z" fill="#64748b" stroke={O} strokeWidth={4} />
        <rect x={-78} y={64} width={156} height={96} rx={10} fill="#334155" stroke={O} strokeWidth={4} />
        <text x={0} y={104} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={22} fill="#f8fafc">
          1,000+ DEVS
        </text>
        <text x={0} y={136} textAnchor="middle" fontFamily={uiFont} fontWeight={700} fontSize={18} fill="#93c5fd">
          MICROSERVICES
        </text>
      </g>

      {/* Right pan: 5-PERSON STARTUP (Monolith wins!) */}
      <g transform={`translate(350 0) rotate(${-tiltDeg})`}>
        <path d="M 0 0 L -85 160 M 0 0 L 85 160" stroke="#cbd5e1" strokeWidth={4} />
        <path d="M -110 160 H 110 L 84 196 H -84 Z" fill="#64748b" stroke={O} strokeWidth={4} />
        <rect x={-82} y={54} width={164} height={106} rx={12} fill="#16a34a" stroke={O} strokeWidth={4} />
        <text x={0} y={96} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={24} fill="#fff">
          5-PERSON
        </text>
        <text x={0} y={128} textAnchor="middle" fontFamily={uiFont} fontWeight={800} fontSize={24} fill="#dcfce7">
          MONOLITH
        </text>
      </g>
    </g>
  </g>
);

/** Crisp Burger Assembly graphic */
export const Burger: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={12} rx={78} ry={12} fill="rgba(0,0,0,0.18)" />
    {/* Bottom bun */}
    <rect x={-64} y={-22} width={128} height={26} rx={10} fill="#e6a95c" stroke={O} strokeWidth={4} />
    {/* Patty */}
    <rect x={-68} y={-44} width={136} height={24} rx={10} fill="#6b3b24" stroke={O} strokeWidth={4} />
    {/* Cheese */}
    <path d="M -68 -44 H 68 L 46 -26 L 14 -42 L -20 -24 L -48 -42 Z" fill="#facc15" stroke={O} strokeWidth={3.5} strokeLinejoin="round" />
    {/* Lettuce */}
    <path d="M -70 -48 Q -45 -62 -20 -48 Q 5 -62 30 -48 Q 55 -62 70 -48" fill="#4ade80" stroke={O} strokeWidth={3.5} />
    {/* Top bun */}
    <path d="M -64 -50 C -64 -98, 64 -98, 64 -50 Z" fill="#eba952" stroke={O} strokeWidth={4} />
    <circle cx={-24} cy={-74} r={3} fill="#fef3c7" />
    <circle cx={4} cy={-82} r={3} fill="#fef3c7" />
    <circle cx={28} cy={-70} r={3} fill="#fef3c7" />
  </g>
);

export const TagLabel: React.FC<{ x: number; y: number; text: string; bg?: string; fg?: string; rot?: number }> = ({
  x,
  y,
  text,
  bg = "#facc15",
  fg = O,
  rot = -2,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-110} y={-26} width={220} height={52} rx={8} fill={bg} stroke={O} strokeWidth={3.5} />
    <text x={0} y={10} textAnchor="middle" fontFamily={hand} fontSize={38} fill={fg}>
      {text}
    </text>
  </g>
);
