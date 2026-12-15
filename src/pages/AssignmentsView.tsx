import React, { useState } from 'react';
import { CheckCircle2, Clock, FileText, Plus, Send, Upload, X } from 'lucide-react';
import { useLMS } from '../context/LMSContext';

interface AssignmentsViewProps {
  openCreateModalExternal?: boolean;
  onCloseCreateModalExternal?: () => void;
}

export function AssignmentsView({
  openCreateModalExternal = false,
  onCloseCreateModalExternal,
}: AssignmentsViewProps) {
  const { state, currentUser, createAssignment, submitAssignment, gradeSubmission, showToast } = useLMS();
  const isTeacher = currentUser?.role === 'guru';

  const [selectedAssignmentId, setSelectedAssignmentId] = useState<string>(
    state.assignments[0]?.id ?? ''
  );

  // Create Assignment Modal
  const [createOpen, setCreateOpen] = useState(false);
  const isCreateVisible = createOpen || openCreateModalExternal;
  const [title, setTitle] = useState('');
  const [classId, setClassId] = useState(state.classes[0]?.id ?? '');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('2026-12-30');

  // Student submission form
  const [answerText, setAnswerText] = useState('');
  const [attachmentName, setAttachmentName] = useState('');

  // Teacher grading inline state per submission
  const [gradeInputs, setGradeInputs] = useState<Record<string, { score: string; feedback: string }>>({});

  const accessibleClasses = isTeacher
    ? state.classes
    : state.classes.filter((c) => currentUser && c.studentIds.includes(currentUser.id));
  const accessibleClassIds = accessibleClasses.map((c) => c.id);

  const visibleAssignments = state.assignments.filter((a) => accessibleClassIds.includes(a.classId));
  const activeAssignment =
    visibleAssignments.find((a) => a.id === selectedAssignmentId) ?? visibleAssignments[0] ?? null;

  const closeCreateModal = () => {
    setCreateOpen(false);
    onCloseCreateModalExternal?.();
  };

  const handleCreateAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || !classId || !dueDate) {
      showToast('error', 'Data Belum Lengkap', 'Harap lengkapi judul, kelas, deskripsi, dan tenggat waktu.');
      return;
    }
    const created = createAssignment({
      classId,
      title,
      description,
      dueDate,
      maxScore: 100,
    });
    setTitle('');
    setDescription('');
    closeCreateModal();
    setSelectedAssignmentId(created.id);
  };

  const handleStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeAssignment) return;
    if (!answerText.trim()) {
      showToast('error', 'Jawaban Kosong', 'Tuliskan jawaban atau langkah penyelesaian Anda sebelum mengumpulkan.');
      return;
    }
    submitAssignment(activeAssignment.id, answerText, attachmentName);
    setAnswerText('');
    setAttachmentName('');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAttachmentName(file.name);
    }
  };

  const handleSaveGrade = (subId: string, defaultScore?: number, defaultFeedback?: string) => {
    const entry = gradeInputs[subId];
    const scoreVal = Number(entry?.score ?? defaultScore ?? 0);
    const feedbackVal = entry?.feedback ?? defaultFeedback ?? '';

    if (Number.isNaN(scoreVal) || scoreVal < 0 || scoreVal > 100) {
      showToast('error', 'Nilai Tidak Valid', 'Masukkan nilai antara 0 hingga 100.');
      return;
    }
    gradeSubmission(subId, scoreVal, feedbackVal);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
            {isTeacher ? 'Kelola Tugas & Penilaian' : 'Daftar Tugas Saya'}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {isTeacher
              ? 'Buat tugas baru untuk siswa dan periksa pengumpulan jawaban beserta umpan balik.'
              : 'Kerjakan tugas sesuai tenggat waktu, kumpulkan jawaban, dan lihat umpan balik guru.'}
          </p>
        </div>

        {isTeacher && (
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors self-start whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            Buat Tugas
          </button>
        )}
      </div>

      {visibleAssignments.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-10 text-center">
          <p className="text-base font-semibold text-slate-800 dark:text-slate-200">Belum ada tugas</p>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {isTeacher ? 'Klik "Buat Tugas" untuk memberikan latihan kepada siswa.' : 'Belum ada tugas aktif di kelas Anda.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Assignment List */}
          <div className="lg:col-span-5 space-y-3">
            {visibleAssignments.map((tgs) => {
              const cls = state.classes.find((c) => c.id === tgs.classId);
              const isSelected = activeAssignment?.id === tgs.id;
              const subs = state.submissions.filter((s) => s.assignmentId === tgs.id);
              const mySub = currentUser ? subs.find((s) => s.studentId === currentUser.id) : undefined;
              const pendingCount = subs.filter((s) => s.score === undefined).length;

              return (
                <button
                  key={tgs.id}
                  type="button"
                  onClick={() => setSelectedAssignmentId(tgs.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors ${
                    isSelected
                      ? 'bg-blue-50/60 dark:bg-blue-950/50 border-blue-600 dark:border-blue-500'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>{cls?.name ?? 'Kelas XI'}</span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Clock className="w-3 h-3" />
                      {tgs.dueDate}
                    </span>
                  </div>
                  <p className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 mt-1">
                    {tgs.title}
                  </p>
                  <div className="mt-2.5 text-xs">
                    {isTeacher ? (
                      <span className="text-slate-600 dark:text-slate-400 tabular-nums">
                        {subs.length} terkumpul ·{' '}
                        <span className={pendingCount > 0 ? 'text-blue-700 dark:text-blue-400 font-semibold' : 'text-emerald-700 dark:text-emerald-400 font-medium'}>
                          {pendingCount > 0 ? `${pendingCount} perlu diperiksa` : 'Semua sudah dinilai'}
                        </span>
                      </span>
                    ) : mySub ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {mySub.score !== undefined ? `Dinilai: ${mySub.score}/100` : 'Terkumpul (Menunggu Nilai)'}
                      </span>
                    ) : (
                      <span className="text-amber-700 dark:text-amber-400 font-semibold">Belum Dikumpulkan</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Assignment Detail / Submission / Grading Panel */}
          {activeAssignment && (
            <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-6">
              <div>
                <div className="flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
                  <span>
                    {state.classes.find((c) => c.id === activeAssignment.classId)?.name} · Nilai Maksimal{' '}
                    {activeAssignment.maxScore}
                  </span>
                  <span>Tenggat: {activeAssignment.dueDate}</span>
                </div>
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100 mt-1">
                  {activeAssignment.title}
                </h2>
                <div className="mt-4 p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-700 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                  {activeAssignment.description}
                </div>
              </div>

              {isTeacher ? (
                <div className="space-y-4">
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                    Pengumpulan Jawaban Siswa
                  </h3>
                  {state.submissions.filter((s) => s.assignmentId === activeAssignment.id).length === 0 ? (
                    <p className="text-sm text-slate-500 dark:text-slate-400 py-4 border border-dashed border-slate-200 dark:border-slate-700 rounded-xl text-center">
                      Belum ada siswa yang mengumpulkan jawaban untuk tugas ini.
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {state.submissions
                        .filter((s) => s.assignmentId === activeAssignment.id)
                        .map((sub) => {
                          const student = state.users.find((u) => u.id === sub.studentId);
                          const inputState = gradeInputs[sub.id] ?? {
                            score: sub.score !== undefined ? String(sub.score) : '',
                            feedback: sub.feedback ?? '',
                          };

                          return (
                            <div key={sub.id} className="border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3">
                              <div className="flex items-center justify-between gap-2">
                                <div>
                                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                                    {student?.fullName ?? 'Siswa'}
                                  </p>
                                  <p className="text-xs text-slate-500 dark:text-slate-400">Dikumpulkan pada {sub.submittedAt}</p>
                                </div>
                                {sub.score !== undefined ? (
                                  <span className="font-mono text-sm font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                                    Nilai: {sub.score}/100
                                  </span>
                                ) : (
                                  <span className="text-xs font-semibold text-blue-700 dark:text-blue-400">Menunggu Penilaian</span>
                                )}
                              </div>

                              <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-lg text-xs sm:text-sm text-slate-700 dark:text-slate-300 whitespace-pre-line">
                                {sub.answerText}
                                {sub.attachmentName && (
                                  <div className="mt-2 pt-2 border-t border-slate-200 dark:border-slate-700 text-xs text-blue-700 dark:text-blue-400 font-medium inline-flex items-center gap-1.5">
                                    <FileText className="w-3.5 h-3.5" />
                                    Lampiran: {sub.attachmentName}
                                  </div>
                                )}
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end pt-1">
                                <div className="sm:col-span-3">
                                  <label className="block text-[11px] font-medium text-slate-700 dark:text-slate-300 mb-1">
                                    Nilai (0–100)
                                  </label>
                                  <input
                                    type="number"
                                    min={0}
                                    max={100}
                                    value={inputState.score}
                                    onChange={(e) =>
                                      setGradeInputs((prev) => ({
                                        ...prev,
                                        [sub.id]: { ...inputState, score: e.target.value },
                                      }))
                                    }
                                    placeholder="0-100"
                                    className="w-full px-3 py-2 text-xs font-mono bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg outline-none focus:border-blue-600 dark:focus:border-blue-500"
                                  />
                                </div>
                                <div className="sm:col-span-6">
                                  <label className="block text-[11px] font-medium text-slate-700 dark:text-slate-300 mb-1">
                                    Umpan Balik Guru
                                  </label>
                                  <input
                                    type="text"
                                    value={inputState.feedback}
                                    onChange={(e) =>
                                      setGradeInputs((prev) => ({
                                        ...prev,
                                        [sub.id]: { ...inputState, feedback: e.target.value },
                                      }))
                                    }
                                    placeholder="Catatan koreksi untuk siswa..."
                                    className="w-full px-3 py-2 text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg outline-none focus:border-blue-600 dark:focus:border-blue-500"
                                  />
                                </div>
                                <div className="sm:col-span-3">
                                  <button
                                    type="button"
                                    onClick={() => handleSaveGrade(sub.id, sub.score, sub.feedback)}
                                    className="w-full py-2 px-3 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors"
                                  >
                                    Simpan Nilai
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  )}
                </div>
              ) : (
                // Student submission area
                (() => {
                  const mySub = state.submissions.find(
                    (s) => s.assignmentId === activeAssignment.id && s.studentId === currentUser?.id
                  );

                  return (
                    <div className="space-y-4">
                      {mySub && (
                        <div className="p-4 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/40 space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-emerald-900 dark:text-emerald-200">
                              Jawaban Terkumpul ({mySub.submittedAt})
                            </span>
                            {mySub.score !== undefined && (
                              <span className="font-mono text-sm font-bold text-emerald-800 dark:text-emerald-300 tabular-nums">
                                Nilai: {mySub.score}/100
                              </span>
                            )}
                          </div>
                          <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 whitespace-pre-line">
                            {mySub.answerText}
                          </p>
                          {mySub.attachmentName && (
                            <p className="text-xs text-blue-800 dark:text-blue-300 font-medium">
                              Lampiran: {mySub.attachmentName}
                            </p>
                          )}
                          {mySub.feedback && (
                            <div className="pt-2 border-t border-emerald-200 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-200">
                              <span className="font-semibold">Umpan Balik Guru:</span> {mySub.feedback}
                            </div>
                          )}
                        </div>
                      )}

                      <form onSubmit={handleStudentSubmit} className="space-y-3.5">
                        <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                          {mySub ? 'Perbarui Jawaban Tugas' : 'Kumpulkan Jawaban Tugas'}
                        </h3>
                        <div>
                          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                            Langkah Penyelesaian & Jawaban
                          </label>
                          <textarea
                            rows={5}
                            value={answerText}
                            onChange={(e) => setAnswerText(e.target.value)}
                            placeholder="Tuliskan langkah penyelesaian atau kode jawaban Anda secara lengkap..."
                            className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-xl outline-none focus:border-blue-600 dark:focus:border-blue-500"
                          />
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <label className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg cursor-pointer">
                            <Upload className="w-3.5 h-3.5" />
                            <span>{attachmentName || 'Lampirkan Berkas (Opsional)'}</span>
                            <input type="file" onChange={handleFileChange} className="hidden" />
                          </label>

                          <button
                            type="submit"
                            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
                          >
                            <Send className="w-3.5 h-3.5" />
                            Kumpulkan Tugas
                          </button>
                        </div>
                      </form>
                    </div>
                  );
                })()
              )}
            </div>
          )}
        </div>
      )}

      {/* Create Assignment Modal (Teacher) */}
      {isCreateVisible && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 dark:bg-slate-950/75 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">Buat Tugas Baru</h3>
              <button type="button" onClick={closeCreateModal} className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreateAssignment} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Kelas</label>
                <select
                  value={classId}
                  onChange={(e) => setClassId(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg outline-none focus:border-blue-600 dark:focus:border-blue-500"
                >
                  {state.classes.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Judul Tugas</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Contoh: Tugas 3 — Normalisasi Tabel Basis Data"
                  className="w-full px-3.5 py-2 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg outline-none focus:border-blue-600 dark:focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Tenggat Waktu</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg outline-none focus:border-blue-600 dark:focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Deskripsi & Soal Tugas</label>
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Tuliskan instruksi dan soal tugas secara jelas..."
                  className="w-full px-3.5 py-2 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg outline-none focus:border-blue-600 dark:focus:border-blue-500"
                />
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
                  Terbitkan Tugas
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
