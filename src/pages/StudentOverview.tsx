import React, { useState } from 'react';
import { ArrowRight, Bell, BookOpen, CheckCircle2, ClipboardCheck, FileText, Plus, X } from 'lucide-react';
import { useLMS } from '../context/LMSContext';
import { DashboardTab } from '../components/dashboard/DashboardShell';

interface StudentOverviewProps {
  onNavigateTab: (tab: DashboardTab) => void;
  onOpenMaterial: (materialId: string) => void;
}

export function StudentOverview({ onNavigateTab, onOpenMaterial }: StudentOverviewProps) {
  const { state, currentUser, joinClassByCode } = useLMS();
  const [joinOpen, setJoinOpen] = useState(false);
  const [classCode, setClassCode] = useState('');
  const [joinError, setJoinError] = useState('');

  if (!currentUser) return null;

  const enrolledClasses = state.classes.filter((c) => c.studentIds.includes(currentUser.id));
  const enrolledClassIds = enrolledClasses.map((c) => c.id);

  const myMaterials = state.materials.filter((m) => enrolledClassIds.includes(m.classId));
  const completedCount = myMaterials.filter((m) => m.completedByStudentIds.includes(currentUser.id)).length;
  const progressPct = myMaterials.length > 0 ? Math.round((completedCount / myMaterials.length) * 100) : 0;

  const myAssignments = state.assignments.filter((a) => enrolledClassIds.includes(a.classId));
  const pendingAssignments = myAssignments.filter(
    (a) => !state.submissions.some((s) => s.assignmentId === a.id && s.studentId === currentUser.id)
  );

  const myQuizzes = state.quizzes.filter((q) => enrolledClassIds.includes(q.classId));
  const myAttempts = state.quizAttempts.filter((a) => a.studentId === currentUser.id);
  const myGradedSubmissions = state.submissions.filter(
    (s) => s.studentId === currentUser.id && s.score !== undefined
  );

  const allMyScores = [
    ...myAttempts.map((a) => a.score),
    ...myGradedSubmissions.map((s) => s.score as number),
  ];
  const avgScore =
    allMyScores.length > 0 ? Math.round(allMyScores.reduce((a, b) => a + b, 0) / allMyScores.length) : 0;

  const myAnnouncements = state.announcements.filter((a) => enrolledClassIds.includes(a.classId));

  const handleJoinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setJoinError('');
    if (!classCode.trim()) {
      setJoinError('Masukkan kode kelas terlebih dahulu.');
      return;
    }
    const res = joinClassByCode(classCode);
    if (!res.ok) {
      setJoinError(res.error ?? 'Gagal bergabung ke kelas.');
      return;
    }
    setClassCode('');
    setJoinOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
            Halo, {currentUser.fullName}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Pantau materi Informatika Kelas XI, tugas aktif, kuis, dan pengumuman dari guru Anda.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setJoinOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors self-start whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          Gabung Kelas
        </button>
      </div>

      {/* Progress Banner + Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Persentase Kemajuan Belajar</p>
              <p className="font-display text-3xl font-bold text-emerald-700 dark:text-emerald-400 tabular-nums mt-1">
                {progressPct}%
              </p>
            </div>
            <span className="text-xs font-mono text-slate-600 dark:text-slate-400 tabular-nums">
              {completedCount} dari {myMaterials.length} materi selesai
            </span>
          </div>
          <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mt-4">
            <div
              className="h-full bg-emerald-600 rounded-full transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Kelas Diikuti</p>
          <p className="font-display text-3xl font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-2">
            {enrolledClasses.length}
          </p>
          <button
            type="button"
            onClick={() => onNavigateTab('kelas')}
            className="text-xs text-blue-700 dark:text-blue-400 font-medium hover:underline mt-1"
          >
            Lihat kelas
          </button>
        </div>

        <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Tugas Belum Selesai</p>
          <p className="font-display text-3xl font-bold text-blue-700 dark:text-blue-400 tabular-nums mt-2">
            {pendingAssignments.length}
          </p>
          <button
            type="button"
            onClick={() => onNavigateTab('tugas')}
            className="text-xs text-blue-700 dark:text-blue-400 font-medium hover:underline mt-1"
          >
            Buka tugas
          </button>
        </div>

        <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Rata-Rata Nilai</p>
          <p className="font-display text-3xl font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-2">
            {avgScore > 0 ? avgScore : '—'}
          </p>
          <button
            type="button"
            onClick={() => onNavigateTab('laporan')}
            className="text-xs text-emerald-700 dark:text-emerald-400 font-medium hover:underline mt-1"
          >
            Detail nilai
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-6">
          {/* Enrolled Classes */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Kelas yang Diikuti
              </h2>
              <button
                type="button"
                onClick={() => onNavigateTab('kelas')}
                className="text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline"
              >
                Semua Kelas
              </button>
            </div>
            {enrolledClasses.length === 0 ? (
              <div className="text-center py-8 border border-dashed border-slate-200 dark:border-slate-700 rounded-lg">
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Anda belum bergabung di kelas mana pun.
                </p>
                <button
                  type="button"
                  onClick={() => setJoinOpen(true)}
                  className="mt-3 px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg"
                >
                  Gabung dengan Kode Kelas
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {enrolledClasses.map((cls) => (
                  <div key={cls.id} className="border border-slate-200 dark:border-slate-800 rounded-xl p-4">
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {cls.subject} · {cls.code}
                    </div>
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100 mt-1">
                      {cls.name}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 line-clamp-2">
                      {cls.description}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Latest Materials */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Materi Pembelajaran Terbaru
              </h2>
              <button
                type="button"
                onClick={() => onNavigateTab('materi')}
                className="text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline"
              >
                Lihat Semua Materi
              </button>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {myMaterials.slice(0, 5).map((mat) => {
                const isDone = mat.completedByStudentIds.includes(currentUser.id);
                return (
                  <div key={mat.id} className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span>Modul {mat.topicOrder}</span>
                        <span aria-hidden="true">·</span>
                        <span>{mat.estimatedMinutes} menit</span>
                        {isDone && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Selesai
                            </span>
                          </>
                        )}
                      </div>
                      <p className="font-display text-sm font-bold text-slate-900 dark:text-slate-100 mt-0.5 truncate">
                        {mat.title}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenMaterial(mat.id)}
                      className="px-3.5 py-1.5 text-xs font-semibold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900/70 rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      Buka Materi
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tasks & Quizzes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100 inline-flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-700 dark:text-blue-400" />
                  Tugas Aktif
                </h3>
                <button
                  type="button"
                  onClick={() => onNavigateTab('tugas')}
                  className="text-xs text-blue-700 dark:text-blue-400 font-semibold hover:underline"
                >
                  Semua
                </button>
              </div>
              <div className="space-y-3">
                {myAssignments.slice(0, 3).map((tgs) => {
                  const sub = state.submissions.find(
                    (s) => s.assignmentId === tgs.id && s.studentId === currentUser.id
                  );
                  return (
                    <div
                      key={tgs.id}
                      className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700"
                    >
                      <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">{tgs.title}</p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                        Tenggat: {tgs.dueDate} ·{' '}
                        {sub ? (
                          <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                            {sub.score !== undefined ? `Dinilai (${sub.score})` : 'Sudah Dikumpulkan'}
                          </span>
                        ) : (
                          <span className="text-amber-700 dark:text-amber-400 font-medium">Perlu Dikerjakan</span>
                        )}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100 inline-flex items-center gap-2">
                  <ClipboardCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                  Kuis Tersedia
                </h3>
                <button
                  type="button"
                  onClick={() => onNavigateTab('kuis')}
                  className="text-xs text-blue-700 dark:text-blue-400 font-semibold hover:underline"
                >
                  Semua
                </button>
              </div>
              <div className="space-y-3">
                {myQuizzes.slice(0, 3).map((q) => {
                  const att = myAttempts.find((a) => a.quizId === q.id);
                  return (
                    <div
                      key={q.id}
                      className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700"
                    >
                      <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">{q.title}</p>
                      <div className="flex items-center justify-between mt-1.5 text-[11px]">
                        <span className="text-slate-500 dark:text-slate-400">
                          {q.questions.length} Soal · {q.durationMinutes} menit
                        </span>
                        {att ? (
                          <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                            Nilai: {att.score}
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onNavigateTab('kuis')}
                            className="font-semibold text-blue-700 dark:text-blue-400 hover:underline inline-flex items-center gap-0.5"
                          >
                            Kerjakan <ArrowRight className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100 mb-3 inline-flex items-center gap-2">
              <Bell className="w-4 h-4 text-blue-700 dark:text-blue-400" />
              Pengumuman dari Guru
            </h2>
            {myAnnouncements.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">Belum ada pengumuman terbaru.</p>
            ) : (
              <div className="space-y-3.5">
                {myAnnouncements.map((ann) => (
                  <div key={ann.id} className="pb-3.5 border-b border-slate-100 dark:border-slate-800 last:border-0 last:pb-0">
                    <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">{ann.title}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">{ann.content}</p>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1.5">{ann.createdAt}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100 mb-3 inline-flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
              Nilai Terbaru Diperoleh
            </h2>
            <div className="space-y-2.5">
              {myAttempts.map((att) => {
                const quiz = state.quizzes.find((q) => q.id === att.quizId);
                return (
                  <div
                    key={att.id}
                    className="flex items-center justify-between text-xs py-1.5 border-b border-slate-100 dark:border-slate-800 last:border-0"
                  >
                    <span className="text-slate-700 dark:text-slate-300 truncate pr-2">{quiz?.title ?? 'Kuis'}</span>
                    <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400 tabular-nums shrink-0">
                      {att.score}/100
                    </span>
                  </div>
                );
              })}
              {myGradedSubmissions.map((sub) => {
                const tgs = state.assignments.find((a) => a.id === sub.assignmentId);
                return (
                  <div
                    key={sub.id}
                    className="flex items-center justify-between text-xs py-1.5 border-b border-slate-100 dark:border-slate-800 last:border-0"
                  >
                    <span className="text-slate-700 dark:text-slate-300 truncate pr-2">{tgs?.title ?? 'Tugas'}</span>
                    <span className="font-mono font-bold text-blue-700 dark:text-blue-400 tabular-nums shrink-0">
                      {sub.score}/100
                    </span>
                  </div>
                );
              })}
              {allMyScores.length === 0 && (
                <p className="text-xs text-slate-500 dark:text-slate-400">Belum ada nilai yang masuk.</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Join Class Modal */}
      {joinOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 dark:bg-slate-950/70 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Gabung Kelas Baru
              </h3>
              <button
                type="button"
                onClick={() => setJoinOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                aria-label="Tutup modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
              Masukkan kode kelas yang diberikan oleh guru Anda. Contoh kode simulasi tersedia:{' '}
              <span className="font-mono font-semibold text-blue-700 dark:text-blue-400">INF-XI-RPL2</span>
            </p>
            {joinError && (
              <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 mb-3">
                {joinError}
              </div>
            )}
            <form onSubmit={handleJoinSubmit} className="space-y-4">
              <div>
                <label htmlFor="join-code" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Kode Kelas
                </label>
                <input
                  id="join-code"
                  type="text"
                  value={classCode}
                  onChange={(e) => setClassCode(e.target.value)}
                  placeholder="Contoh: INF-XI-RPL2"
                  className="w-full px-3.5 py-2.5 text-sm font-mono uppercase bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:border-blue-600 outline-none"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setJoinOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg"
                >
                  Gabung Sekarang
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
