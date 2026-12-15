import React, { useState } from 'react';
import { RotateCcw, Save } from 'lucide-react';
import { useLMS } from '../context/LMSContext';

export function SettingsView() {
  const { currentUser, updateProfile, resetDemoData } = useLMS();
  const [fullName, setFullName] = useState(currentUser?.fullName ?? '');
  const [email, setEmail] = useState(currentUser?.email ?? '');
  const [school, setSchool] = useState(currentUser?.school ?? '');

  if (!currentUser) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !school.trim()) return;
    updateProfile({ fullName, email, school });
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">Pengaturan Akun</h1>
        <p className="text-sm text-slate-600 mt-1">
          Perbarui informasi profil Anda atau atur ulang data simulasi demonstrasi.
        </p>
      </div>

      <form onSubmit={handleSave} className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <h2 className="font-display text-base font-bold text-slate-900">Profil Pengguna</h2>
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">Nama Lengkap</label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg outline-none focus:border-blue-600"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">Alamat Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg outline-none focus:border-blue-600"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">Nama Sekolah</label>
          <input
            type="text"
            value={school}
            onChange={(e) => setSchool(e.target.value)}
            className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg outline-none focus:border-blue-600"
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

      <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-base font-bold text-slate-900">Reset Data Simulasi</h2>
          <p className="text-xs text-slate-600 mt-1">
            Mengembalikan seluruh kelas, materi, tugas, kuis, dan nilai ke kondisi contoh awal untuk demonstrasi ulang.
          </p>
        </div>
        <button
          type="button"
          onClick={resetDemoData}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Data Demo
        </button>
      </div>
    </div>
  );
}
