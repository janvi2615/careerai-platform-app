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
  GraduationCap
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

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'prediction', label: 'Placement Prediction', icon: TrendingUp, badge: 'ML 92%', badgeColor: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' },
  { id: 'career_recommendations', label: 'Career Recommendations', icon: Compass },
  { id: 'skill_gap', label: 'Skill-Gap Analysis', icon: Target },
  { id: 'resume_analyzer', label: 'Resume ATS Analyzer', icon: FileText, badge: 'ATS 88', badgeColor: 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' },
  { id: 'roadmap', label: 'Learning Roadmap', icon: Map },
  { id: 'projects', label: 'Project Recommendations', icon: FolderGit2 },
  { id: 'tracker', label: 'Coding & Interviews', icon: CheckSquare },
  { id: 'analytics', label: 'Placement Analytics', icon: BarChart3 },
  { id: 'profile', label: 'Profile & Credentials', icon: User },
  { id: 'settings', label: 'Settings & Models', icon: Settings },
];

export const Sidebar: React.FC = () => {
  const { currentScreen, setCurrentScreen, studentProfile } = useCareer();

  return (
    <aside 
      id="app-sidebar"
      className="w-64 border-r border-slate-800 bg-slate-900/95 flex flex-col justify-between shrink-0 h-[calc(100vh-4rem)] sticky top-16"
    >
      {/* Platform Branding */}
      <div className="p-4 border-b border-slate-800/80">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-indigo-600 to-violet-700 shadow-md shadow-indigo-600/30 text-white">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-base tracking-tight text-white">CareerAI</span>
              <span className="text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">PRO</span>
            </div>
            <p className="text-[10px] text-slate-400">Career Intelligence Platform</p>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <nav id="sidebar-nav-menu" className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
        <div className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Core Intelligence
        </div>
        {NAV_ITEMS.slice(0, 5).map((item) => {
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
        {NAV_ITEMS.slice(5).map((item) => {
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
      </nav>

      {/* Bottom Target Goal Card */}
      <div className="p-3 border-t border-slate-800 bg-slate-900/60">
        <div 
          onClick={() => setCurrentScreen('career_recommendations')}
          className="cursor-pointer rounded-xl border border-slate-800 bg-slate-800/40 p-2.5 hover:border-indigo-500/40 hover:bg-slate-800/80 transition-all"
        >
          <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
            <span className="flex items-center gap-1 font-medium">
              <GraduationCap className="h-3 w-3 text-indigo-400" /> Target Role
            </span>
            <ChevronRight className="h-3 w-3 text-slate-500" />
          </div>
          <p className="text-xs font-semibold text-slate-200 truncate">{studentProfile.targetRole}</p>
          <div className="mt-2 flex items-center justify-between text-[10px]">
            <span className="text-slate-400">DSA Rating: <strong className="text-emerald-400">{studentProfile.dsaRating}</strong></span>
            <span className="text-slate-400">CGPA: <strong className="text-indigo-400">{studentProfile.cgpa}</strong></span>
          </div>
        </div>
      </div>
    </aside>
  );
};
