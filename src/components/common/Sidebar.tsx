import React from 'react';
import { 
  LayoutDashboard, 
  TrendingUp, 
  Compass, 
  Target, 
  FileText, 
  Map, 
  FolderGit2, 
  CheckSquare, 
  BarChart3, 
  User, 
  Settings,
  Sparkles,
  ChevronRight,
  GraduationCap,
  LogOut,
  ShieldCheck
} from 'lucide-react';
import { useCareer } from '../../context/CareerContext';
import { ActiveScreen } from '../../types';

interface NavItem {
  id: ActiveScreen;
  label: string;
  icon: React.ElementType;
  badge?: string;
  badgeColor?: string;
}

const BASE_NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'prediction', label: 'Placement Prediction', icon: TrendingUp },
  { id: 'career_recommendations', label: 'Career Recommendations', icon: Compass },
  { id: 'skill_gap', label: 'Skill-Gap Analysis', icon: Target },
  { id: 'resume_analyzer', label: 'Resume ATS Analyzer', icon: FileText },
  { id: 'roadmap', label: 'Learning Roadmap', icon: Map },
  { id: 'projects', label: 'Project Recommendations', icon: FolderGit2 },
  { id: 'tracker', label: 'Coding & Interviews', icon: CheckSquare },
  { id: 'analytics', label: 'Placement Analytics', icon: BarChart3 },
  { id: 'profile', label: 'Profile & Credentials', icon: User },
  { id: 'settings', label: 'Settings & Models', icon: Settings },
];

export const Sidebar: React.FC = () => {
  const { currentScreen, setCurrentScreen, studentProfile, predictionResult, resumeReport, resumeText, logout, authUser, isDemoMode } = useCareer();

  const navItems: NavItem[] = BASE_NAV_ITEMS.map((item) => {
    if (item.id === 'prediction') {
      return {
        ...item,
        badge: `ML ${predictionResult.overallProbability}%`,
        badgeColor: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
      };
    }
    if (item.id === 'resume_analyzer') {
      const hasResume = resumeText.trim().length > 0;
      return {
        ...item,
        badge: hasResume ? `ATS ${resumeReport.score}` : 'ATS --',
        badgeColor: hasResume
          ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
          : 'bg-slate-800 text-slate-400 border border-slate-700',
      };
    }
    return item;
  });

  const fallbackAvatar = isDemoMode
    ? '/assets/aistudio/imgpro_4dd94fa7.png'
    : `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(studentProfile.name || 'Student')}&backgroundColor=4f46e5`;

  return (
    <aside 
      id="app-sidebar"
      className="w-60 lg:w-64 border-r border-slate-800 bg-slate-900/95 flex flex-col justify-between shrink-0 h-full min-h-0 select-none"
    >
      {/* Platform Branding */}
      <div className="p-4 border-b border-slate-800/80 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-indigo-600 to-violet-700 shadow-md shadow-indigo-600/30 text-white shrink-0">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-base tracking-tight text-white">CareerAI</span>
              <span className="text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">PRO</span>
            </div>
            <p className="text-[10px] text-slate-400 truncate">Career Intelligence Platform</p>
          </div>
        </div>
      </div>

      {/* Navigation Links - Fully scrollable on any viewport height */}
      <nav id="sidebar-nav-menu" className="flex-1 min-h-0 overflow-y-auto px-3 py-3 space-y-1 overscroll-contain focus:outline-none">
        <div className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Core Intelligence
        </div>
        {navItems.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const isActive = currentScreen === item.id;
          return (
            <button
              key={item.id}
              id={`nav-link-${item.id}`}
              onClick={() => setCurrentScreen(item.id)}
              className={`w-full flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-sm shadow-indigo-700/30 font-semibold'
                  : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2.5 truncate">
                <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span className="truncate">{item.label}</span>
              </div>
              {item.badge && (
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono font-medium ${item.badgeColor}`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}

        <div className="pt-3 px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Execution & Prep
        </div>
        {navItems.slice(5).map((item) => {
          const Icon = item.icon;
          const isActive = currentScreen === item.id;
          return (
            <button
              key={item.id}
              id={`nav-link-${item.id}`}
              onClick={() => setCurrentScreen(item.id)}
              className={`w-full flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-sm shadow-indigo-700/30 font-semibold'
                  : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2.5 truncate">
                <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span className="truncate">{item.label}</span>
              </div>
              {item.badge && (
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono font-medium ${item.badgeColor}`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}

        {/* Platform Admin Console Link (Strictly visible only to authenticated Admins) */}
        {authUser?.role === 'admin' && (
          <div className="pt-3 border-t border-slate-800/80 mt-2">
            <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5 text-rose-400" />
              <span>Platform Admin</span>
            </div>
            <button
              id="nav-link-admin"
              onClick={() => setCurrentScreen('admin')}
              className={`w-full flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium transition-all ${
                currentScreen === 'admin'
                  ? 'bg-gradient-to-r from-rose-600 to-indigo-600 text-white shadow-sm shadow-rose-900/40 font-semibold'
                  : 'text-rose-300 hover:bg-rose-950/30 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2.5 truncate">
                <ShieldCheck className={`h-4 w-4 shrink-0 ${currentScreen === 'admin' ? 'text-white' : 'text-rose-400'}`} />
                <span className="truncate">Admin Console</span>
              </div>
              <span className="text-[10px] px-1.5 py-0.5 rounded font-mono font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                ADMIN
              </span>
            </button>
          </div>
        )}
      </nav>

      {/* Bottom User Profile & Target Goal Card */}
      <div className="p-3 border-t border-slate-800 bg-slate-900/60 shrink-0">
        <div 
          onClick={() => setCurrentScreen('profile')}
          className="cursor-pointer rounded-xl border border-slate-800 bg-slate-800/40 p-2.5 hover:border-indigo-500/40 hover:bg-slate-800/80 transition-all"
          title="Click to view full profile & credentials"
        >
          <div className="flex items-center gap-2.5 mb-2">
            <img
              src={studentProfile.avatar || fallbackAvatar}
              alt={studentProfile.name}
              onError={(e) => {
                const target = e.currentTarget;
                target.onerror = null;
                target.src = fallbackAvatar;
              }}
              className="h-8 w-8 rounded-lg object-cover border border-indigo-500/40 shrink-0"
            />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-slate-100 truncate">{studentProfile.name}</p>
              <p className="text-[10px] text-indigo-400 truncate">{studentProfile.targetRole}</p>
            </div>
            <ChevronRight className="h-3.5 w-3.5 text-slate-500 shrink-0" />
          </div>
          <div className="flex items-center justify-between gap-1 text-[10px] pt-1.5 border-t border-slate-700/60">
            <div className="flex items-center gap-2 truncate">
              <span className="text-slate-400">DSA: <strong className="text-emerald-400">{studentProfile.problemsSolved} Qs</strong></span>
              <span className="text-slate-400">CGPA: <strong className="text-indigo-400">{studentProfile.cgpa}/10</strong></span>
            </div>
            <button
              id="sidebar-signout-btn"
              onClick={(e) => {
                e.stopPropagation();
                logout();
              }}
              className="text-[10px] text-slate-400 hover:text-rose-400 flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-700/50 transition-colors shrink-0"
              title="Sign out"
            >
              <LogOut className="h-3 w-3" />
              <span>Exit</span>
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};
