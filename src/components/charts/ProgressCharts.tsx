import { useState } from 'react';

export interface ScorePoint {
  label: string;
  score: number;
  sublabel?: string;
}

export function ScoreTrendChart({
  data,
  title = 'Grafik Perkembangan Nilai',
}: {
  data: ScorePoint[];
  title?: string;
}) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  if (data.length === 0) {
    return (
      <div className="h-56 flex items-center justify-center border border-dashed border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-500 dark:text-slate-400">
        Belum ada data nilai untuk ditampilkan pada grafik.
      </div>
    );
  }

  const width = 560;
  const height = 210;
  const padL = 38;
  const padR = 24;
  const padT = 20;
  const padB = 34;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const stepX = data.length > 1 ? plotW / (data.length - 1) : plotW / 2;

  const coords = data.map((d, i) => {
    const x = data.length > 1 ? padL + i * stepX : padL + plotW / 2;
    const y = padT + plotH - (Math.min(100, Math.max(0, d.score)) / 100) * plotH;
    return { x, y, ...d };
  });

  const linePath = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x} ${c.y}`).join(' ');
  const areaPath =
    coords.length > 1
      ? `${linePath} L ${coords[coords.length - 1].x} ${padT + plotH} L ${coords[0].x} ${padT + plotH} Z`
      : '';

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">{title}</h4>
        {hoveredIdx !== null && coords[hoveredIdx] ? (
          <span className="text-xs font-mono tabular-nums text-blue-700 dark:text-blue-400 font-medium">
            {coords[hoveredIdx].label}: {coords[hoveredIdx].score}/100
          </span>
        ) : (
          <span className="text-xs text-slate-500 dark:text-slate-400">Skala 0 – 100</span>
        )}
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" role="img" aria-label={title}>
        <defs>
          <linearGradient id="scoreAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {/* Horizontal gridlines */}
        {[0, 25, 50, 75, 100].map((tick) => {
          const y = padT + plotH - (tick / 100) * plotH;
          return (
            <g key={tick}>
              <line
                x1={padL}
                y1={y}
                x2={width - padR}
                y2={y}
                className="stroke-slate-200 dark:stroke-slate-700"
                strokeWidth="1"
                strokeDasharray={tick === 0 ? undefined : '3 3'}
              />
              <text
                x={padL - 8}
                y={y + 4}
                textAnchor="end"
                fontSize="10"
                className="fill-slate-500 dark:fill-slate-400"
                fontFamily="IBM Plex Mono"
              >
                {tick}
              </text>
            </g>
          );
        })}

        {areaPath && <path d={areaPath} fill="url(#scoreAreaGrad)" />}
        {coords.length > 1 && (
          <path d={linePath} fill="none" stroke="#3B82F6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        )}

        {coords.map((pt, idx) => (
          <g
            key={pt.label + idx}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            className="cursor-pointer"
          >
            <circle
              cx={pt.x}
              cy={pt.y}
              r={hoveredIdx === idx ? 6 : 4.5}
              fill={hoveredIdx === idx ? '#10B981' : '#3B82F6'}
              className="stroke-white dark:stroke-slate-900"
              strokeWidth="2"
            />
            <text
              x={pt.x}
              y={pt.y - 10}
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              className="fill-slate-900 dark:fill-slate-100"
              fontFamily="IBM Plex Mono"
            >
              {pt.score}
            </text>
            <text
              x={pt.x}
              y={height - 10}
              textAnchor="middle"
              fontSize="10"
              className="fill-slate-600 dark:fill-slate-400"
              fontFamily="DM Sans"
            >
              {pt.label.length > 12 ? `${pt.label.slice(0, 11)}…` : pt.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function HorizontalBarComparison({
  items,
}: {
  items: { label: string; value: number; detail?: string }[];
}) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div key={item.label} className="space-y-1">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-slate-800 dark:text-slate-200 truncate pr-2">{item.label}</span>
            <span className="font-mono tabular-nums text-slate-700 dark:text-slate-300 font-semibold shrink-0">
              {item.value}%{item.detail ? ` · ${item.detail}` : ''}
            </span>
          </div>
          <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-600 to-emerald-500 rounded-full transition-all duration-200"
              style={{ width: `${Math.min(100, Math.max(0, item.value))}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
