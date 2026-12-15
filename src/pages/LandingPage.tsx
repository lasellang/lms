import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  LineChart,
  Menu,
  Users,
  X,
} from 'lucide-react';
import { BrandLogo, ResilientImage } from '../components/common/BrandLogo';
import { ASSETS } from '../data/seedData';
import { UserRole } from '../types/lms';

interface LandingPageProps {
  onNavigateLogin: () => void;
  onNavigateRegister: () => void;
  onQuickDemo: (role: UserRole) => void;
}

export function LandingPage({
  onNavigateLogin,
  onNavigateRegister,
  onQuickDemo,
}: LandingPageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Top Bar: 3-zone contract */}
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a href="#beranda" className="shrink-0">
            <BrandLogo />
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300">
            <a
              href="#beranda"
              className="hover:text-blue-700 dark:hover:text-blue-400 hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0"
            >
              Beranda
            </a>
            <a
              href="#fitur"
              className="hover:text-blue-700 dark:hover:text-blue-400 hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0"
            >
              Fitur
            </a>
            <a
              href="#tentang"
              className="hover:text-blue-700 dark:hover:text-blue-400 hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0"
            >
              Tentang
            </a>
            <button
              type="button"
              onClick={onNavigateLogin}
              className="hover:text-blue-700 dark:hover:text-blue-400 hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0"
            >
              Login
            </button>
          </nav>

          <div className="hidden md:flex items-center shrink-0">
            <button
              type="button"
              onClick={onNavigateRegister}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Mulai Belajar
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 py-4 space-y-3">
            <a
              href="#beranda"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              Beranda
            </a>
            <a
              href="#fitur"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              Fitur
            </a>
            <a
              href="#tentang"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              Tentang
            </a>
            <div className="pt-2 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigateLogin();
                }}
                className="w-full py-2.5 text-sm font-semibold text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 rounded-lg"
              >
                Masuk ke LMS
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigateRegister();
                }}
                className="w-full py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg"
              >
                Mulai Belajar
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section id="beranda" className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400 mb-2">
                  Platform Pembelajaran · Informatika SMK Kelas XI
                </p>
                <h1
                  className="font-display font-bold tracking-tight text-slate-900 dark:text-slate-100 leading-[1.15] text-balance"
                  style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.25rem)' }}
                >
                  Belajar Informatika Lebih Mudah, Kapan Saja dan di Mana Saja
                </h1>
                <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                  LMS Alisha Amaliah membantu guru SMK mengelola kelas digital, menyajikan materi
                  algoritma, struktur data, dan jaringan dengan simulator interaktif, memberikan
                  tugas serta kuis otomatis, dan memantau perkembangan belajar siswa secara terukur.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={onNavigateRegister}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    Mulai Belajar
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onNavigateLogin}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    Masuk ke LMS
                  </button>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  <span>Akses Demo Langsung:</span>
                  <button
                    type="button"
                    onClick={() => onQuickDemo('guru')}
                    className="font-semibold text-blue-700 dark:text-blue-400 hover:underline underline-offset-4 whitespace-nowrap"
                  >
                    Coba Dashboard Guru
                  </button>
                  <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
                  <button
                    type="button"
                    onClick={() => onQuickDemo('siswa')}
                    className="font-semibold text-emerald-700 dark:text-emerald-400 hover:underline underline-offset-4 whitespace-nowrap"
                  >
                    Coba Dashboard Siswa
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="h-full min-h-[280px] sm:min-h-[360px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800">
                  <ResilientImage
                    src={ASSETS.heroClassroom}
                    alt="Suasana belajar Informatika SMK Kelas XI menggunakan tablet interaktif di LMS Alisha Amaliah"
                    className="w-full h-full object-cover"
                    fallbackTitle="Ruang Belajar Digital Informatika SMK Kelas XI"
                  />
                </div>
              </div>
            </div>

            {/* 4-column summary strip below hero */}
            <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <p className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                  5 Modul Inti
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Algoritma, Stack & Queue, Jaringan Komputer, SQL, dan Keamanan Siber
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                  Simulator Live
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Simulasi flowchart, tumpukan data, SQL, dan sandi interaktif di dalam modul
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                  Nilai Otomatis
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Koreksi kuis pilihan ganda instan lengkap dengan pembahasan
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                  Rekap Kelas
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Pantauan progres materi, tugas, dan grafik nilai tiap siswa SMK
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="fitur" className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-sm font-medium text-blue-700 dark:text-blue-400 mb-2">Fitur Unggulan</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100 text-balance">
                Dirancang khusus untuk alur mengajar dan belajar Informatika SMK
              </h2>
              <p className="mt-3 text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                Setiap fitur disusun ringkas agar guru dapat langsung membuat kelas dan siswa dapat
                mempelajari konsep komputasi secara visual.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
                      01. Kelas Digital Terstruktur
                    </span>
                    <Users className="w-5 h-5 text-blue-700 dark:text-blue-400" />
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
                    Kelola Banyak Kelas dengan Kode Masuk Instan
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                    Buat kelas per jurusan seperti XI TKJ 1 atau XI RPL 2, bagikan kode kelas unik,
                    pantau daftar siswa, dan kirim pengumuman kelas dalam satu tempat.
                  </p>
                </div>
                <div className="mt-6 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 h-56 sm:h-64 bg-slate-100 dark:bg-slate-800">
                  <ResilientImage
                    src={ASSETS.informatikaCoding}
                    alt="Meja belajar pemrograman, topologi jaringan, dan diagram alir Informatika di LMS Alisha Amaliah"
                    className="w-full h-full object-cover"
                    fallbackTitle="Visualisasi Informatika & Pemrograman Kelas XI"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-6">
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex-1">
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      02. Materi Interaktif
                    </span>
                    <BookOpen className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    Simulator Algoritma, Stack, SQL & Sandi Langsung
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Siswa tidak sekadar membaca teori. Mereka dapat menelusuri flowchart, mencoba
                    Push/Pop Stack, menyaring tabel SQL, hingga mengenkripsi teks Caesar Cipher.
                  </p>
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex-1">
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
                      03. Tugas & Kuis Online
                    </span>
                    <ClipboardCheck className="w-5 h-5 text-blue-700 dark:text-blue-400" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    Pengumpulan Tugas & Penilaian Kuis Otomatis
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Guru dapat menilai tugas beserta umpan balik tertulis, sementara kuis pilihan
                    ganda dihitung otomatis lengkap dengan kunci dan pembahasan.
                  </p>
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex-1">
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      04. Laporan Hasil Belajar
                    </span>
                    <LineChart className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    Grafik Perkembangan & Persentase Ketuntasan
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Rekap nilai tugas, nilai kuis, rata-rata kelas, hingga ekspor laporan CSV untuk
                    evaluasi pembelajaran semester.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About & Benefits Section */}
        <section id="tentang" className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400 mb-2">
                  Tentang LMS Alisha Amaliah
                </p>
                <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 text-balance">
                  Platform pembelajaran Informatika yang ringkas, ringan, dan siap pakai di sekolah kejuruan
                </h2>
                <p className="mt-4 text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                  Dikembangkan untuk mendukung transformasi pembelajaran digital di SMK, khususnya
                  mata pelajaran Informatika Kelas XI. Guru dapat mendemonstrasikan alur kelas
                  digital tanpa pengaturan teknis yang rumit.
                </p>

                <div className="mt-8 p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <p className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Ingin melihat langsung cara kerjanya?
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    Masuk ke ruang demo berisi kelas Informatika XI TKJ 1 lengkap dengan 5 modul,
                    tugas, dan kuis siap uji.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => onQuickDemo('guru')}
                      className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
                    >
                      Masuk Demo Guru
                    </button>
                    <button
                      type="button"
                      onClick={() => onQuickDemo('siswa')}
                      className="px-4 py-2 text-xs font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/70 border border-emerald-200 dark:border-emerald-800 rounded-lg transition-colors"
                    >
                      Masuk Demo Siswa
                    </button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border border-slate-200 dark:border-slate-800 rounded-2xl p-6 bg-slate-50 dark:bg-slate-800/40">
                  <div className="flex items-center gap-2.5 mb-4">
                    <GraduationCap className="w-5 h-5 text-blue-700 dark:text-blue-400" />
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                      Manfaat bagi Guru
                    </h3>
                  </div>
                  <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-blue-700 dark:text-blue-400 shrink-0 mt-0.5" />
                      <span>Menyusun kelas, materi, tugas, dan kuis dalam satu dashboard terpusat.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-blue-700 dark:text-blue-400 shrink-0 mt-0.5" />
                      <span>Menghemat waktu koreksi melalui perhitungan nilai kuis otomatis.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-blue-700 dark:text-blue-400 shrink-0 mt-0.5" />
                      <span>Memantau antrean tugas yang belum diperiksa dan progres tiap siswa.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-blue-700 dark:text-blue-400 shrink-0 mt-0.5" />
                      <span>Mengunduh laporan rekap nilai kelas secara langsung ke format CSV.</span>
                    </li>
                  </ul>
                </div>

                <div className="border border-slate-200 dark:border-slate-800 rounded-2xl p-6 bg-slate-50 dark:bg-slate-800/40">
                  <div className="flex items-center gap-2.5 mb-4">
                    <BookOpen className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                      Manfaat bagi Siswa
                    </h3>
                  </div>
                  <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>Bergabung ke kelas cukup menggunakan kode kelas dari guru.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>Memahami konsep Algoritma, Struktur Data, Jaringan, dan SQL dengan simulator.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>Melihat nilai kuis, pembahasan soal, dan umpan balik tugas secara transparan.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>Melacak persentase penyelesaian materi dari ponsel, tablet, maupun komputer.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="bg-slate-900 dark:bg-slate-950 border-t border-slate-800 text-slate-300 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-display text-base font-bold text-white">LMS Alisha Amaliah</p>
            <p className="text-xs text-slate-400 mt-1">
              Platform Pembelajaran Digital Informatika SMK Kelas XI
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400">
            <a href="#beranda" className="hover:text-white transition-colors">Beranda</a>
            <a href="#fitur" className="hover:text-white transition-colors">Fitur</a>
            <a href="#tentang" className="hover:text-white transition-colors">Tentang</a>
            <button type="button" onClick={onNavigateLogin} className="hover:text-white transition-colors">
              Login
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
