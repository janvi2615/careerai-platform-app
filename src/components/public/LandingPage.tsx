import React from 'react';
import { 
  Sparkles, 
  TrendingUp, 
  Target, 
  FileText, 
  Map, 
  CheckSquare, 
  BarChart3, 
  ArrowRight, 
  ShieldCheck, 
  Lock, 
  Award, 
  GraduationCap, 
  Zap, 
  ChevronRight, 
  Users, 
  Layers,
  ArrowUpRight,
  Code2,
  DollarSign
} from 'lucide-react';
import { useCareer } from '../../context/CareerContext';

interface LandingPageProps {
  onGetStarted?: () => void;
  onLogin?: () => void;
  onExploreDemo?: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted, onLogin, onExploreDemo }) => {
  const { openAuthModal, loginAsDemoStudent } = useCareer();

  const handleGetStarted = onGetStarted || (() => openAuthModal('signup'));
  const handleLogin = onLogin || (() => openAuthModal('login'));
  const handleExploreDemo = onExploreDemo || loginAsDemoStudent;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* Navigation Header */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-indigo-600 to-violet-700 shadow-lg shadow-indigo-600/30 text-white shrink-0">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-extrabold text-lg tracking-tight text-white">CareerAI</span>
            <span className="text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
              PRO
            </span>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-slate-300">
          <a href="#features" className="hover:text-white transition-colors">Platform Modules</a>
          <a href="#analytics" className="hover:text-white transition-colors">Campus Benchmarks</a>
          <a href="#security" className="hover:text-white transition-colors">Security & Isolation</a>
          <a href="#demo" className="hover:text-white transition-colors">Demo Preview</a>
        </nav>

        {/* Right Auth Buttons */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            id="landing-login-nav-btn"
            onClick={() => openAuthModal('login')}
            className="px-3.5 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/80 rounded-xl transition-all cursor-pointer"
          >
            Sign In
          </button>
          <button
            id="landing-signup-nav-btn"
            onClick={() => openAuthModal('signup')}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 rounded-xl shadow-lg shadow-indigo-600/25 transition-all active:scale-95 cursor-pointer"
          >
            <span>Get Started</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Glow Background Elements */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-[300px] h-[250px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-950/40 px-3.5 py-1 text-xs font-semibold text-indigo-300 shadow-inner">
            <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
            <span>Placement Intelligence & Multi-User Career SaaS</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
            Predict, Benchmark & Secure Your <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400 bg-clip-text text-transparent">Dream Placement</span>.
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Data-driven ML placement simulations, comprehensive skill-gap audits, ATS resume scoring, and customized 12-week roadmaps tailored for engineering graduates.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <button
              id="landing-hero-signup-btn"
              onClick={() => openAuthModal('signup')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-indigo-600/30 active:scale-95 transition-all cursor-pointer"
            >
              <GraduationCap className="h-4 w-4" />
              <span>Create Free Student Account</span>
            </button>

            <button
              id="landing-hero-demo-btn"
              onClick={loginAsDemoStudent}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-slate-200 px-5 py-3.5 text-sm font-semibold transition-all cursor-pointer"
              title="Preview verified student dashboard (Janhvi Rathore)"
            >
              <Zap className="h-4 w-4 text-amber-400" />
              <span>Explore Verified Demo Account</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-3 text-xs text-slate-400">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <span>bcrypt encrypted security</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Lock className="h-4 w-4 text-indigo-400" />
              <span>Strict student data isolation</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Award className="h-4 w-4 text-amber-400" />
              <span>Verified university cohort stats</span>
            </div>
          </div>
        </div>

        {/* Interactive Dashboard Sneak Peek Card */}
        <div id="demo" className="mt-12 rounded-2xl border border-slate-800 bg-slate-900/80 p-5 sm:p-7 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-5 border-b border-slate-800 gap-4">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">Live Platform Preview</span>
                <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-400 border border-emerald-500/30">
                  Simulated Student Workspace
                </span>
              </div>
              <h3 className="text-lg font-bold text-white mt-1">Autonomous Career Intelligence & Predictive Diagnostics</h3>
            </div>
            <button
              onClick={loginAsDemoStudent}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors self-start lg:self-auto cursor-pointer"
            >
              <span>Launch interactive demo</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          {/* Quick Metrics Grid Preview */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-5">
            <div className="rounded-xl border border-slate-800 bg-slate-800/40 p-4">
              <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block">Placement Readiness</span>
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 mt-1">92.4%</div>
              <span className="text-[11px] text-slate-400 mt-1 block">Tier 1 Product likelihood</span>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-800/40 p-4">
              <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block">CTC Range Forecast</span>
              <div className="text-2xl sm:text-3xl font-extrabold text-white mt-1">₹18 - 28.5 <span className="text-xs font-normal text-slate-400">LPA</span></div>
              <span className="text-[11px] text-slate-400 mt-1 block">Engineering cohort estimate</span>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-800/40 p-4">
              <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block">DSA Benchmark Score</span>
              <div className="text-2xl sm:text-3xl font-extrabold text-indigo-400 mt-1">1,720</div>
              <span className="text-[11px] text-slate-400 mt-1 block">315+ verified problems</span>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-800/40 p-4">
              <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block">ATS Resume Audit</span>
              <div className="text-2xl sm:text-3xl font-extrabold text-violet-400 mt-1">88 / 100</div>
              <span className="text-[11px] text-slate-400 mt-1 block">Keyword & action verb pass</span>
            </div>
          </div>
        </div>
      </section>

      {/* Core Platform Modules */}
      <section id="features" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-t border-slate-800/80">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">Enterprise Engineering Modules</span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-2">Everything You Need to Secure Your Dream Role</h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            Integrated career diagnostic engines built specifically for computer science and tech students.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Feature 1 */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 hover:border-indigo-500/40 transition-all flex flex-col justify-between">
            <div>
              <div className="h-10 w-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mb-4">
                <TrendingUp className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-white">ML Placement Prediction Engine</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Simulate hiring committee conversion likelihood across Tier-1 Product giants, fast-growing unicorns, and enterprise digital service tiers.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs text-indigo-400 font-semibold">
              <span>(Demo / Simulated ML Model)</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </div>

          {/* Feature 2 */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 hover:border-indigo-500/40 transition-all flex flex-col justify-between">
            <div>
              <div className="h-10 w-10 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center mb-4">
                <Target className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-white">Skill-Gap Analysis & Competency Radar</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Compare your current verified skills against industry hiring cutoffs. Identify exact deficits with estimated learning hours and curated resources.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs text-rose-400 font-semibold">
              <span>Target Role Benchmarks</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </div>

          {/* Feature 3 */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 hover:border-indigo-500/40 transition-all flex flex-col justify-between">
            <div>
              <div className="h-10 w-10 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-400 flex items-center justify-center mb-4">
                <FileText className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-white">ATS Resume Scanner & Bullet Rewriter</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Parse tech resumes against modern Applicant Tracking Systems. Get instant scores for quantification, impact action verbs, and keyword density.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs text-violet-400 font-semibold">
              <span>Interactive ATS Scoring</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </div>

          {/* Feature 4 */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 hover:border-indigo-500/40 transition-all flex flex-col justify-between">
            <div>
              <div className="h-10 w-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4">
                <Map className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-white">12-Week Agile Learning Roadmap</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Phase-by-phase sprint milestones covering Data Structures, System Design (LLD/HLD), full-stack architectures, and interview rounds.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs text-emerald-400 font-semibold">
              <span>Interactive Checklist & Velocity</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </div>

          {/* Feature 5 */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 hover:border-indigo-500/40 transition-all flex flex-col justify-between">
            <div>
              <div className="h-10 w-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mb-4">
                <CheckSquare className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-white">Coding Tracker & Interview Pipeline</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Log LeetCode/CodeChef problem sets, monitor scheduled technical interview rounds, and launch 5-minute simulated mock evaluations.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs text-amber-400 font-semibold">
              <span>Kanban & Mock Evaluator</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </div>

          {/* Feature 6 */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 hover:border-indigo-500/40 transition-all flex flex-col justify-between">
            <div>
              <div className="h-10 w-10 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400 flex items-center justify-center mb-4">
                <BarChart3 className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-white">Campus Cohort Intelligence & PDF Export</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Analyze department-wide CTC histograms, cross-branch placement statistics, and export comprehensive official assessment reports as PDF documents.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs text-sky-400 font-semibold">
              <span>One-Click Vector PDF Export</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </div>
        </div>
      </section>

      {/* Security & Multi-User Architecture */}
      <section id="security" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-t border-slate-800/80">
        <div className="rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-900 via-indigo-950/20 to-slate-900 p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4" />
                Multi-User SaaS Security Standards
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Private Student Profiles & Isolated Records</h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                CareerAI enforces strict multi-tenant isolation. Every registered student maintains their own private account, credentials, resume audits, and predictions. No student can view or modify records belonging to other users.
              </p>
              <ul className="space-y-2.5 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>Passwords hashed using industry-standard salted <strong>bcrypt</strong> (never plaintext)</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>Stateless <strong>JSON Web Token (JWT)</strong> session authentication</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>Server-side ownership verification on all private profile operations</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>PostgreSQL / Supabase connection pooling with fallback local persistence</span>
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-5 space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between text-slate-400 pb-2 border-b border-slate-800">
                <span>Security Diagnostic</span>
                <span className="text-emerald-400 font-bold">100% Verified</span>
              </div>
              <div className="space-y-1.5 text-[11px]">
                <div className="text-slate-400">Auth Algorithm: <span className="text-indigo-400">bcrypt $2b$ salted</span></div>
                <div className="text-slate-400">Token Standard: <span className="text-indigo-400">JWT HS256 (RFC 7519)</span></div>
                <div className="text-slate-400">Database Layer: <span className="text-indigo-400">SQLAlchemy 2.x ORM</span></div>
                <div className="text-slate-400">Profile Authorization: <span className="text-emerald-400">Enforced by Token Sub</span></div>
                <div className="text-slate-400">Plaintext Logging: <span className="text-emerald-400">Zero (Banned & Blocked)</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full text-center space-y-5">
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white">Start Your Placement Journey Today</h2>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
          Join your engineering cohort, benchmark your technical readiness, and prepare for upcoming campus recruitment drives.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            onClick={() => openAuthModal('signup')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-xl shadow-indigo-600/30 transition-all cursor-pointer"
          >
            <span>Create Free Account</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            onClick={loginAsDemoStudent}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 px-5 py-3 text-xs sm:text-sm font-semibold transition-all cursor-pointer"
          >
            <span>Preview Verified Demo Account</span>
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-800/80 bg-slate-950 py-8 px-4 sm:px-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-300">CareerAI</span>
            <span>• Placement Intelligence Platform</span>
          </div>
          <p className="text-[11px] text-slate-500 text-center sm:text-right">
            Predictive placement likelihood models represent simulated educational benchmarks. Not guaranteed hiring offers.
          </p>
        </div>
      </footer>
    </div>
  );
};
