import React, { useState } from 'react';
import {
  ArrowLeft,
  Bell,
  BookOpen,
  Check,
  ClipboardCheck,
  Copy,
  FileText,
  Plus,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { useLMS } from '../context/LMSContext';
import { LMSClass } from '../types/lms';

interface ClassesViewProps {
  openCreateModalExternal?: boolean;
  onCloseCreateModalExternal?: () => void;
  onOpenMaterial: (materialId: string) => void;
  onNavigateTab: (tab: 'materi' | 'tugas' | 'kuis') => void;
}

export function ClassesView({
  openCreateModalExternal = false,
  onCloseCreateModalExternal,
  onOpenMaterial,
  onNavigateTab,
}: ClassesViewProps) {
  const {
    state,
    currentUser,
    createClass,
    joinClassByCode,
    addStudentToClass,
    createAnnouncement,
    showToast,
  } = useLMS();

  const isTeacher = currentUser?.role === 'guru';
  const [selectedClassId, setSelectedClassId] = useState<string | null>(null);
  const [detailTab, setDetailTab] = useState<'materi' | 'tugas' | 'kuis' | 'siswa' | 'aktivitas'>('materi');

  // Create class modal
  const [createOpen, setCreateOpen] = useState(false);
  const isCreateModalVisible = createOpen || openCreateModalExternal;
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('Informatika SMK Kelas XI');
  const [grade, setGrade] = useState('Kelas XI');
  const [description, setDescription] = useState('');
  const [code, setCode] = useState(`INF-XI-${Math.floor(100 + Math.random() * 900)}`);
  const [createError, setCreateError] = useState('');

  // Join class modal (student)
  const [joinOpen, setJoinOpen] = useState(false);
  const [joinCode, setJoinCode] = useState('');
  const [joinError, setJoinError] = useState('');

  // Add student inline
  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [studentError, setStudentError] = useState('');

  // Announcement inline
  const [annTitle, setAnnTitle] = useState('');
  const [annContent, setAnnContent] = useState('');

  const visibleClasses: LMSClass[] = isTeacher
    ? state.classes
    : state.classes.filter((c) => currentUser && c.studentIds.includes(currentUser.id));

  const activeClass = state.classes.find((c) => c.id === selectedClassId) ?? null;

  const closeCreateModal = () => {
    setCreateOpen(false);
    onCloseCreateModalExternal?.();
    setCreateError('');
  };

  const handleCreateClass = (e: React.FormEvent) => {
    e.preventDefault();
    setCreateError('');
    if (!name.trim() || !subject.trim() || !code.trim()) {
      setCreateError('Nama kelas, mata pelajaran, dan kode kelas wajib diisi.');
      return;
    }
    const res = createClass({
      name,
      subject,
      grade,
      description: description || `Kelas pembelajaran ${subject} (${name})`,
      code,
    });
    if (!res.ok) {
      setCreateError(res.error ?? 'Gagal membuat kelas.');
      return;
    }
    setName('');
    setDescription('');
    setCode(`INF-XI-${Math.floor(100 + Math.random() * 900)}`);
    closeCreateModal();
  };

  const handleJoinClass = (e: React.FormEvent) => {
    e.preventDefault();
    setJoinError('');
    if (!joinCode.trim()) {
      setJoinError('Masukkan kode kelas terlebih dahulu.');
      return;
    }
    const res = joinClassByCode(joinCode);
    if (!res.ok) {
      setJoinError(res.error ?? 'Kode kelas tidak ditemukan.');
      return;
    }
    setJoinCode('');
    setJoinOpen(false);
  };

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeClass) return;
    setStudentError('');
    if (!studentName.trim() || !studentEmail.trim()) {
      setStudentError('Nama lengkap dan email siswa wajib diisi.');
      return;
    }
    const res = addStudentToClass(activeClass.id, studentName, studentEmail);
    if (!res.ok) {
      setStudentError(res.error ?? 'Gagal menambahkan siswa.');
      return;
    }
    setStudentName('');
    setStudentEmail('');
  };

  const handlePostAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeClass || !annTitle.trim() || !annContent.trim()) return;
    createAnnouncement(activeClass.id, annTitle, annContent);
    setAnnTitle('');
    setAnnContent('');
  };

  const handleCopyCode = (classCode: string) => {
    navigator.clipboard?.writeText(classCode);
    showToast('success', `Kode ${classCode} Disalin`);
  };

  // Detail View for a single Class
  if (activeClass) {
    const classMaterials = state.materials.filter((m) => m.classId === activeClass.id);
    const classAssignments = state.assignments.filter((a) => a.classId === activeClass.id);
    const classQuizzes = state.quizzes.filter((q) => q.classId === activeClass.id);
    const classStudents = state.users.filter((u) => activeClass.studentIds.includes(u.id));
    const classActivities = state.activities.filter((act) => act.classId === activeClass.id);
    const classAnnouncements = state.announcements.filter((ann) => ann.classId === activeClass.id);

    return (
      <div className="space-y-6">
        <button
          type="button"
          onClick={() => setSelectedClassId(null)}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Daftar Kelas
        </button>

        {/* Class Header */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-medium text-blue-700 dark:text-blue-400">
              {activeClass.subject} · {activeClass.grade}
            </div>
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">
              {activeClass.name}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 max-w-2xl">{activeClass.description}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl">
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Kode Kelas</p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="font-mono text-sm font-bold text-slate-900 dark:text-slate-100">{activeClass.code}</span>
                <button
                  type="button"
                  onClick={() => handleCopyCode(activeClass.code)}
                  className="text-blue-700 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300"
                  aria-label="Salin kode kelas"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl">
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Peserta</p>
              <p className="font-mono text-sm font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-0.5">
                {classStudents.length} Siswa
              </p>
            </div>
          </div>
        </div>

        {/* Sub-navigation Tabs */}
        <div className="flex items-center gap-1 p-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-x-auto">
          {(
            [
              { id: 'materi', label: `Materi (${classMaterials.length})` },
              { id: 'tugas', label: `Tugas (${classAssignments.length})` },
              { id: 'kuis', label: `Kuis (${classQuizzes.length})` },
              { id: 'siswa', label: `Siswa (${classStudents.length})` },
              { id: 'aktivitas', label: 'Aktivitas & Pengumuman' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setDetailTab(tab.id)}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                detailTab === tab.id
                  ? 'bg-blue-700 text-white'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Contents */}
        {detailTab === 'materi' && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">Materi Kelas</h2>
              {isTeacher && (
                <button
                  type="button"
                  onClick={() => onNavigateTab('materi')}
                  className="text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline"
                >
                  + Kelola & Tambah Materi
                </button>
              )}
            </div>
            {classMaterials.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">Belum ada materi pada kelas ini.</p>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {classMaterials.map((mat) => (
                  <div key={mat.id} className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Modul {mat.topicOrder} · {mat.estimatedMinutes} menit
                      </p>
                      <p className="font-display text-sm font-bold text-slate-900 dark:text-slate-100 mt-0.5">{mat.title}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenMaterial(mat.id)}
                      className="px-3.5 py-1.5 text-xs font-semibold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900/60 rounded-lg whitespace-nowrap"
                    >
                      Buka Modul
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {detailTab === 'tugas' && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">Daftar Tugas Kelas</h2>
              <button
                type="button"
                onClick={() => onNavigateTab('tugas')}
                className="text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline"
              >
                Buka Halaman Tugas
              </button>
            </div>
            {classAssignments.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">Belum ada tugas pada kelas ini.</p>
            ) : (
              <div className="space-y-3">
                {classAssignments.map((tgs) => (
                  <div key={tgs.id} className="p-4 border border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-800/40 rounded-xl">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">{tgs.title}</p>
                      <span className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">Tenggat: {tgs.dueDate}</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 whitespace-pre-line">{tgs.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {detailTab === 'kuis' && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">Daftar Kuis Online</h2>
              <button
                type="button"
                onClick={() => onNavigateTab('kuis')}
                className="text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline"
              >
                Buka Halaman Kuis
              </button>
            </div>
            {classQuizzes.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">Belum ada kuis pada kelas ini.</p>
            ) : (
              <div className="space-y-3">
                {classQuizzes.map((q) => (
                  <div key={q.id} className="p-4 border border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-800/40 rounded-xl flex items-center justify-between gap-4">
                    <div>
                      <p className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">{q.title}</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        {q.questions.length} Soal Pilihan Ganda · Durasi {q.durationMinutes} menit
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigateTab('kuis')}
                      className="px-3.5 py-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 border border-emerald-200 dark:border-emerald-800 rounded-lg whitespace-nowrap"
                    >
                      Lihat Kuis
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {detailTab === 'siswa' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className={isTeacher ? 'lg:col-span-7' : 'lg:col-span-12'}>
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100 mb-4">
                  Daftar Siswa Terdaftar
                </h2>
                {classStudents.length === 0 ? (
                  <p className="text-sm text-slate-500 dark:text-slate-400">Belum ada siswa bergabung di kelas ini.</p>
                ) : (
                  <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    {classStudents.map((st, idx) => (
                      <div key={st.id} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                        <div>
                          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {idx + 1}. {st.fullName}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">{st.email} · @{st.username}</p>
                        </div>
                        <span className="text-xs text-emerald-700 dark:text-emerald-400 font-medium inline-flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" />
                          Aktif
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {isTeacher && (
              <div className="lg:col-span-5">
                <form onSubmit={handleAddStudent} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 space-y-4">
                  <div className="flex items-center gap-2">
                    <UserPlus className="w-4 h-4 text-blue-700 dark:text-blue-400" />
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">Tambahkan Siswa</h3>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Masukkan nama dan email siswa untuk mendaftarkannya langsung ke kelas ini.
                  </p>
                  {studentError && (
                    <div className="p-2.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300">
                      {studentError}
                    </div>
                  )}
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Nama Lengkap Siswa</label>
                    <input
                      type="text"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Contoh: Raka Mahendra"
                      className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg outline-none focus:border-blue-600 dark:focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Email Siswa</label>
                    <input
                      type="email"
                      value={studentEmail}
                      onChange={(e) => setStudentEmail(e.target.value)}
                      placeholder="raka@smkn1.sch.id"
                      className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg outline-none focus:border-blue-600 dark:focus:border-blue-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg"
                  >
                    Tambahkan ke Kelas
                  </button>
                </form>
              </div>
            )}
          </div>
        )}

        {detailTab === 'aktivitas' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100 inline-flex items-center gap-2">
                <Bell className="w-4 h-4 text-blue-700 dark:text-blue-400" />
                Pengumuman Kelas
              </h2>
              {isTeacher && (
                <form onSubmit={handlePostAnnouncement} className="p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl space-y-3">
                  <input
                    type="text"
                    value={annTitle}
                    onChange={(e) => setAnnTitle(e.target.value)}
                    placeholder="Judul pengumuman..."
                    className="w-full px-3 py-2 text-xs border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 outline-none focus:border-blue-600 dark:focus:border-blue-500"
                  />
                  <textarea
                    rows={2}
                    value={annContent}
                    onChange={(e) => setAnnContent(e.target.value)}
                    placeholder="Tulis informasi untuk siswa kelas ini..."
                    className="w-full px-3 py-2 text-xs border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 outline-none focus:border-blue-600 dark:focus:border-blue-500"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg"
                  >
                    Kirim Pengumuman
                  </button>
                </form>
              )}
              <div className="space-y-3">
                {classAnnouncements.map((ann) => (
                  <div key={ann.id} className="p-3.5 border border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-800/40 rounded-lg">
                    <p className="text-xs font-bold text-slate-900 dark:text-slate-100">{ann.title}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{ann.content}</p>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1.5">{ann.createdAt}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100 mb-4">Riwayat Aktivitas Siswa</h2>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {classActivities.length === 0 ? (
                  <p className="text-xs text-slate-500 dark:text-slate-400">Belum ada aktivitas tercatat.</p>
                ) : (
                  classActivities.map((act) => (
                    <div key={act.id} className="py-3 first:pt-0 last:pb-0">
                      <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">{act.actorName}</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{act.action}</p>
                      <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">{act.timestamp}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
            {isTeacher ? 'Kelola Kelas Saya' : 'Kelas yang Diikuti'}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {isTeacher
              ? 'Buat kelas baru, bagikan kode kelas ke siswa, serta kelola materi dan tugas di setiap kelas.'
              : 'Lihat daftar kelas Anda atau gabung ke kelas baru menggunakan kode dari guru.'}
          </p>
        </div>

        {isTeacher ? (
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors self-start whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            Buat Kelas Baru
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setJoinOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors self-start whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            Gabung Kelas
          </button>
        )}
      </div>

      {/* Class Cards Grid */}
      {visibleClasses.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-10 text-center">
          <p className="text-base font-semibold text-slate-800 dark:text-slate-200">Belum ada kelas</p>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {isTeacher
              ? 'Mulai dengan membuat kelas Informatika SMK Kelas XI pertama Anda.'
              : 'Klik "Gabung Kelas" dan masukkan kode kelas dari guru Anda.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleClasses.map((cls) => {
            const matCount = state.materials.filter((m) => m.classId === cls.id).length;
            const tgsCount = state.assignments.filter((a) => a.classId === cls.id).length;
            const quizCount = state.quizzes.filter((q) => q.classId === cls.id).length;

            return (
              <div
                key={cls.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
              >
                <div>
                  <div className="h-2 bg-gradient-to-r from-blue-700 to-emerald-600" />
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span>{cls.subject}</span>
                      <span className="font-mono font-semibold text-blue-700 dark:text-blue-400">{cls.code}</span>
                    </div>
                    <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100 mt-1.5">
                      {cls.name}
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed line-clamp-3">
                      {cls.description}
                    </p>

                    <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 grid grid-cols-3 gap-2 text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                        {cls.studentIds.length} Siswa
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <BookOpen className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                        {matCount} Materi
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <FileText className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                        {tgsCount + quizCount} Evaluasi
                      </span>
                    </div>
                  </div>
                </div>

                <div className="px-6 py-3.5 bg-slate-50 dark:bg-slate-800/60 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => handleCopyCode(cls.code)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    Salin Kode
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedClassId(cls.id)}
                    className="px-4 py-1.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
                  >
                    {isTeacher ? 'Kelola Kelas' : 'Masuk Kelas'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Create Class Modal (Teacher) */}
      {isCreateModalVisible && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 dark:bg-slate-950/75 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">Buat Kelas Baru</h3>
              <button type="button" onClick={closeCreateModal} className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200">
                <X className="w-5 h-5" />
              </button>
            </div>

            {createError && (
              <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 mb-3">
                {createError}
              </div>
            )}

            <form onSubmit={handleCreateClass} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Nama Kelas</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Informatika XI MM 1"
                  className="w-full px-3.5 py-2 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg outline-none focus:border-blue-600 dark:focus:border-blue-500"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Mata Pelajaran</label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg outline-none focus:border-blue-600 dark:focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Tingkat</label>
                  <input
                    type="text"
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg outline-none focus:border-blue-600 dark:focus:border-blue-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Kode Kelas untuk Siswa</label>
                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                  className="w-full px-3.5 py-2 text-sm font-mono uppercase bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg outline-none focus:border-blue-600 dark:focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Deskripsi Kelas</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Tuliskan deskripsi singkat fokus materi kelas ini..."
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
                  Simpan Kelas
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Join Class Modal (Student) */}
      {joinOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 dark:bg-slate-950/75 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">Gabung Kelas</h3>
              <button type="button" onClick={() => setJoinOpen(false)} className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
              Contoh kode tersedia untuk dicoba: <span className="font-mono font-semibold text-blue-700 dark:text-blue-400">INF-XI-RPL2</span>
            </p>
            {joinError && (
              <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 mb-3">
                {joinError}
              </div>
            )}
            <form onSubmit={handleJoinClass} className="space-y-4">
              <input
                type="text"
                value={joinCode}
                onChange={(e) => setJoinCode(e.target.value)}
                placeholder="Masukkan kode kelas..."
                className="w-full px-3.5 py-2.5 text-sm font-mono uppercase bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg outline-none focus:border-blue-600 dark:focus:border-blue-500"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setJoinOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg"
                >
                  Gabung Kelas
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
