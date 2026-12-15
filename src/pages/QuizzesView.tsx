import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Plus,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
import { useLMS } from '../context/LMSContext';
import { Quiz, QuizAttempt, QuizQuestion } from '../types/lms';

interface QuizzesViewProps {
  openCreateModalExternal?: boolean;
  onCloseCreateModalExternal?: () => void;
}

export function QuizzesView({
  openCreateModalExternal = false,
  onCloseCreateModalExternal,
}: QuizzesViewProps) {
  const { state, currentUser, createQuiz, submitQuizAttempt, showToast } = useLMS();
  const isTeacher = currentUser?.role === 'guru';

  // Active quiz taking state
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [finishedAttempt, setFinishedAttempt] = useState<QuizAttempt | null>(null);

  // Teacher inspection state
  const [inspectQuizId, setInspectQuizId] = useState<string | null>(null);

  // Create Quiz Modal
  const [createOpen, setCreateOpen] = useState(false);
  const isCreateVisible = createOpen || openCreateModalExternal;
  const [quizClassId, setQuizClassId] = useState(state.classes[0]?.id ?? '');
  const [quizTitle, setQuizTitle] = useState('');
  const [quizDesc, setQuizDesc] = useState('');
  const [quizDuration, setQuizDuration] = useState(15);
  const [draftQuestions, setDraftQuestions] = useState<QuizQuestion[]>([
    {
      id: 'draft-1',
      prompt: '',
      options: ['', '', '', ''],
      correctIndex: 0,
      explanation: '',
    },
  ]);

  const accessibleClasses = isTeacher
    ? state.classes
    : state.classes.filter((c) => currentUser && c.studentIds.includes(currentUser.id));
  const accessibleClassIds = accessibleClasses.map((c) => c.id);
  const visibleQuizzes = state.quizzes.filter((q) => accessibleClassIds.includes(q.classId));

  // Countdown timer when taking a quiz
  useEffect(() => {
    if (!activeQuiz || finishedAttempt) return;
    if (secondsLeft <= 0) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeQuiz, finishedAttempt, secondsLeft]);

  const startQuiz = (quiz: Quiz) => {
    setActiveQuiz(quiz);
    setCurrentIdx(0);
    setAnswers(new Array(quiz.questions.length).fill(-1));
    setSecondsLeft(quiz.durationMinutes * 60);
    setFinishedAttempt(null);
  };

  const handleFinishQuiz = () => {
    if (!activeQuiz) return;
    const attempt = submitQuizAttempt(activeQuiz.id, answers);
    setFinishedAttempt(attempt);
  };

  const closeCreateModal = () => {
    setCreateOpen(false);
    onCloseCreateModalExternal?.();
  };

  const addDraftQuestion = () => {
    setDraftQuestions((prev) => [
      ...prev,
      {
        id: `draft-${Date.now()}`,
        prompt: '',
        options: ['', '', '', ''],
        correctIndex: 0,
        explanation: '',
      },
    ]);
  };

  const updateDraftQuestion = (idx: number, patch: Partial<QuizQuestion>) => {
    setDraftQuestions((prev) => prev.map((q, i) => (i === idx ? { ...q, ...patch } : q)));
  };

  const updateDraftOption = (qIdx: number, optIdx: number, val: string) => {
    setDraftQuestions((prev) =>
      prev.map((q, i) => {
        if (i !== qIdx) return q;
        const nextOpts = [...q.options];
        nextOpts[optIdx] = val;
        return { ...q, options: nextOpts };
      })
    );
  };

  const handleCreateQuizSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quizTitle.trim() || !quizClassId) {
      showToast('error', 'Judul Kuis Wajib Diisi');
      return;
    }
    const validQuestions = draftQuestions.filter(
      (q) => q.prompt.trim() && q.options.every((o) => o.trim().length > 0)
    );
    if (validQuestions.length === 0) {
      showToast('error', 'Soal Belum Lengkap', 'Lengkapi minimal 1 soal beserta 4 pilihan jawabannya.');
      return;
    }

    createQuiz({
      classId: quizClassId,
      title: quizTitle,
      description: quizDesc || 'Evaluasi kompetensi Informatika SMK Kelas XI.',
      durationMinutes: quizDuration,
      questions: validQuestions.map((q, i) => ({
        ...q,
        id: `qq-${Date.now()}-${i}`,
        explanation: q.explanation.trim() || 'Sesuai konsep pada modul pembelajaran.',
      })),
    });

    setQuizTitle('');
    setQuizDesc('');
    setDraftQuestions([
      { id: 'draft-1', prompt: '', options: ['', '', '', ''], correctIndex: 0, explanation: '' },
    ]);
    closeCreateModal();
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // Interactive Quiz Taking / Result Screen
  if (activeQuiz) {
    if (finishedAttempt) {
      return (
        <div className="max-w-3xl space-y-6">
          <button
            type="button"
            onClick={() => {
              setActiveQuiz(null);
              setFinishedAttempt(null);
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Daftar Kuis
          </button>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
              <div>
                <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">Hasil Evaluasi Otomatis</p>
                <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">
                  {activeQuiz.title}
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Benar {finishedAttempt.correctCount} dari {finishedAttempt.totalQuestions} soal
                </p>
              </div>
              <div className="px-6 py-4 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-center shrink-0">
                <p className="text-xs text-blue-700 dark:text-blue-400 font-medium">Nilai Akhir</p>
                <p className="font-display text-4xl font-bold text-blue-800 dark:text-blue-300 tabular-nums mt-0.5">
                  {finishedAttempt.score}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                Pembahasan Jawaban
              </h2>
              {activeQuiz.questions.map((q, idx) => {
                const userAns = finishedAttempt.answers[idx];
                const isCorrect = userAns === q.correctIndex;
                return (
                  <div key={q.id} className="border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-2.5">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {idx + 1}. {q.prompt}
                      </p>
                      {isCorrect ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 shrink-0">
                          <CheckCircle2 className="w-4 h-4" />
                          Benar
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 dark:text-rose-400 shrink-0">
                          <XCircle className="w-4 h-4" />
                          Salah
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Jawaban Anda:{' '}
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        {userAns >= 0 ? `${String.fromCharCode(65 + userAns)}. ${q.options[userAns]}` : 'Tidak dijawab'}
                      </span>{' '}
                      · Kunci:{' '}
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                        {String.fromCharCode(65 + q.correctIndex)}. {q.options[q.correctIndex]}
                      </span>
                    </p>
                    <p className="text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-lg">
                      <span className="font-semibold">Pembahasan:</span> {q.explanation}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      );
    }

    const q = activeQuiz.questions[currentIdx];
    const answeredCount = answers.filter((a) => a >= 0).length;

    return (
      <div className="max-w-3xl space-y-6">
        <div className="flex items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-5 py-3.5">
          <div>
            <p className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">{activeQuiz.title}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              Soal {currentIdx + 1} dari {activeQuiz.questions.length} · Terjawab {answeredCount}
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 font-mono text-sm font-bold tabular-nums">
            <Clock className="w-4 h-4" />
            {formatTime(secondsLeft)}
          </div>
        </div>

        {/* Question Navigator */}
        <div className="flex flex-wrap items-center gap-2">
          {activeQuiz.questions.map((item, idx) => {
            const isCurrent = idx === currentIdx;
            const isAnswered = answers[idx] >= 0;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCurrentIdx(idx)}
                className={`w-9 h-9 rounded-lg font-mono text-xs font-bold border transition-colors ${
                  isCurrent
                    ? 'bg-blue-700 text-white border-blue-700'
                    : isAnswered
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        {/* Question Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-5">
          <p className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 leading-relaxed">
            {currentIdx + 1}. {q.prompt}
          </p>

          <div className="space-y-2.5">
            {q.options.map((opt, oIdx) => {
              const picked = answers[currentIdx] === oIdx;
              return (
                <button
                  key={oIdx}
                  type="button"
                  onClick={() =>
                    setAnswers((prev) => prev.map((v, i) => (i === currentIdx ? oIdx : v)))
                  }
                  className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-colors flex items-center gap-3 ${
                    picked
                      ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-600 dark:border-blue-500 text-blue-900 dark:text-blue-200 font-semibold'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className={`font-mono text-xs font-bold w-6 h-6 rounded-md flex items-center justify-center shrink-0 ${picked ? 'bg-blue-100 dark:bg-blue-900/70 text-blue-800 dark:text-blue-200' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'}`}>
                    {String.fromCharCode(65 + oIdx)}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40"
              >
                Sebelumnya
              </button>
              <button
                type="button"
                disabled={currentIdx === activeQuiz.questions.length - 1}
                onClick={() =>
                  setCurrentIdx((i) => Math.min(activeQuiz.questions.length - 1, i + 1))
                }
                className="px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40"
              >
                Berikutnya
              </button>
            </div>

            <button
              type="button"
              onClick={handleFinishQuiz}
              className="px-5 py-2.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors"
            >
              Selesai & Kumpulkan Kuis
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
            {isTeacher ? 'Kelola Kuis Pilihan Ganda' : 'Kuis Online Informatika'}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {isTeacher
              ? 'Buat kuis pilihan ganda dengan penilaian otomatis dan pantau capaian nilai siswa.'
              : 'Kerjakan kuis pilihan ganda secara interaktif untuk menguji pemahaman materi Anda.'}
          </p>
        </div>

        {isTeacher && (
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors self-start whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            Buat Kuis
          </button>
        )}
      </div>

      {/* Quiz Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visibleQuizzes.map((quiz) => {
          const cls = state.classes.find((c) => c.id === quiz.classId);
          const attempts = state.quizAttempts.filter((a) => a.quizId === quiz.id);
          const myLatestAttempt = currentUser
            ? attempts.find((a) => a.studentId === currentUser.id)
            : undefined;
          const isInspecting = inspectQuizId === quiz.id;

          return (
            <div key={quiz.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>{cls?.name ?? 'Kelas XI'}</span>
                  <span className="tabular-nums">
                    {quiz.questions.length} Soal · {quiz.durationMinutes} Menit
                  </span>
                </div>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100 mt-1.5">
                  {quiz.title}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">{quiz.description}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                {isTeacher ? (
                  <>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-600 dark:text-slate-400 tabular-nums">
                        {attempts.length} siswa telah mengerjakan
                      </span>
                      <button
                        type="button"
                        onClick={() => setInspectQuizId(isInspecting ? null : quiz.id)}
                        className="font-semibold text-blue-700 dark:text-blue-400 hover:underline"
                      >
                        {isInspecting ? 'Tutup Rekap' : 'Lihat Hasil Siswa'}
                      </button>
                    </div>
                    {isInspecting && (
                      <div className="p-3 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl space-y-2">
                        {attempts.length === 0 ? (
                          <p className="text-xs text-slate-500 dark:text-slate-400">Belum ada pengerjaan.</p>
                        ) : (
                          attempts.map((att) => {
                            const st = state.users.find((u) => u.id === att.studentId);
                            return (
                              <div key={att.id} className="flex items-center justify-between text-xs">
                                <span className="text-slate-800 dark:text-slate-200 font-medium">{st?.fullName ?? 'Siswa'}</span>
                                <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                                  {att.score}/100 ({att.correctCount}/{att.totalQuestions})
                                </span>
                              </div>
                            );
                          })
                        )}
                      </div>
                    )}
                  </>
                ) : (
                  <div className="flex items-center justify-between gap-3">
                    {myLatestAttempt ? (
                      <div className="text-xs">
                        <span className="text-slate-500 dark:text-slate-400">Nilai Terakhir: </span>
                        <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                          {myLatestAttempt.score}/100
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs text-blue-700 dark:text-blue-400 font-medium">Siap dikerjakan</span>
                    )}

                    <div className="flex items-center gap-2">
                      {myLatestAttempt && (
                        <button
                          type="button"
                          onClick={() => {
                            setActiveQuiz(quiz);
                            setFinishedAttempt(myLatestAttempt);
                          }}
                          className="px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800"
                        >
                          Pembahasan
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => startQuiz(quiz)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
                      >
                        <ClipboardCheck className="w-3.5 h-3.5" />
                        {myLatestAttempt ? 'Ulangi Kuis' : 'Mulai Kuis'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Quiz Modal (Teacher) */}
      {isCreateVisible && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 dark:bg-slate-950/75 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-2xl w-full p-6 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">Buat Kuis Pilihan Ganda</h3>
              <button type="button" onClick={closeCreateModal} className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateQuizSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Kelas</label>
                  <select
                    value={quizClassId}
                    onChange={(e) => setQuizClassId(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg"
                  >
                    {state.classes.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Durasi (Menit)</label>
                  <input
                    type="number"
                    min={5}
                    max={90}
                    value={quizDuration}
                    onChange={(e) => setQuizDuration(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Judul Kuis</label>
                <input
                  type="text"
                  value={quizTitle}
                  onChange={(e) => setQuizTitle(e.target.value)}
                  placeholder="Contoh: Kuis 3 — Latihan Ujian Basis Data & Jaringan"
                  className="w-full px-3.5 py-2 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Deskripsi Singkat</label>
                <input
                  type="text"
                  value={quizDesc}
                  onChange={(e) => setQuizDesc(e.target.value)}
                  placeholder="Instruksi singkat untuk siswa..."
                  className="w-full px-3.5 py-2 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg"
                />
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Daftar Pertanyaan</p>
                  <button
                    type="button"
                    onClick={addDraftQuestion}
                    className="text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline"
                  >
                    + Tambah Soal
                  </button>
                </div>

                {draftQuestions.map((dq, qIdx) => (
                  <div key={dq.id} className="p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Soal {qIdx + 1}</span>
                      {draftQuestions.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setDraftQuestions((prev) => prev.filter((_, i) => i !== qIdx))
                          }
                          className="text-rose-600 dark:text-rose-400 hover:text-rose-800 dark:hover:text-rose-300"
                          aria-label="Hapus soal"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    <input
                      type="text"
                      value={dq.prompt}
                      onChange={(e) => updateDraftQuestion(qIdx, { prompt: e.target.value })}
                      placeholder="Tuliskan pertanyaan pilihan ganda..."
                      className="w-full px-3 py-2 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {dq.options.map((opt, optIdx) => (
                        <input
                          key={optIdx}
                          type="text"
                          value={opt}
                          onChange={(e) => updateDraftOption(qIdx, optIdx, e.target.value)}
                          placeholder={`Opsi ${String.fromCharCode(65 + optIdx)}`}
                          className="px-3 py-1.5 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg"
                        />
                      ))}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <select
                        value={dq.correctIndex}
                        onChange={(e) =>
                          updateDraftQuestion(qIdx, { correctIndex: Number(e.target.value) })
                        }
                        className="px-3 py-1.5 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg"
                      >
                        <option value={0}>Kunci Jawaban: A</option>
                        <option value={1}>Kunci Jawaban: B</option>
                        <option value={2}>Kunci Jawaban: C</option>
                        <option value={3}>Kunci Jawaban: D</option>
                      </select>
                      <input
                        type="text"
                        value={dq.explanation}
                        onChange={(e) => updateDraftQuestion(qIdx, { explanation: e.target.value })}
                        placeholder="Pembahasan jawaban benar..."
                        className="sm:col-span-2 px-3 py-1.5 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg"
                      />
                    </div>
                  </div>
                ))}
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
                  Simpan & Publikasikan Kuis
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
