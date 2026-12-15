import { ArrowRight, BookOpen, ClipboardCheck, FileText, Plus, Users } from 'lucide-react';
import { ScoreTrendChart } from '../components/charts/ProgressCharts';
import { useLMS } from '../context/LMSContext';
import { DashboardTab } from '../components/dashboard/DashboardShell';

interface TeacherOverviewProps {
  onNavigateTab: (tab: DashboardTab) => void;
  onOpenQuickAction: (action: 'class' | 'material' | 'assignment' | 'quiz') => void;
}

export function TeacherOverview({ onNavigateTab, onOpenQuickAction }: TeacherOverviewProps) {
  const { state, currentUser, showToast } = useLMS();

  const myClasses = state.classes.filter((c) => c.teacherId === currentUser?.id || state.classes.length > 0);
  const uniqueStudentIds = Array.from(new Set(myClasses.flatMap((c) => c.studentIds)));
  const pendingGradingCount = state.submissions.filter((s) => s.score === undefined).length;

  const allScores = [
    ...state.submissions.filter((s) => s.score !== undefined).map((s) => s.score as number),
    ...state.quizAttempts.map((a) => a.score),
  ];
  const averageScore =
    allScores.length > 0 ? Math.round(allScores.reduce((acc, v) => acc + v, 0) / allScores.length) : 0;

  // Build chart data per student average
  const chartData = uniqueStudentIds.slice(0, 6).map((sid) => {
    const student = state.users.find((u) => u.id === sid);
    const subScores = state.submissions
      .filter((s) => s.studentId === sid && s.score !== undefined)
      .map((s) => s.score as number);
    const quizScores = state.quizAttempts.filter((q) => q.studentId === sid).map((q) => q.score);
    const combined = [...subScores, ...quizScores];
    const avg = combined.length > 0 ? Math.round(combined.reduce((a, b) => a + b, 0) / combined.length) : 78;
    return {
      label: student?.fullName.split(' ')[0] ?? 'Siswa',
      score: avg,
    };
  });

  const handleCopyCode = (code: string) => {
    navigator.clipboard?.writeText(code);
    showToast('success', `Kode Kelas ${code} Disalin`, 'Bagikan kode ini kepada siswa untuk bergabung.');
  };

  return (
    <div className="space-y-6">
      {/* Header + Quick Action Buttons */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Selamat Datang, {currentUser?.fullName}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Ringkasan kelas Matematika SMK Kelas XI, antrean tugas, dan perkembangan belajar siswa.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onOpenQuickAction('class')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            Buat Kelas Baru
          </button>
          <button
            type="button"
            onClick={() => onOpenQuickAction('material')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors whitespace-nowrap"
          >
            <BookOpen className="w-3.5 h-3.5" />
            Tambah Materi
          </button>
          <button
            type="button"
            onClick={() => onOpenQuickAction('assignment')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors whitespace-nowrap"
          >
            <FileText className="w-3.5 h-3.5" />
            Buat Tugas
          </button>
          <button
            type="button"
            onClick={() => onOpenQuickAction('quiz')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors whitespace-nowrap"
          >
            <ClipboardCheck className="w-3.5 h-3.5" />
            Buat Kuis
          </button>
        </div>
      </div>

      {/* KPI Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">Jumlah Kelas Dikelola</p>
          <p className="font-display text-3xl font-bold text-slate-900 tabular-nums mt-2">
            {myClasses.length}
          </p>
          <p className="text-xs text-slate-600 mt-1">Aktif semester ini</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">Jumlah Siswa</p>
          <p className="font-display text-3xl font-bold text-slate-900 tabular-nums mt-2">
            {uniqueStudentIds.length}
          </p>
          <p className="text-xs text-slate-600 mt-1">Tergabung di seluruh kelas</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">Tugas Perlu Diperiksa</p>
          <p className="font-display text-3xl font-bold text-blue-700 tabular-nums mt-2">
            {pendingGradingCount}
          </p>
          <button
            type="button"
            onClick={() => onNavigateTab('tugas')}
            className="text-xs font-medium text-blue-700 hover:underline mt-1 inline-flex items-center gap-1"
          >
            Periksa pengumpulan
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">Rata-Rata Hasil Belajar</p>
          <p className="font-display text-3xl font-bold text-emerald-700 tabular-nums mt-2">
            {averageScore}
          </p>
          <p className="text-xs text-slate-600 mt-1">Skala 0 – 100 (Tugas & Kuis)</p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Chart & Classes */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
            <ScoreTrendChart
              data={chartData}
              title="Grafik Perkembangan Rata-Rata Nilai Siswa"
            />
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg font-bold text-slate-900">Daftar Kelas Terbaru</h2>
              <button
                type="button"
                onClick={() => onNavigateTab('kelas')}
                className="text-xs font-semibold text-blue-700 hover:underline"
              >
                Kelola Semua Kelas
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {myClasses.slice(0, 4).map((cls) => {
                const matCount = state.materials.filter((m) => m.classId === cls.id).length;
                return (
                  <div
                    key={cls.id}
                    className="border border-slate-200 rounded-xl p-4 hover:border-blue-300 transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="text-xs text-slate-500">
                        {cls.subject} · {cls.grade}
                      </div>
                      <h3 className="font-display text-base font-bold text-slate-900 mt-1">
                        {cls.name}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1.5 line-clamp-2">{cls.description}</p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                      <span className="text-slate-600 tabular-nums">
                        <Users className="w-3.5 h-3.5 inline mr-1 text-slate-400" />
                        {cls.studentIds.length} Siswa · {matCount} Materi
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyCode(cls.code)}
                        className="font-mono font-semibold text-blue-700 hover:underline"
                        title="Klik untuk menyalin kode kelas"
                      >
                        {cls.code}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Activity Feed */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
            <h2 className="font-display text-lg font-bold text-slate-900 mb-4">
              Ringkasan Aktivitas Pembelajaran
            </h2>
            <div className="divide-y divide-slate-100">
              {state.activities.slice(0, 6).map((act) => (
                <div key={act.id} className="py-3 first:pt-0 last:pb-0">
                  <p className="text-xs font-semibold text-slate-900">{act.actorName}</p>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{act.action}</p>
                  <p className="text-[11px] text-slate-400 mt-1">{act.timestamp}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
