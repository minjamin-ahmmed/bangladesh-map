"use client";

import { districtsData } from "@/data/data";
import { mapPaths } from "@/data/mapPaths";
import { useState } from "react";
import DistrictModal from "./DistrictModal";

/* ─── Division colour palette ─────────────────────────────────────────────── */
const DIVISION_PALETTE = {
  Dhaka: { base: "#6366f1", bright: "#818cf8", glow: "rgba(99,102,241,0.55)" },
  Chattogram: {
    base: "#06b6d4",
    bright: "#22d3ee",
    glow: "rgba(6,182,212,0.55)",
  },
  Rajshahi: {
    base: "#f43f5e",
    bright: "#fb7185",
    glow: "rgba(244,63,94,0.55)",
  },
  Khulna: { base: "#10b981", bright: "#34d399", glow: "rgba(16,185,129,0.55)" },
  Barishal: {
    base: "#f59e0b",
    bright: "#fbbf24",
    glow: "rgba(245,158,11,0.55)",
  },
  Sylhet: { base: "#84cc16", bright: "#a3e635", glow: "rgba(132,204,22,0.55)" },
  Rangpur: {
    base: "#3b82f6",
    bright: "#60a5fa",
    glow: "rgba(59,130,246,0.55)",
  },
  Mymensingh: {
    base: "#a855f7",
    bright: "#c084fc",
    glow: "rgba(168,85,247,0.55)",
  },
};

const fallback = {
  base: "#6366f1",
  bright: "#818cf8",
  glow: "rgba(99,102,241,0.55)",
};

/* ─── Small reusable stat tile ─────────────────────────────────────────────── */
const StatTile = ({ value, label }) => (
  <div
    className="flex flex-col items-center justify-center rounded-2xl py-4"
    style={{
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.07)",
    }}
  >
    <span
      className="text-3xl font-black tracking-tight"
      style={{
        background: "linear-gradient(135deg,#818cf8,#22d3ee)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
      }}
    >
      {value}
    </span>
    <span className="text-xs uppercase tracking-widest text-slate-500 mt-1 font-mono">
      {label}
    </span>
  </div>
);

