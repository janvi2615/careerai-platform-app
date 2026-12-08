import React, { useState } from 'react';
import { CareerProvider, useCareer } from './context/CareerContext';
import { Header } from './components/common/Header';
import { Sidebar } from './components/common/Sidebar';
import { QuickMockModal } from './components/common/QuickMockModal';
import { ErrorBoundary } from './components/common/ErrorBoundary';

// Screens
import { DashboardScreen } from './components/screens/DashboardScreen';
import { PredictionScreen } from './components/screens/PredictionScreen';
import { CareerRecommendationsScreen } from './components/screens/CareerRecommendationsScreen';
import { SkillGapScreen } from './components/screens/SkillGapScreen';
import { ResumeAnalyzerScreen } from './components/screens/ResumeAnalyzerScreen';
import { RoadmapScreen } from './components/screens/RoadmapScreen';
import { ProjectRecommendationsScreen } from './components/screens/ProjectRecommendationsScreen';
import { TrackerScreen } from './components/screens/TrackerScreen';
import { AnalyticsScreen } from './components/screens/AnalyticsScreen';
import { ProfileScreen } from './components/screens/ProfileScreen';
import { SettingsScreen } from './components/screens/SettingsScreen';

import { 
  LayoutDashboard, 
  TrendingUp, 
  Compass, 
  Target, 
  FileText, 
  Map, 
  CheckSquare, 
  BarChart3,
  Menu,
  X
} from 'lucide-react';

import { LandingPage } from './components/public/LandingPage';
import { AuthModal } from './components/auth/AuthModal';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { ProfileOnboardingWizard } from './components/onboarding/ProfileOnboardingWizard';

const MainLayout: React.FC = () => {
  const { currentScreen, setCurrentScreen, studentProfile, isDemoMode, logout } = useCareer();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const fallbackAvatar = isDemoMode
    ? '/assets/aistudio/imgpro_4dd94fa7.png'
    : `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(studentProfile.name || 'Student')}&backgroundColor=4f46e5`;

  const renderActiveScreen = () => {
    switch (currentScreen) {
      case 'dashboard':
        return <DashboardScreen />;
      case 'prediction':
        return <PredictionScreen />;
      case 'career_recommendations':
        return <CareerRecommendationsScreen />;
      case 'skill_gap':
        return <SkillGapScreen />;
      case 'resume_analyzer':
        return <ResumeAnalyzerScreen />;
      case 'roadmap':
        return <RoadmapScreen />;
      case 'projects':
        return <ProjectRecommendationsScreen />;
      case 'tracker':
        return <TrackerScreen />;
      case 'analytics':
        return <AnalyticsScreen />;
      case 'profile':
        return <ProfileScreen />;
      case 'settings':
        return <SettingsScreen />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <DashboardScreen />;
    }
  };

  return (
    <div className="h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white overflow-hidden">
      {/* Top Header */}
      <Header onToggleMobileMenu={() => setMobileMenuOpen(prev => !prev)} />

      {/* Main Content Area: Sidebar + Screen */}
      <div className="flex-1 flex min-w-0 w-full overflow-hidden">
        {/* Desktop Sidebar */}
        <div className="hidden md:flex flex-col shrink-0 h-full min-h-0">
          <Sidebar />
        </div>

        {/* Mobile Navigation Drawer Trigger */}
        <div className="md:hidden fixed bottom-4 right-4 z-40">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600 text-white shadow-xl shadow-indigo-600/40 border border-indigo-400/30 active:scale-95 transition-transform"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu Backdrop */}
        {mobileMenuOpen && (
          <div 
            className="fixed inset-0 z-50 bg-black/70 md:hidden backdrop-blur-sm animate-in fade-in"
            onClick={() => setMobileMenuOpen(false)}
          >
            <div 
              className="w-72 max-w-[85vw] h-full bg-slate-900 border-r border-slate-800 p-4 overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <span className="font-bold text-white text-base">CareerAI Navigation</span>
                <button onClick={() => setMobileMenuOpen(false)} className="text-slate-400 p-1 hover:text-white" aria-label="Close navigation">
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Mobile Candidate Card */}
              <div 
                onClick={() => {
                  setCurrentScreen('profile');
                  setMobileMenuOpen(false);
                }}
                className="my-3 flex items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-800/60 p-2.5 cursor-pointer hover:border-indigo-500/40"
              >
                <img
                  src={studentProfile.avatar || fallbackAvatar}
                  alt={studentProfile.name}
                  onError={(e) => {
                    const target = e.currentTarget;
                    target.onerror = null;
                    target.src = fallbackAvatar;
                  }}
                  className="h-9 w-9 rounded-lg object-cover border border-indigo-500/40 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-white truncate">{studentProfile.name}</p>
                  <p className="text-[10px] text-indigo-400 truncate">{studentProfile.degree} • {studentProfile.targetRole}</p>
                </div>
              </div>
              <div className="py-4 space-y-1">
                {[
                  { id: 'dashboard', label: 'Dashboard' },
                  { id: 'prediction', label: 'Placement Prediction' },
                  { id: 'career_recommendations', label: 'Career Recommendations' },
                  { id: 'skill_gap', label: 'Skill-Gap Analysis' },
                  { id: 'resume_analyzer', label: 'Resume ATS Analyzer' },
                  { id: 'roadmap', label: 'Learning Roadmap' },
                  { id: 'projects', label: 'Project Recommendations' },
                  { id: 'tracker', label: 'Coding & Interviews' },
                  { id: 'analytics', label: 'Placement Analytics' },
                  { id: 'profile', label: 'Profile & Credentials' },
                  { id: 'settings', label: 'Settings & Models' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentScreen(item.id as any);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-medium transition-colors ${
                      currentScreen === item.id 
                        ? 'bg-indigo-600 text-white font-bold' 
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-800">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    logout();
                  }}
                  className="w-full py-2 px-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-medium hover:bg-rose-500/20 text-center"
                >
                  Sign Out of Account
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Scrollable Main Screen Container */}
        <main className="flex-1 min-w-0 overflow-y-auto px-4 py-5 sm:px-6 md:px-8 xl:px-10 w-full 2xl:max-w-[1800px] mx-auto">
          {renderActiveScreen()}
        </main>
      </div>

      {/* Global Quick Mock Modal */}
      <QuickMockModal />
    </div>
  );
};

const AppContent: React.FC = () => {
  const { 
    isAuthenticated, 
    needsOnboarding,
    authLoading, 
    isAuthModalOpen, 
    closeAuthModal, 
    authModalTab,
    openAuthModal,
    loginAsDemoStudent 
  } = useCareer();

  if (authLoading) {
    return (
      <div className="h-screen bg-slate-950 flex flex-col items-center justify-center text-slate-300">
        <div className="h-10 w-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-sm font-medium">Verifying CareerAI Session...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
        <LandingPage 
          onGetStarted={() => openAuthModal('signup')}
          onLogin={() => openAuthModal('login')}
          onExploreDemo={loginAsDemoStudent}
        />
        <AuthModal 
          isOpen={isAuthModalOpen} 
          onClose={closeAuthModal} 
          initialTab={authModalTab} 
        />
      </div>
    );
  }

  if (needsOnboarding) {
    return <ProfileOnboardingWizard />;
  }

  return (
    <>
      <MainLayout />
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={closeAuthModal} 
        initialTab={authModalTab} 
      />
    </>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <CareerProvider>
        <AppContent />
      </CareerProvider>
    </ErrorBoundary>
  );
}
