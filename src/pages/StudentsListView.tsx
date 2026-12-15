import React, { useState } from 'react';
import { Search, UserPlus, X } from 'lucide-react';
import { useLMS } from '../context/LMSContext';

export function StudentsListView() {
  const { state, addStudentToClass } = useLMS();
  const [search, setSearch] = useState('');
  const [classFilter, setClassFilter] = useState('all');

  const [addOpen, setAddOpen] = useState(false);
  const [targetClassId, setTargetClassId] = useState(state.classes[0]?.id ?? '');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [err, setErr] = useState('');

  const allStudents = state.users.filter((u) => u.role === 'siswa');

  const filteredStudents = allStudents.filter((st) => {
    const enrolledIn = state.classes.filter((c) => c.studentIds.includes(st.id));
    if (classFilter !== 'all' && !enrolledIn.some((c) => c.id === classFilter)) {
      return false;
    }
    if (
      search.trim() &&
      !st.fullName.toLowerCase().includes(search.toLowerCase()) &&
      !st.email.toLowerCase().includes(search.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    setErr('');
    if (!fullName.trim() || !email.trim() || !targetClassId) {
      setErr('Harap lengkapi kelas, nama lengkap, dan email siswa.');
      return;
    }
    const res = addStudentToClass(targetClassId, fullName, email);
    if (!res.ok) {
      setErr(res.error ?? 'Gagal menambahkan siswa.');
      return;
    }
    setFullName('');
    setEmail('');
    setAddOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">Daftar Siswa</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Kelola seluruh siswa yang tergabung di kelas Informatika SMK Kelas XI.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setAddOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors self-start whitespace-nowrap"
        >
          <UserPlus className="w-4 h-4" />
          Tambah Siswa
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama atau email siswa..."
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:border-blue-600 dark:focus:border-blue-500"
          />
        </div>
        <select
          value={classFilter}
          onChange={(e) => setClassFilter(e.target.value)}
          className="px-4 py-2.5 text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:border-blue-600 dark:focus:border-blue-500"
          aria-label="Filter kelas siswa"
        >
          <option value="all">Semua Kelas</option>
          {state.classes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 text-xs font-semibold text-slate-600 dark:text-slate-400">
                <th className="py-3 px-6">Nama Lengkap</th>
                <th className="py-3 px-4">Email & Username</th>
                <th className="py-3 px-4">Kelas Diikuti</th>
                <th className="py-3 px-6 text-right">Rata-Rata Nilai</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
              {filteredStudents.map((st) => {
                const enrolled = state.classes.filter((c) => c.studentIds.includes(st.id));
                const scores = [
                  ...state.submissions
                    .filter((s) => s.studentId === st.id && s.score !== undefined)
                    .map((s) => s.score as number),
                  ...state.quizAttempts.filter((q) => q.studentId === st.id).map((q) => q.score),
                ];
                const avg =
                  scores.length > 0
                    ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
                    : null;

                return (
                  <tr key={st.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="py-3.5 px-6 font-semibold text-slate-900 dark:text-slate-100">{st.fullName}</td>
                    <td className="py-3.5 px-4 text-xs text-slate-600 dark:text-slate-400">
                      {st.email} · @{st.username}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-700 dark:text-slate-300">
                      {enrolled.length > 0 ? enrolled.map((c) => c.name).join(', ') : 'Belum masuk kelas'}
                    </td>
                    <td className="py-3.5 px-6 text-right font-mono font-bold text-blue-700 dark:text-blue-400 tabular-nums">
                      {avg !== null ? avg : '—'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {addOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 dark:bg-slate-950/75 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">Tambahkan Siswa ke Kelas</h3>
              <button type="button" onClick={() => setAddOpen(false)} className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200">
                <X className="w-5 h-5" />
              </button>
            </div>
            {err && (
              <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 mb-3">
                {err}
              </div>
            )}
            <form onSubmit={handleAddStudent} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Pilih Kelas</label>
                <select
                  value={targetClassId}
                  onChange={(e) => setTargetClassId(e.target.value)}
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
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Contoh: Reza Kurniawan"
                  className="w-full px-3.5 py-2 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Email Siswa</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="reza@smkn1.sch.id"
                  className="w-full px-3.5 py-2 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAddOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg"
                >
                  Simpan Siswa
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
