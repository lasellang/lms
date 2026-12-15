import React, { useState } from 'react';
import {
  BarChart3,
  BookOpen,
  ClipboardCheck,
  FileText,
  FolderKanban,
  Home,
  LogOut,
  Menu,
  Settings,
  Users,
  X,
} from 'lucide-react';
import { BrandLogo, ResilientImage } from '../common/BrandLogo';
import { useLMS } from '../../context/LMSContext';

export type DashboardTab =
  | 'dashboard'
  | 'kelas'
  | 'materi'
  | 'tugas'
  | 'kuis'
  | 'siswa'
  | 'laporan'
  | 'pengaturan';

interface DashboardShellProps {
  activeTab: DashboardTab;
  onSelectTab: (tab: DashboardTab) => void;
  onLogoutToLanding: () => void;
  children: React.ReactNode;
}

export function DashboardShell({
  activeTab,
  onSelectTab,
  onLogoutToLanding,
  children,
}: DashboardShellProps) {
  const { currentUser, logout } = useLMS();
  const [drawerOpen, setDrawerOpen] = useState(false);

  if (!currentUser) return null;

  const isTeacher = currentUser.role === 'guru';

  const navItems: { id: DashboardTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = isTeacher
    ? [
        { id: 'dashboard', label: 'Dashboard', icon: Home },
        { id: 'kelas', label: 'Kelas Saya', icon: FolderKanban },
        { id: 'materi', label: 'Materi Pembelajaran', icon: BookOpen },
        { id: 'tugas', label: 'Tugas', icon: FileText },
        { id: 'kuis', label: 'Kuis', icon: ClipboardCheck },
        { id: 'siswa', label: 'Daftar Siswa', icon: Users },
        { id: 'laporan', label: 'Nilai dan Laporan', icon: BarChart3 },
        { id: 'pengaturan', label: 'Pengaturan', icon: Settings },
      ]
    : [
        { id: 'dashboard', label: 'Dashboard', icon: Home },
        { id: 'kelas', label: 'Kelas Saya', icon: FolderKanban },
        { id: 'materi', label: 'Materi Pembelajaran', icon: BookOpen },
        { id: 'tugas', label: 'Tugas', icon: FileText },
        { id: 'kuis', label: 'Kuis', icon: ClipboardCheck },
        { id: 'laporan', label: 'Nilai dan Laporan', icon: BarChart3 },
        { id: 'pengaturan', label: 'Pengaturan', icon: Settings },
      ];

  const activeTitle = navItems.find((n) => n.id === activeTab)?.label ?? 'Dashboard';

  const handleNavClick = (tab: DashboardTab) => {
    onSelectTab(tab);
    setDrawerOpen(false);
  };

  const handleLogout = () => {
    logout();
    onLogoutToLanding();
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-white border-r border-slate-200">
      <div className="h-16 px-5 flex items-center justify-between border-b border-slate-200 shrink-0">
        <BrandLogo />
        <button
          type="button"
          onClick={() => setDrawerOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
          aria-label="Tutup navigasi"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Menu utama dashboard">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                active
                  ? 'bg-blue-50 text-blue-800 font-semibold'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-blue-700' : 'text-slate-400'}`} />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-200 space-y-3 shrink-0">
        <div className="flex items-center gap-3">
          {currentUser.avatarUrl ? (
            <ResilientImage
              src={currentUser.avatarUrl}
              alt={currentUser.fullName}
              className="w-9 h-9 rounded-full object-cover border border-slate-200 shrink-0"
              fallbackTitle={currentUser.fullName.slice(0, 2)}
            />
          ) : (
            <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center font-display font-bold text-xs shrink-0">
              {currentUser.fullName
                .split(' ')
                .slice(0, 2)
                .map((s) => s[0])
                .join('')
                .toUpperCase()}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-slate-900 truncate">{currentUser.fullName}</p>
            <p className="text-[11px] text-slate-500 truncate">
              {isTeacher ? 'Guru Matematika' : 'Siswa Kelas XI'} · {currentUser.school}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          Keluar Akun
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <div className="relative w-72 max-w-[85vw] h-full z-10">
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main Viewport */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-20 h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden p-2 -ml-2 rounded-lg text-slate-600 hover:bg-slate-100"
              aria-label="Buka menu navigasi"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span>{isTeacher ? 'Portal Guru' : 'Portal Siswa'}</span>
                <span aria-hidden="true">/</span>
                <span className="text-slate-800 font-medium truncate">{activeTitle}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden sm:inline text-xs text-slate-600">
              {currentUser.fullName} ·{' '}
              <span className={isTeacher ? 'text-blue-700 font-medium' : 'text-emerald-700 font-medium'}>
                {isTeacher ? 'Guru' : 'Siswa'}
              </span>
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
