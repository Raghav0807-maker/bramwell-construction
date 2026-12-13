import React from 'react';

export function HeroBlueprintIllustration() {
  return (
    <div className="relative h-full min-h-[320px] w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-900 text-slate-100 flex flex-col justify-between">
      <svg
        viewBox="0 0 640 440"
        className="w-full h-full flex-1 object-cover"
        role="img"
        aria-label="Architectural elevation drawing of a four-story commercial mass-timber and steel building"
      >
        <defs>
          <pattern id="blueprint-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke="rgba(148, 163, 184, 0.12)"
              strokeWidth="1"
            />
          </pattern>
          <linearGradient id="sky-wash" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
          <linearGradient id="glass-facade" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0369a1" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.18" />
          </linearGradient>
        </defs>

        <rect width="640" height="440" fill="url(#sky-wash)" />
        <rect width="640" height="440" fill="url(#blueprint-grid)" />

        {/* Architectural elevation dimension lines */}
        <line x1="56" y1="64" x2="56" y2="368" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
        <line x1="48" y1="64" x2="64" y2="64" stroke="#38bdf8" strokeWidth="1" opacity="0.7" />
        <line x1="48" y1="368" x2="64" y2="368" stroke="#38bdf8" strokeWidth="1" opacity="0.7" />
        <text x="24" y="220" fill="#7dd3fc" fontSize="11" fontFamily="JetBrains Mono, monospace" transform="rotate(-90 24 220)">
          +54.0 FT RIDGE
        </text>

        {/* Ground datum */}
        <line x1="36" y1="368" x2="604" y2="368" stroke="#64748b" strokeWidth="2" />
        <line x1="36" y1="376" x2="604" y2="376" stroke="#334155" strokeWidth="1" />

        {/* Tower Crane silhouette (structural context) */}
        <line x1="536" y1="42" x2="536" y2="368" stroke="#475569" strokeWidth="3" />
        <line x1="546" y1="42" x2="546" y2="368" stroke="#475569" strokeWidth="2" />
        <path d="M536 72 L546 92 M546 92 L536 112 M536 112 L546 132 M546 132 L536 152 M536 152 L546 172" stroke="#64748b" strokeWidth="1.2" />
        <line x1="340" y1="54" x2="594" y2="54" stroke="#94a3b8" strokeWidth="2.5" />
        <line x1="541" y1="28" x2="340" y2="54" stroke="#64748b" strokeWidth="1" />
        <line x1="541" y1="28" x2="594" y2="54" stroke="#64748b" strokeWidth="1" />
        <rect x="572" y="54" width="20" height="14" fill="#334155" stroke="#94a3b8" strokeWidth="1" />
        <line x1="406" y1="54" x2="406" y2="112" stroke="#38bdf8" strokeWidth="1.2" strokeDasharray="3 2" />
        <rect x="394" y="112" width="24" height="10" fill="#0284c7" />

        {/* Main Building Structure — 4-Story Mass Timber & Steel Annex */}
        <rect x="92" y="136" width="388" height="232" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.5" />

        {/* Upper cantilevered penthouse / roof mechanical screen */}
        <rect x="132" y="88" width="286" height="48" fill="#1e293b" stroke="#cbd5e1" strokeWidth="1.5" />
        <rect x="148" y="98" width="254" height="28" fill="url(#glass-facade)" stroke="#38bdf8" strokeWidth="1" />

        {/* Structural horizontal floor slabs */}
        <rect x="86" y="134" width="400" height="7" fill="#cbd5e1" />
        <rect x="86" y="192" width="400" height="6" fill="#94a3b8" />
        <rect x="86" y="250" width="400" height="6" fill="#94a3b8" />
        <rect x="86" y="308" width="400" height="6" fill="#94a3b8" />

        {/* Curtain wall bays across 3 upper levels */}
        {[141, 198, 256].map((yPos, floorIdx) => (
          <g key={floorIdx}>
            {[106, 176, 246, 316, 386].map((xPos, bayIdx) => (
              <g key={bayIdx}>
                <rect
                  x={xPos}
                  y={yPos}
                  width="56"
                  height="48"
                  fill="url(#glass-facade)"
                  stroke="#38bdf8"
                  strokeOpacity="0.5"
                  strokeWidth="1"
                />
                {/* Timber diagonal / mullion detail */}
                <line
                  x1={xPos + 28}
                  y1={yPos}
                  x2={xPos + 28}
                  y2={yPos + 48}
                  stroke="#7dd3fc"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                />
              </g>
            ))}
          </g>
        ))}

        {/* Ground floor structural steel columns & braced frame */}
        {[104, 174, 244, 314, 384, 454].map((xPos, idx) => (
          <rect key={idx} x={xPos} y="314" width="10" height="54" fill="#cbd5e1" />
        ))}
        {/* Seismic X-brace in center bay */}
        <line x1="254" y1="316" x2="314" y2="366" stroke="#f59e0b" strokeWidth="2.5" />
        <line x1="314" y1="316" x2="254" y2="366" stroke="#f59e0b" strokeWidth="2.5" />

        {/* Ground lobby glazing */}
        <rect x="114" y="320" width="60" height="48" fill="url(#glass-facade)" stroke="#38bdf8" strokeOpacity="0.55" />
        <rect x="184" y="320" width="60" height="48" fill="url(#glass-facade)" stroke="#38bdf8" strokeOpacity="0.55" />
        <rect x="324" y="320" width="60" height="48" fill="url(#glass-facade)" stroke="#38bdf8" strokeOpacity="0.55" />
        <rect x="394" y="320" width="60" height="48" fill="url(#glass-facade)" stroke="#38bdf8" strokeOpacity="0.55" />

        {/* Foundation footings beneath grade */}
        <rect x="86" y="368" width="400" height="14" fill="#334155" stroke="#64748b" strokeWidth="1" />
        {[98, 168, 238, 308, 378, 448].map((xPos, idx) => (
          <rect key={idx} x={xPos} y="382" width="22" height="18" fill="#1e293b" stroke="#64748b" strokeWidth="1" />
        ))}

        {/* Callout label */}
        <line x1="284" y1="340" x2="352" y2="404" stroke="#f59e0b" strokeWidth="1" />
        <text x="360" y="408" fill="#fbbf24" fontSize="11" fontFamily="JetBrains Mono, monospace">
          SEISMIC BRACED FRAME BAY 03
        </text>
      </svg>

      <div className="border-t border-slate-800 bg-slate-950/90 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-300">
        <div className="flex items-center gap-2 font-medium text-white">
          <span>Willamette Timber Annex</span>
          <span className="text-slate-500" aria-hidden="true">·</span>
          <span className="text-slate-400">Elevation Sheet A-204</span>
        </div>
        <div className="font-mono text-[11px] text-sky-300 tabular-nums">
          48,500 SQ FT · COMPLETED Q3 2025
        </div>
      </div>
    </div>
  );
}

