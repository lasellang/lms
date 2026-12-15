import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  HelpCircle,
  Plus,
  Search,
  X,
} from 'lucide-react';
import { InteractiveMathDiagram } from '../components/math/InteractiveMathDiagram';
import { useLMS } from '../context/LMSContext';
import { MathDiagramType } from '../types/lms';

interface MaterialsViewProps {
  initialMaterialId?: string | null;
  onClearInitialMaterial?: () => void;
  openCreateModalExternal?: boolean;
  onCloseCreateModalExternal?: () => void;
}

export function MaterialsView({
  initialMaterialId,
  onClearInitialMaterial,
  openCreateModalExternal = false,
  onCloseCreateModalExternal,
}: MaterialsViewProps) {
  const { state, currentUser, createMaterial, toggleMaterialCompleted, showToast } = useLMS();
  const isTeacher = currentUser?.role === 'guru';

  const [selectedMaterialId, setSelectedMaterialId] = useState<string | null>(initialMaterialId ?? null);
  const [filterClassId, setFilterClassId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Practice quiz inside material
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({});
  const [checkedQuestions, setCheckedQuestions] = useState<Record<string, boolean>>({});

  // Create Material Modal
  const [createOpen, setCreateOpen] = useState(false);
  const isCreateVisible = createOpen || openCreateModalExternal;
  const [matClassId, setMatClassId] = useState(state.classes[0]?.id ?? '');
  const [matTitle, setMatTitle] = useState('');
  const [matMinutes, setMatMinutes] = useState(30);
  const [matObjectives, setMatObjectives] = useState(
    'Memahami konsep dasar materi\nMampu menyelesaikan soal penerapan SMK'
  );
  const [matSummary, setMatSummary] = useState('');
  const [matFormula, setMatFormula] = useState('');
  const [matDiagram, setMatDiagram] = useState<MathDiagramType>('custom');
  const [exQuestion, setExQuestion] = useState('');
  const [exSteps, setExSteps] = useState('');
  const [exAnswer, setExAnswer] = useState('');
  const [pqPrompt, setPqPrompt] = useState('');
  const [pqOptA, setPqOptA] = useState('');
  const [pqOptB, setPqOptB] = useState('');
  const [pqOptC, setPqOptC] = useState('');
  const [pqOptD, setPqOptD] = useState('');
  const [pqCorrect, setPqCorrect] = useState(0);
  const [pqExplanation, setPqExplanation] = useState('');

  useEffect(() => {
    if (initialMaterialId) {
      setSelectedMaterialId(initialMaterialId);
      onClearInitialMaterial?.();
    }
  }, [initialMaterialId, onClearInitialMaterial]);

  const accessibleClasses = isTeacher
    ? state.classes
    : state.classes.filter((c) => currentUser && c.studentIds.includes(currentUser.id));

  const accessibleClassIds = accessibleClasses.map((c) => c.id);

  const visibleMaterials = state.materials.filter((m) => {
    if (!accessibleClassIds.includes(m.classId)) return false;
    if (filterClassId !== 'all' && m.classId !== filterClassId) return false;
    if (searchQuery.trim() && !m.title.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    return true;
  });

  const activeMaterial = state.materials.find((m) => m.id === selectedMaterialId) ?? null;

  const closeCreateModal = () => {
    setCreateOpen(false);
    onCloseCreateModalExternal?.();
  };

  const handleCreateMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!matTitle.trim() || !matSummary.trim() || !matClassId) {
      showToast('error', 'Data Belum Lengkap', 'Harap isi judul, kelas, dan ringkasan materi.');
      return;
    }

    const created = createMaterial({
      classId: matClassId,
      title: matTitle,
      estimatedMinutes: matMinutes,
      objectives: matObjectives.split('\n'),
      summary: matSummary,
      formulaHighlight: matFormula || 'y = f(x)',
      diagramType: matDiagram,
      exampleQuestion: exQuestion || `Contoh penerapan ${matTitle}`,
      exampleSteps: exSteps ? exSteps.split('\n') : ['Identifikasi variabel diketahui.', 'Substitusikan ke rumus utama.'],
      exampleAnswer: exAnswer || 'Sesuai perhitungan',
      practicePrompt: pqPrompt || `Manakah pernyataan yang benar tentang ${matTitle}?`,
      practiceOptions: [pqOptA || 'Pilihan A', pqOptB || 'Pilihan B', pqOptC || 'Pilihan C', pqOptD || 'Pilihan D'],
      practiceCorrectIndex: pqCorrect,
      practiceExplanation: pqExplanation || 'Periksa kembali langkah definisi pada ringkasan materi.',
    });

    setMatTitle('');
    setMatSummary('');
    setMatFormula('');
    closeCreateModal();
    setSelectedMaterialId(created.id);
  };

  // Detail Interactive Math Reader View
  if (activeMaterial) {
    const parentClass = state.classes.find((c) => c.id === activeMaterial.classId);
    const isCompleted = currentUser ? activeMaterial.completedByStudentIds.includes(currentUser.id) : false;

    return (
      <div className="space-y-6 max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setSelectedMaterialId(null);
              setSelectedOptions({});
              setCheckedQuestions({});
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Daftar Materi
          </button>

          {!isTeacher && (
            <button
              type="button"
              onClick={() => toggleMaterialCompleted(activeMaterial.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${
                isCompleted
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-900/60'
                  : 'bg-emerald-600 text-white hover:bg-emerald-700'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isCompleted ? 'Sudah Selesai (Klik untuk Batal)' : 'Tandai Selesai'}
            </button>
          )}
        </div>

        {/* Title & Objectives */}
        <article className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {parentClass?.name ?? 'Informatika XI'} · Modul {activeMaterial.topicOrder} · Estimasi{' '}
              {activeMaterial.estimatedMinutes} menit
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 mt-1.5">
              {activeMaterial.title}
            </h1>
          </div>

          <div className="p-4 sm:p-5 bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 rounded-xl">
            <h2 className="font-display text-sm font-bold text-blue-900 dark:text-blue-200 mb-2">Tujuan Pembelajaran</h2>
            <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
              {activeMaterial.objectives.map((obj, idx) => (
                <li key={idx}>{obj}</li>
              ))}
            </ul>
          </div>

          {/* Summary & Key Formula */}
          <section className="space-y-3">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">Ringkasan Materi</h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {activeMaterial.summary}
            </p>
            <div className="p-4 rounded-xl bg-slate-900 dark:bg-slate-950 border border-slate-800 text-white font-mono text-xs sm:text-sm overflow-x-auto">
              {activeMaterial.formulaHighlight}
            </div>
          </section>

          {/* Interactive SVG Diagram */}
          <section className="space-y-3">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Ilustrasi & Eksplorasi Diagram Interaktif
            </h2>
            <InteractiveMathDiagram type={activeMaterial.diagramType} />
          </section>

          {/* Worked Examples */}
          <section className="space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Contoh Soal dan Pembahasan
            </h2>
            {activeMaterial.examples.map((ex, idx) => (
              <div key={idx} className="border border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-800/40 rounded-xl p-4 sm:p-5 space-y-3">
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Contoh {idx + 1}: {ex.question}
                </p>
                <div className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  {ex.steps.map((step, sIdx) => (
                    <p key={sIdx} className="flex items-start gap-2">
                      <span className="font-mono text-blue-700 dark:text-blue-400 font-semibold">{sIdx + 1}.</span>
                      <span>{step}</span>
                    </p>
                  ))}
                </div>
                <div className="pt-2 border-t border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-mono font-bold text-emerald-700 dark:text-emerald-400">
                  Jadi, {ex.answer}
                </div>
              </div>
            ))}
          </section>

          {/* Interactive Practice Questions */}
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-blue-700 dark:text-blue-400" />
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Latihan Soal Interaktif
              </h2>
            </div>

            {activeMaterial.practiceQuestions.map((pq, qIdx) => {
              const picked = selectedOptions[pq.id];
              const isChecked = checkedQuestions[pq.id];
              const isRight = picked === pq.correctIndex;

              return (
                <div key={pq.id} className="border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-3 bg-slate-50/50 dark:bg-slate-800/50">
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Latihan {qIdx + 1}. {pq.prompt}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {pq.options.map((opt, oIdx) => {
                      const active = picked === oIdx;
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => {
                            setSelectedOptions((prev) => ({ ...prev, [pq.id]: oIdx }));
                            setCheckedQuestions((prev) => ({ ...prev, [pq.id]: false }));
                          }}
                          className={`text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition-colors ${
                            active
                              ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-600 dark:border-blue-500 text-blue-900 dark:text-blue-200 font-semibold'
                              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                          }`}
                        >
                          <span className="font-mono font-semibold mr-2">
                            {String.fromCharCode(65 + oIdx)}.
                          </span>
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      disabled={picked === undefined}
                      onClick={() => setCheckedQuestions((prev) => ({ ...prev, [pq.id]: true }))}
                      className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:bg-slate-300 dark:disabled:bg-slate-700 rounded-lg transition-colors"
                    >
                      Periksa Jawaban
                    </button>
                  </div>

                  {isChecked && (
                    <div
                      className={`p-3.5 rounded-lg border text-xs sm:text-sm ${
                        isRight
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                          : 'bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200'
                      }`}
                    >
                      <p className="font-semibold">
                        {isRight ? 'Jawaban Tepat!' : 'Kurang Tepat.'}
                      </p>
                      <p className="mt-1 leading-relaxed">{pq.explanation}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </section>

          {!isTeacher && (
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Sudah memahami seluruh materi dan latihan soal di atas?
              </p>
              <button
                type="button"
                onClick={() => toggleMaterialCompleted(activeMaterial.id)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-lg transition-colors ${
                  isCompleted
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                    : 'bg-emerald-600 text-white hover:bg-emerald-700'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {isCompleted ? 'Materi Selesai' : 'Tandai Selesai'}
              </button>
            </div>
          )}
        </article>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
            Materi Pembelajaran Informatika Kelas XI
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Pelajari modul interaktif lengkap dengan ringkasan konsep, simulator visual, contoh kasus, dan latihan.
          </p>
        </div>

        {isTeacher && (
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors self-start whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            Tambah Materi
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari topik materi (contoh: Flowchart, Stack, SQL)..."
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:border-blue-600 dark:focus:border-blue-500"
          />
        </div>
        <select
          value={filterClassId}
          onChange={(e) => setFilterClassId(e.target.value)}
          className="px-4 py-2.5 text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:border-blue-600 dark:focus:border-blue-500"
          aria-label="Filter berdasarkan kelas"
        >
          <option value="all">Semua Kelas</option>
          {accessibleClasses.map((cls) => (
            <option key={cls.id} value={cls.id}>
              {cls.name}
            </option>
          ))}
        </select>
      </div>

      {/* Materials Grid */}
      {visibleMaterials.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-10 text-center">
          <p className="text-base font-semibold text-slate-800 dark:text-slate-200">Materi tidak ditemukan</p>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Ubah kata kunci pencarian atau pilih kelas lain.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleMaterials.map((mat) => {
            const cls = state.classes.find((c) => c.id === mat.classId);
            const isDone = currentUser ? mat.completedByStudentIds.includes(currentUser.id) : false;

            return (
              <div
                key={mat.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>
                      Modul {mat.topicOrder} · {cls?.name ?? 'Kelas XI'}
                    </span>
                    {isDone && (
                      <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Selesai
                      </span>
                    )}
                  </div>
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100 mt-2">
                    {mat.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 line-clamp-3 leading-relaxed">
                    {mat.summary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <Clock className="w-3.5 h-3.5" />
                    {mat.estimatedMinutes} menit
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedMaterialId(mat.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    Pelajari
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Teacher Create Material Modal */}
      {isCreateVisible && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 dark:bg-slate-950/75 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-2xl w-full p-6 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">Tambah Materi Pembelajaran</h3>
              <button type="button" onClick={closeCreateModal} className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateMaterial} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Pilih Kelas</label>
                  <select
                    value={matClassId}
                    onChange={(e) => setMatClassId(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg outline-none focus:border-blue-600 dark:focus:border-blue-500"
                  >
                    {state.classes.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Estimasi Durasi (menit)</label>
                  <input
                    type="number"
                    min={5}
                    max={120}
                    value={matMinutes}
                    onChange={(e) => setMatMinutes(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg outline-none focus:border-blue-600 dark:focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Judul Materi</label>
                <input
                  type="text"
                  value={matTitle}
                  onChange={(e) => setMatTitle(e.target.value)}
                  placeholder="Contoh: Normalisasi Basis Data 1NF, 2NF, 3NF"
                  className="w-full px-3.5 py-2 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg outline-none focus:border-blue-600 dark:focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Sintaks / Konsep Kunci</label>
                  <input
                    type="text"
                    value={matFormula}
                    onChange={(e) => setMatFormula(e.target.value)}
                    placeholder="Contoh: SELECT * FROM tabel WHERE id = 1;"
                    className="w-full px-3 py-2 text-sm font-mono bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg outline-none focus:border-blue-600 dark:focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Jenis Simulator Interaktif</label>
                  <select
                    value={matDiagram}
                    onChange={(e) => setMatDiagram(e.target.value as MathDiagramType)}
                    className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg outline-none focus:border-blue-600 dark:focus:border-blue-500"
                  >
                    <option value="custom">Gerbang Logika Biner (AND/OR/XOR)</option>
                    <option value="flowchart">Diagram Alir (Flowchart IF-ELSE)</option>
                    <option value="stack_queue">Simulator Stack & Queue</option>
                    <option value="network">Topologi Star & Jaringan LAN</option>
                    <option value="database">Simulator Query SQL (WHERE)</option>
                    <option value="cipher">Enkripsi Caesar Cipher</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Tujuan Pembelajaran (1 baris per poin)
                </label>
                <textarea
                  rows={2}
                  value={matObjectives}
                  onChange={(e) => setMatObjectives(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg outline-none focus:border-blue-600 dark:focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Ringkasan Materi</label>
                <textarea
                  rows={3}
                  value={matSummary}
                  onChange={(e) => setMatSummary(e.target.value)}
                  placeholder="Tuliskan penjelasan konsep utama materi secara ringkas dan jelas..."
                  className="w-full px-3.5 py-2 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg outline-none focus:border-blue-600 dark:focus:border-blue-500"
                />
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl space-y-3">
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Contoh Soal & Pembahasan (Opsional)</p>
                <input
                  type="text"
                  value={exQuestion}
                  onChange={(e) => setExQuestion(e.target.value)}
                  placeholder="Pertanyaan contoh soal..."
                  className="w-full px-3 py-1.5 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg"
                />
                <textarea
                  rows={2}
                  value={exSteps}
                  onChange={(e) => setExSteps(e.target.value)}
                  placeholder="Langkah penyelesaian (pisahkan dengan baris baru)..."
                  className="w-full px-3 py-1.5 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg"
                />
                <input
                  type="text"
                  value={exAnswer}
                  onChange={(e) => setExAnswer(e.target.value)}
                  placeholder="Jawaban akhir contoh soal..."
                  className="w-full px-3 py-1.5 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg"
                />
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl space-y-3">
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Latihan Soal Interaktif (Opsional)</p>
                <input
                  type="text"
                  value={pqPrompt}
                  onChange={(e) => setPqPrompt(e.target.value)}
                  placeholder="Pertanyaan latihan..."
                  className="w-full px-3 py-1.5 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input type="text" value={pqOptA} onChange={(e) => setPqOptA(e.target.value)} placeholder="Opsi A" className="px-3 py-1.5 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg" />
                  <input type="text" value={pqOptB} onChange={(e) => setPqOptB(e.target.value)} placeholder="Opsi B" className="px-3 py-1.5 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg" />
                  <input type="text" value={pqOptC} onChange={(e) => setPqOptC(e.target.value)} placeholder="Opsi C" className="px-3 py-1.5 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg" />
                  <input type="text" value={pqOptD} onChange={(e) => setPqOptD(e.target.value)} placeholder="Opsi D" className="px-3 py-1.5 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <select
                    value={pqCorrect}
                    onChange={(e) => setPqCorrect(Number(e.target.value))}
                    className="px-3 py-1.5 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg"
                  >
                    <option value={0}>Kunci: A</option>
                    <option value={1}>Kunci: B</option>
                    <option value={2}>Kunci: C</option>
                    <option value={3}>Kunci: D</option>
                  </select>
                  <input
                    type="text"
                    value={pqExplanation}
                    onChange={(e) => setPqExplanation(e.target.value)}
                    placeholder="Penjelasan kunci..."
                    className="sm:col-span-2 px-3 py-1.5 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={closeCreateModal}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg"
                >
                  Publikasikan Materi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
