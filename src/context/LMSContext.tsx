import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_LMS_STATE } from '../data/seedData';
import {
  ActivityLog,
  Announcement,
  Assignment,
  AssignmentSubmission,
  LMSClass,
  LMSState,
  LearningMaterial,
  Quiz,
  QuizAttempt,
  ToastMessage,
  User,
  UserRole,
} from '../types/lms';

const STORAGE_KEY = 'lms_alisha_state_v2';
const AUTH_USER_KEY = 'lms_alisha_active_user_v2';
const THEME_STORAGE_KEY = 'lms_alisha_theme_v1';

export type ThemeMode = 'light' | 'dark';

interface RegisterPayload {
  fullName: string;
  email: string;
  school: string;
  username: string;
  password: string;
  role: UserRole;
}

interface CreateClassPayload {
  name: string;
  subject: string;
  grade: string;
  description: string;
  code: string;
}

interface CreateMaterialPayload {
  classId: string;
  title: string;
  estimatedMinutes: number;
  objectives: string[];
  summary: string;
  formulaHighlight: string;
  diagramType: LearningMaterial['diagramType'];
  exampleQuestion: string;
  exampleSteps: string[];
  exampleAnswer: string;
  practicePrompt: string;
  practiceOptions: string[];
  practiceCorrectIndex: number;
  practiceExplanation: string;
}

interface CreateAssignmentPayload {
  classId: string;
  title: string;
  description: string;
  dueDate: string;
  maxScore: number;
}

interface CreateQuizPayload {
  classId: string;
  title: string;
  description: string;
  durationMinutes: number;
  questions: Quiz['questions'];
}

interface LMSContextValue {
  state: LMSState;
  currentUser: User | null;
  theme: ThemeMode;
  setTheme: (mode: ThemeMode) => void;
  toggleTheme: () => void;
  toasts: ToastMessage[];
  showToast: (type: ToastMessage['type'], title: string, description?: string) => void;
  dismissToast: (id: string) => void;
  login: (identifier: string, password: string) => { ok: boolean; error?: string; user?: User };
  loginAsDemo: (role: UserRole) => User;
  register: (payload: RegisterPayload) => { ok: boolean; error?: string; user?: User };
  logout: () => void;
  resetPasswordSimulation: (identifier: string, newPassword: string) => { ok: boolean; error?: string };
  updateProfile: (updates: Pick<User, 'fullName' | 'email' | 'school'>) => void;
  resetDemoData: () => void;
  createClass: (payload: CreateClassPayload) => { ok: boolean; error?: string; created?: LMSClass };
  joinClassByCode: (code: string) => { ok: boolean; error?: string; joined?: LMSClass };
  addStudentToClass: (classId: string, fullName: string, email: string) => { ok: boolean; error?: string };
  createMaterial: (payload: CreateMaterialPayload) => LearningMaterial;
  toggleMaterialCompleted: (materialId: string) => void;
  createAssignment: (payload: CreateAssignmentPayload) => Assignment;
  submitAssignment: (assignmentId: string, answerText: string, attachmentName?: string) => void;
  gradeSubmission: (submissionId: string, score: number, feedback: string) => void;
  createQuiz: (payload: CreateQuizPayload) => Quiz;
  submitQuizAttempt: (quizId: string, answers: number[]) => QuizAttempt;
  createAnnouncement: (classId: string, title: string, content: string) => void;
}

const LMSContext = createContext<LMSContextValue | null>(null);

function loadInitialState(): LMSState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as LMSState;
      if (parsed && Array.isArray(parsed.users) && Array.isArray(parsed.classes)) {
        return parsed;
      }
    }
  } catch {
    // Fallback to seed data if localStorage is unavailable or malformed
  }
  return INITIAL_LMS_STATE;
}

function loadActiveUserId(): string | null {
  try {
    return localStorage.getItem(AUTH_USER_KEY);
  } catch {
    return null;
  }
}

function loadInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'light';
}

