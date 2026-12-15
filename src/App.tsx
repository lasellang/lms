import { useState } from 'react';
import { ToastContainer } from './components/common/ToastContainer';
import { DashboardShell, DashboardTab } from './components/dashboard/DashboardShell';
import { LMSProvider, useLMS } from './context/LMSContext';
import { AssignmentsView } from './pages/AssignmentsView';
import { AuthPages } from './pages/AuthPages';
import { ClassesView } from './pages/ClassesView';
import { LandingPage } from './pages/LandingPage';
import { MaterialsView } from './pages/MaterialsView';
import { QuizzesView } from './pages/QuizzesView';
import { ReportsView } from './pages/ReportsView';
import { SettingsView } from './pages/SettingsView';
import { StudentOverview } from './pages/StudentOverview';
import { StudentsListView } from './pages/StudentsListView';
import { TeacherOverview } from './pages/TeacherOverview';
import { UserRole } from './types/lms';

type PublicPage = 'landing' | 'login' | 'register';

function AppRouter() {
  const { currentUser, loginAsDemo } = useLMS();
  const [publicPage, setPublicPage] = useState<PublicPage>('landing');
  const [activeTab, setActiveTab] = useState<DashboardTab>('dashboard');
  const [pendingMaterialId, setPendingMaterialId] = useState<string | null>(null);
  const [quickModal, setQuickModal] = useState<'class' | 'material' | 'assignment' | 'quiz' | null>(null);

  const handleQuickDemo = (role: UserRole) => {
    loginAsDemo(role);
    setActiveTab('dashboard');
  };

  const handleOpenMaterial = (materialId: string) => {
    setPendingMaterialId(materialId);
    setActiveTab('materi');
  };

  const handleQuickAction = (action: 'class' | 'material' | 'assignment' | 'quiz') => {
    setQuickModal(action);
    if (action === 'class') setActiveTab('kelas');
    if (action === 'material') setActiveTab('materi');
    if (action === 'assignment') setActiveTab('tugas');
    if (action === 'quiz') setActiveTab('kuis');
  };

  if (!currentUser) {
    if (publicPage === 'login' || publicPage === 'register') {
      return (
        <AuthPages
          mode={publicPage}
          onSwitchMode={(m) => setPublicPage(m)}
          onBackLanding={() => setPublicPage('landing')}
          onAuthSuccess={() => setActiveTab('dashboard')}
        />
      );
    }

    return (
      <LandingPage
        onNavigateLogin={() => setPublicPage('login')}
        onNavigateRegister={() => setPublicPage('register')}
        onQuickDemo={handleQuickDemo}
      />
    );
  }

  const isTeacher = currentUser.role === 'guru';

  return (
    <DashboardShell
      activeTab={activeTab}
      onSelectTab={(tab) => {
        setQuickModal(null);
        setActiveTab(tab);
      }}
      onLogoutToLanding={() => {
        setActiveTab('dashboard');
        setPublicPage('landing');
      }}
    >
      {activeTab === 'dashboard' &&
        (isTeacher ? (
          <TeacherOverview
            onNavigateTab={setActiveTab}
            onOpenQuickAction={handleQuickAction}
          />
        ) : (
          <StudentOverview
            onNavigateTab={setActiveTab}
            onOpenMaterial={handleOpenMaterial}
          />
        ))}

      {activeTab === 'kelas' && (
        <ClassesView
          openCreateModalExternal={quickModal === 'class'}
          onCloseCreateModalExternal={() => setQuickModal(null)}
          onOpenMaterial={handleOpenMaterial}
          onNavigateTab={(t) => setActiveTab(t)}
        />
      )}

      {activeTab === 'materi' && (
        <MaterialsView
          initialMaterialId={pendingMaterialId}
          onClearInitialMaterial={() => setPendingMaterialId(null)}
          openCreateModalExternal={quickModal === 'material'}
          onCloseCreateModalExternal={() => setQuickModal(null)}
        />
      )}

      {activeTab === 'tugas' && (
        <AssignmentsView
          openCreateModalExternal={quickModal === 'assignment'}
          onCloseCreateModalExternal={() => setQuickModal(null)}
        />
      )}

      {activeTab === 'kuis' && (
        <QuizzesView
          openCreateModalExternal={quickModal === 'quiz'}
          onCloseCreateModalExternal={() => setQuickModal(null)}
        />
      )}

      {activeTab === 'siswa' && isTeacher && <StudentsListView />}

      {activeTab === 'laporan' && <ReportsView />}

      {activeTab === 'pengaturan' && <SettingsView />}
    </DashboardShell>
  );
}

export default function App() {
  return (
    <LMSProvider>
      <AppRouter />
      <ToastContainer />
    </LMSProvider>
  );
}
