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

const MainLayout: React.FC = () => {
  const { currentScreen, setCurrentScreen } = useCareer();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
      default:
        return <DashboardScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* Top Header */}
      <Header />

      {/* Main Content Area: Sidebar + Screen */}
      <div className="flex-1 flex overflow-hidden">
        {/* Desktop Sidebar */}
        <div className="hidden md:block">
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
            className="fixed inset-0 z-30 bg-black/70 md:hidden backdrop-blur-sm animate-in fade-in"
            onClick={() => setMobileMenuOpen(false)}
          >
            <div 
              className="w-72 h-full bg-slate-900 border-r border-slate-800 p-4 overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <span className="font-bold text-white text-base">CareerAI Navigation</span>
                <button onClick={() => setMobileMenuOpen(false)} className="text-slate-400 p-1">
                  <X className="h-5 w-5" />
                </button>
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
            </div>
          </div>
        )}

        {/* Scrollable Main Screen Container */}
        <main className="flex-1 overflow-y-auto px-4 py-6 md:px-8 max-w-7xl mx-auto w-full">
          {renderActiveScreen()}
        </main>
      </div>

      {/* Global Quick Mock Modal */}
      <QuickMockModal />
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <CareerProvider>
        <MainLayout />
      </CareerProvider>
    </ErrorBoundary>
  );
}