/* ─── Main component ───────────────────────────────────────────────────────── */
const BangladeshMap = (props) => {
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [hoveredDistrict, setHoveredDistrict] = useState(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  const handleMapClick = (id) => {
    if (districtsData[id]) setSelectedDistrict(districtsData[id]);
  };
  const handleMouseEnter = (district) => setHoveredDistrict(district);
  const handleMouseMove = (e) => setCursorPos({ x: e.clientX, y: e.clientY });
  const handleMouseLeave = () => setHoveredDistrict(null);

  const hovered = hoveredDistrict;

  return (
    <div
      className="relative min-h-screen w-full overflow-x-hidden"
      style={{ background: "#050810" }}
      onMouseMove={handleMouseMove}
    >
      {/* ── Ambient background glows ────────────────────────────────────────── */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 15% 10%, rgba(99,102,241,0.07) 0%, transparent 100%)," +
            "radial-gradient(ellipse 50% 40% at 85% 85%, rgba(6,182,212,0.07) 0%, transparent 100%)",
        }}
      />

      {/* ── Dot grid ────────────────────────────────────────────────────────── */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* ── Top bar ─────────────────────────────────────────────────────────── */}
      <header
        className="relative z-10 w-full px-6 py-4 flex items-center justify-between"
        style={{
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          background: "rgba(5,8,16,0.6)",
          backdropFilter: "blur(12px)",
        }}
      >
        <div className="flex items-center gap-3">
          <div className="flex gap-1">
            {["#6366f1", "#06b6d4", "#10b981"].map((c, i) => (
              <span
                key={i}
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: c, boxShadow: `0 0 6px ${c}` }}
              />
            ))}
          </div>
          <span className="text-xs font-mono uppercase tracking-widest text-slate-500">
            Bangladesh · Interactive District Map
          </span>
        </div>
        <span
          className="hidden sm:block text-xs font-mono px-3 py-1 rounded-full"
          style={{
            background: "rgba(99,102,241,0.12)",
            border: "1px solid rgba(99,102,241,0.25)",
            color: "#818cf8",
          }}
        >
          64 Districts · 8 Divisions
        </span>
      </header>

      {/* ── Main layout ─────────────────────────────────────────────────────── */}
      <div className="relative z-10 flex flex-col lg:flex-row gap-6 px-4 md:px-8 py-6 items-start max-w-screen-2xl mx-auto">
        {/* ── LEFT SIDEBAR ──────────────────────────────────────────────────── */}
        <aside className="lg:w-64 xl:w-72 shrink-0 space-y-4 lg:sticky lg:top-6">
          {/* Title card */}
          <div
            className="relative rounded-3xl p-5 overflow-hidden"
            style={{
              background: "rgba(10,14,28,0.9)",
              border: "1px solid rgba(255,255,255,0.07)",
              boxShadow: "0 0 40px rgba(99,102,241,0.08)",
            }}
          >
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at top left, rgba(99,102,241,0.12) 0%, transparent 70%)",
              }}
            />
            {/* Accent top line */}
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{
                background:
                  "linear-gradient(90deg, transparent, #6366f1, #22d3ee, transparent)",
              }}
            />
            <p className="relative text-xs font-mono uppercase tracking-[0.2em] text-slate-500 mb-3">
              South Asia
            </p>
            <h1 className="relative leading-tight">
              <span
                className="block text-4xl font-black tracking-tight"
                style={{
                  background:
                    "linear-gradient(135deg,#fff 30%,rgba(255,255,255,0.5))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Bangladesh
              </span>
              <span
                className="block text-lg font-bold mt-0.5"
                style={{
                  background: "linear-gradient(135deg,#818cf8,#22d3ee)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                বাংলাদেশ
              </span>
            </h1>
            <p className="relative text-xs text-slate-500 mt-3 leading-relaxed">
              Click any district on the map to explore detailed information.
            </p>
          </div>

          {/* Stat tiles */}
          <div className="grid grid-cols-2 gap-3">
            <StatTile value="64" label="Districts" />
            <StatTile value="8" label="Divisions" />
            <StatTile value="495" label="Upazilas" />
            <StatTile value="170M+" label="Population" />
          </div>

          {/* Division legend */}
          <div
            className="rounded-3xl p-5"
            style={{
              background: "rgba(10,14,28,0.9)",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500 mb-4">
              Divisions
            </p>
            <ul className="space-y-2.5">
              {Object.entries(DIVISION_PALETTE).map(([name, pal]) => (
                <li key={name} className="flex items-center gap-3 group">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0 transition-transform duration-200 group-hover:scale-125"
                    style={{
                      backgroundColor: pal.base,
                      boxShadow: `0 0 8px ${pal.glow}`,
                    }}
                  />
                  <span className="text-sm text-slate-300 group-hover:text-white transition-colors duration-200">
                    {name}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Hint */}
          <p className="text-center text-[11px] font-mono text-slate-600 pb-2">
            Hover to preview · Click to inspect
          </p>
        </aside>

        {/* ── MAP AREA ──────────────────────────────────────────────────────── */}
        <main className="flex-1 flex items-center justify-center min-h-[60vh]">
          <div className="relative w-full">
            {/* Glow ring behind map */}
            <div
              className="pointer-events-none absolute inset-0 rounded-full mx-auto"
              style={{
                background:
                  "radial-gradient(ellipse 55% 55% at 50% 50%, rgba(99,102,241,0.06) 0%, transparent 70%)",
              }}
            />

            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 1530.748 2138"
              className="relative w-full"
              preserveAspectRatio="xMidYMid meet"
              style={{
                maxHeight: "88vh",
                maxWidth: "100%",
                filter: "drop-shadow(0 0 40px rgba(99,102,241,0.08))",
              }}
              {...props}
            >
              <g id="layer1">
                {mapPaths.map((pathItem) => {
                  const isHov = hovered?.id === pathItem.id;
                  const pal = DIVISION_PALETTE[pathItem.division] ?? fallback;

                  return (
                    <path
                      key={pathItem.id}
                      id={pathItem.id}
                      d={pathItem.d}
                      onClick={() => handleMapClick(pathItem.id)}
                      onMouseEnter={() => handleMouseEnter(pathItem)}
                      onMouseLeave={handleMouseLeave}
                      style={{
                        fill: isHov ? pal.bright : `${pal.base}BB`,
                        stroke: isHov ? pal.bright : `${pal.base}55`,
                        strokeWidth: isHov ? 2.5 : 1.2,
                        filter: isHov
                          ? `drop-shadow(0 0 10px ${pal.glow}) drop-shadow(0 0 20px ${pal.glow})`
                          : "none",
                        transition:
                          "fill 0.18s ease, stroke 0.18s ease, filter 0.18s ease",
                        cursor: "pointer",
                      }}
                    />
                  );
                })}
              </g>
            </svg>
          </div>
        </main>
      </div>

      {/* ── Floating tooltip ────────────────────────────────────────────────── */}
      {hovered &&
        (() => {
          const pal = DIVISION_PALETTE[hovered.division] ?? fallback;
          const name = districtsData[hovered.id]?.name ?? hovered.id;
          return (
            <div
              className="pointer-events-none fixed z-50"
              style={{
                left: cursorPos.x,
                top: cursorPos.y - 68,
                transform: "translateX(-50%)",
              }}
            >
              {/* Card */}
              <div
                className="relative px-4 py-2.5 rounded-xl text-sm whitespace-nowrap"
                style={{
                  background: "rgba(5,8,16,0.96)",
                  border: `1px solid ${pal.base}55`,
                  boxShadow: `0 0 20px ${pal.glow}, 0 8px 24px rgba(0,0,0,0.6)`,
                  backdropFilter: "blur(16px)",
                }}
              >
                {/* Accent bar */}
                <div
                  className="absolute top-0 left-4 right-4 h-px rounded-full"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${pal.bright}, transparent)`,
                  }}
                />
                <p className="font-bold text-white">{name}</p>
                <p
                  className="text-xs mt-0.5 font-mono"
                  style={{ color: pal.bright }}
                >
                  {hovered.division} Division
                </p>
                {/* Arrow */}
                <div
                  className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45"
                  style={{
                    background: "rgba(5,8,16,0.96)",
                    borderRight: `1px solid ${pal.base}55`,
                    borderBottom: `1px solid ${pal.base}55`,
                  }}
                />
              </div>
            </div>
          );
        })()}

      {/* ── District modal ──────────────────────────────────────────────────── */}
      {selectedDistrict && (
        <DistrictModal
          data={selectedDistrict}
          onClose={() => setSelectedDistrict(null)}
        />
      )}
    </div>
  );
};

export default BangladeshMap;
