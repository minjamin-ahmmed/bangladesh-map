"use client";

/* ─── Per-division neon accent palette ────────────────────────────────────── */
const DIVISION_PALETTE = {
  Dhaka: { from: "#6366f1", to: "#818cf8", glow: "rgba(99,102,241,0.35)" },
  Chattogram: { from: "#06b6d4", to: "#22d3ee", glow: "rgba(6,182,212,0.35)" },
  Rajshahi: { from: "#f43f5e", to: "#fb7185", glow: "rgba(244,63,94,0.35)" },
  Khulna: { from: "#10b981", to: "#34d399", glow: "rgba(16,185,129,0.35)" },
  Barishal: { from: "#f59e0b", to: "#fbbf24", glow: "rgba(245,158,11,0.35)" },
  Sylhet: { from: "#84cc16", to: "#a3e635", glow: "rgba(132,204,22,0.35)" },
  Rangpur: { from: "#3b82f6", to: "#60a5fa", glow: "rgba(59,130,246,0.35)" },
  Mymensingh: { from: "#a855f7", to: "#c084fc", glow: "rgba(168,85,247,0.35)" },
};

const fallbackPal = {
  from: "#6366f1",
  to: "#818cf8",
  glow: "rgba(99,102,241,0.35)",
};

/* ─── Bento stat card ─────────────────────────────────────────────────────── */
const StatCard = ({ icon, label, value, accent }) => (
  <div
    className="relative flex flex-col gap-1.5 rounded-2xl p-4 overflow-hidden group
               transition-transform duration-200 hover:scale-[1.02]"
    style={{
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.07)",
    }}
  >
    {/* Subtle hover glow */}
    <div
      className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100
                 transition-opacity duration-300 rounded-2xl"
      style={{
        background: `radial-gradient(ellipse at top left, ${accent.glow}, transparent 70%)`,
      }}
    />
    <span className="relative text-xl">{icon}</span>
    <span
      className="relative text-[10px] font-mono uppercase tracking-[0.18em]"
      style={{ color: `${accent.from}CC` }}
    >
      {label}
    </span>
    <span className="relative text-sm font-semibold text-white leading-snug">
      {value}
    </span>
  </div>
);

/* ─── Section wrapper ─────────────────────────────────────────────────────── */
const Section = ({ icon, title, accent, children }) => (
  <div
    className="rounded-2xl p-4"
    style={{
      background: "rgba(255,255,255,0.025)",
      border: "1px solid rgba(255,255,255,0.07)",
    }}
  >
    <div className="flex items-center gap-2 mb-3">
      <span className="text-base">{icon}</span>
      <h3 className="text-sm font-bold text-white">{title}</h3>
    </div>
    {children}
  </div>
);

/* ─── Dot bullet list ─────────────────────────────────────────────────────── */
const BulletList = ({ items, accent }) => (
  <ul className="space-y-2">
    {items.map((item, i) => (
      <li key={i} className="flex items-start gap-2.5 text-xs text-slate-400">
        <span
          className="mt-1.25 w-1.5 h-1.5 rounded-full shrink-0"
          style={{
            backgroundColor: accent.from,
            boxShadow: `0 0 6px ${accent.glow}`,
          }}
        />
        <span className="leading-relaxed">{item}</span>
      </li>
    ))}
  </ul>
);

