import React, { useState } from 'react';
import { 
  Sparkles, 
  Search, 
  Bell, 
  Bot, 
  ChevronDown, 
  TrendingUp, 
  Compass, 
  Layers, 
  X,
  CheckCircle2,
  AlertCircle,
  Menu,
  LogOut,
  ShieldCheck
} from 'lucide-react';
import { useCareer } from '../../context/CareerContext';

interface HeaderProps {
  onToggleMobileMenu?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onToggleMobileMenu }) => {
  const { 
    currentScreen, 
    setCurrentScreen, 
    studentProfile, 
    predictionResult, 
    notifications, 
    markNotificationAsRead, 
    clearAllNotifications, 
    searchQuery, 
    setSearchQuery,
    setIsMockModalOpen,
    setActiveMockQuestion,
    mockQuestions,
    logout,
    authUser,
    isDemoMode
  } = useCareer();

  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  const handleStartQuickMock = () => {
    const randomQ = mockQuestions[Math.floor(Math.random() * mockQuestions.length)];
    setActiveMockQuestion(randomQ);
    setIsMockModalOpen(true);
  };

  return (
    <header id="app-header" className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-800 bg-slate-900/90 px-3 sm:px-4 md:px-6 backdrop-blur-md shrink-0">
      {/* Left: Mobile Menu & Brand & Search */}
      <div className="flex items-center gap-2 sm:gap-3 md:gap-4 flex-1 min-w-0 max-w-xl">
        {onToggleMobileMenu && (
          <button
            onClick={onToggleMobileMenu}
            className="md:hidden p-1.5 rounded-lg border border-slate-800 bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors shrink-0"
            aria-label="Open Navigation"
          >
            <Menu className="h-5 w-5" />
          </button>
        )}
        <div className="flex items-center gap-1.5 sm:hidden shrink-0">
          <span className="font-extrabold text-white text-sm tracking-tight">CareerAI</span>
        </div>
        <div className="relative w-full max-w-md hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            id="global-search-input"
            type="text"
            placeholder="Search roles, coding questions, companies, roadmaps..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-slate-700/80 bg-slate-800/80 pl-9 pr-8 py-1.5 text-xs md:text-sm text-slate-200 placeholder-slate-400 transition-all focus:border-indigo-500 focus:bg-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
          {searchQuery && (
            <button 
              id="clear-search-btn"
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Right: Intelligence Readiness Badge + Actions + Profile */}
      <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
        {/* ML Placement Readiness Pill */}
        <button
          id="header-readiness-chip"
          onClick={() => setCurrentScreen('prediction')}
          className="group flex items-center gap-1.5 sm:gap-2 rounded-full border border-indigo-500/30 bg-indigo-950/40 px-2.5 sm:px-3 py-1 text-xs transition-all hover:border-indigo-500/60 hover:bg-indigo-900/40 shrink-0"
          title="Click to view full ML Placement Prediction breakdown"
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-slate-300 hidden md:inline">Readiness:</span>
          <span className="font-semibold text-emerald-400">{predictionResult.overallProbability}%</span>
          <span className="text-[10px] text-indigo-300 font-mono hidden lg:inline">({studentProfile.collegeTier})</span>
        </button>

        {/* Quick Mock AI button */}
        <button
          id="header-quick-mock-btn"
          onClick={handleStartQuickMock}
          className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 px-2.5 sm:px-3 py-1.5 text-xs font-medium text-white shadow-sm shadow-indigo-600/20 transition-all hover:from-indigo-500 hover:to-violet-500 active:scale-95 shrink-0"
        >
          <Bot className="h-3.5 w-3.5 shrink-0" />
          <span className="hidden sm:inline">Mock AI Interview</span>
          <span className="sm:hidden">Mock</span>
        </button>

        {/* Platform Admin Console Quick Switcher */}
        {authUser?.role === 'admin' && (
          <button
            id="header-admin-btn"
            onClick={() => setCurrentScreen('admin')}
            className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all border shrink-0 ${
              currentScreen === 'admin'
                ? 'bg-rose-600 text-white border-rose-500 shadow-sm shadow-rose-900/40'
                : 'bg-rose-950/40 text-rose-300 border-rose-500/30 hover:bg-rose-900/50'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Admin Console</span>
            <span className="sm:hidden">Admin</span>
          </button>
        )}

        {/* Notification Bell with Dropdown */}
        <div className="relative">
          <button
            id="notifications-toggle-btn"
            onClick={() => setIsNotifOpen(!isNotifOpen)}
            className="relative rounded-lg border border-slate-800 bg-slate-800/80 p-2 text-slate-300 transition-colors hover:border-slate-700 hover:text-white"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          {isNotifOpen && (
            <div 
              id="notifications-popover" 
              className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl border border-slate-800 bg-slate-900 p-3 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-150"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
                <div className="flex items-center gap-1.5">
                  <Bell className="h-4 w-4 text-indigo-400" />
                  <span className="text-xs font-semibold text-slate-200">Placement Alerts & Deadlines</span>
                </div>
                {notifications.length > 0 && (
                  <button 
                    id="clear-all-notif-btn"
                    onClick={clearAllNotifications}
                    className="text-[11px] text-slate-400 hover:text-indigo-400 transition-colors"
                  >
                    Clear all
                  </button>
                )}
              </div>

              <div className="max-h-72 overflow-y-auto space-y-2">
                {notifications.length === 0 ? (
                  <div className="py-6 text-center text-xs text-slate-500">
                    No new alerts. All caught up!
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <div 
                      key={notif.id}
                      onClick={() => markNotificationAsRead(notif.id)}
                      className={`cursor-pointer rounded-lg p-2.5 transition-colors ${
                        notif.read ? 'bg-slate-800/40 opacity-70' : 'bg-slate-800/90 border border-slate-700/50'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className={`text-xs font-medium ${notif.type === 'urgent' ? 'text-rose-400' : notif.type === 'success' ? 'text-emerald-400' : 'text-indigo-300'}`}>
                          {notif.title}
                        </span>
                        <span className="text-[10px] text-slate-500 shrink-0">{notif.time}</span>
                      </div>
                      <p className="mt-1 text-[11px] text-slate-300 leading-relaxed">{notif.desc}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Mini Profile Trigger */}
        {(() => {
          const fallbackAvatar = isDemoMode
            ? '/assets/aistudio/imgpro_4dd94fa7.png'
            : `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(studentProfile.name || 'Student')}&backgroundColor=4f46e5`;

          return (
            <button
              id="header-profile-badge"
              onClick={() => setCurrentScreen('profile')}
              className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-800/50 p-1 pr-2 transition-colors hover:border-slate-700 hover:bg-slate-800"
            >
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
              <div className="hidden lg:block text-left text-xs">
                <p className="font-medium text-slate-200 leading-none truncate max-w-[130px]">{studentProfile.name}</p>
                <p className="text-[10px] text-indigo-400 leading-tight mt-0.5">
                  {studentProfile.degree || 'B.Tech'} • {studentProfile.academicYear || '2024–2028'}
                </p>
              </div>
            </button>
          );
        })()}

        {/* Sign Out Button */}
        <button
          id="header-logout-btn"
          onClick={logout}
          className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-800/80 px-2.5 py-1.5 text-xs text-slate-300 hover:text-rose-400 hover:border-rose-500/40 hover:bg-rose-500/10 transition-colors shrink-0"
          title="Sign Out of CareerAI"
        >
          <LogOut className="h-3.5 w-3.5 shrink-0" />
          <span className="hidden xl:inline">Sign Out</span>
        </button>
      </div>
    </header>
  );
};