export function ProjectElevationGraphic({
  variant,
  title,
}: {
  variant: 'commercial' | 'residential' | 'structural';
  title: string;
}) {
  return (
    <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-900">
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full"
        role="img"
        aria-label={`Architectural elevation illustration for ${title}`}
      >
        <defs>
          <pattern id={`grid-${variant}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(148,163,184,0.12)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="400" height="300" fill="#0f172a" />
        <rect width="400" height="300" fill={`url(#grid-${variant})`} />

        {variant === 'commercial' && (
          <g>
            <line x1="24" y1="252" x2="376" y2="252" stroke="#64748b" strokeWidth="2" />
            <rect x="64" y="88" width="272" height="164" fill="#1e293b" stroke="#cbd5e1" strokeWidth="1.5" />
            <rect x="92" y="56" width="160" height="32" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.2" />
            {[102, 142, 182, 222].map((y, idx) => (
              <g key={idx}>
                <line x1="60" y1={y} x2="340" y2={y} stroke="#94a3b8" strokeWidth="3" />
                {[78, 130, 182, 234, 286].map((x, bIdx) => (
                  <rect
                    key={bIdx}
                    x={x}
                    y={y + 6}
                    width="38"
                    height="28"
                    fill="#0369a1"
                    fillOpacity="0.32"
                    stroke="#38bdf8"
                    strokeOpacity="0.55"
                  />
                ))}
              </g>
            ))}
            <text x="30" y="34" fill="#7dd3fc" fontSize="10" fontFamily="JetBrains Mono, monospace">
              MASS TIMBER + STEEL CORE
            </text>
          </g>
        )}

        {variant === 'residential' && (
          <g>
            {/* Hillside terrain line */}
            <path d="M 20 264 L 150 222 L 290 198 L 380 184 L 380 280 L 20 280 Z" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
            {/* Cantilevered hillside residence */}
            <rect x="116" y="114" width="212" height="58" fill="#0f172a" stroke="#e2e8f0" strokeWidth="1.5" />
            <rect x="190" y="172" width="120" height="44" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.5" />
            {/* Deep concrete piers */}
            <rect x="132" y="172" width="10" height="58" fill="#cbd5e1" />
            <rect x="204" y="216" width="10" height="30" fill="#cbd5e1" />
            <rect x="292" y="198" width="10" height="32" fill="#cbd5e1" />
            {/* Panoramic glazing */}
            <rect x="128" y="124" width="124" height="38" fill="#0284c7" fillOpacity="0.35" stroke="#38bdf8" strokeWidth="1" />
            <rect x="262" y="124" width="54" height="38" fill="#0284c7" fillOpacity="0.25" stroke="#38bdf8" strokeWidth="1" />
            {/* Roof overhang */}
            <line x1="98" y1="112" x2="344" y2="112" stroke="#f59e0b" strokeWidth="3" />
            <text x="30" y="34" fill="#7dd3fc" fontSize="10" fontFamily="JetBrains Mono, monospace">
              BASALT SLOPE CANTILEVER
            </text>
          </g>
        )}

        {variant === 'structural' && (
          <g>
            <line x1="24" y1="252" x2="376" y2="252" stroke="#64748b" strokeWidth="2" />
            {/* Historic masonry warehouse frame */}
            <rect x="56" y="84" width="288" height="168" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.5" />
            {/* Sawtooth clerestory roofline */}
            <path d="M 56 84 L 112 52 L 112 84 L 168 52 L 168 84 L 224 52 L 224 84 L 280 52 L 280 84 L 344 84" fill="none" stroke="#cbd5e1" strokeWidth="1.5" />
            {/* Highlighted seismic steel chevron frames */}
            {[84, 174, 264].map((x, idx) => (
              <g key={idx}>
                <rect x={x} y="102" width="60" height="150" fill="#0f172a" stroke="#475569" strokeWidth="1" />
                <line x1={x} y1="252" x2={x + 30} y2="102" stroke="#f59e0b" strokeWidth="2.5" />
                <line x1={x + 30} y1="102" x2={x + 60} y2="252" stroke="#f59e0b" strokeWidth="2.5" />
                <line x1={x} y1="176" x2={x + 60} y2="176" stroke="#38bdf8" strokeWidth="1.5" />
              </g>
            ))}
            <text x="30" y="34" fill="#fbbf24" fontSize="10" fontFamily="JetBrains Mono, monospace">
              ASCE 41 CHEVRON BRACING
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
