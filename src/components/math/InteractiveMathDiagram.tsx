import { useState } from 'react';
import { MathDiagramType } from '../../types/lms';

interface InteractiveMathDiagramProps {
  type: MathDiagramType;
}

export function InteractiveMathDiagram({ type }: InteractiveMathDiagramProps) {
  if (type === 'composition') return <CompositionDiagram />;
  if (type === 'inverse') return <InverseDiagram />;
  if (type === 'arc') return <ArcDiagram />;
  if (type === 'tangent') return <TangentDiagram />;
  if (type === 'angles') return <AnglesDiagram />;
  return <CustomLinearDiagram />;
}

function CompositionDiagram() {
  const [xVal, setXVal] = useState<number>(4);
  const gVal = xVal - 5;
  const fgVal = 2 * gVal + 3;

  return (
    <div className="border border-slate-200 rounded-xl bg-slate-50 p-4 sm:p-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="font-display text-sm font-semibold text-slate-900">
            Simulasi Mesin Fungsi Komposisi (f o g)(x)
          </h4>
          <p className="text-xs text-slate-600 mt-0.5">
            Geser nilai masukan x untuk melihat proses pemetaan bertahap dari g(x) ke f(g(x)).
          </p>
        </div>
        <div className="text-xs font-mono tabular-nums text-blue-700 font-semibold">
          (f o g)({xVal}) = {fgVal}
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg p-3 overflow-x-auto">
        <svg viewBox="0 0 640 170" className="w-full min-w-[480px] h-auto" role="img" aria-label="Diagram alir fungsi komposisi">
          <defs>
            <marker id="arrowBlue" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#2563EB" />
            </marker>
            <marker id="arrowEmerald" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#059669" />
            </marker>
          </defs>

          {/* Input Node */}
          <rect x="20" y="45" width="105" height="72" rx="10" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.5" />
          <text x="72" y="70" textAnchor="middle" fontSize="11" fill="#475569" fontFamily="DM Sans">Masukan x</text>
          <text x="72" y="98" textAnchor="middle" fontSize="22" fontWeight="700" fill="#1D4ED8" fontFamily="IBM Plex Mono">
            {xVal}
          </text>

          {/* Arrow 1 */}
          <line x1="125" y1="81" x2="188" y2="81" stroke="#2563EB" strokeWidth="2" markerEnd="url(#arrowBlue)" />

          {/* Function g */}
          <rect x="195" y="38" width="135" height="86" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <text x="262" y="60" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily="DM Sans">Tahap 1: g(x)</text>
          <text x="262" y="80" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily="IBM Plex Mono">
            g(x) = x - 5
          </text>
          <text x="262" y="106" textAnchor="middle" fontSize="14" fontWeight="700" fill="#2563EB" fontFamily="IBM Plex Mono">
            g({xVal}) = {gVal}
          </text>

          {/* Arrow 2 */}
          <line x1="330" y1="81" x2="393" y2="81" stroke="#059669" strokeWidth="2" markerEnd="url(#arrowEmerald)" />

          {/* Function f */}
          <rect x="400" y="38" width="135" height="86" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <text x="467" y="60" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily="DM Sans">Tahap 2: f(u)</text>
          <text x="467" y="80" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily="IBM Plex Mono">
            f(u) = 2u + 3
          </text>
          <text x="467" y="106" textAnchor="middle" fontSize="14" fontWeight="700" fill="#059669" fontFamily="IBM Plex Mono">
            f({gVal}) = {fgVal}
          </text>

          {/* Arrow 3 */}
          <line x1="535" y1="81" x2="558" y2="81" stroke="#059669" strokeWidth="2" markerEnd="url(#arrowEmerald)" />

          {/* Output */}
          <rect x="563" y="45" width="65" height="72" rx="10" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="1.5" />
          <text x="595" y="70" textAnchor="middle" fontSize="11" fill="#065F46" fontFamily="DM Sans">Hasil</text>
          <text x="595" y="98" textAnchor="middle" fontSize="20" fontWeight="700" fill="#059669" fontFamily="IBM Plex Mono">
            {fgVal}
          </text>

          <text x="320" y="152" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily="IBM Plex Mono">
            Rumus Langsung: (f o g)(x) = 2(x - 5) + 3 = 2x - 7  →  2({xVal}) - 7 = {fgVal}
          </text>
        </svg>
      </div>

      <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-3">
        <label htmlFor="comp-slider" className="text-xs font-medium text-slate-700 whitespace-nowrap">
          Nilai Masukan (x): <span className="font-mono font-semibold text-blue-700 tabular-nums">{xVal}</span>
        </label>
        <input
          id="comp-slider"
          type="range"
          min={-4}
          max={10}
          step={1}
          value={xVal}
          onChange={(e) => setXVal(Number(e.target.value))}
          className="w-full accent-blue-600"
        />
      </div>
    </div>
  );
}

