export type UserRole = 'guru' | 'siswa';

export interface User {
  id: string;
  fullName: string;
  email: string;
  school: string;
  username: string;
  password: string;
  role: UserRole;
  avatarUrl?: string;
}

export interface LMSClass {
  id: string;
  name: string;
  subject: string;
  grade: string;
  description: string;
  code: string;
  teacherId: string;
  studentIds: string[];
  createdAt: string;
}

export type MathDiagramType =
  | 'flowchart'
  | 'stack_queue'
  | 'network'
  | 'database'
  | 'cipher'
  | 'custom';

export interface WorkedExample {
  question: string;
  steps: string[];
  answer: string;
}

export interface PracticeQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LearningMaterial {
  id: string;
  classId: string;
  title: string;
  topicOrder: number;
  estimatedMinutes: number;
  objectives: string[];
  summary: string;
  formulaHighlight: string;
  diagramType: MathDiagramType;
  examples: WorkedExample[];
  practiceQuestions: PracticeQuestion[];
  createdAt: string;
  completedByStudentIds: string[];
}

export interface Assignment {
  id: string;
  classId: string;
  title: string;
  description: string;
  dueDate: string;
  maxScore: number;
  createdAt: string;
}

export interface AssignmentSubmission {
  id: string;
  assignmentId: string;
  studentId: string;
  answerText: string;
  attachmentName?: string;
  submittedAt: string;
  score?: number;
  feedback?: string;
  gradedAt?: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  classId: string;
  title: string;
  description: string;
  durationMinutes: number;
  questions: QuizQuestion[];
  createdAt: string;
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  studentId: string;
  answers: number[];
  score: number;
  correctCount: number;
  totalQuestions: number;
  completedAt: string;
}

export interface Announcement {
  id: string;
  classId: string;
  authorId: string;
  title: string;
  content: string;
  createdAt: string;
}

export interface ActivityLog {
  id: string;
  classId: string;
  actorName: string;
  actorRole: UserRole;
  action: string;
  timestamp: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  description?: string;
}

export interface LMSState {
  users: User[];
  classes: LMSClass[];
  materials: LearningMaterial[];
  assignments: Assignment[];
  submissions: AssignmentSubmission[];
  quizzes: Quiz[];
  quizAttempts: QuizAttempt[];
  announcements: Announcement[];
  activities: ActivityLog[];
}
