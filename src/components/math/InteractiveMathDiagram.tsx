import { useState } from 'react';
import { MathDiagramType } from '../../types/lms';

interface InteractiveMathDiagramProps {
  type: MathDiagramType;
}

export function InteractiveMathDiagram({ type }: InteractiveMathDiagramProps) {
  if (type === 'flowchart') return <FlowchartDiagram />;
  if (type === 'stack_queue') return <StackQueueDiagram />;
  if (type === 'network') return <NetworkDiagram />;
  if (type === 'database') return <DatabaseDiagram />;
  if (type === 'cipher') return <CipherDiagram />;
  return <LogicGateDiagram />;
}

function FlowchartDiagram() {
  const [score, setScore] = useState<number>(82);
  const isPass = score >= 75;

  return (
    <div className="border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/50 p-4 sm:p-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
            Simulasi Alur Flowchart Percabangan (IF-ELSE)
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
            Geser nilai ujian untuk menelusuri jalur kondisi yang dieksekusi oleh algoritma.
          </p>
        </div>
        <div
          className={`text-xs font-mono tabular-nums font-semibold ${
            isPass ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'
          }`}
        >
          Nilai = {score} → {isPass ? 'Lulus' : 'Remedial'}
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-3 overflow-x-auto">
        <svg viewBox="0 0 600 185" className="w-full min-w-[460px] h-auto" role="img" aria-label="Diagram alir percabangan kelulusan">
          <defs>
            <marker id="arrBlue" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <path d="M0,0 L7,3.5 L0,7 Z" fill="#2563EB" />
            </marker>
          </defs>

          {/* Input */}
          <rect x="20" y="65" width="110" height="50" rx="25" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
          <text x="75" y="87" textAnchor="middle" fontSize="11" fill="#475569">Input Nilai</text>
          <text x="75" y="104" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1D4ED8" fontFamily="IBM Plex Mono">
            {score}
          </text>

          <line x1="130" y1="90" x2="188" y2="90" stroke="#2563EB" strokeWidth="2" markerEnd="url(#arrBlue)" />

          {/* Decision Diamond */}
          <polygon points="260,38 335,90 260,142 185,90" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
          <text x="260" y="86" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0F172A" fontFamily="IBM Plex Mono">
            nilai &gt;= 75?
          </text>
          <text x="260" y="104" textAnchor="middle" fontSize="10" fill={isPass ? '#059669' : '#DC2626'} fontFamily="IBM Plex Mono">
            ({isPass ? 'TRUE' : 'FALSE'})
          </text>

          {/* True Branch */}
          <path d="M 335 90 L 395 45 L 435 45" fill="none" stroke={isPass ? '#059669' : '#94A3B8'} strokeWidth={isPass ? '2.5' : '1.5'} />
          <text x="372" y="55" fontSize="10" fontWeight="700" fill={isPass ? '#10B981' : '#94A3B8'}>Ya</text>
          <rect
            x="438"
            y="22"
            width="138"
            height="46"
            rx="8"
            fill={isPass ? '#ECFDF5' : '#F8FAFC'}
            stroke={isPass ? '#059669' : '#CBD5E1'}
            strokeWidth={isPass ? '2' : '1'}
          />
          <text x="507" y="49" textAnchor="middle" fontSize="12" fontWeight="700" fill={isPass ? '#065F46' : '#64748B'}>
            Output: "Lulus"
          </text>

          {/* False Branch */}
          <path d="M 335 90 L 395 135 L 435 135" fill="none" stroke={!isPass ? '#DC2626' : '#94A3B8'} strokeWidth={!isPass ? '2.5' : '1.5'} />
          <text x="366" y="136" fontSize="10" fontWeight="700" fill={!isPass ? '#EF4444' : '#94A3B8'}>Tidak</text>
          <rect
            x="438"
            y="112"
            width="138"
            height="46"
            rx="8"
            fill={!isPass ? '#FEF2F2' : '#F8FAFC'}
            stroke={!isPass ? '#DC2626' : '#CBD5E1'}
            strokeWidth={!isPass ? '2' : '1'}
          />
          <text x="507" y="139" textAnchor="middle" fontSize="12" fontWeight="700" fill={!isPass ? '#991B1B' : '#64748B'}>
            Output: "Remedial"
          </text>
        </svg>
      </div>

      <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-3">
        <label htmlFor="flow-slider" className="text-xs font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap">
          Nilai Uji: <span className="font-mono font-semibold text-blue-700 dark:text-blue-400 tabular-nums">{score}</span>
        </label>
        <input
          id="flow-slider"
          type="range"
          min={40}
          max={100}
          step={1}
          value={score}
          onChange={(e) => setScore(Number(e.target.value))}
          className="w-full accent-blue-600"
        />
      </div>
    </div>
  );
}