export function LMSProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<LMSState>(loadInitialState);
  const [activeUserId, setActiveUserId] = useState<string | null>(loadActiveUserId);
  const [theme, setThemeState] = useState<ThemeMode>(loadInitialTheme);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors in restricted environments
    }
  }, [state]);

  useEffect(() => {
    try {
      if (activeUserId) {
        localStorage.setItem(AUTH_USER_KEY, activeUserId);
      } else {
        localStorage.removeItem(AUTH_USER_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [activeUserId]);

  const currentUser = state.users.find((u) => u.id === activeUserId) ?? null;

  const showToast = (type: ToastMessage['type'], title: string, description?: string) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, type, title, description }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const setTheme = (mode: ThemeMode) => {
    setThemeState(mode);
    showToast(
      'info',
      mode === 'dark' ? 'Mode Gelap Diaktifkan' : 'Mode Terang Diaktifkan',
      'Preferensi tampilan Anda tersimpan otomatis.'
    );
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const appendActivity = (
    prevState: LMSState,
    classId: string,
    actorName: string,
    actorRole: UserRole,
    action: string
  ): ActivityLog[] => {
    const newLog: ActivityLog = {
      id: `act-${Date.now()}`,
      classId,
      actorName,
      actorRole,
      action,
      timestamp: 'Baru saja',
    };
    return [newLog, ...prevState.activities].slice(0, 20);
  };

  const login = (identifier: string, password: string) => {
    const clean = identifier.trim().toLowerCase();
    const user = state.users.find(
      (u) => u.username.toLowerCase() === clean || u.email.toLowerCase() === clean
    );
    if (!user) {
      return { ok: false, error: 'Nama pengguna atau alamat email tidak ditemukan.' };
    }
    if (user.password !== password) {
      return { ok: false, error: 'Kata sandi yang dimasukkan salah. Silakan periksa kembali.' };
    }
    setActiveUserId(user.id);
    showToast('success', `Selamat datang kembali, ${user.fullName}`, `Masuk sebagai ${user.role === 'guru' ? 'Guru' : 'Siswa'}.`);
    return { ok: true, user };
  };

  const loginAsDemo = (role: UserRole) => {
    const targetId = role === 'guru' ? 'guru-1' : 'siswa-1';
    const user = state.users.find((u) => u.id === targetId) ?? state.users[0];
    setActiveUserId(user.id);
    showToast(
      'success',
      `Mode Demo ${role === 'guru' ? 'Guru' : 'Siswa'} Aktif`,
      `Anda masuk sebagai ${user.fullName}.`
    );
    return user;
  };

  const register = (payload: RegisterPayload) => {
    const cleanUsername = payload.username.trim().toLowerCase();
    const cleanEmail = payload.email.trim().toLowerCase();

    const duplicate = state.users.find(
      (u) => u.username.toLowerCase() === cleanUsername || u.email.toLowerCase() === cleanEmail
    );
    if (duplicate) {
      return { ok: false, error: 'Nama pengguna atau alamat email sudah terdaftar.' };
    }

    const newUser: User = {
      id: `${payload.role}-${Date.now()}`,
      fullName: payload.fullName.trim(),
      email: payload.email.trim(),
      school: payload.school.trim(),
      username: payload.username.trim(),
      password: payload.password,
      role: payload.role,
    };

    setState((prev) => {
      const updatedClasses =
        payload.role === 'siswa'
          ? prev.classes.map((cls, index) =>
              index === 0 ? { ...cls, studentIds: [...cls.studentIds, newUser.id] } : cls
            )
          : prev.classes;

      return {
        ...prev,
        users: [...prev.users, newUser],
        classes: updatedClasses,
      };
    });

    setActiveUserId(newUser.id);
    showToast('success', 'Pendaftaran Berhasil', `Akun ${newUser.fullName} telah dibuat.`);
    return { ok: true, user: newUser };
  };

  const logout = () => {
    setActiveUserId(null);
    showToast('info', 'Anda telah keluar dari LMS Alisha Amaliah.');
  };

  const resetPasswordSimulation = (identifier: string, newPassword: string) => {
    const clean = identifier.trim().toLowerCase();
    const target = state.users.find(
      (u) => u.username.toLowerCase() === clean || u.email.toLowerCase() === clean
    );
    if (!target) {
      return { ok: false, error: 'Akun dengan email atau nama pengguna tersebut tidak ditemukan.' };
    }
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === target.id ? { ...u, password: newPassword } : u)),
    }));
    showToast('success', 'Kata Sandi Diperbarui', 'Silakan masuk menggunakan kata sandi baru Anda.');
    return { ok: true };
  };

  const updateProfile = (updates: Pick<User, 'fullName' | 'email' | 'school'>) => {
    if (!currentUser) return;
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === currentUser.id ? { ...u, ...updates } : u)),
    }));
    showToast('success', 'Profil Disimpan', 'Informasi akun Anda berhasil diperbarui.');
  };

  const resetDemoData = () => {
    setState(INITIAL_LMS_STATE);
    if (currentUser) {
      const stillExists = INITIAL_LMS_STATE.users.some((u) => u.id === currentUser.id);
      if (!stillExists) {
        setActiveUserId(INITIAL_LMS_STATE.users[0].id);
      }
    }
    showToast('info', 'Data Simulasi Direset', 'Seluruh kelas, materi, tugas, dan nilai kembali ke data contoh awal.');
  };

  const createClass = (payload: CreateClassPayload) => {
    const cleanCode = payload.code.trim().toUpperCase();
    if (state.classes.some((c) => c.code.toUpperCase() === cleanCode)) {
      return { ok: false, error: 'Kode kelas sudah digunakan. Gunakan kode lain.' };
    }
    const newClass: LMSClass = {
      id: `kelas-${Date.now()}`,
      name: payload.name.trim(),
      subject: payload.subject.trim(),
      grade: payload.grade.trim() || 'Kelas XI',
      description: payload.description.trim(),
      code: cleanCode,
      teacherId: currentUser?.id ?? 'guru-1',
      studentIds: [],
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => ({
      ...prev,
      classes: [newClass, ...prev.classes],
      activities: appendActivity(
        prev,
        newClass.id,
        currentUser?.fullName ?? 'Guru',
        'guru',
        `Membuat kelas baru ${newClass.name} (${newClass.code})`
      ),
    }));
    showToast('success', 'Kelas Baru Dibuat', `${newClass.name} siap digunakan dengan kode ${newClass.code}.`);
    return { ok: true, created: newClass };
  };

  const joinClassByCode = (code: string) => {
    if (!currentUser) return { ok: false, error: 'Silakan login terlebih dahulu.' };
    const clean = code.trim().toUpperCase();
    const target = state.classes.find((c) => c.code.toUpperCase() === clean);
    if (!target) {
      return { ok: false, error: `Kode kelas "${clean}" tidak ditemukan. Periksa kembali kode dari guru Anda.` };
    }
    if (target.studentIds.includes(currentUser.id)) {
      return { ok: false, error: `Anda sudah tergabung dalam kelas ${target.name}.` };
    }
    setState((prev) => ({
      ...prev,
      classes: prev.classes.map((c) =>
        c.id === target.id ? { ...c, studentIds: [...c.studentIds, currentUser.id] } : c
      ),
      activities: appendActivity(
        prev,
        target.id,
        currentUser.fullName,
        'siswa',
        `Bergabung ke kelas ${target.name}`
      ),
    }));
    showToast('success', 'Berhasil Bergabung!', `Anda kini terdaftar di kelas ${target.name}.`);
    return { ok: true, joined: target };
  };

  const addStudentToClass = (classId: string, fullName: string, email: string) => {
    const cleanEmail = email.trim().toLowerCase();
    let targetUser = state.users.find((u) => u.email.toLowerCase() === cleanEmail && u.role === 'siswa');
    const targetClass = state.classes.find((c) => c.id === classId);
    if (!targetClass) return { ok: false, error: 'Kelas tidak ditemukan.' };

    if (targetUser && targetClass.studentIds.includes(targetUser.id)) {
      return { ok: false, error: 'Siswa tersebut sudah terdaftar di kelas ini.' };
    }

    if (!targetUser) {
      const baseUsername = cleanEmail.split('@')[0].replace(/[^a-z0-9]/g, '') || `siswa${Date.now()}`;
      targetUser = {
        id: `siswa-${Date.now()}`,
        fullName: fullName.trim(),
        email: email.trim(),
        school: currentUser?.school ?? 'SMK Negeri 1 Nusantara',
        username: `${baseUsername}${Math.floor(Math.random() * 90 + 10)}`,
        password: 'password123',
        role: 'siswa',
      };
    }

    const addedUser = targetUser;

    setState((prev) => {
      const userExists = prev.users.some((u) => u.id === addedUser.id);
      return {
        ...prev,
        users: userExists ? prev.users : [...prev.users, addedUser],
        classes: prev.classes.map((c) =>
          c.id === classId ? { ...c, studentIds: [...c.studentIds, addedUser.id] } : c
        ),
        activities: appendActivity(
          prev,
          classId,
          currentUser?.fullName ?? 'Guru',
          'guru',
          `Menambahkan siswa ${addedUser.fullName} ke kelas ${targetClass.name}`
        ),
      };
    });

    showToast('success', 'Siswa Ditambahkan', `${addedUser.fullName} berhasil masuk ke kelas ${targetClass.name}.`);
    return { ok: true };
  };

  const createMaterial = (payload: CreateMaterialPayload) => {
    const classMaterials = state.materials.filter((m) => m.classId === payload.classId);
    const newMaterial: LearningMaterial = {
      id: `mat-${Date.now()}`,
      classId: payload.classId,
      title: payload.title.trim(),
      topicOrder: classMaterials.length + 1,
      estimatedMinutes: payload.estimatedMinutes || 30,
      objectives: payload.objectives.filter((o) => o.trim().length > 0),
      summary: payload.summary.trim(),
      formulaHighlight: payload.formulaHighlight.trim() || 'y = f(x)',
      diagramType: payload.diagramType,
      examples: [
        {
          question: payload.exampleQuestion.trim(),
          steps: payload.exampleSteps.filter((s) => s.trim().length > 0),
          answer: payload.exampleAnswer.trim(),
        },
      ],
      practiceQuestions: [
        {
          id: `pq-${Date.now()}`,
          prompt: payload.practicePrompt.trim(),
          options: payload.practiceOptions,
          correctIndex: payload.practiceCorrectIndex,
          explanation: payload.practiceExplanation.trim(),
        },
      ],
      createdAt: new Date().toISOString().slice(0, 10),
      completedByStudentIds: [],
    };

    setState((prev) => ({
      ...prev,
      materials: [...prev.materials, newMaterial],
      activities: appendActivity(
        prev,
        payload.classId,
        currentUser?.fullName ?? 'Guru',
        'guru',
        `Menambahkan materi baru: ${newMaterial.title}`
      ),
    }));
    showToast('success', 'Materi Ditambahkan', `"${newMaterial.title}" telah dipublikasikan ke kelas.`);
    return newMaterial;
  };

  const toggleMaterialCompleted = (materialId: string) => {
    if (!currentUser) return;
    const mat = state.materials.find((m) => m.id === materialId);
    if (!mat) return;
    const alreadyDone = mat.completedByStudentIds.includes(currentUser.id);

    setState((prev) => ({
      ...prev,
      materials: prev.materials.map((m) =>
        m.id === materialId
          ? {
              ...m,
              completedByStudentIds: alreadyDone
                ? m.completedByStudentIds.filter((id) => id !== currentUser.id)
                : [...m.completedByStudentIds, currentUser.id],
            }
          : m
      ),
      activities: alreadyDone
        ? prev.activities
        : appendActivity(
            prev,
            mat.classId,
            currentUser.fullName,
            currentUser.role,
            `Menyelesaikan materi ${mat.title}`
          ),
    }));

    showToast(
      alreadyDone ? 'info' : 'success',
      alreadyDone ? 'Status Materi Diperbarui' : 'Materi Ditandai Selesai!',
      alreadyDone ? `${mat.title} ditandai belum selesai.` : `Progres belajar Anda pada "${mat.title}" telah dicatat.`
    );
  };

  const createAssignment = (payload: CreateAssignmentPayload) => {
    const newAssignment: Assignment = {
      id: `tgs-${Date.now()}`,
      classId: payload.classId,
      title: payload.title.trim(),
      description: payload.description.trim(),
      dueDate: payload.dueDate,
      maxScore: payload.maxScore || 100,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => ({
      ...prev,
      assignments: [newAssignment, ...prev.assignments],
      activities: appendActivity(
        prev,
        payload.classId,
        currentUser?.fullName ?? 'Guru',
        'guru',
        `Membuat tugas baru: ${newAssignment.title}`
      ),
    }));
    showToast('success', 'Tugas Dibuat', `"${newAssignment.title}" telah dikirim ke siswa.`);
    return newAssignment;
  };

  const submitAssignment = (assignmentId: string, answerText: string, attachmentName?: string) => {
    if (!currentUser) return;
    const assignment = state.assignments.find((a) => a.id === assignmentId);
    if (!assignment) return;

    const existing = state.submissions.find(
      (s) => s.assignmentId === assignmentId && s.studentId === currentUser.id
    );

    const newSub: AssignmentSubmission = {
      id: existing ? existing.id : `sub-${Date.now()}`,
      assignmentId,
      studentId: currentUser.id,
      answerText: answerText.trim(),
      attachmentName: attachmentName?.trim() || existing?.attachmentName,
      submittedAt: new Date().toISOString().slice(0, 10),
      score: existing?.score,
      feedback: existing?.feedback,
      gradedAt: existing?.gradedAt,
    };

    setState((prev) => ({
      ...prev,
      submissions: existing
        ? prev.submissions.map((s) => (s.id === existing.id ? newSub : s))
        : [newSub, ...prev.submissions],
      activities: appendActivity(
        prev,
        assignment.classId,
        currentUser.fullName,
        'siswa',
        `Mengumpulkan jawaban ${assignment.title}`
      ),
    }));
    showToast('success', 'Tugas Dikumpulkan', 'Jawaban Anda berhasil dikirim untuk diperiksa guru.');
  };

  const gradeSubmission = (submissionId: string, score: number, feedback: string) => {
    const targetSub = state.submissions.find((s) => s.id === submissionId);
    if (!targetSub) return;
    const assignment = state.assignments.find((a) => a.id === targetSub.assignmentId);
    const student = state.users.find((u) => u.id === targetSub.studentId);

    setState((prev) => ({
      ...prev,
      submissions: prev.submissions.map((s) =>
        s.id === submissionId
          ? {
              ...s,
              score,
              feedback: feedback.trim(),
              gradedAt: new Date().toISOString().slice(0, 10),
            }
          : s
      ),
      activities: assignment
        ? appendActivity(
            prev,
            assignment.classId,
            currentUser?.fullName ?? 'Guru',
            'guru',
            `Menilai tugas ${student?.fullName ?? 'Siswa'} (${score}/100)`
          )
        : prev.activities,
    }));
    showToast('success', 'Nilai Disimpan', `Nilai ${score} dan umpan balik untuk ${student?.fullName ?? 'siswa'} berhasil dicatat.`);
  };

  const createQuiz = (payload: CreateQuizPayload) => {
    const newQuiz: Quiz = {
      id: `kuis-${Date.now()}`,
      classId: payload.classId,
      title: payload.title.trim(),
      description: payload.description.trim(),
      durationMinutes: payload.durationMinutes || 15,
      questions: payload.questions,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => ({
      ...prev,
      quizzes: [newQuiz, ...prev.quizzes],
      activities: appendActivity(
        prev,
        payload.classId,
        currentUser?.fullName ?? 'Guru',
        'guru',
        `Membuat kuis baru: ${newQuiz.title}`
      ),
    }));
    showToast('success', 'Kuis Dipublikasikan', `"${newQuiz.title}" dengan ${newQuiz.questions.length} soal siap dikerjakan.`);
    return newQuiz;
  };

  const submitQuizAttempt = (quizId: string, answers: number[]) => {
    const quiz = state.quizzes.find((q) => q.id === quizId);
    if (!quiz) throw new Error('Quiz not found');
    const studentId = currentUser?.id ?? 'siswa-1';

    let correctCount = 0;
    quiz.questions.forEach((q, idx) => {
      if (answers[idx] === q.correctIndex) {
        correctCount += 1;
      }
    });
    const score = Math.round((correctCount / Math.max(1, quiz.questions.length)) * 100);

    const attempt: QuizAttempt = {
      id: `qa-${Date.now()}`,
      quizId,
      studentId,
      answers,
      score,
      correctCount,
      totalQuestions: quiz.questions.length,
      completedAt: new Date().toISOString().slice(0, 10),
    };

    setState((prev) => ({
      ...prev,
      quizAttempts: [attempt, ...prev.quizAttempts],
      activities: appendActivity(
        prev,
        quiz.classId,
        currentUser?.fullName ?? 'Siswa',
        currentUser?.role ?? 'siswa',
        `Menyelesaikan ${quiz.title} dengan nilai ${score}`
      ),
    }));
    showToast('success', `Kuis Selesai — Nilai ${score}`, `Anda menjawab benar ${correctCount} dari ${quiz.questions.length} soal.`);
    return attempt;
  };

  const createAnnouncement = (classId: string, title: string, content: string) => {
    const newAnn: Announcement = {
      id: `ann-${Date.now()}`,
      classId,
      authorId: currentUser?.id ?? 'guru-1',
      title: title.trim(),
      content: content.trim(),
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => ({
      ...prev,
      announcements: [newAnn, ...prev.announcements],
      activities: appendActivity(
        prev,
        classId,
        currentUser?.fullName ?? 'Guru',
        'guru',
        `Mengirim pengumuman: ${newAnn.title}`
      ),
    }));
    showToast('success', 'Pengumuman Terkirim', 'Pengumuman tampil di dashboard seluruh siswa kelas.');
  };

  return (
    <LMSContext.Provider
      value={{
        state,
        currentUser,
        theme,
        setTheme,
        toggleTheme,
        toasts,
        showToast,
        dismissToast,
        login,
        loginAsDemo,
        register,
        logout,
        resetPasswordSimulation,
        updateProfile,
        resetDemoData,
        createClass,
        joinClassByCode,
        addStudentToClass,
        createMaterial,
        toggleMaterialCompleted,
        createAssignment,
        submitAssignment,
        gradeSubmission,
        createQuiz,
        submitQuizAttempt,
        createAnnouncement,
      }}
    >
      {children}
    </LMSContext.Provider>
  );
}

export function useLMS() {
  const ctx = useContext(LMSContext);
  if (!ctx) throw new Error('useLMS must be used within LMSProvider');
  return ctx;
}
