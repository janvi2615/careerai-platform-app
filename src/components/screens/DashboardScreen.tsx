import React from 'react';
import { 
  TrendingUp, 
  Target, 
  FileText, 
  CheckSquare, 
  Calendar, 
  Sparkles, 
  ChevronRight, 
  Award, 
  ArrowUpRight, 
  AlertTriangle,
  Layers,
  Code2,
  Clock,
  Briefcase,
  Play
} from 'lucide-react';
import { useCareer } from '../../context/CareerContext';
import { computeSkillGaps } from '../../services/careerIntelligence';

export const DashboardScreen: React.FC = () => {
  const { 
    studentProfile, 
    predictionResult, 
    resumeReport, 
    interviewApplications, 
    roadmapPhases, 
    setCurrentScreen,
    setIsMockModalOpen,
    setActiveMockQuestion,
    mockQuestions
  } = useCareer();

  const skillGaps = computeSkillGaps(studentProfile);
  const topGaps = skillGaps.filter(g => g.gap > 0).slice(0, 3);

  // Active applications with upcoming rounds
  const upcomingApplications = interviewApplications.filter(
    app => app.nextRoundDate && app.stage !== 'Offer' && app.stage !== 'Rejected'
  );

  // Roadmap progress
  const allTasks = roadmapPhases.flatMap(p => p.tasks);
  const completedTasks = allTasks.filter(t => t.completed);
  const roadmapProgress = Math.round((completedTasks.length / (allTasks.length || 1)) * 100);

  const handleStartMock = () => {
    setActiveMockQuestion(mockQuestions[0]);
    setIsMockModalOpen(true);
  };

  return (
    <div id="dashboard-screen" className="space-y-6 pb-12">
      {/* Top Banner / Hero */}
      <div className="relative overflow-hidden rounded-2xl border border-indigo-500/20 bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 p-6 md:p-8">
        <div className="absolute right-0 top-0 -mt-8 -mr-8 h-64 w-64 rounded-full bg-indigo-600/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-start gap-4 md:gap-5">
            <button
              onClick={() => setCurrentScreen('profile')}
              title="View Profile & Credentials"
              className="relative shrink-0 group focus:outline-none"
            >
              <img
                src={studentProfile.avatar}
                alt={studentProfile.name}
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.dataset.fallback) {
                    target.dataset.fallback = 'true';
                    target.src = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80';
                  }
                }}
                className="h-16 w-16 md:h-20 md:w-20 rounded-2xl object-cover border-2 border-indigo-500/40 group-hover:border-indigo-400 shadow-md shadow-indigo-950/40 transition-all"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-emerald-500 border-2 border-slate-900 flex items-center justify-center text-[10px] text-white font-bold">
                ✓
              </div>
            </button>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-semibold text-indigo-300 border border-indigo-500/30">
                  <Sparkles className="h-3.5 w-3.5 text-indigo-400" /> Smart Placement & Career Intelligence
                </span>
                <span className="rounded-full bg-slate-800/80 px-2.5 py-0.5 text-xs text-slate-300 border border-slate-700">
                  {studentProfile.degree || 'B.Tech'} • {studentProfile.branch || 'Computer Science Engineering (CSE) – Core'} • Academic Year {studentProfile.academicYear || '2024–2028'} • CGPA {studentProfile.cgpa}/10
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                Welcome back, {studentProfile.name}
              </h1>
              <p className="text-xs md:text-sm text-slate-300 max-w-2xl leading-relaxed">
                Targeting <span className="font-semibold text-white">{studentProfile.targetRole}</span>. 
                Your predictive ML placement likelihood is currently <span className="font-semibold text-emerald-400">{predictionResult.overallProbability}%</span> <span className="text-xs text-slate-400 font-normal">(Simulated Prediction)</span>. 
                {predictionResult.simulationAdvice[0] || 'Keep pushing algorithms and system architecture.'}
              </p>
            </div>
          </div>

          {/* Quick action CTA buttons */}
          <div className="flex flex-wrap sm:flex-nowrap gap-3 shrink-0">
            <button
              id="dash-run-prediction-btn"
              onClick={() => setCurrentScreen('prediction')}
              className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs md:text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 hover:bg-indigo-500 active:scale-95 transition-all"
            >
              <TrendingUp className="h-4 w-4" />
              <span>Simulate ML Placement</span>
            </button>
            <button
              id="dash-quick-mock-btn"
              onClick={handleStartMock}
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2.5 text-xs md:text-sm font-semibold text-slate-200 hover:bg-slate-700 hover:text-white transition-all"
            >
              <Play className="h-3.5 w-3.5 text-indigo-400 fill-indigo-400" />
              <span>Start 5m Mock Round</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4 Core Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Overall Placement Likelihood */}
        <div 
          onClick={() => setCurrentScreen('prediction')}
          className="group cursor-pointer rounded-2xl border border-slate-800 bg-slate-900/70 p-5 hover:border-indigo-500/40 hover:bg-slate-900 transition-all shadow-sm"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Placement Likelihood <span className="text-[10px] font-normal text-amber-400 font-mono">(Simulated)</span></span>
            <div className="rounded-lg bg-emerald-500/10 p-2 text-emerald-400 border border-emerald-500/20 group-hover:scale-105 transition-transform">
              <TrendingUp className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white tracking-tight">{predictionResult.overallProbability}%</span>
            <span className="text-xs font-medium text-emerald-400 font-mono">Top {100 - predictionResult.percentileInBatch}% batch</span>
          </div>
          <p className="mt-2 text-xs text-slate-400">
            Expected CTC: <strong className="text-slate-200">{predictionResult.expectedCtcRange.min} - {predictionResult.expectedCtcRange.max} LPA</strong>
          </p>
          <div className="mt-3 h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
            <div 
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400"
              style={{ width: `${predictionResult.overallProbability}%` }}
            />
          </div>
        </div>

        {/* Metric 2: DSA & Problem Solving Index */}
        <div 
          onClick={() => setCurrentScreen('tracker')}
          className="group cursor-pointer rounded-2xl border border-slate-800 bg-slate-900/70 p-5 hover:border-indigo-500/40 hover:bg-slate-900 transition-all shadow-sm"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">DSA & Coding Score</span>
            <div className="rounded-lg bg-indigo-500/10 p-2 text-indigo-400 border border-indigo-500/20 group-hover:scale-105 transition-transform">
              <Code2 className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white tracking-tight">{studentProfile.dsaRating}</span>
            <span className="text-xs font-medium text-indigo-400">Knight Tier</span>
          </div>
          <p className="mt-2 text-xs text-slate-400">
            Solved: <strong className="text-slate-200">{studentProfile.problemsSolved}</strong> problems across LeetCode & OAs
          </p>
          <div className="mt-3 h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
            <div 
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
              style={{ width: `${Math.min((studentProfile.dsaRating / 2100) * 100, 100)}%` }}
            />
          </div>
        </div>

        {/* Metric 3: Resume ATS Readability */}
        <div 
          onClick={() => setCurrentScreen('resume_analyzer')}
          className="group cursor-pointer rounded-2xl border border-slate-800 bg-slate-900/70 p-5 hover:border-indigo-500/40 hover:bg-slate-900 transition-all shadow-sm"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Resume ATS Score</span>
            <div className="rounded-lg bg-violet-500/10 p-2 text-violet-400 border border-violet-500/20 group-hover:scale-105 transition-transform">
              <FileText className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white tracking-tight">{resumeReport.score}</span>
            <span className="text-xs font-medium text-slate-400">/ 100 ATS</span>
          </div>
          <p className="mt-2 text-xs text-slate-400">
            Matched <strong className="text-slate-200">{resumeReport.matchedKeywords.length}</strong> core keywords for role
          </p>
          <div className="mt-3 h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
            <div 
              className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-400"
              style={{ width: `${resumeReport.score}%` }}
            />
          </div>
        </div>

        {/* Metric 4: Interview Pipeline Health */}
        <div 
          onClick={() => setCurrentScreen('tracker')}
          className="group cursor-pointer rounded-2xl border border-slate-800 bg-slate-900/70 p-5 hover:border-indigo-500/40 hover:bg-slate-900 transition-all shadow-sm"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Active Applications</span>
            <div className="rounded-lg bg-amber-500/10 p-2 text-amber-400 border border-amber-500/20 group-hover:scale-105 transition-transform">
              <Briefcase className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white tracking-tight">{interviewApplications.length}</span>
            <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800">
              1 Offer Secured
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-400">
            <strong className="text-amber-400">{upcomingApplications.length} upcoming</strong> technical assessments
          </p>
          <div className="mt-3 h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
            <div className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-400 w-3/4" />
          </div>
        </div>
      </div>

      {/* Main Grid: Tier Breakdown + Upcoming Pipeline */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tier-Wise Probability Matrix (2 cols) */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-slate-800 gap-2">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Layers className="h-4 w-4 text-indigo-400" />
                Tier-Wise Placement Likelihood <span className="text-[10px] font-mono font-medium text-amber-400 bg-amber-950/40 border border-amber-800/40 px-2 py-0.5 rounded-full">Simulated Model</span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">Calculated by CareerAI ML classifier based on CGPA, DSA & practical portfolio</p>
            </div>
            <button
              onClick={() => setCurrentScreen('prediction')}
              className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
            >
              Configure Parameters <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>

          <div className="mt-5 space-y-4">
            {/* Tier 1 Product */}
            <div className="rounded-xl border border-slate-800/80 bg-slate-800/30 p-4">
              <div className="flex items-center justify-between text-xs mb-2">
                <div>
                  <span className="font-bold text-slate-100 text-sm">Tier-1 Product & Tech Giants</span>
                  <span className="text-slate-400 ml-2">(Google, Microsoft, Amazon, Atlassian, Uber)</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-emerald-400 text-sm">{predictionResult.tierBreakdown.tier1Product}%</span>
                  <span className="text-[10px] text-slate-400 block font-mono">18 - 45 LPA CTC</span>
                </div>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                <div 
                  className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                  style={{ width: `${predictionResult.tierBreakdown.tier1Product}%` }}
                />
              </div>
            </div>

            {/* Tier 2 Unicorn */}
            <div className="rounded-xl border border-slate-800/80 bg-slate-800/30 p-4">
              <div className="flex items-center justify-between text-xs mb-2">
                <div>
                  <span className="font-bold text-slate-100 text-sm">Tier-2 High-Growth Unicorns</span>
                  <span className="text-slate-400 ml-2">(Razorpay, CRED, Swiggy, Zomato, Zepto)</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-indigo-400 text-sm">{predictionResult.tierBreakdown.tier2Unicorn}%</span>
                  <span className="text-[10px] text-slate-400 block font-mono">14 - 24 LPA CTC</span>
                </div>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                <div 
                  className="h-full rounded-full bg-indigo-500 transition-all duration-500"
                  style={{ width: `${predictionResult.tierBreakdown.tier2Unicorn}%` }}
                />
              </div>
            </div>

            {/* High-Growth Startups */}
            <div className="rounded-xl border border-slate-800/80 bg-slate-800/30 p-4">
              <div className="flex items-center justify-between text-xs mb-2">
                <div>
                  <span className="font-bold text-slate-100 text-sm">Funded Early/Growth Startups</span>
                  <span className="text-slate-400 ml-2">(Postman, Hasura, BrowserStack, Accel Portfolios)</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-violet-400 text-sm">{predictionResult.tierBreakdown.startupGrowth}%</span>
                  <span className="text-[10px] text-slate-400 block font-mono">12 - 20 LPA CTC</span>
                </div>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                <div 
                  className="h-full rounded-full bg-violet-500 transition-all duration-500"
                  style={{ width: `${predictionResult.tierBreakdown.startupGrowth}%` }}
                />
              </div>
            </div>

            {/* Tier 3 Enterprise */}
            <div className="rounded-xl border border-slate-800/80 bg-slate-800/30 p-4">
              <div className="flex items-center justify-between text-xs mb-2">
                <div>
                  <span className="font-bold text-slate-100 text-sm">Tier-3 Enterprise & Digital Services</span>
                  <span className="text-slate-400 ml-2">(TCS Prime/Digital, Infosys SP, Cognizant)</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-slate-300 text-sm">{predictionResult.tierBreakdown.tier3Enterprise}%</span>
                  <span className="text-[10px] text-slate-400 block font-mono">7 - 11 LPA CTC</span>
                </div>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                <div 
                  className="h-full rounded-full bg-slate-500 transition-all duration-500"
                  style={{ width: `${predictionResult.tierBreakdown.tier3Enterprise}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Upcoming Interview Timeline */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Calendar className="h-4 w-4 text-amber-400" />
                Upcoming Rounds <span className="text-[10px] font-mono font-medium text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded">Demo Data</span>
              </h2>
              <button
                onClick={() => setCurrentScreen('tracker')}
                className="text-xs text-indigo-400 hover:text-indigo-300 font-medium"
              >
                View Pipeline
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {upcomingApplications.length === 0 ? (
                <p className="text-xs text-slate-500 py-6 text-center">No upcoming rounds scheduled.</p>
              ) : (
                upcomingApplications.map(app => (
                  <div 
                    key={app.id} 
                    className="rounded-xl border border-slate-800 bg-slate-800/40 p-3 hover:border-slate-700 transition-all"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{app.logo}</span>
                        <div>
                          <p className="font-bold text-slate-100 text-xs">{app.company}</p>
                          <p className="text-[11px] text-indigo-400">{app.stage}</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-semibold">
                        {app.nextRoundDate}
                      </span>
                    </div>
                    {app.nextRoundType && (
                      <p className="mt-2 text-[11px] text-slate-300 flex items-center gap-1">
                        <Clock className="h-3 w-3 text-slate-400" />
                        {app.nextRoundType}
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Quick Mock Banner */}
          <div className="mt-6 rounded-xl border border-indigo-500/30 bg-indigo-950/30 p-3.5 text-xs">
            <p className="font-semibold text-indigo-300 flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
              Practice for Razorpay Round 2
            </p>
            <p className="text-[11px] text-slate-400 mt-1">
              Test Redis distributed caching and thread-safe hash tables with our mock evaluator.
            </p>
            <button
              onClick={handleStartMock}
              className="mt-3 w-full rounded-lg bg-indigo-600 py-1.5 font-semibold text-white hover:bg-indigo-500 transition-colors text-center block"
            >
              Start Practice Problem
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Row: Skill-Gap Levers + 12-Week Roadmap Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Skill-Gap Critical Deficits */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Target className="h-4 w-4 text-rose-400" />
                Critical Skill Gaps for {studentProfile.targetRole}
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">Deficits with highest negative impact on Tier-1 interview pass rates</p>
            </div>
            <button
              onClick={() => setCurrentScreen('skill_gap')}
              className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
            >
              Full Analysis <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-4 space-y-3">
            {topGaps.map((item, idx) => (
              <div key={idx} className="rounded-xl border border-slate-800 bg-slate-800/40 p-3.5">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-slate-200 text-xs">{item.skill}</span>
                    <span className="ml-2 text-[10px] text-slate-400 capitalize bg-slate-800 px-2 py-0.5 rounded">
                      {item.category}
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-rose-400 bg-rose-950/40 border border-rose-800/40 px-2 py-0.5 rounded">
                    Gap: -{item.gap}%
                  </span>
                </div>

                <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-400">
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
            ))}
          </div>
        </div>

        {/* 12-Week Roadmap Snapshot */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <CheckSquare className="h-4 w-4 text-emerald-400" />
                Placement Prep Roadmap Progress
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Completed {completedTasks.length} of {allTasks.length} milestones ({roadmapProgress}%)
              </p>
            </div>
            <button
              onClick={() => setCurrentScreen('roadmap')}
              className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
            >
              Full Plan <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-4">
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
                  <span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                    task.completed ? 'border-emerald-500 bg-emerald-500 text-slate-950 font-bold text-[10px]' : 'border-slate-600'
                  }`}>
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
        </div>
      </div>
    </div>
  );
};
