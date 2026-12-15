import React, { useState } from 'react';
import { Moon, RotateCcw, Save, Sun } from 'lucide-react';
import { useLMS } from '../context/LMSContext';

export function SettingsView() {
  const { currentUser, theme, setTheme, toggleTheme, updateProfile, resetDemoData } = useLMS();
  const [fullName, setFullName] = useState(currentUser?.fullName ?? '');
  const [email, setEmail] = useState(currentUser?.email ?? '');
  const [school, setSchool] = useState(currentUser?.school ?? '');

  if (!currentUser) return null;

  const isDark = theme === 'dark';

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !school.trim()) return;
    updateProfile({ fullName, email, school });
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
          Pengaturan Akun & Tampilan
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Atur tema mode gelap atau terang, perbarui profil Anda, atau kembalikan data simulasi.
        </p>
      </div>

      {/* Appearance / Dark Mode Card */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Tema Tampilan Aplikasi
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Pilih mode terang atau mode gelap agar nyaman dibaca. Preferensi tersimpan otomatis di browser.
            </p>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={isDark}
            aria-label="Aktifkan mode gelap"
            onClick={toggleTheme}
            className="inline-flex items-center gap-3 self-start sm:self-center py-1.5 px-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700/80 transition-colors shrink-0"
          >
            <span
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                isDark ? 'bg-blue-600' : 'bg-slate-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  isDark ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </span>
            <span className="text-xs font-semibold text-slate-800 dark:text-slate-100 pr-1.5 whitespace-nowrap">
              {isDark ? 'Mode Gelap' : 'Mode Terang'}
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <button
            type="button"
            onClick={() => setTheme('light')}
            className={`flex items-center gap-3 p-3.5 rounded-xl border text-left transition-colors ${
              !isDark
                ? 'bg-blue-50 border-blue-600 text-blue-900'
                : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Sun className={`w-5 h-5 shrink-0 ${!isDark ? 'text-blue-700' : 'text-slate-400'}`} />
            <div>
              <p className="text-xs font-bold">Mode Terang</p>
              <p className="text-[11px] opacity-80">Latar cerah untuk ruang kelas siang hari</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setTheme('dark')}
            className={`flex items-center gap-3 p-3.5 rounded-xl border text-left transition-colors ${
              isDark
                ? 'bg-blue-950/70 border-blue-500 text-blue-100'
                : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Moon className={`w-5 h-5 shrink-0 ${isDark ? 'text-blue-400' : 'text-slate-400'}`} />
            <div>
              <p className="text-xs font-bold">Mode Gelap</p>
              <p className="text-[11px] opacity-80">Nyaman di mata saat belajar malam hari</p>
            </div>
          </button>
        </div>
      </section>

      {/* Profile Form */}
      <form
        onSubmit={handleSave}
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4"
      >
        <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
          Profil Pengguna
        </h2>
        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            Nama Lengkap
          </label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full px-3.5 py-2 text-sm bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg outline-none focus:border-blue-600"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            Alamat Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3.5 py-2 text-sm bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg outline-none focus:border-blue-600"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            Nama Sekolah
          </label>
          <input
            type="text"
            value={school}
            onChange={(e) => setSchool(e.target.value)}
            className="w-full px-3.5 py-2 text-sm bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg outline-none focus:border-blue-600"
          />
        </div>
        <div className="pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg"
          >
            <Save className="w-4 h-4" />
            Simpan Perubahan
          </button>
        </div>
      </form>

      {/* Reset Demo Data */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
            Reset Data Simulasi
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Mengembalikan seluruh kelas, materi, tugas, kuis, dan nilai ke kondisi contoh awal untuk demonstrasi ulang.
          </p>
        </div>
        <button
          type="button"
          onClick={resetDemoData}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Data Demo
        </button>
      </div>
    </div>
  );
}