function StackQueueDiagram() {
  const [mode, setMode] = useState<'stack' | 'queue'>('stack');
  const [items, setItems] = useState<string[]>(['D1', 'D2', 'D3']);
  const [counter, setCounter] = useState<number>(4);

  const handleAdd = () => {
    if (items.length >= 6) return;
    setItems((prev) => [...prev, `D${counter}`]);
    setCounter((c) => c + 1);
  };

  const handleRemove = () => {
    if (items.length === 0) return;
    if (mode === 'stack') {
      setItems((prev) => prev.slice(0, -1));
    } else {
      setItems((prev) => prev.slice(1));
    }
  };

  return (
    <div className="border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/50 p-4 sm:p-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
            Simulator Interaktif Stack (LIFO) vs Queue (FIFO)
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
            Coba tambah dan keluarkan elemen untuk melihat perbedaan urutan keluarnya.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg self-start">
          <button
            type="button"
            onClick={() => setMode('stack')}
            className={`px-3 py-1 text-xs font-medium rounded-md ${
              mode === 'stack' ? 'bg-blue-700 text-white' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Stack (LIFO)
          </button>
          <button
            type="button"
            onClick={() => setMode('queue')}
            className={`px-3 py-1 text-xs font-medium rounded-md ${
              mode === 'queue' ? 'bg-emerald-600 text-white' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Queue (FIFO)
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-4">
        <div className="flex flex-wrap items-center gap-2 min-h-[56px]">
          {items.length === 0 ? (
            <span className="text-xs text-slate-400">Kosong — klik tombol tambah data.</span>
          ) : (
            items.map((item, idx) => {
              const isNextOut = mode === 'stack' ? idx === items.length - 1 : idx === 0;
              return (
                <div
                  key={`${item}-${idx}`}
                  className={`px-4 py-2.5 rounded-lg border font-mono text-sm font-bold ${
                    isNextOut
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-800 dark:text-emerald-300'
                      : 'bg-blue-50 dark:bg-blue-950/60 border-blue-200 dark:border-blue-800 text-blue-900 dark:text-blue-200'
                  }`}
                >
                  {item}
                  {isNextOut && (
                    <span className="ml-1.5 text-[10px] font-sans font-semibold">
                      ({mode === 'stack' ? 'Top' : 'Front'})
                    </span>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleAdd}
            disabled={items.length >= 6}
            className="px-3.5 py-1.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:bg-slate-300 dark:disabled:bg-slate-700 rounded-lg"
          >
            {mode === 'stack' ? 'Push Data' : 'Enqueue Data'}
          </button>
          <button
            type="button"
            onClick={handleRemove}
            disabled={items.length === 0}
            className="px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 rounded-lg"
          >
            {mode === 'stack' ? 'Pop (Ambil Terakhir)' : 'Dequeue (Ambil Pertama)'}
          </button>
        </div>
        <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
          Jumlah Elemen: {items.length}/6
        </span>
      </div>
    </div>
  );
}

function NetworkDiagram() {
  const [selectedHost, setSelectedHost] = useState<'PC-1' | 'PC-2' | 'Server'>('PC-1');

  return (
    <div className="border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/50 p-4 sm:p-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
            Visualisasi Topologi Star & Perutean Paket LAN
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
            Pilih perangkat aktif untuk melihat jalur komunikasi menuju Switch pusat dan Router.
          </p>
        </div>
        <div className="inline-flex items-center gap-1 p-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg self-start">
          {(['PC-1', 'PC-2', 'Server'] as const).map((host) => (
            <button
              key={host}
              type="button"
              onClick={() => setSelectedHost(host)}
              className={`px-3 py-1 text-xs font-medium rounded-md ${
                selectedHost === host ? 'bg-blue-700 text-white' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {host}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-3">
        <svg viewBox="0 0 560 190" className="w-full h-auto" role="img" aria-label="Topologi Star jaringan komputer">
          <line
            x1="90"
            y1="50"
            x2="280"
            y2="95"
            stroke={selectedHost === 'PC-1' ? '#3B82F6' : '#94A3B8'}
            strokeWidth={selectedHost === 'PC-1' ? '3' : '1.5'}
          />
          <line
            x1="90"
            y1="145"
            x2="280"
            y2="95"
            stroke={selectedHost === 'PC-2' ? '#3B82F6' : '#94A3B8'}
            strokeWidth={selectedHost === 'PC-2' ? '3' : '1.5'}
          />
          <line
            x1="280"
            y1="95"
            x2="455"
            y2="50"
            stroke={selectedHost === 'Server' ? '#10B981' : '#94A3B8'}
            strokeWidth={selectedHost === 'Server' ? '3' : '1.5'}
          />
          <line x1="280" y1="95" x2="455" y2="145" stroke="#10B981" strokeWidth="2" strokeDasharray="4 3" />

          <rect x="30" y="28" width="110" height="44" rx="8" fill={selectedHost === 'PC-1' ? '#EFF6FF' : '#F8FAFC'} stroke="#2563EB" strokeWidth="1.5" />
          <text x="85" y="48" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">PC-1</text>
          <text x="85" y="63" textAnchor="middle" fontSize="9.5" fill="#475569" fontFamily="IBM Plex Mono">192.168.1.11</text>

          <rect x="30" y="122" width="110" height="44" rx="8" fill={selectedHost === 'PC-2' ? '#EFF6FF' : '#F8FAFC'} stroke="#2563EB" strokeWidth="1.5" />
          <text x="85" y="142" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">PC-2</text>
          <text x="85" y="157" textAnchor="middle" fontSize="9.5" fill="#475569" fontFamily="IBM Plex Mono">192.168.1.12</text>

          <rect x="230" y="70" width="100" height="50" rx="10" fill="#1E293B" />
          <text x="280" y="93" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">Switch Pusat</text>
          <text x="280" y="109" textAnchor="middle" fontSize="9.5" fill="#93C5FD" fontFamily="IBM Plex Mono">Layer 2</text>

          <rect x="420" y="28" width="115" height="44" rx="8" fill={selectedHost === 'Server' ? '#ECFDF5' : '#F8FAFC'} stroke="#059669" strokeWidth="1.5" />
          <text x="477" y="48" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">Server Sekolah</text>
          <text x="477" y="63" textAnchor="middle" fontSize="9.5" fill="#065F46" fontFamily="IBM Plex Mono">192.168.1.2</text>

          <rect x="420" y="122" width="115" height="44" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="477" y="142" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">Router Internet</text>
          <text x="477" y="157" textAnchor="middle" fontSize="9.5" fill="#065F46" fontFamily="IBM Plex Mono">192.168.1.1</text>
        </svg>
      </div>
    </div>
  );
}

function DatabaseDiagram() {
  const [minScore, setMinScore] = useState<number>(80);
  const rows = [
    { nis: '1101', nama: 'Nadia Putri', kelas: 'XI TKJ 1', nilai: 94 },
    { nis: '1102', nama: 'Bagas Pratama', kelas: 'XI TKJ 1', nilai: 82 },
    { nis: '1103', nama: 'Siti Rahmawati', kelas: 'XI TKJ 1', nilai: 78 },
    { nis: '1104', nama: 'Dimas Saputra', kelas: 'XI RPL 2', nilai: 88 },
  ];
  const filtered = rows.filter((r) => r.nilai >= minScore);

  return (
    <div className="border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/50 p-4 sm:p-5 space-y-3">
      <div>
        <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
          Simulasi Query SQL Penyaringan Data (WHERE)
        </h4>
        <div className="mt-2 p-2.5 rounded-lg bg-slate-900 dark:bg-slate-950 text-emerald-300 font-mono text-xs overflow-x-auto">
          SELECT nis, nama, nilai FROM siswa WHERE nilai &gt;= {minScore};
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
            <tr>
              <th className="py-2 px-3">NIS (PK)</th>
              <th className="py-2 px-3">Nama</th>
              <th className="py-2 px-3">Kelas</th>
              <th className="py-2 px-3 text-right">Nilai</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {filtered.map((r) => (
              <tr key={r.nis}>
                <td className="py-2 px-3 font-mono text-slate-700 dark:text-slate-300">{r.nis}</td>
                <td className="py-2 px-3 font-semibold text-slate-900 dark:text-slate-100">{r.nama}</td>
                <td className="py-2 px-3 text-slate-600 dark:text-slate-400">{r.kelas}</td>
                <td className="py-2 px-3 text-right font-mono font-bold text-blue-700 dark:text-blue-400">{r.nilai}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div>
        <label htmlFor="sql-slider" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
          Syarat Nilai Minimum WHERE:{' '}
          <span className="font-mono font-semibold text-blue-700 dark:text-blue-400 tabular-nums">{minScore}</span> ({filtered.length} baris ditemukan)
        </label>
        <input
          id="sql-slider"
          type="range"
          min={70}
          max={95}
          step={5}
          value={minScore}
          onChange={(e) => setMinScore(Number(e.target.value))}
          className="w-full accent-blue-600"
        />
      </div>
    </div>
  );
}

function CipherDiagram() {
  const [plain, setPlain] = useState<string>('INFORMATIKA');
  const [shift, setShift] = useState<number>(3);

  const encrypt = (text: string, k: number) =>
    text
      .toUpperCase()
      .replace(/[^A-Z ]/g, '')
      .split('')
      .map((ch) => {
        if (ch === ' ') return ' ';
        const code = ((ch.charCodeAt(0) - 65 + k) % 26) + 65;
        return String.fromCharCode(code);
      })
      .join('');

  const cipherText = encrypt(plain, shift);

  return (
    <div className="border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/50 p-4 sm:p-5 space-y-4">
      <div>
        <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
          Simulator Enkripsi Caesar Cipher
        </h4>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
          Masukkan kata asli dan geser kunci K untuk melihat perubahan ciphertext secara langsung.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Teks Asli (Plaintext)</label>
          <input
            type="text"
            value={plain}
            onChange={(e) => setPlain(e.target.value)}
            maxLength={18}
            className="w-full px-3 py-2 text-sm font-mono uppercase bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Hasil Sandi (Ciphertext)</label>
          <div className="w-full px-3 py-2 text-sm font-mono font-bold bg-slate-900 dark:bg-slate-950 text-emerald-300 rounded-lg min-h-[38px]">
            {cipherText || '—'}
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="cipher-shift" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
          Kunci Pergeseran (K): <span className="font-mono font-semibold text-blue-700 dark:text-blue-400 tabular-nums">{shift}</span>
        </label>
        <input
          id="cipher-shift"
          type="range"
          min={1}
          max={13}
          step={1}
          value={shift}
          onChange={(e) => setShift(Number(e.target.value))}
          className="w-full accent-blue-600"
        />
      </div>
    </div>
  );
}

function LogicGateDiagram() {
  const [a, setA] = useState<boolean>(true);
  const [b, setB] = useState<boolean>(false);

  return (
    <div className="border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/50 p-4 sm:p-5 space-y-3">
      <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
        Simulator Gerbang Logika Biner (AND, OR, XOR)
      </h4>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setA((v) => !v)}
          className={`px-3.5 py-2 text-xs font-mono font-bold rounded-lg border ${
            a
              ? 'bg-blue-700 text-white border-blue-700'
              : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700'
          }`}
        >
          Input A = {a ? '1 (TRUE)' : '0 (FALSE)'}
        </button>
        <button
          type="button"
          onClick={() => setB((v) => !v)}
          className={`px-3.5 py-2 text-xs font-mono font-bold rounded-lg border ${
            b
              ? 'bg-blue-700 text-white border-blue-700'
              : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700'
          }`}
        >
          Input B = {b ? '1 (TRUE)' : '0 (FALSE)'}
        </button>
      </div>
      <div className="grid grid-cols-3 gap-2.5 text-center font-mono text-xs">
        <div className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg">
          <div className="text-slate-500 dark:text-slate-400">A AND B</div>
          <div className="text-base font-bold text-blue-700 dark:text-blue-400 mt-1">{a && b ? '1' : '0'}</div>
        </div>
        <div className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg">
          <div className="text-slate-500 dark:text-slate-400">A OR B</div>
          <div className="text-base font-bold text-emerald-700 dark:text-emerald-400 mt-1">{a || b ? '1' : '0'}</div>
        </div>
        <div className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg">
          <div className="text-slate-500 dark:text-slate-400">A XOR B</div>
          <div className="text-base font-bold text-slate-900 dark:text-slate-100 mt-1">{a !== b ? '1' : '0'}</div>
        </div>
      </div>
    </div>
  );
}