/* ─── Main modal component ────────────────────────────────────────────────── */
const DistrictModal = ({ data, onClose }) => {
  if (!data) return null;

  const pal = DIVISION_PALETTE[data.division] ?? fallbackPal;

  return (
    /* ── Backdrop ── */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{
        background: "rgba(3,5,14,0.82)",
        backdropFilter: "blur(22px)",
        WebkitBackdropFilter: "blur(22px)",
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* ── Modal shell ── */}
      <div
        className="relative w-full max-w-2xl rounded-3xl overflow-hidden
                   animate-in zoom-in-95 fade-in duration-300"
        style={{
          background: "rgba(8,12,26,0.97)",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: `0 0 0 1px ${pal.from}22,
                      0 0 50px ${pal.glow},
                      0 32px 64px rgba(0,0,0,0.65)`,
        }}
      >
        {/* ── Glowing top edge ── */}
        <div
          className="absolute top-0 left-0 right-0 h-px z-10"
          style={{
            background: `linear-gradient(90deg, transparent 5%, ${pal.from} 35%, ${pal.to} 65%, transparent 95%)`,
          }}
        />

        {/* ── Ambient header glow ── */}
        <div
          className="pointer-events-none absolute top-0 left-0 right-0 h-48"
          style={{
            background: `radial-gradient(ellipse 80% 100% at 30% 0%, ${pal.glow} 0%, transparent 70%)`,
            opacity: 0.45,
          }}
        />

        {/* ══ HEADER ══════════════════════════════════════════════════════════ */}
        <div className="relative px-6 pt-7 pb-5 flex items-start justify-between gap-4">
          <div>
            {/* Division badge */}
            <div className="flex items-center gap-2 mb-2.5">
              <span
                className="inline-flex items-center gap-1.5 text-[11px] font-mono
                           uppercase tracking-[0.18em] px-3 py-1 rounded-full"
                style={{
                  background: `${pal.from}18`,
                  border: `1px solid ${pal.from}35`,
                  color: pal.to,
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full animate-pulse"
                  style={{
                    backgroundColor: pal.from,
                    boxShadow: `0 0 6px ${pal.from}`,
                  }}
                />
                {data.division} Division
              </span>
            </div>

            {/* District name */}
            <h2
              className="text-4xl font-black tracking-tight leading-none"
              style={{
                background: `linear-gradient(135deg, #fff 40%, rgba(255,255,255,0.55))`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {data.name}
            </h2>
            <p className="text-xs font-mono text-slate-600 mt-1.5 tracking-widest uppercase">
              Bangladesh · District
            </p>
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            aria-label="Close"
            className="shrink-0 w-9 h-9 rounded-xl flex items-center justify-center
                       text-slate-500 hover:text-white transition-all duration-200
                       hover:scale-110 active:scale-95 mt-0.5"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.09)",
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M13 1L1 13M1 1l12 12"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* ══ SCROLLABLE BODY ═════════════════════════════════════════════════ */}
        <div
          className="relative px-6 pb-6 max-h-[62vh] overflow-y-auto space-y-3"
          style={{
            scrollbarWidth: "thin",
            scrollbarColor: `${pal.from}30 transparent`,
          }}
        >
          {/* ── Quote card ── */}
          <div
            className="relative rounded-2xl px-6 py-5 text-center overflow-hidden"
            style={{
              background: `linear-gradient(135deg, ${pal.from}14, ${pal.to}08)`,
              border: `1px solid ${pal.from}25`,
            }}
          >
            {/* Decorative quote mark */}
            <span
              className="absolute top-1 left-4 text-6xl font-serif leading-none select-none"
              style={{ color: pal.from, opacity: 0.18 }}
            >
              "
            </span>
            <p className="relative text-sm text-slate-300 italic leading-relaxed">
              {data.info}
            </p>
          </div>

          {/* ── Bento stats grid ── */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
            <StatCard
              icon="🗺️"
              label="বিভাগ"
              value={data.division}
              accent={pal}
            />
            <StatCard
              icon="📅"
              label="স্থাপিত"
              value={data.established}
              accent={pal}
            />
            <StatCard icon="📐" label="আয়তন" value={data.area} accent={pal} />
            <StatCard
              icon="⭐"
              label="বিখ্যাত"
              value={data.famous_for}
              accent={pal}
            />
          </div>

          {/* ── Upazilas ── */}
          <Section icon="📍" title={`উপজেলা`} accent={pal}>
            <div className="flex items-center gap-2 mb-3">
              <span
                className="text-xs font-mono px-2.5 py-0.5 rounded-full"
                style={{
                  background: `${pal.from}18`,
                  border: `1px solid ${pal.from}30`,
                  color: pal.to,
                }}
              >
                {data.upazilas.count}টি
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {data.upazilas.list.slice(0, 12).map((u, i) => (
                <span
                  key={i}
                  className="text-xs px-2.5 py-1 rounded-lg text-slate-300
                             transition-colors duration-150 hover:text-white cursor-default"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  {u}
                </span>
              ))}
              {data.upazilas.list.length > 12 && (
                <span
                  className="text-xs px-2.5 py-1 rounded-lg font-mono"
                  style={{
                    background: `${pal.from}15`,
                    border: `1px solid ${pal.from}25`,
                    color: pal.to,
                  }}
                >
                  +{data.upazilas.list.length - 12} more
                </span>
              )}
            </div>
          </Section>

          {/* ── Tourist spots + Notable people ── */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            <Section icon="🏞️" title="দর্শনীয় স্থান" accent={pal}>
              <BulletList items={data.tourist_spots} accent={pal} />
            </Section>
            <Section icon="🌟" title="বিখ্যাত ব্যক্তিত্ব" accent={pal}>
              <BulletList items={data.notable_people} accent={pal} />
            </Section>
          </div>
        </div>

        {/* ══ FOOTER ══════════════════════════════════════════════════════════ */}
        <div
          className="relative px-6 py-4 flex items-center justify-between gap-4"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.06)",
            background: "rgba(255,255,255,0.02)",
          }}
        >
          <span className="text-[11px] font-mono text-slate-700 tracking-widest uppercase">
            BD · District Info
          </span>

          <button
            onClick={onClose}
            className="relative px-6 py-2 rounded-xl text-sm font-bold text-white
                       transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]
                       overflow-hidden"
            style={{
              background: `linear-gradient(135deg, ${pal.from}, ${pal.to})`,
              boxShadow: `0 4px 20px ${pal.glow}`,
            }}
          >
            {/* Shine overlay */}
            <span
              className="pointer-events-none absolute inset-0 rounded-xl"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.18) 0%, transparent 60%)",
              }}
            />
            <span className="relative">Close</span>
          </button>
        </div>

        {/* ── Glowing bottom edge ── */}
        <div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{
            background: `linear-gradient(90deg, transparent 10%, ${pal.from}40, transparent 90%)`,
          }}
        />
      </div>
    </div>
  );
};

export default DistrictModal;
