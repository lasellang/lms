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
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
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
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                  : 'bg-emerald-600 text-white hover:bg-emerald-700'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isCompleted ? 'Sudah Selesai (Klik untuk Batal)' : 'Tandai Selesai'}
            </button>
          )}
        </div>

        {/* Title & Objectives */}
        <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div>
            <div className="text-xs text-slate-500">
              {parentClass?.name ?? 'Matematika XI'} · Modul {activeMaterial.topicOrder} · Estimasi{' '}
              {activeMaterial.estimatedMinutes} menit
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1.5">
              {activeMaterial.title}
            </h1>
          </div>

          <div className="p-4 sm:p-5 bg-blue-50/70 border border-blue-200 rounded-xl">
            <h2 className="font-display text-sm font-bold text-blue-900 mb-2">Tujuan Pembelajaran</h2>
            <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-5">
              {activeMaterial.objectives.map((obj, idx) => (
                <li key={idx}>{obj}</li>
              ))}
            </ul>
          </div>

          {/* Summary & Key Formula */}
          <section className="space-y-3">
            <h2 className="font-display text-lg font-bold text-slate-900">Ringkasan Materi</h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {activeMaterial.summary}
            </p>
            <div className="p-4 rounded-xl bg-slate-900 text-white font-mono text-xs sm:text-sm overflow-x-auto">
              {activeMaterial.formulaHighlight}
            </div>
          </section>

          {/* Interactive SVG Diagram */}
          <section className="space-y-3">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Ilustrasi & Eksplorasi Diagram Interaktif
            </h2>
            <InteractiveMathDiagram type={activeMaterial.diagramType} />
          </section>

          {/* Worked Examples */}
          <section className="space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Contoh Soal dan Pembahasan
            </h2>
            {activeMaterial.examples.map((ex, idx) => (
              <div key={idx} className="border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3">
                <p className="text-sm font-semibold text-slate-900">
                  Contoh {idx + 1}: {ex.question}
                </p>
                <div className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                  {ex.steps.map((step, sIdx) => (
                    <p key={sIdx} className="flex items-start gap-2">
                      <span className="font-mono text-blue-700 font-semibold">{sIdx + 1}.</span>
                      <span>{step}</span>
                    </p>
                  ))}
                </div>
                <div className="pt-2 border-t border-slate-100 text-xs sm:text-sm font-mono font-bold text-emerald-700">
                  Jadi, {ex.answer}
                </div>
              </div>
            ))}
          </section>

          {/* Interactive Practice Questions */}
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-blue-700" />
              <h2 className="font-display text-lg font-bold text-slate-900">
                Latihan Soal Interaktif
              </h2>
            </div>

            {activeMaterial.practiceQuestions.map((pq, qIdx) => {
              const picked = selectedOptions[pq.id];
              const isChecked = checkedQuestions[pq.id];
              const isRight = picked === pq.correctIndex;

              return (
                <div key={pq.id} className="border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3 bg-slate-50/50">
                  <p className="text-sm font-semibold text-slate-900">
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
                              ? 'bg-blue-50 border-blue-600 text-blue-900 font-semibold'
                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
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
                      className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:bg-slate-300 rounded-lg transition-colors"
                    >
                      Periksa Jawaban
                    </button>
                  </div>

                  {isChecked && (
                    <div
                      className={`p-3.5 rounded-lg border text-xs sm:text-sm ${
                        isRight
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                          : 'bg-rose-50 border-rose-200 text-rose-900'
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
            <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
              <p className="text-xs text-slate-600">
                Sudah memahami seluruh materi dan latihan soal di atas?
              </p>
              <button
                type="button"
                onClick={() => toggleMaterialCompleted(activeMaterial.id)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-lg transition-colors ${
                  isCompleted
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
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
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Materi Pembelajaran Matematika Kelas XI
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Pelajari modul interaktif lengkap dengan ringkasan rumus, diagram visual, contoh soal, dan latihan.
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
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari topik materi (contoh: Fungsi Invers, Busur)..."
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-xl outline-none focus:border-blue-600"
          />
        </div>
        <select
          value={filterClassId}
          onChange={(e) => setFilterClassId(e.target.value)}
          className="px-4 py-2.5 text-sm bg-white border border-slate-200 rounded-xl outline-none focus:border-blue-600"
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
        <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-10 text-center">
          <p className="text-base font-semibold text-slate-800">Materi tidak ditemukan</p>
          <p className="text-sm text-slate-500 mt-1">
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
                className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between hover:border-blue-300 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span>
                      Modul {mat.topicOrder} · {cls?.name ?? 'Kelas XI'}
                    </span>
                    {isDone && (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Selesai
                      </span>
                    )}
                  </div>
                  <h2 className="font-display text-lg font-bold text-slate-900 mt-2">
                    {mat.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                    {mat.summary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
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
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full p-6 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-lg font-bold text-slate-900">Tambah Materi Pembelajaran</h3>
              <button type="button" onClick={closeCreateModal} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateMaterial} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Pilih Kelas</label>
                  <select
                    value={matClassId}
                    onChange={(e) => setMatClassId(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg outline-none focus:border-blue-600"
                  >
                    {state.classes.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Estimasi Durasi (menit)</label>
                  <input
                    type="number"
                    min={5}
                    max={120}
                    value={matMinutes}
                    onChange={(e) => setMatMinutes(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Judul Materi</label>
                <input
                  type="text"
                  value={matTitle}
                  onChange={(e) => setMatTitle(e.target.value)}
                  placeholder="Contoh: Persamaan Garis Singgung Melalui Titik pada Lingkaran"
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg outline-none focus:border-blue-600"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Rumus Utama</label>
                  <input
                    type="text"
                    value={matFormula}
                    onChange={(e) => setMatFormula(e.target.value)}
                    placeholder="Contoh: x₁x + y₁y = r²"
                    className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Jenis Diagram Interaktif</label>
                  <select
                    value={matDiagram}
                    onChange={(e) => setMatDiagram(e.target.value as MathDiagramType)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg outline-none focus:border-blue-600"
                  >
                    <option value="custom">Grafik Fungsi Linear Interaktif</option>
                    <option value="composition">Mesin Fungsi Komposisi</option>
                    <option value="inverse">Grafik Fungsi Invers</option>
                    <option value="arc">Lingkaran & Busur</option>
                    <option value="tangent">Garis Singgung Dua Lingkaran</option>
                    <option value="angles">Sudut Pusat & Sudut Keliling</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Tujuan Pembelajaran (1 baris per poin)
                </label>
                <textarea
                  rows={2}
                  value={matObjectives}
                  onChange={(e) => setMatObjectives(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-lg outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Ringkasan Materi</label>
                <textarea
                  rows={3}
                  value={matSummary}
                  onChange={(e) => setMatSummary(e.target.value)}
                  placeholder="Tuliskan penjelasan konsep utama materi secara ringkas dan jelas..."
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg outline-none focus:border-blue-600"
                />
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
                <p className="text-xs font-bold text-slate-800">Contoh Soal & Pembahasan (Opsional)</p>
                <input
                  type="text"
                  value={exQuestion}
                  onChange={(e) => setExQuestion(e.target.value)}
                  placeholder="Pertanyaan contoh soal..."
                  className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                />
                <textarea
                  rows={2}
                  value={exSteps}
                  onChange={(e) => setExSteps(e.target.value)}
                  placeholder="Langkah penyelesaian (pisahkan dengan baris baru)..."
                  className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                />
                <input
                  type="text"
                  value={exAnswer}
                  onChange={(e) => setExAnswer(e.target.value)}
                  placeholder="Jawaban akhir contoh soal..."
                  className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                />
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
                <p className="text-xs font-bold text-slate-800">Latihan Soal Interaktif (Opsional)</p>
                <input
                  type="text"
                  value={pqPrompt}
                  onChange={(e) => setPqPrompt(e.target.value)}
                  placeholder="Pertanyaan latihan..."
                  className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input type="text" value={pqOptA} onChange={(e) => setPqOptA(e.target.value)} placeholder="Opsi A" className="px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg" />
                  <input type="text" value={pqOptB} onChange={(e) => setPqOptB(e.target.value)} placeholder="Opsi B" className="px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg" />
                  <input type="text" value={pqOptC} onChange={(e) => setPqOptC(e.target.value)} placeholder="Opsi C" className="px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg" />
                  <input type="text" value={pqOptD} onChange={(e) => setPqOptD(e.target.value)} placeholder="Opsi D" className="px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <select
                    value={pqCorrect}
                    onChange={(e) => setPqCorrect(Number(e.target.value))}
                    className="px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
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
                    className="sm:col-span-2 px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={closeCreateModal}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 border border-slate-300 rounded-lg"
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
