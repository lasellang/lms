import { useState } from 'react';
import { Download } from 'lucide-react';
import { HorizontalBarComparison, ScoreTrendChart } from '../components/charts/ProgressCharts';
import { useLMS } from '../context/LMSContext';

export function ReportsView() {
  const { state, currentUser, showToast } = useLMS();
  const isTeacher = currentUser?.role === 'guru';

  const [selectedClassId, setSelectedClassId] = useState<string>('all');

  if (!currentUser) return null;

  // Teacher Report View
  if (isTeacher) {
    const targetClasses =
      selectedClassId === 'all'
        ? state.classes
        : state.classes.filter((c) => c.id === selectedClassId);

    const targetClassIds = targetClasses.map((c) => c.id);
    const studentIds = Array.from(new Set(targetClasses.flatMap((c) => c.studentIds)));
    const classMaterials = state.materials.filter((m) => targetClassIds.includes(m.classId));
    const classAssignments = state.assignments.filter((a) => targetClassIds.includes(a.classId));
    const classQuizzes = state.quizzes.filter((q) => targetClassIds.includes(q.classId));

    const rows = studentIds.map((sid) => {
      const student = state.users.find((u) => u.id === sid);
      const subScores = state.submissions
        .filter(
          (s) =>
            s.studentId === sid &&
            s.score !== undefined &&
            classAssignments.some((a) => a.id === s.assignmentId)
        )
        .map((s) => s.score as number);

      const quizScores = state.quizAttempts
        .filter((qa) => qa.studentId === sid && classQuizzes.some((q) => q.id === qa.quizId))
        .map((qa) => qa.score);

      const avgTask =
        subScores.length > 0
          ? Math.round(subScores.reduce((a, b) => a + b, 0) / subScores.length)
          : null;
      const avgQuiz =
        quizScores.length > 0
          ? Math.round(quizScores.reduce((a, b) => a + b, 0) / quizScores.length)
          : null;

      const allCombined = [...subScores, ...quizScores];
      const overallAvg =
        allCombined.length > 0
          ? Math.round(allCombined.reduce((a, b) => a + b, 0) / allCombined.length)
          : 0;

      const doneMatCount = classMaterials.filter((m) =>
        m.completedByStudentIds.includes(sid)
      ).length;
      const matPct =
        classMaterials.length > 0 ? Math.round((doneMatCount / classMaterials.length) * 100) : 0;

      return {
        id: sid,
        name: student?.fullName ?? 'Siswa',
        email: student?.email ?? '-',
        avgTask,
        avgQuiz,
        overallAvg,
        matPct,
        doneMatCount,
      };
    });

    const classAvgAll =
      rows.length > 0
        ? Math.round(rows.reduce((acc, r) => acc + r.overallAvg, 0) / rows.length)
        : 0;
    const avgCompletion =
      rows.length > 0
        ? Math.round(rows.reduce((acc, r) => acc + r.matPct, 0) / rows.length)
        : 0;

    const handleDownloadCSV = () => {
      const headers = [
        'Nama Siswa',
        'Email',
        'Rata-Rata Tugas',
        'Rata-Rata Kuis',
        'Rata-Rata Akhir',
        'Penyelesaian Materi (%)',
      ];
      const csvRows = rows.map((r) => [
        `"${r.name}"`,
        r.email,
        r.avgTask ?? '-',
        r.avgQuiz ?? '-',
        r.overallAvg,
        `${r.matPct}%`,
      ]);
      const csvString = [headers.join(','), ...csvRows.map((e) => e.join(','))].join('\n');
      const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `laporan_nilai_lms_alisha_amaliah.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showToast('success', 'Laporan CSV Diunduh', 'Rekap nilai siswa berhasil diekspor.');
    };

    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
              Nilai dan Laporan Belajar
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Rekapitulasi nilai tugas, nilai kuis, rata-rata capaian, dan persentase penyelesaian materi siswa.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={selectedClassId}
              onChange={(e) => setSelectedClassId(e.target.value)}
              className="px-3.5 py-2 text-xs sm:text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg outline-none focus:border-blue-600 dark:focus:border-blue-500"
              aria-label="Filter kelas laporan"
            >
              <option value="all">Semua Kelas</option>
              {state.classes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleDownloadCSV}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              Unduh CSV
            </button>
          </div>
        </div>

        {/* Summary Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <p className="text-xs text-slate-500 dark:text-slate-400">Total Siswa Dievaluasi</p>
            <p className="font-display text-3xl font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-1.5">
              {rows.length}
            </p>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <p className="text-xs text-slate-500 dark:text-slate-400">Rata-Rata Nilai Kelas</p>
            <p className="font-display text-3xl font-bold text-blue-700 dark:text-blue-400 tabular-nums mt-1.5">
              {classAvgAll}
            </p>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <p className="text-xs text-slate-500 dark:text-slate-400">Rata-Rata Penyelesaian Materi</p>
            <p className="font-display text-3xl font-bold text-emerald-700 dark:text-emerald-400 tabular-nums mt-1.5">
              {avgCompletion}%
            </p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6">
            <ScoreTrendChart
              data={rows.map((r) => ({ label: r.name.split(' ')[0], score: r.overallAvg }))}
              title="Grafik Perbandingan Nilai Akhir Siswa"
            />
          </div>

          <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6">
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 mb-4">
              Persentase Penyelesaian Materi
            </h3>
            <HorizontalBarComparison
              items={rows.map((r) => ({
                label: r.name,
                value: r.matPct,
                detail: `${r.doneMatCount}/${classMaterials.length} modul`,
              }))}
            />
          </div>
        </div>

        {/* Grade Table */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">Daftar Nilai Siswa</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 text-xs font-semibold text-slate-600 dark:text-slate-400">
                  <th className="py-3 px-6">Nama Siswa</th>
                  <th className="py-3 px-4 text-right">Rata-Rata Tugas</th>
                  <th className="py-3 px-4 text-right">Rata-Rata Kuis</th>
                  <th className="py-3 px-4 text-right">Nilai Akhir</th>
                  <th className="py-3 px-6 text-right">Penyelesaian Materi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                {rows.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="py-3.5 px-6">
                      <p className="font-semibold text-slate-900 dark:text-slate-100">{r.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{r.email}</p>
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">
                      {r.avgTask ?? '—'}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">
                      {r.avgQuiz ?? '—'}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums font-bold text-blue-700 dark:text-blue-400">
                      {r.overallAvg}
                    </td>
                    <td className="py-3.5 px-6 text-right font-mono tabular-nums text-emerald-700 dark:text-emerald-400 font-semibold">
                      {r.matPct}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // Student Personal Report View
  const myClasses = state.classes.filter((c) => c.studentIds.includes(currentUser.id));
  const myClassIds = myClasses.map((c) => c.id);
  const myMaterials = state.materials.filter((m) => myClassIds.includes(m.classId));
  const doneMaterials = myMaterials.filter((m) => m.completedByStudentIds.includes(currentUser.id));
  const matPct = myMaterials.length > 0 ? Math.round((doneMaterials.length / myMaterials.length) * 100) : 0;

  const mySubs = state.submissions.filter(
    (s) => s.studentId === currentUser.id && s.score !== undefined
  );
  const myQuizAttempts = state.quizAttempts.filter((a) => a.studentId === currentUser.id);

  const records = [
    ...mySubs.map((s) => ({
      title: state.assignments.find((a) => a.id === s.assignmentId)?.title ?? 'Tugas',
      kind: 'Tugas',
      date: s.gradedAt ?? s.submittedAt,
      score: s.score as number,
    })),
    ...myQuizAttempts.map((qa) => ({
      title: state.quizzes.find((q) => q.id === qa.quizId)?.title ?? 'Kuis',
      kind: 'Kuis',
      date: qa.completedAt,
      score: qa.score,
    })),
  ];

  const avgPersonal =
    records.length > 0
      ? Math.round(records.reduce((acc, r) => acc + r.score, 0) / records.length)
      : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
          Nilai dan Kemajuan Belajar Saya
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Pantau nilai tugas, hasil kuis, rata-rata capaian, serta progres penyelesaian modul Informatika.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Rata-Rata Nilai</p>
          <p className="font-display text-3xl font-bold text-blue-700 dark:text-blue-400 tabular-nums mt-1.5">
            {avgPersonal > 0 ? avgPersonal : '—'}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Penyelesaian Materi</p>
          <p className="font-display text-3xl font-bold text-emerald-700 dark:text-emerald-400 tabular-nums mt-1.5">
            {matPct}%
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
            {doneMaterials.length} dari {myMaterials.length} materi
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Total Evaluasi Dinilai</p>
          <p className="font-display text-3xl font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-1.5">
            {records.length}
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6">
        <ScoreTrendChart
          data={records.map((r, i) => ({
            label: `${r.kind} ${i + 1}`,
            score: r.score,
          }))}
          title="Grafik Perkembangan Nilai Pribadi"
        />
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">Rincian Nilai Tugas & Kuis</h2>
        </div>
        {records.length === 0 ? (
          <p className="p-6 text-sm text-slate-500 dark:text-slate-400">Belum ada tugas atau kuis yang dinilai.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 text-xs font-semibold text-slate-600 dark:text-slate-400">
                  <th className="py-3 px-6">Evaluasi</th>
                  <th className="py-3 px-4">Kategori</th>
                  <th className="py-3 px-4">Tanggal</th>
                  <th className="py-3 px-6 text-right">Nilai</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                {records.map((rec, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="py-3.5 px-6 font-medium text-slate-900 dark:text-slate-100">{rec.title}</td>
                    <td className="py-3.5 px-4 text-xs text-slate-600 dark:text-slate-400">{rec.kind}</td>
                    <td className="py-3.5 px-4 text-xs text-slate-500 dark:text-slate-400 tabular-nums">{rec.date}</td>
                    <td className="py-3.5 px-6 text-right font-mono font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                      {rec.score}/100
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