function InverseDiagram() {
  const [aVal, setAVal] = useState<number>(3);
  const bVal = 2 * aVal - 4; // f(x) = 2x - 4

  // Map math coords [-6, 8] to SVG [30, 290]
  const mapX = (x: number) => 150 + x * 18;
  const mapY = (y: number) => 150 - y * 18;

  return (
    <div className="border border-slate-200 rounded-xl bg-slate-50 p-4 sm:p-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
        <div>
          <h4 className="font-display text-sm font-semibold text-slate-900">
            Visualisasi Pencerminan Grafik Fungsi Invers
          </h4>
          <p className="text-xs text-slate-600 mt-0.5">
            Perhatikan titik ({aVal}, {bVal}) pada f(x) dicerminkan terhadap garis y = x menjadi ({bVal}, {aVal}) pada f⁻¹(x).
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-7 bg-white border border-slate-200 rounded-lg p-3 flex justify-center">
          <svg viewBox="0 0 320 300" className="w-full max-w-[320px] h-auto" role="img" aria-label="Grafik fungsi invers simetris terhadap garis y=x">
            {/* Grid */}
            {[-6, -4, -2, 0, 2, 4, 6].map((g) => (
              <g key={g}>
                <line x1={mapX(g)} y1={20} x2={mapX(g)} y2={280} stroke="#F1F5F9" strokeWidth="1" />
                <line x1={20} y1={mapY(g)} x2={300} y2={mapY(g)} stroke="#F1F5F9" strokeWidth="1" />
              </g>
            ))}
            {/* Axes */}
            <line x1="20" y1={mapY(0)} x2="300" y2={mapY(0)} stroke="#94A3B8" strokeWidth="1.5" />
            <line x1={mapX(0)} y1="20" x2={mapX(0)} y2="280" stroke="#94A3B8" strokeWidth="1.5" />

            {/* Mirror line y = x */}
            <line
              x1={mapX(-6)}
              y1={mapY(-6)}
              x2={mapX(7)}
              y2={mapY(7)}
              stroke="#64748B"
              strokeWidth="1.5"
              strokeDasharray="5 4"
            />
            <text x={mapX(5.3)} y={mapY(6.2)} fontSize="10" fill="#475569" fontFamily="IBM Plex Mono">y = x</text>

            {/* f(x) = 2x - 4 */}
            <line
              x1={mapX(-1)}
              y1={mapY(-6)}
              x2={mapX(5.5)}
              y2={mapY(7)}
              stroke="#2563EB"
              strokeWidth="2.5"
            />
            <text x={mapX(4.3)} y={mapY(6.7)} fontSize="10" fontWeight="600" fill="#1D4ED8" fontFamily="IBM Plex Mono">f(x)</text>

            {/* f^-1(x) = (x+4)/2 */}
            <line
              x1={mapX(-6)}
              y1={mapY(-1)}
              x2={mapX(7)}
              y2={mapY(5.5)}
              stroke="#059669"
              strokeWidth="2.5"
            />
            <text x={mapX(5.3)} y={mapY(3.8)} fontSize="10" fontWeight="600" fill="#059669" fontFamily="IBM Plex Mono">f⁻¹(x)</text>

            {/* Connecting reflection dashed segment */}
            <line
              x1={mapX(aVal)}
              y1={mapY(bVal)}
              x2={mapX(bVal)}
              y2={mapY(aVal)}
              stroke="#94A3B8"
              strokeWidth="1"
              strokeDasharray="3 3"
            />

            {/* Point on f */}
            <circle cx={mapX(aVal)} cy={mapY(bVal)} r="5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.5" />
            {/* Point on f^-1 */}
            <circle cx={mapX(bVal)} cy={mapY(aVal)} r="5" fill="#059669" stroke="#FFFFFF" strokeWidth="1.5" />
          </svg>
        </div>

        <div className="md:col-span-5 space-y-3">
          <div className="bg-white border border-slate-200 rounded-lg p-3.5 space-y-2">
            <div className="text-xs text-slate-500">Titik pada f(x) = 2x - 4</div>
            <div className="font-mono text-sm font-semibold text-blue-700 tabular-nums">
              f({aVal}) = {bVal}  →  ({aVal}, {bVal})
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-3.5 space-y-2">
            <div className="text-xs text-slate-500">Titik pada f⁻¹(x) = (x + 4) / 2</div>
            <div className="font-mono text-sm font-semibold text-emerald-700 tabular-nums">
              f⁻¹({bVal}) = {aVal}  →  ({bVal}, {aVal})
            </div>
          </div>
          <div className="pt-1">
            <label htmlFor="inv-slider" className="block text-xs font-medium text-slate-700 mb-1.5">
              Geser Titik Uji a: <span className="font-mono font-semibold text-blue-700 tabular-nums">{aVal}</span>
            </label>
            <input
              id="inv-slider"
              type="range"
              min={0}
              max={5}
              step={1}
              value={aVal}
              onChange={(e) => setAVal(Number(e.target.value))}
              className="w-full accent-blue-600"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function ArcDiagram() {
  const [angle, setAngle] = useState<number>(90);
  const [radius, setRadius] = useState<number>(14);

  const circumference = 2 * Math.PI * radius;
  const arcLength = (angle / 360) * circumference;
  const sectorArea = (angle / 360) * Math.PI * radius * radius;

  const cx = 130;
  const cy = 120;
  const svgR = 80;
  const rad = (angle * Math.PI) / 180;
  const x2 = cx + svgR * Math.cos(-rad);
  const y2 = cy + svgR * Math.sin(-rad);
  const largeArc = angle > 180 ? 1 : 0;

  return (
    <div className="border border-slate-200 rounded-xl bg-slate-50 p-4 sm:p-5">
      <div className="mb-4">
        <h4 className="font-display text-sm font-semibold text-slate-900">
          Eksplorasi Panjang Busur & Luas Juring Lingkaran
        </h4>
        <p className="text-xs text-slate-600 mt-0.5">
          Ubah besar sudut pusat (α) dan jari-jari (r) untuk melihat perubahan panjang busur secara langsung.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-6 bg-white border border-slate-200 rounded-lg p-3 flex justify-center">
          <svg viewBox="0 0 260 240" className="w-full max-w-[260px] h-auto" role="img" aria-label="Diagram interaktif busur dan juring lingkaran">
            <circle cx={cx} cy={cy} r={svgR} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
            {/* Sector fill */}
            <path
              d={`M ${cx} ${cy} L ${cx + svgR} ${cy} A ${svgR} ${svgR} 0 ${largeArc} 0 ${x2} ${y2} Z`}
              fill="#DBEAFE"
              fillOpacity="0.7"
              stroke="#2563EB"
              strokeWidth="1.5"
            />
            {/* Highlighted Arc */}
            <path
              d={`M ${cx + svgR} ${cy} A ${svgR} ${svgR} 0 ${largeArc} 0 ${x2} ${y2}`}
              fill="none"
              stroke="#059669"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <circle cx={cx} cy={cy} r="3.5" fill="#1E293B" />
            <text x={cx - 12} y={cy + 4} fontSize="11" fontWeight="600" fill="#1E293B" fontFamily="DM Sans">O</text>
            <text x={cx + 38} y={cy + 14} fontSize="10" fill="#1D4ED8" fontFamily="IBM Plex Mono">r = {radius} cm</text>
            <text x={cx + 18} y={cy - 12} fontSize="11" fontWeight="600" fill="#1E293B" fontFamily="IBM Plex Mono">{angle}°</text>
          </svg>
        </div>

        <div className="md:col-span-6 space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="bg-white border border-slate-200 rounded-lg p-3">
              <div className="text-xs text-slate-500">Panjang Busur (s)</div>
              <div className="font-mono text-base font-bold text-emerald-700 tabular-nums mt-0.5">
                {arcLength.toFixed(1)} cm
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-3">
              <div className="text-xs text-slate-500">Luas Juring (L)</div>
              <div className="font-mono text-base font-bold text-blue-700 tabular-nums mt-0.5">
                {sectorArea.toFixed(1)} cm²
              </div>
            </div>
          </div>

          <div className="space-y-2.5 pt-1">
            <div>
              <label htmlFor="arc-angle" className="block text-xs font-medium text-slate-700 mb-1">
                Sudut Pusat (α): <span className="font-mono font-semibold text-blue-700 tabular-nums">{angle}°</span>
              </label>
              <input
                id="arc-angle"
                type="range"
                min={30}
                max={300}
                step={15}
                value={angle}
                onChange={(e) => setAngle(Number(e.target.value))}
                className="w-full accent-blue-600"
              />
            </div>
            <div>
              <label htmlFor="arc-radius" className="block text-xs font-medium text-slate-700 mb-1">
                Jari-jari (r): <span className="font-mono font-semibold text-blue-700 tabular-nums">{radius} cm</span>
              </label>
              <input
                id="arc-radius"
                type="range"
                min={7}
                max={28}
                step={7}
                value={radius}
                onChange={(e) => setRadius(Number(e.target.value))}
                className="w-full accent-emerald-600"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TangentDiagram() {
  const [distance, setDistance] = useState<number>(17);
  const [mode, setMode] = useState<'outer' | 'inner'>('outer');
  const R = 10;
  const r = 4;

  const length =
    mode === 'outer'
      ? Math.sqrt(Math.max(0, distance * distance - (R - r) * (R - r)))
      : Math.sqrt(Math.max(0, distance * distance - (R + r) * (R + r)));

  return (
    <div className="border border-slate-200 rounded-xl bg-slate-50 p-4 sm:p-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="font-display text-sm font-semibold text-slate-900">
            Diagram Garis Singgung Persekutuan Dua Lingkaran
          </h4>
          <p className="text-xs text-slate-600 mt-0.5">
            Pilih jenis garis singgung dan geser jarak pusat (d) untuk menghitung panjang sabuk katrol.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg self-start">
          <button
            type="button"
            onClick={() => setMode('outer')}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              mode === 'outer' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Persekutuan Luar
          </button>
          <button
            type="button"
            onClick={() => setMode('inner')}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              mode === 'inner' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Persekutuan Dalam
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-7 bg-white border border-slate-200 rounded-lg p-3">
          <svg viewBox="0 0 360 180" className="w-full h-auto" role="img" aria-label="Diagram garis singgung dua lingkaran">
            {/* Center line */}
            <line x1="90" y1="95" x2={90 + distance * 10} y2="95" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />

            {/* Circle 1 (R = 10 -> 50px) */}
            <circle cx="90" cy="95" r="50" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
            <circle cx="90" cy="95" r="3" fill="#1D4ED8" />
            <text x="82" y="112" fontSize="11" fontWeight="600" fill="#1E293B">P</text>

            {/* Circle 2 (r = 4 -> 22px) */}
            <circle cx={90 + distance * 10} cy="95" r="22" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
            <circle cx={90 + distance * 10} cy="95" r="3" fill="#059669" />
            <text x={87 + distance * 10} y="112" fontSize="11" fontWeight="600" fill="#1E293B">Q</text>

            {/* Tangent Line illustration */}
            {mode === 'outer' ? (
              <>
                <line x1="90" y1="45" x2={90 + distance * 10} y2="73" stroke="#0F172A" strokeWidth="2.5" />
                <line x1="90" y1="95" x2="90" y2="45" stroke="#2563EB" strokeWidth="1.5" />
                <line x1={90 + distance * 10} y1="95" x2={90 + distance * 10} y2="73" stroke="#059669" strokeWidth="1.5" />
                <text x="155" y="48" fontSize="11" fontWeight="600" fill="#0F172A" fontFamily="IBM Plex Mono">
                  GSPL ≈ {length.toFixed(1)} cm
                </text>
              </>
            ) : (
              <>
                <line x1="115" y1="52" x2={76 + distance * 10} y2="112" stroke="#0F172A" strokeWidth="2.5" />
                <text x="145" y="42" fontSize="11" fontWeight="600" fill="#0F172A" fontFamily="IBM Plex Mono">
                  GSPD ≈ {length.toFixed(1)} cm
                </text>
              </>
            )}

            <text x={90 + (distance * 10) / 2} y="160" textAnchor="middle" fontSize="10" fill="#475569" fontFamily="IBM Plex Mono">
              R = 10 cm · r = 4 cm · Jarak Pusat d = {distance} cm
            </text>
          </svg>
        </div>

        <div className="md:col-span-5 space-y-3">
          <div className="bg-white border border-slate-200 rounded-lg p-3.5">
            <div className="text-xs text-slate-500">
              {mode === 'outer' ? 'Panjang Garis Singgung Luar' : 'Panjang Garis Singgung Dalam'}
            </div>
            <div className="font-mono text-lg font-bold text-blue-700 tabular-nums mt-0.5">
              {length.toFixed(2)} cm
            </div>
            <div className="text-xs text-slate-600 mt-1 font-mono">
              {mode === 'outer'
                ? `√(${distance}² - (${R} - ${r})²) = √(${distance * distance} - 36)`
                : `√(${distance}² - (${R} + ${r})²) = √(${distance * distance} - 196)`}
            </div>
          </div>

          <div>
            <label htmlFor="tangent-dist" className="block text-xs font-medium text-slate-700 mb-1">
              Jarak Pusat (d): <span className="font-mono font-semibold text-blue-700 tabular-nums">{distance} cm</span>
            </label>
            <input
              id="tangent-dist"
              type="range"
              min={15}
              max={22}
              step={1}
              value={distance}
              onChange={(e) => setDistance(Number(e.target.value))}
              className="w-full accent-blue-600"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function AnglesDiagram() {
  const [centralAngle, setCentralAngle] = useState<number>(110);
  const [cOffset, setCOffset] = useState<number>(95);
  const inscribedAngle = centralAngle / 2;

  const cx = 130;
  const cy = 120;
  const r = 82;

  const halfRad = ((centralAngle / 2) * Math.PI) / 180;
  // A and B symmetric around bottom (+90 deg)
  const aX = cx + r * Math.cos(Math.PI / 2 + halfRad);
  const aY = cy + r * Math.sin(Math.PI / 2 + halfRad);
  const bX = cx + r * Math.cos(Math.PI / 2 - halfRad);
  const bY = cy + r * Math.sin(Math.PI / 2 - halfRad);

  // C moves along top arc (-cOffset degrees)
  const cRad = (-cOffset * Math.PI) / 180;
  const cX = cx + r * Math.cos(cRad);
  const cY = cy + r * Math.sin(cRad);

  return (
    <div className="border border-slate-200 rounded-xl bg-slate-50 p-4 sm:p-5">
      <div className="mb-4">
        <h4 className="font-display text-sm font-semibold text-slate-900">
          Pembuktian Sudut Pusat & Sudut Keliling
        </h4>
        <p className="text-xs text-slate-600 mt-0.5">
          Geser posisi titik keliling C; besar sudut keliling ∠ACB tetap tepat setengah dari sudut pusat ∠AOB.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-6 bg-white border border-slate-200 rounded-lg p-3 flex justify-center">
          <svg viewBox="0 0 260 240" className="w-full max-w-[260px] h-auto" role="img" aria-label="Diagram sudut pusat dan sudut keliling">
            <circle cx={cx} cy={cy} r={r} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
            {/* Central lines OA, OB */}
            <line x1={cx} y1={cy} x2={aX} y2={aY} stroke="#2563EB" strokeWidth="2" />
            <line x1={cx} y1={cy} x2={bX} y2={bY} stroke="#2563EB" strokeWidth="2" />

            {/* Inscribed lines CA, CB */}
            <line x1={cX} y1={cY} x2={aX} y2={aY} stroke="#059669" strokeWidth="2" />
            <line x1={cX} y1={cY} x2={bX} y2={bY} stroke="#059669" strokeWidth="2" />

            {/* Vertices */}
            <circle cx={cx} cy={cy} r="4" fill="#1D4ED8" />
            <circle cx={aX} cy={aY} r="4" fill="#0F172A" />
            <circle cx={bX} cy={bY} r="4" fill="#0F172A" />
            <circle cx={cX} cy={cY} r="5" fill="#059669" stroke="#FFFFFF" strokeWidth="1.5" />

            <text x={cx + 8} y={cy - 4} fontSize="11" fontWeight="700" fill="#1D4ED8">O</text>
            <text x={aX - 14} y={aY + 12} fontSize="11" fontWeight="700" fill="#0F172A">A</text>
            <text x={bX + 6} y={bY + 12} fontSize="11" fontWeight="700" fill="#0F172A">B</text>
            <text x={cX - 4} y={cY - 10} fontSize="11" fontWeight="700" fill="#059669">C</text>
          </svg>
        </div>

        <div className="md:col-span-6 space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="bg-white border border-slate-200 rounded-lg p-3">
              <div className="text-xs text-slate-500">Sudut Pusat ∠AOB</div>
              <div className="font-mono text-lg font-bold text-blue-700 tabular-nums mt-0.5">
                {centralAngle}°
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-3">
              <div className="text-xs text-slate-500">Sudut Keliling ∠ACB</div>
              <div className="font-mono text-lg font-bold text-emerald-700 tabular-nums mt-0.5">
                {inscribedAngle}°
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="central-slider" className="block text-xs font-medium text-slate-700 mb-1">
              Besar Sudut Pusat ∠AOB: <span className="font-mono font-semibold text-blue-700 tabular-nums">{centralAngle}°</span>
            </label>
            <input
              id="central-slider"
              type="range"
              min={60}
              max={160}
              step={10}
              value={centralAngle}
              onChange={(e) => setCentralAngle(Number(e.target.value))}
              className="w-full accent-blue-600"
            />
          </div>

          <div>
            <label htmlFor="pos-c-slider" className="block text-xs font-medium text-slate-700 mb-1">
              Posisi Titik Keliling C: <span className="font-mono font-semibold text-emerald-700 tabular-nums">{cOffset}°</span>
            </label>
            <input
              id="pos-c-slider"
              type="range"
              min={45}
              max={135}
              step={5}
              value={cOffset}
              onChange={(e) => setCOffset(Number(e.target.value))}
              className="w-full accent-emerald-600"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function CustomLinearDiagram() {
  const [m, setM] = useState<number>(2);
  const [c, setC] = useState<number>(1);
  const mapX = (x: number) => 120 + x * 18;
  const mapY = (y: number) => 110 - y * 15;

  return (
    <div className="border border-slate-200 rounded-xl bg-slate-50 p-4 sm:p-5">
      <div className="mb-3">
        <h4 className="font-display text-sm font-semibold text-slate-900">
          Grafik Fungsi Interaktif f(x) = {m}x {c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`}
        </h4>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-7 bg-white border border-slate-200 rounded-lg p-3 flex justify-center">
          <svg viewBox="0 0 240 220" className="w-full max-w-[240px] h-auto">
            <line x1="15" y1={mapY(0)} x2="225" y2={mapY(0)} stroke="#94A3B8" strokeWidth="1.5" />
            <line x1={mapX(0)} y1="15" x2={mapX(0)} y2="205" stroke="#94A3B8" strokeWidth="1.5" />
            <line
              x1={mapX(-5)}
              y1={mapY(m * -5 + c)}
              x2={mapX(5)}
              y2={mapY(m * 5 + c)}
              stroke="#2563EB"
              strokeWidth="2.5"
            />
          </svg>
        </div>
        <div className="md:col-span-5 space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Gradien m: {m}</label>
            <input type="range" min={-3} max={3} step={1} value={m} onChange={(e) => setM(Number(e.target.value))} className="w-full accent-blue-600" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Konstanta c: {c}</label>
            <input type="range" min={-4} max={4} step={1} value={c} onChange={(e) => setC(Number(e.target.value))} className="w-full accent-emerald-600" />
          </div>
        </div>
      </div>
    </div>
  );
}
