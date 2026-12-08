import React, { useState } from 'react';
import {
  TrendingUp,
  Target,
  FileText,
  CheckSquare,
  Calendar,
  Sparkles,
  ChevronRight,
  ArrowUpRight,
  Layers,
  Code2,
  Clock,
  Briefcase,
  Play,
  FileDown,
  Plus,
} from 'lucide-react';
import { useCareer } from '../../context/CareerContext';
import { computeSkillGaps, computeRoleSkillReadiness } from '../../services/careerIntelligence';
import { TierLikelihoodDoughnutChart } from '../charts/TierLikelihoodDoughnutChart';
import { SkillRadarChart } from '../charts/SkillRadarChart';
import { SkillGapBarChart } from '../charts/SkillGapBarChart';
import { RoadmapProgressChart } from '../charts/RoadmapProgressChart';
import { PlacementReportModal } from '../analytics/PlacementReportModal';
import { PlacementCriteriaCard } from '../common/PlacementCriteriaCard';

export const DashboardScreen: React.FC = () => {
  const {
    isDemoMode,
    studentProfile,
    predictionResult,
    resumeReport,
    resumeText,
    interviewApplications,
    roadmapPhases,
    setCurrentScreen,
    openAddApplicationFlow,
    setIsMockModalOpen,
    setActiveMockQuestion,
    mockQuestions,
  } = useCareer();

  const [tierTab, setTierTab] = useState<'split' | 'chart' | 'bars'>('split');
  const [skillTab, setSkillTab] = useState<'radar' | 'bars' | 'list'>('radar');
  const [roadmapTab, setRoadmapTab] = useState<'chart' | 'tasks'>('chart');
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  const skillGaps = computeSkillGaps(studentProfile);
  const topGaps = skillGaps.filter(g => g.gap > 0).slice(0, 4);
  const roleSkillMatch = computeRoleSkillReadiness(studentProfile);

  // Real active applications & upcoming rounds
  const upcomingApplications = interviewApplications.filter(
    app => app.nextRoundDate && app.stage !== 'Offer' && app.stage !== 'Rejected'
  );
  const offersCount = interviewApplications.filter(app => app.stage === 'Offer').length;
  const activeAppsCount = interviewApplications.filter(app => app.stage !== 'Rejected').length;

  // Roadmap progress
  const allTasks = roadmapPhases.flatMap(p => p.tasks);
  const completedTasks = allTasks.filter(t => t.completed);
  const roadmapProgress = Math.round((completedTasks.length / (allTasks.length || 1)) * 100);

  // Dynamic DSA tier label based on real problemsSolved
  const getDsaTierLabel = (solved: number) => {
    if (solved >= 350) return 'Guardian Tier';
    if (solved >= 200) return 'Knight Tier';
    if (solved >= 80) return 'Intermediate';
    if (solved > 0) return 'Building Base';
    return 'Just Starting';
  };

  const fallbackAvatar = isDemoMode
    ? '/assets/aistudio/imgpro_4dd94fa7.png'
    : `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(studentProfile.name || 'Student')}&backgroundColor=4f46e5`;

  const handleStartMock = () => {
    setActiveMockQuestion(mockQuestions[0]);
    setIsMockModalOpen(true);
  };

  const hasResume = Boolean(resumeText && resumeText.trim().length > 0);
  const nextUpcoming = upcomingApplications[0];

  return (
    <div id="dashboard-screen" className="space-y-6 pb-12 w-full max-w-none">
      {/* Top Banner / Hero */}
      <div className="relative overflow-hidden rounded-2xl border border-indigo-500/20 bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 p-5 sm:p-6 lg:p-7 shadow-xl">
        <div className="absolute right-0 top-0 -mt-8 -mr-8 h-64 w-64 rounded-full bg-indigo-600/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col gap-5">
          {/* Main Top Row: Avatar + Welcome Text + Action Buttons */}
          <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 sm:gap-5">
            {/* Identity & Welcome info */}
            <div className="flex items-start sm:items-center gap-3.5 sm:gap-5 min-w-0">
              <button
                onClick={() => setCurrentScreen('profile')}
                title="View Profile & Credentials"
                className="relative shrink-0 group focus:outline-none cursor-pointer"
              >
                <img
                  src={studentProfile.avatar || fallbackAvatar}
                  alt={studentProfile.name}
                  onError={e => {
                    const target = e.currentTarget;
                    target.onerror = null;
                    target.src = fallbackAvatar;
                  }}
                  className="h-14 w-14 sm:h-18 sm:w-18 md:h-20 md:w-20 rounded-2xl object-cover border-2 border-indigo-500/50 group-hover:border-indigo-400 shadow-lg shadow-indigo-950/60 transition-all shrink-0"
                />
                <div className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-emerald-500 border-2 border-slate-900 flex items-center justify-center text-[10px] text-white font-bold shadow">
                  ✓
                </div>
              </button>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/20 px-2.5 py-0.5 text-xs font-semibold text-indigo-300 border border-indigo-500/30 whitespace-nowrap">
                    <Sparkles className="h-3 w-3 text-indigo-400 shrink-0" />
                    <span>Placement Intelligence</span>
                  </span>
                  {isDemoMode && (
                    <span className="inline-flex items-center rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300 border border-amber-500/30">
                      Demo Account
                    </span>
                  )}
                </div>
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white tracking-tight">
                  Welcome back, {studentProfile.name}
                </h1>
                <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
                  Targeting <span className="font-semibold text-white">{studentProfile.targetRole}</span> •
                  Your current placement readiness score is{' '}
                  <span className="font-semibold text-emerald-400">{predictionResult.overallProbability}%</span>{' '}
                  based on your CGPA, DSA, role skills, projects, and resume ATS score.
                </p>
              </div>
            </div>

            {/* Action CTA Buttons */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 shrink-0 pt-2 xl:pt-0 w-full sm:w-auto">
              <button
                id="dash-run-prediction-btn"
                onClick={() => setCurrentScreen('prediction')}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 hover:bg-indigo-500 active:scale-95 transition-all text-center whitespace-nowrap cursor-pointer"
              >
                <TrendingUp className="h-4 w-4 shrink-0" />
                <span>Simulate ML Placement</span>
              </button>
              <button
                id="dash-export-report-btn"
                onClick={() => setIsReportModalOpen(true)}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-500/40 bg-indigo-950/40 hover:bg-indigo-900/60 text-indigo-300 hover:text-white px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold transition-all text-center whitespace-nowrap cursor-pointer"
                title="Preview & Export Official PDF Placement Report"
              >
                <FileDown className="h-4 w-4 text-indigo-400 shrink-0" />
                <span>Export PDF Report</span>
              </button>
              <button
                id="dash-quick-mock-btn"
                onClick={handleStartMock}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800/90 px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-slate-200 hover:bg-slate-700 hover:text-white transition-all text-center whitespace-nowrap cursor-pointer"
              >
                <Play className="h-3.5 w-3.5 text-indigo-400 fill-indigo-400 shrink-0" />
                <span>Start 5m Mock Round</span>
              </button>
            </div>
          </div>

          {/* Profile Details Strip */}
          <div className="pt-3.5 border-t border-slate-800/80 flex flex-wrap items-center gap-2 sm:gap-2.5 w-full">
            <span className="text-xs text-slate-400 font-medium mr-1 hidden sm:inline whitespace-nowrap">
              Academic Profile:
            </span>
            <span className="inline-flex items-center rounded-lg bg-slate-800/90 px-3 py-1 text-xs font-medium text-slate-200 border border-slate-700/80 whitespace-nowrap shrink-0 shadow-sm">
              {studentProfile.degree || 'Degree'} • {studentProfile.branch || 'Branch not set'}
            </span>
            <span className="inline-flex items-center rounded-lg bg-slate-800/90 px-3 py-1 text-xs font-medium text-slate-200 border border-slate-700/80 whitespace-nowrap shrink-0 shadow-sm">
              Class of {studentProfile.graduationYear || 'N/A'}
            </span>
            <span className="inline-flex items-center rounded-lg bg-indigo-950/80 px-3 py-1 text-xs font-semibold text-indigo-300 border border-indigo-500/30 whitespace-nowrap shrink-0 shadow-sm">
              CGPA {studentProfile.cgpa.toFixed(2)}/10
            </span>
            <span className="inline-flex items-center rounded-lg bg-emerald-950/80 px-3 py-1 text-xs font-semibold text-emerald-300 border border-emerald-500/30 whitespace-nowrap shrink-0 shadow-sm">
              Target: {studentProfile.targetRole}
            </span>
            <span className="inline-flex items-center rounded-lg bg-purple-950/80 px-3 py-1 text-xs font-medium text-purple-300 border border-purple-500/30 whitespace-nowrap shrink-0 shadow-sm">
              {studentProfile.skills.length} Skills Added
            </span>
          </div>
        </div>
      </div>

      {/* 4 Core Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
        {/* Metric 1: Placement Readiness */}
        <div
          onClick={() => setCurrentScreen('prediction')}
          className="group cursor-pointer rounded-2xl border border-slate-800 bg-slate-900/70 p-5 hover:border-indigo-500/40 hover:bg-slate-900 transition-all shadow-sm flex flex-col justify-between"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Placement Readiness
            </span>
            <div className="rounded-lg bg-emerald-500/10 p-2 text-emerald-400 border border-emerald-500/20 group-hover:scale-105 transition-transform shrink-0">
              <TrendingUp className="h-4 w-4" />
            </div>
          </div>
          <div>
            <div className="mt-3 flex items-center gap-2.5 flex-wrap">
              <span className="text-3xl font-extrabold text-white tracking-tight">
                {predictionResult.overallProbability}%
              </span>
              <span className="text-xs font-medium text-emerald-400 font-mono">
                {predictionResult.overallProbability >= 75
                  ? 'Strong Fit'
                  : predictionResult.overallProbability >= 50
                  ? 'Developing'
                  : 'Early Stage'}
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
              <span>
                Est. CTC:{' '}
                <strong className="text-slate-200">
                  ₹{predictionResult.expectedCtcRange.min} - {predictionResult.expectedCtcRange.max} LPA
                </strong>
              </span>
              <span className="text-[10px] text-slate-500 font-medium">4-pillar rubric</span>
            </div>
            <div className="mt-3 h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500"
                style={{ width: `${predictionResult.overallProbability}%` }}
              />
            </div>
          </div>
        </div>

        {/* Metric 2: DSA & Role Skills */}
        <div
          onClick={() => setCurrentScreen('skill_gap')}
          className="group cursor-pointer rounded-2xl border border-slate-800 bg-slate-900/70 p-5 hover:border-indigo-500/40 hover:bg-slate-900 transition-all shadow-sm flex flex-col justify-between"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              DSA & Role Skills
            </span>
            <div className="rounded-lg bg-indigo-500/10 p-2 text-indigo-400 border border-indigo-500/20 group-hover:scale-105 transition-transform shrink-0">
              <Code2 className="h-4 w-4" />
            </div>
          </div>
          <div>
            <div className="mt-3 flex items-center gap-2.5 flex-wrap">
              <span className="text-3xl font-extrabold text-white tracking-tight">
                {studentProfile.problemsSolved}
              </span>
              <span className="text-xs font-medium text-indigo-400">
                {getDsaTierLabel(studentProfile.problemsSolved)}
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
              <span>
                Role Skill Match: <strong className="text-slate-200">{roleSkillMatch}%</strong>
              </span>
              <span className="text-[10px] text-slate-500 font-medium">
                {studentProfile.projectsCount} projects
              </span>
            </div>
            <div className="mt-3 h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500"
                style={{ width: `${roleSkillMatch}%` }}
              />
            </div>
          </div>
        </div>

        {/* Metric 3: Resume ATS Readability */}
        <div
          onClick={() => setCurrentScreen('resume_analyzer')}
          className="group cursor-pointer rounded-2xl border border-slate-800 bg-slate-900/70 p-5 hover:border-indigo-500/40 hover:bg-slate-900 transition-all shadow-sm flex flex-col justify-between"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Resume ATS Score
            </span>
            <div className="rounded-lg bg-violet-500/10 p-2 text-violet-400 border border-violet-500/20 group-hover:scale-105 transition-transform shrink-0">
              <FileText className="h-4 w-4" />
            </div>
          </div>
          <div>
            <div className="mt-3 flex items-center gap-2.5 flex-wrap">
              <span className="text-3xl font-extrabold text-white tracking-tight">
                {resumeReport.score}
              </span>
              <span className="text-xs font-medium text-slate-400">/ 100 ATS</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
              {hasResume ? (
                <>
                  <span>
                    Matched <strong className="text-slate-200">{resumeReport.matchedKeywords.length}</strong> keywords
                  </span>
                  <span className="text-[10px] text-amber-400 font-medium">
                    {resumeReport.missingKeywords.length} missing
                  </span>
                </>
              ) : (
                <span className="text-indigo-400 font-medium">
                  Paste your resume to analyze →
                </span>
              )}
            </div>
            <div className="mt-3 h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-400 transition-all duration-500"
                style={{ width: `${resumeReport.score}%` }}
              />
            </div>
          </div>
        </div>

        {/* Metric 4: Active Applications */}
        <div
          onClick={() => setCurrentScreen('tracker')}
          className="group cursor-pointer rounded-2xl border border-slate-800 bg-slate-900/70 p-5 hover:border-indigo-500/40 hover:bg-slate-900 transition-all shadow-sm flex flex-col justify-between"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Active Applications
            </span>
            <div className="rounded-lg bg-amber-500/10 p-2 text-amber-400 border border-amber-500/20 group-hover:scale-105 transition-transform shrink-0">
              <Briefcase className="h-4 w-4" />
            </div>
          </div>
          <div>
            <div className="mt-3 flex items-center gap-2.5 flex-wrap">
              <span className="text-3xl font-extrabold text-white tracking-tight">
                {activeAppsCount}
              </span>
              {offersCount > 0 ? (
                <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800">
                  {offersCount} Offer{offersCount > 1 ? 's' : ''} Secured
                </span>
              ) : (
                <span className="text-xs font-medium text-slate-400">
                  {interviewApplications.length === 0 ? 'Clean Slate' : 'In Pipeline'}
                </span>
              )}
            </div>
            <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
              <span>
                <strong className="text-amber-400">{upcomingApplications.length} upcoming</strong> rounds
              </span>
              {interviewApplications.length === 0 && (
                <button
                  type="button"
                  onClick={e => {
                    e.stopPropagation();
                    openAddApplicationFlow();
                  }}
                  className="text-[11px] font-semibold text-indigo-400 hover:text-indigo-300 cursor-pointer"
                >
                  + Add
                </button>
              )}
            </div>
            <div className="mt-3 h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-400 transition-all duration-500"
                style={{ width: `${Math.min(activeAppsCount * 20, 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Transparent Placement Evaluation Criteria & Company Tier Eligibility */}
      <PlacementCriteriaCard prediction={predictionResult} compact />

      {/* Main Grid: Tier Breakdown + Upcoming Pipeline */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Tier-Wise Probability Matrix (2 cols on xl) */}
        <div className="xl:col-span-2 rounded-2xl border border-slate-800 bg-slate-900/80 p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-slate-800 gap-3">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2 flex-wrap">
                <Layers className="h-4 w-4 text-indigo-400 shrink-0" />
                <span>Tier-Wise Placement Likelihood</span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Calculated dynamically from your CGPA, DSA problems, {studentProfile.targetRole} skills, and projects
              </p>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex items-center bg-slate-800/80 p-1 rounded-lg border border-slate-700/60 text-xs">
                <button
                  type="button"
                  onClick={() => setTierTab('split')}
                  className={`px-2.5 py-1 font-semibold rounded-md transition-all cursor-pointer ${
                    tierTab === 'split' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Combined
                </button>
                <button
                  type="button"
                  onClick={() => setTierTab('chart')}
                  className={`px-2.5 py-1 font-semibold rounded-md transition-all cursor-pointer ${
                    tierTab === 'chart' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Donut Chart
                </button>
                <button
                  type="button"
                  onClick={() => setTierTab('bars')}
                  className={`px-2.5 py-1 font-semibold rounded-md transition-all cursor-pointer ${
                    tierTab === 'bars' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Tiers List
                </button>
              </div>

              <button
                onClick={() => setCurrentScreen('prediction')}
                className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 shrink-0 cursor-pointer"
              >
                Simulate <ArrowUpRight className="h-3 w-3" />
              </button>
            </div>
          </div>

          <div className="mt-5">
            {tierTab === 'chart' ? (
              <div className="py-2">
                <TierLikelihoodDoughnutChart
                  tierBreakdown={predictionResult.tierBreakdown}
                  overallProbability={predictionResult.overallProbability}
                />
              </div>
            ) : tierTab === 'split' ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-5 flex justify-center py-2">
                  <TierLikelihoodDoughnutChart
                    tierBreakdown={predictionResult.tierBreakdown}
                    overallProbability={predictionResult.overallProbability}
                  />
                </div>
                <div className="lg:col-span-7 space-y-3.5">
                  <div className="rounded-xl border border-slate-800/80 bg-slate-800/30 p-3.5">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-bold text-slate-100">Tier-1 Product & Tech Giants</span>
                      <span className="font-bold text-emerald-400">{predictionResult.tierBreakdown.tier1Product}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                      <div className="h-full rounded-full bg-emerald-500" style={{ width: `${predictionResult.tierBreakdown.tier1Product}%` }} />
                    </div>
                    <span className="text-[10px] text-slate-400 mt-1 block">Google, Microsoft, Amazon, Atlassian (18-45 LPA)</span>
                  </div>

                  <div className="rounded-xl border border-slate-800/80 bg-slate-800/30 p-3.5">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-bold text-slate-100">Tier-2 High-Growth Unicorns</span>
                      <span className="font-bold text-indigo-400">{predictionResult.tierBreakdown.tier2Unicorn}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                      <div className="h-full rounded-full bg-indigo-500" style={{ width: `${predictionResult.tierBreakdown.tier2Unicorn}%` }} />
                    </div>
                    <span className="text-[10px] text-slate-400 mt-1 block">Razorpay, CRED, Swiggy, Zepto (10-22 LPA)</span>
                  </div>

                  <div className="rounded-xl border border-slate-800/80 bg-slate-800/30 p-3.5">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-bold text-slate-100">Funded Early/Growth Startups</span>
                      <span className="font-bold text-violet-400">{predictionResult.tierBreakdown.startupGrowth}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                      <div className="h-full rounded-full bg-violet-500" style={{ width: `${predictionResult.tierBreakdown.startupGrowth}%` }} />
                    </div>
                    <span className="text-[10px] text-slate-400 mt-1 block">Postman, Hasura, BrowserStack (10-18 LPA)</span>
                  </div>

                  <div className="rounded-xl border border-slate-800/80 bg-slate-800/30 p-3.5">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-bold text-slate-100">Service-Based / Enterprise</span>
                      <span className="font-bold text-slate-300">{predictionResult.tierBreakdown.tier3Enterprise}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                      <div className="h-full rounded-full bg-slate-500" style={{ width: `${predictionResult.tierBreakdown.tier3Enterprise}%` }} />
                    </div>
                    <span className="text-[10px] text-slate-400 mt-1 block">TCS Digital, Infosys SP, Cognizant (4.5-9 LPA)</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {[
                  {
                    title: 'Tier-1 Product & Tech Giants',
                    sub: '(Google, Microsoft, Amazon, Atlassian, Adobe)',
                    ctc: '18 - 45 LPA CTC',
                    val: predictionResult.tierBreakdown.tier1Product,
                    color: 'bg-emerald-500',
                    text: 'text-emerald-400',
                  },
                  {
                    title: 'Tier-2 High-Growth Unicorns',
                    sub: '(Razorpay, CRED, Swiggy, Postman, Zepto)',
                    ctc: '10 - 22 LPA CTC',
                    val: predictionResult.tierBreakdown.tier2Unicorn,
                    color: 'bg-indigo-500',
                    text: 'text-indigo-400',
                  },
                  {
                    title: 'Funded Early/Growth Startups',
                    sub: '(Series A–C High-Velocity Engineering Teams)',
                    ctc: '10 - 18 LPA CTC',
                    val: predictionResult.tierBreakdown.startupGrowth,
                    color: 'bg-violet-500',
                    text: 'text-violet-400',
                  },
                  {
                    title: 'Service-Based & Enterprise Drives',
                    sub: '(TCS Digital, Infosys SP, Cognizant, Wipro)',
                    ctc: '4.5 - 9 LPA CTC',
                    val: predictionResult.tierBreakdown.tier3Enterprise,
                    color: 'bg-slate-500',
                    text: 'text-slate-300',
                  },
                ].map(row => (
                  <div key={row.title} className="rounded-xl border border-slate-800/80 bg-slate-800/30 p-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs mb-2 gap-1">
                      <div className="min-w-0">
                        <span className="font-bold text-slate-100 text-sm">{row.title}</span>
                        <span className="text-slate-400 block sm:inline sm:ml-2 text-xs">{row.sub}</span>
                      </div>
                      <div className="text-left sm:text-right shrink-0">
                        <span className={`font-bold text-sm ${row.text}`}>{row.val}%</span>
                        <span className="text-[10px] text-slate-400 block font-mono">{row.ctc}</span>
                      </div>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                      <div className={`h-full rounded-full ${row.color}`} style={{ width: `${row.val}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right column: Upcoming Interview Timeline (Clean Slate for New Users) */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 gap-2">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Calendar className="h-4 w-4 text-amber-400 shrink-0" />
                <span>Upcoming Rounds</span>
                {isDemoMode && (
                  <span className="text-[10px] font-mono font-medium text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded">
                    Demo Data
                  </span>
                )}
              </h2>
              <button
                onClick={() => setCurrentScreen('tracker')}
                className="text-xs text-indigo-400 hover:text-indigo-300 font-medium shrink-0 cursor-pointer"
              >
                View Pipeline
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {upcomingApplications.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-700/80 bg-slate-950/50 p-5 text-center space-y-3">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-200">No applications or rounds tracked yet</p>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Add your real company applications and upcoming online assessments or interview dates here.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={openAddApplicationFlow}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-500 transition-colors shadow-md shadow-indigo-600/30 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Application / Interview Round</span>
                  </button>
                </div>
              ) : (
                <>
                  {upcomingApplications.map(app => (
                    <div
                      key={app.id}
                      className="rounded-xl border border-slate-800 bg-slate-800/40 p-3 hover:border-slate-700 transition-all"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="text-xl shrink-0">{app.logo}</span>
                          <div className="min-w-0">
                            <p className="font-bold text-slate-100 text-xs truncate">{app.company}</p>
                            <p className="text-[11px] text-indigo-400 truncate">{app.stage}</p>
                          </div>
                        </div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-semibold self-start sm:self-auto shrink-0">
                          {app.nextRoundDate}
                        </span>
                      </div>
                      {app.nextRoundType && (
                        <p className="mt-2 text-[11px] text-slate-300 flex items-center gap-1.5 truncate">
                          <Clock className="h-3 w-3 text-slate-400 shrink-0" />
                          <span className="truncate">{app.nextRoundType}</span>
                        </p>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={openAddApplicationFlow}
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/70 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5 text-indigo-400" />
                    <span>Add Application / Interview Round</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Quick Mock Banner */}
          <div className="mt-6 rounded-xl border border-indigo-500/30 bg-indigo-950/30 p-3.5 text-xs">
            <p className="font-semibold text-indigo-300 flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-indigo-400 shrink-0" />
              <span>
                {nextUpcoming
                  ? `Practice for ${nextUpcoming.company} (${nextUpcoming.stage})`
                  : `Practice ${studentProfile.targetRole} Mock Round`}
              </span>
            </p>
            <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
              Test algorithmic reasoning, system design trade-offs, and core CS concepts with structured interview drills.
            </p>
            <button
              onClick={handleStartMock}
              className="mt-3 w-full rounded-lg bg-indigo-600 py-2 font-semibold text-white hover:bg-indigo-500 transition-colors text-center block text-xs cursor-pointer"
            >
              Start Practice Problem
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Row: Skill-Gap Levers + Learning Roadmap Preview */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Skill-Gap Critical Deficits */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800 gap-3">
            <div className="min-w-0">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Target className="h-4 w-4 text-rose-400 shrink-0" />
                <span className="truncate">Skill-Gap Benchmark Engine</span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Missing skills computed against {studentProfile.targetRole} benchmarks
              </p>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex items-center bg-slate-800/80 p-1 rounded-lg border border-slate-700/60 text-xs">
                <button
                  type="button"
                  onClick={() => setSkillTab('radar')}
                  className={`px-2.5 py-1 font-semibold rounded-md transition-all cursor-pointer ${
                    skillTab === 'radar' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Radar
                </button>
                <button
                  type="button"
                  onClick={() => setSkillTab('bars')}
                  className={`px-2.5 py-1 font-semibold rounded-md transition-all cursor-pointer ${
                    skillTab === 'bars' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Gap Bars
                </button>
                <button
                  type="button"
                  onClick={() => setSkillTab('list')}
                  className={`px-2.5 py-1 font-semibold rounded-md transition-all cursor-pointer ${
                    skillTab === 'list' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  List
                </button>
              </div>

              <button
                onClick={() => setCurrentScreen('skill_gap')}
                className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 shrink-0 cursor-pointer"
              >
                Full Analysis <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-4">
            {skillTab === 'radar' ? (
              <div>
                <SkillRadarChart studentProfile={studentProfile} limit={6} />
                <p className="text-[11px] text-center text-slate-400 mt-2">
                  Comparing your entered skills against hiring requirements for{' '}
                  <span className="text-indigo-300 font-semibold">{studentProfile.targetRole}</span>
                </p>
              </div>
            ) : skillTab === 'bars' ? (
              <div>
                <SkillGapBarChart skillGaps={skillGaps} limit={5} />
                <p className="text-[11px] text-center text-slate-400 mt-2">
                  Your current proficiency vs target hiring benchmark
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {topGaps.length === 0 ? (
                  <p className="text-xs text-emerald-400 py-8 text-center">
                    All primary {studentProfile.targetRole} benchmark skills are at or above target levels!
                  </p>
                ) : (
                  topGaps.map((item, idx) => (
                    <div key={idx} className="rounded-xl border border-slate-800 bg-slate-800/40 p-3.5">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-semibold text-slate-200 text-xs">{item.skill}</span>
                          <span className="text-[10px] text-slate-400 capitalize bg-slate-800 px-2 py-0.5 rounded">
                            {item.category}
                          </span>
                        </div>
                        <span className="text-[11px] font-semibold text-rose-400 bg-rose-950/40 border border-rose-800/40 px-2 py-0.5 rounded shrink-0">
                          Gap: -{item.gap}%
                        </span>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-400 flex-wrap gap-2">
                        <span>Current: <strong className="text-slate-200">{item.currentLevel}%</strong></span>
                        <span>Required Target: <strong className="text-indigo-400">{item.requiredLevel}%</strong></span>
                        <span>Est. Time: <strong className="text-emerald-400">{item.estimatedHours} hrs</strong></span>
                      </div>

                      <div className="mt-2 h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-amber-500 to-indigo-500"
                          style={{ width: `${item.currentLevel}%` }}
                        />
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        {/* Personalized Roadmap Snapshot */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800 gap-3">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <CheckSquare className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Placement Prep Roadmap Progress</span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Completed {completedTasks.length} of {allTasks.length} milestones ({roadmapProgress}%)
              </p>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex items-center bg-slate-800/80 p-1 rounded-lg border border-slate-700/60 text-xs">
                <button
                  type="button"
                  onClick={() => setRoadmapTab('chart')}
                  className={`px-2.5 py-1 font-semibold rounded-md transition-all cursor-pointer ${
                    roadmapTab === 'chart' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Velocity Chart
                </button>
                <button
                  type="button"
                  onClick={() => setRoadmapTab('tasks')}
                  className={`px-2.5 py-1 font-semibold rounded-md transition-all cursor-pointer ${
                    roadmapTab === 'tasks' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Tasks List
                </button>
              </div>

              <button
                onClick={() => setCurrentScreen('roadmap')}
                className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 shrink-0 cursor-pointer"
              >
                Full Plan <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-4">
            {roadmapTab === 'chart' ? (
              <div>
                <RoadmapProgressChart roadmapPhases={roadmapPhases} />
                <p className="text-[11px] text-center text-slate-400 mt-2">
                  Study hours planned vs milestones completed across your personalized {studentProfile.targetRole} phases
                </p>
              </div>
            ) : (
              <div>
                <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden mb-5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-emerald-400 to-teal-400 transition-all duration-500"
                    style={{ width: `${roadmapProgress}%` }}
                  />
                </div>

                <div className="space-y-2.5">
                  {allTasks.slice(0, 4).map(task => (
                    <div
                      key={task.id}
                      className={`flex items-start gap-3 rounded-xl border p-2.5 text-xs transition-colors ${
                        task.completed
                          ? 'border-emerald-500/20 bg-emerald-950/10 text-slate-300'
                          : 'border-slate-800 bg-slate-800/40 text-slate-200'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                          task.completed
                            ? 'border-emerald-500 bg-emerald-500 text-slate-950 font-bold text-[10px]'
                            : 'border-slate-600'
                        }`}
                      >
                        {task.completed ? '✓' : ''}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className={`font-medium ${task.completed ? 'line-through text-slate-400' : 'text-slate-200'}`}>
                          {task.title}
                        </p>
                        <p className="text-[11px] text-slate-400 truncate mt-0.5">{task.resourceTitle}</p>
                      </div>
                      <span className="text-[10px] text-slate-500 shrink-0 font-mono">{task.estimatedHours}h</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Placement & Skill Performance Report Modal */}
      <PlacementReportModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        profile={studentProfile}
        prediction={predictionResult}
        skillGaps={skillGaps}
      />
    </div>
  );
};
