import React, { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, GraduationCap, BookOpen, X } from 'lucide-react';
import { BrandLogo } from '../components/common/BrandLogo';
import { useLMS } from '../context/LMSContext';
import { UserRole } from '../types/lms';

interface AuthPagesProps {
  mode: 'login' | 'register';
  onSwitchMode: (mode: 'login' | 'register') => void;
  onBackLanding: () => void;
  onAuthSuccess: () => void;
}

export function AuthPages({
  mode,
  onSwitchMode,
  onBackLanding,
  onAuthSuccess,
}: AuthPagesProps) {
  const { login, loginAsDemo, register, resetPasswordSimulation } = useLMS();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetIdentifier, setResetIdentifier] = useState('');
  const [resetNewPass, setResetNewPass] = useState('');
  const [resetError, setResetError] = useState('');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [school, setSchool] = useState('');
  const [username, setUsername] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<UserRole>('siswa');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [regError, setRegError] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    if (!identifier.trim() || !password) {
      setLoginError('Harap isi nama pengguna/email dan kata sandi.');
      return;
    }
    const res = login(identifier, password);
    if (!res.ok) {
      setLoginError(res.error ?? 'Gagal masuk.');
      return;
    }
    onAuthSuccess();
  };

  const handleDemoLogin = (demoRole: UserRole) => {
    loginAsDemo(demoRole);
    onAuthSuccess();
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');

    if (
      !fullName.trim() ||
      !email.trim() ||
      !school.trim() ||
      !username.trim() ||
      !regPassword ||
      !confirmPassword
    ) {
      setRegError('Semua kolom pendaftaran wajib diisi lengkap.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setRegError('Format alamat email tidak valid.');
      return;
    }

    if (regPassword.length < 6) {
      setRegError('Kata sandi minimal terdiri dari 6 karakter.');
      return;
    }

    if (regPassword !== confirmPassword) {
      setRegError('Konfirmasi kata sandi tidak cocok.');
      return;
    }

    const res = register({
      fullName,
      email,
      school,
      username,
      password: regPassword,
      role,
    });

    if (!res.ok) {
      setRegError(res.error ?? 'Pendaftaran gagal.');
      return;
    }
    onAuthSuccess();
  };

  const handleResetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setResetError('');
    if (!resetIdentifier.trim() || resetNewPass.length < 6) {
      setResetError('Masukkan email/username terdaftar dan kata sandi baru minimal 6 karakter.');
      return;
    }
    const res = resetPasswordSimulation(resetIdentifier, resetNewPass);
    if (!res.ok) {
      setResetError(res.error ?? 'Gagal mengatur ulang kata sandi.');
      return;
    }
    setForgotOpen(false);
    setResetIdentifier('');
    setResetNewPass('');
  };

  const inputClass =
    'w-full px-3.5 py-2 text-sm bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:border-blue-600 outline-none';

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col">
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 sm:px-8 h-16 flex items-center justify-between">
        <button
          type="button"
          onClick={onBackLanding}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Beranda
        </button>
        <BrandLogo />
      </header>

      <main className="flex-1 flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
          <div className="lg:col-span-5 bg-blue-700 dark:bg-blue-900 text-white p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-blue-100 mb-2">
                LMS Alisha Amaliah · Informatika SMK Kelas XI
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold leading-snug text-balance">
                {mode === 'login'
                  ? 'Masuk ke Ruang Belajar Digital Anda'
                  : 'Buat Akun Guru atau Siswa LMS Alisha Amaliah'}
              </h1>
              <p className="mt-3 text-sm text-blue-100 leading-relaxed">
                Akses modul interaktif Algoritma, Struktur Data, Jaringan, Basis Data, dan Keamanan
                Siber, kumpulkan tugas, kerjakan kuis otomatis, serta pantau laporan belajar.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-blue-600 dark:border-blue-800 space-y-3">
              <p className="text-xs font-medium text-blue-100">
                Akses Cepat Simulasi Pelatihan (1-Klik):
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleDemoLogin('guru')}
                  className="flex items-center justify-between px-4 py-2.5 rounded-lg bg-white text-blue-900 hover:bg-blue-50 text-xs font-semibold transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-blue-700" />
                    Demo Guru: Alisha Amaliah
                  </span>
                  <span className="font-mono text-[11px] text-blue-700">alisha</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDemoLogin('siswa')}
                  className="flex items-center justify-between px-4 py-2.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 text-xs font-semibold transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-emerald-100" />
                    Demo Siswa: Nadia Putri
                  </span>
                  <span className="font-mono text-[11px] text-emerald-100">nadia</span>
                </button>
              </div>
              <p className="text-[11px] text-blue-200">
                Kata sandi akun simulasi: <span className="font-mono">password123</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-10">
            {mode === 'login' ? (
              <form onSubmit={handleLoginSubmit} className="space-y-5" noValidate>
                <div>
                  <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
                    Login ke LMS Alisha Amaliah
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    Masukkan nama pengguna atau email beserta kata sandi Anda.
                  </p>
                </div>

                {loginError && (
                  <div className="p-3.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-xs sm:text-sm text-rose-700 dark:text-rose-300">
                    {loginError}
                  </div>
                )}

                <div>
                  <label htmlFor="login-id" className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5">
                    Nama Pengguna atau Email
                  </label>
                  <input
                    id="login-id"
                    type="text"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="Contoh: alisha atau nadia@smkn1.sch.id"
                    className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:border-blue-600 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 outline-none"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label htmlFor="login-pass" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                      Kata Sandi
                    </label>
                    <button
                      type="button"
                      onClick={() => setForgotOpen(true)}
                      className="text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline"
                    >
                      Lupa kata sandi?
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      id="login-pass"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Masukkan kata sandi"
                      className="w-full px-3.5 py-2.5 pr-11 text-sm bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:border-blue-600 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                      aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
                >
                  Login
                </button>

                <p className="text-sm text-center text-slate-600 dark:text-slate-400 pt-2">
                  Belum memiliki akun?{' '}
                  <button
                    type="button"
                    onClick={() => onSwitchMode('register')}
                    className="font-semibold text-blue-700 dark:text-blue-400 hover:underline"
                  >
                    Daftar Sekarang
                  </button>
                </p>
              </form>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="space-y-4" noValidate>
                <div>
                  <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
                    Pendaftaran Akun Baru
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    Lengkapi data berikut untuk mulai menggunakan LMS Alisha Amaliah.
                  </p>
                </div>

                {regError && (
                  <div className="p-3.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-xs sm:text-sm text-rose-700 dark:text-rose-300">
                    {regError}
                  </div>
                )}

                <div>
                  <span className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5">
                    Daftar Sebagai
                  </span>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setRole('guru')}
                      className={`py-2.5 px-3 rounded-lg border text-sm font-semibold transition-colors ${
                        role === 'guru'
                          ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-600 text-blue-800 dark:text-blue-300'
                          : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
                      }`}
                    >
                      Guru
                    </button>
                    <button
                      type="button"
                      onClick={() => setRole('siswa')}
                      className={`py-2.5 px-3 rounded-lg border text-sm font-semibold transition-colors ${
                        role === 'siswa'
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-600 text-emerald-800 dark:text-emerald-300'
                          : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
                      }`}
                    >
                      Siswa
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="reg-name" className="block text-xs font-medium text-slate-800 dark:text-slate-200 mb-1">
                      Nama Lengkap
                    </label>
                    <input
                      id="reg-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Contoh: Budi Santoso"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="reg-email" className="block text-xs font-medium text-slate-800 dark:text-slate-200 mb-1">
                      Alamat Email
                    </label>
                    <input
                      id="reg-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@sekolah.sch.id"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="reg-school" className="block text-xs font-medium text-slate-800 dark:text-slate-200 mb-1">
                      Nama Sekolah
                    </label>
                    <input
                      id="reg-school"
                      type="text"
                      value={school}
                      onChange={(e) => setSchool(e.target.value)}
                      placeholder="SMK Negeri 1..."
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="reg-username" className="block text-xs font-medium text-slate-800 dark:text-slate-200 mb-1">
                      Nama Pengguna
                    </label>
                    <input
                      id="reg-username"
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="budisantoso"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="reg-pass" className="block text-xs font-medium text-slate-800 dark:text-slate-200 mb-1">
                      Kata Sandi
                    </label>
                    <div className="relative">
                      <input
                        id="reg-pass"
                        type={showRegPassword ? 'text' : 'password'}
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        placeholder="Minimal 6 karakter"
                        className={`${inputClass} pr-10`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowRegPassword((p) => !p)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-500 dark:text-slate-400"
                        aria-label="Tampilkan kata sandi"
                      >
                        {showRegPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="reg-confirm" className="block text-xs font-medium text-slate-800 dark:text-slate-200 mb-1">
                      Konfirmasi Kata Sandi
                    </label>
                    <input
                      id="reg-confirm"
                      type={showRegPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Ulangi kata sandi"
                      className={inputClass}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors mt-2"
                >
                  Daftar Sekarang
                </button>

                <p className="text-sm text-center text-slate-600 dark:text-slate-400 pt-1">
                  Sudah mempunyai akun?{' '}
                  <button
                    type="button"
                    onClick={() => onSwitchMode('login')}
                    className="font-semibold text-blue-700 dark:text-blue-400 hover:underline"
                  >
                    Masuk ke Halaman Login
                  </button>
                </p>
              </form>
            )}
          </div>
        </div>
      </main>

      {/* Forgot Password Modal */}
      {forgotOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 dark:bg-slate-950/70 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Atur Ulang Kata Sandi
              </h3>
              <button
                type="button"
                onClick={() => setForgotOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                aria-label="Tutup modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
              Masukkan nama pengguna atau email akun Anda untuk membuat kata sandi baru (simulasi).
            </p>
            {resetError && (
              <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 mb-3">
                {resetError}
              </div>
            )}
            <form onSubmit={handleResetSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Email atau Nama Pengguna
                </label>
                <input
                  type="text"
                  value={resetIdentifier}
                  onChange={(e) => setResetIdentifier(e.target.value)}
                  placeholder="Contoh: nadia atau alisha@smkn1.sch.id"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Kata Sandi Baru
                </label>
                <input
                  type="password"
                  value={resetNewPass}
                  onChange={(e) => setResetNewPass(e.target.value)}
                  placeholder="Minimal 6 karakter"
                  className={inputClass}
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setForgotOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg"
                >
                  Simpan Kata Sandi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
