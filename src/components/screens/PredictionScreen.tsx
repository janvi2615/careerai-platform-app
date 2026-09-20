import React, { useState } from 'react';
import { 
  TrendingUp, 
  Sparkles, 
  Sliders, 
  Award, 
  AlertCircle, 
  CheckCircle2, 
  Info, 
  RefreshCw, 
  HelpCircle,
  BarChart,
  Layers,
  Save
} from 'lucide-react';
import { useCareer } from '../../context/CareerContext';
import { CollegeTier, StudentProfile } from '../../types';

export const PredictionScreen: React.FC = () => {
  const { studentProfile, updateStudentProfile, predictionResult } = useCareer();

  // Local draft state for real-time simulation
  const [draftProfile, setDraftProfile] = useState<StudentProfile>({ ...studentProfile });
  const [hasSaved, setHasSaved] = useState(false);

  // Sync draft profile whenever studentProfile changes from elsewhere
  const handleFieldChange = <K extends keyof StudentProfile>(key: K, value: StudentProfile[K]) => {
    const updated = { ...draftProfile, [key]: value };
    setDraftProfile(updated);
    // Real-time update context so calculation updates automatically
    updateStudentProfile({ [key]: value });
    setHasSaved(true);
    setTimeout(() => setHasSaved(false), 2000);
  };

  const resetToCollegeStandard = () => {
    handleFieldChange('cgpa', 8.5);
    handleFieldChange('collegeTier', 'Tier 1');
    handleFieldChange('dsaRating', 1720);
    handleFieldChange('problemsSolved', 315);
    handleFieldChange('internshipsCount', 1);
    handleFieldChange('projectsCount', 3);
    handleFieldChange('certificationsCount', 2);
    handleFieldChange('hasActiveBacklogs', false);
  };

  return (
    <div id="prediction-screen" className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Predictive Placement ML Engine
            </h1>
            <span className="rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-semibold text-amber-400 border border-amber-500/30">
              Simulated ML Model (Demo Preview)
            </span>
          </div>
          <p className="text-xs md:text-sm text-slate-400 mt-1">
            Simulate how academic standing, DSA proficiency, backlogs, and real-world internships impact campus hiring probability. (Predictions and company data are simulated until live ML pipeline is linked).
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            id="reset-prediction-params-btn"
            onClick={resetToCollegeStandard}
            className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-700 transition-colors"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Reset Baseline
          </button>
          {hasSaved && (
            <span className="flex items-center gap-1 text-xs text-emerald-400 font-medium animate-in fade-in">
              <CheckCircle2 className="h-3.5 w-3.5" /> Live Synced
            </span>
          )}
        </div>
      </div>

      {/* Main Grid: Left Controls (Sliders) & Right Output (Likelihood Gauges) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Interactive Levers & Sliders (7 cols) */}
        <div className="lg:col-span-7 space-y-5 rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Sliders className="h-4 w-4 text-indigo-400" />
              Candidate Profile Feature Matrix
            </h2>
            <span className="text-xs text-slate-400">Adjust sliders for real-time inference</span>
          </div>

          {/* Academic CGPA Slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="input-cgpa" className="font-semibold text-slate-200">
                Academic Standing (CGPA out of 10)
              </label>
              <span className="font-mono text-sm font-bold text-indigo-400 bg-indigo-950/60 px-2 py-0.5 rounded border border-indigo-800">
                {draftProfile.cgpa.toFixed(2)}
              </span>
            </div>
            <input
              id="input-cgpa"
              type="range"
              min="5.5"
              max="10.0"
              step="0.05"
              value={draftProfile.cgpa}
              onChange={(e) => handleFieldChange('cgpa', parseFloat(e.target.value))}
              className="w-full accent-indigo-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-slate-500">
              <span>5.5 (High Risk)</span>
              <span>7.5 (Standard Cutoff)</span>
              <span>9.0+ (Elite Honors)</span>
            </div>
          </div>

          {/* College Tier Radio Cards */}
          <div className="space-y-2 pt-2">
            <label className="font-semibold text-xs text-slate-200">
              Institution Tier Classification
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              {(['Tier 1', 'Tier 2', 'Tier 3'] as CollegeTier[]).map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => handleFieldChange('collegeTier', tier)}
                  className={`rounded-xl border p-2.5 text-center transition-all ${
                    draftProfile.collegeTier === tier
                      ? 'border-indigo-500 bg-indigo-950/50 text-white font-bold shadow-sm shadow-indigo-500/20'
                      : 'border-slate-800 bg-slate-800/40 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <p className="text-xs">{tier}</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">
                    {tier === 'Tier 1' ? 'IIT/NIT/BITS' : tier === 'Tier 2' ? 'Top State/Private' : 'Affiliated/Regional'}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* DSA Rating Slider */}
          <div className="space-y-2 pt-2">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="input-dsa" className="font-semibold text-slate-200">
                Algorithmic / DSA Rating (LeetCode / Contest Equivalent)
              </label>
              <span className="font-mono text-sm font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800">
                {draftProfile.dsaRating}
              </span>
            </div>
            <input
              id="input-dsa"
              type="range"
              min="1200"
              max="2150"
              step="25"
              value={draftProfile.dsaRating}
              onChange={(e) => handleFieldChange('dsaRating', parseInt(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-slate-500">
              <span>1200 (Beginner)</span>
              <span>1600 (Knight)</span>
              <span>1900+ (Guardian / Red)</span>
            </div>
          </div>

          {/* Problems Solved */}
          <div className="space-y-2 pt-2">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="input-problems" className="font-semibold text-slate-200">
                Total Coding Problems Solved
              </label>
              <span className="font-mono text-xs font-bold text-slate-200 bg-slate-800 px-2 py-0.5 rounded">
                {draftProfile.problemsSolved} questions
              </span>
            </div>
            <input
              id="input-problems"
              type="range"
              min="20"
              max="600"
              step="10"
              value={draftProfile.problemsSolved}
              onChange={(e) => handleFieldChange('problemsSolved', parseInt(e.target.value))}
              className="w-full accent-indigo-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
            />
          </div>

          {/* Counters Grid: Internships, Projects, Certifications */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            {/* Internships */}
            <div className="rounded-xl border border-slate-800 bg-slate-800/40 p-3">
              <span className="text-[11px] text-slate-400 block mb-1">Industry Internships</span>
              <div className="flex items-center justify-between">
                <button
                  onClick={() => handleFieldChange('internshipsCount', Math.max(0, draftProfile.internshipsCount - 1))}
                  className="h-7 w-7 rounded bg-slate-700 text-slate-200 hover:bg-slate-600 font-bold text-xs"
                >
                  -
                </button>
                <span className="font-bold text-white text-sm">{draftProfile.internshipsCount}</span>
                <button
                  onClick={() => handleFieldChange('internshipsCount', Math.min(4, draftProfile.internshipsCount + 1))}
                  className="h-7 w-7 rounded bg-slate-700 text-slate-200 hover:bg-slate-600 font-bold text-xs"
                >
                  +
                </button>
              </div>
            </div>

            {/* Projects */}
            <div className="rounded-xl border border-slate-800 bg-slate-800/40 p-3">
              <span className="text-[11px] text-slate-400 block mb-1">Production Projects</span>
              <div className="flex items-center justify-between">
                <button
                  onClick={() => handleFieldChange('projectsCount', Math.max(0, draftProfile.projectsCount - 1))}
                  className="h-7 w-7 rounded bg-slate-700 text-slate-200 hover:bg-slate-600 font-bold text-xs"
                >
                  -
                </button>
                <span className="font-bold text-white text-sm">{draftProfile.projectsCount}</span>
                <button
                  onClick={() => handleFieldChange('projectsCount', Math.min(6, draftProfile.projectsCount + 1))}
                  className="h-7 w-7 rounded bg-slate-700 text-slate-200 hover:bg-slate-600 font-bold text-xs"
                >
                  +
                </button>
              </div>
            </div>

            {/* Certifications */}
            <div className="rounded-xl border border-slate-800 bg-slate-800/40 p-3">
              <span className="text-[11px] text-slate-400 block mb-1">Cloud / Core Certs</span>
              <div className="flex items-center justify-between">
                <button
                  onClick={() => handleFieldChange('certificationsCount', Math.max(0, draftProfile.certificationsCount - 1))}
                  className="h-7 w-7 rounded bg-slate-700 text-slate-200 hover:bg-slate-600 font-bold text-xs"
                >
                  -
                </button>
                <span className="font-bold text-white text-sm">{draftProfile.certificationsCount}</span>
                <button
                  onClick={() => handleFieldChange('certificationsCount', Math.min(5, draftProfile.certificationsCount + 1))}
                  className="h-7 w-7 rounded bg-slate-700 text-slate-200 hover:bg-slate-600 font-bold text-xs"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Active Backlogs Gatekeeper */}
          <div className="rounded-xl border border-slate-800 bg-slate-800/30 p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className={`p-2 rounded-lg ${draftProfile.hasActiveBacklogs ? 'bg-rose-500/10 text-rose-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
                <AlertCircle className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-200">Active Academic Backlogs / Arrears</p>
                <p className="text-[11px] text-slate-400">85% of corporate campus portals block candidates with active backlogs</p>
              </div>
            </div>
            <button
              onClick={() => handleFieldChange('hasActiveBacklogs', !draftProfile.hasActiveBacklogs)}
              className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                draftProfile.hasActiveBacklogs
                  ? 'bg-rose-600 text-white'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {draftProfile.hasActiveBacklogs ? 'Has Backlog (Risk)' : 'Zero Backlogs (Safe)'}
            </button>
          </div>
        </div>

        {/* Right Column: Model Output & Probability Analysis (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          {/* Main Likelihood Ring Card */}
          <div className="rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900 via-indigo-950/20 to-slate-900 p-6 text-center shadow-lg">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Composite Placement Likelihood <span className="text-[10px] text-amber-400 font-mono font-normal">(Simulated)</span>
            </span>
            
            {/* Probability Large Circle */}
            <div className="relative my-6 mx-auto flex h-40 w-40 items-center justify-center rounded-full border-4 border-slate-800 bg-slate-900/90 shadow-2xl">
              <svg className="absolute inset-0 h-full w-full -rotate-90">
                <circle
                  cx="50%"
                  cy="50%"
                  r="72"
                  className="stroke-slate-800"
                  strokeWidth="8"
                  fill="transparent"
                />
                <circle
                  cx="50%"
                  cy="50%"
                  r="72"
                  className={predictionResult.overallProbability > 75 ? "stroke-emerald-500" : "stroke-indigo-500"}
                  strokeWidth="8"
                  strokeDasharray="452"
                  strokeDashoffset={452 - (452 * predictionResult.overallProbability) / 100}
                  strokeLinecap="round"
                  fill="transparent"
                  style={{ transition: 'stroke-dashoffset 0.6s ease' }}
                />
              </svg>
              <div className="relative z-10 text-center">
                <span className="text-4xl font-extrabold text-white tracking-tight">
                  {predictionResult.overallProbability}%
                </span>
                <span className="block text-[11px] font-medium text-slate-400 mt-0.5">
                  Confidence {predictionResult.confidenceScore}%
                </span>
              </div>
            </div>

            {/* CTC Range & Batch Percentile */}
            <div className="grid grid-cols-2 gap-3 border-t border-slate-800/80 pt-4 text-left">
              <div className="rounded-xl bg-slate-800/40 p-3">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Estimated CTC</span>
                <p className="text-sm font-bold text-emerald-400 mt-0.5">
                  {predictionResult.expectedCtcRange.min} - {predictionResult.expectedCtcRange.max} LPA
                </p>
              </div>
              <div className="rounded-xl bg-slate-800/40 p-3">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Cohort Percentile</span>
                <p className="text-sm font-bold text-indigo-400 mt-0.5">
                  Top {100 - predictionResult.percentileInBatch}% of Batch
                </p>
              </div>
            </div>
          </div>

          {/* Tier-Wise Readiness Breakdown */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 space-y-3">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 text-indigo-400" />
              Tier Shortlisting Odds
            </h3>

            <div className="space-y-2.5 text-xs">
              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Tier-1 (FAANG / MNC)</span>
                  <span className="font-bold text-emerald-400">{predictionResult.tierBreakdown.tier1Product}%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${predictionResult.tierBreakdown.tier1Product}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Tier-2 (High-Growth Unicorns)</span>
                  <span className="font-bold text-indigo-400">{predictionResult.tierBreakdown.tier2Unicorn}%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${predictionResult.tierBreakdown.tier2Unicorn}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Funded High-Scale Startups</span>
                  <span className="font-bold text-violet-400">{predictionResult.tierBreakdown.startupGrowth}%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full bg-violet-500 rounded-full" style={{ width: `${predictionResult.tierBreakdown.startupGrowth}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Tier-3 Enterprise / Mass Drives</span>
                  <span className="font-bold text-slate-400">{predictionResult.tierBreakdown.tier3Enterprise}%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full bg-slate-500 rounded-full" style={{ width: `${predictionResult.tierBreakdown.tier3Enterprise}%` }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Importance & Sensitivity Insights */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <BarChart className="h-4 w-4 text-indigo-400" />
              Feature Importance & Decision Weights (SHAP Impact Breakdown)
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Explains exactly why the model scored your profile with positive drivers and vulnerability flags
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {predictionResult.keyFactors.map((f, idx) => (
            <div 
              key={idx} 
              className={`rounded-xl border p-4 text-xs ${
                f.impact === 'positive' 
                  ? 'border-emerald-500/20 bg-emerald-950/10' 
                  : f.impact === 'negative' 
                  ? 'border-rose-500/20 bg-rose-950/10' 
                  : 'border-slate-800 bg-slate-800/30'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`font-bold text-xs ${
                  f.impact === 'positive' ? 'text-emerald-400' : f.impact === 'negative' ? 'text-rose-400' : 'text-slate-300'
                }`}>
                  {f.factor}
                </span>
                <span className="font-mono text-[10px] text-slate-400">
                  {f.impact === 'positive' ? `+${f.weight}% weight` : f.impact === 'negative' ? `-${f.weight}% drag` : 'Neutral'}
                </span>
              </div>
              <p className="text-slate-300 text-[11px] mt-2 leading-relaxed">{f.description}</p>
              {f.recommendation && (
                <div className="mt-2.5 rounded bg-slate-900/80 p-2 text-[10px] text-amber-300 border border-slate-800">
                  <strong>Fix:</strong> {f.recommendation}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Actionable Simulation Advice */}
        {predictionResult.simulationAdvice.length > 0 && (
          <div className="mt-6 rounded-xl border border-indigo-500/20 bg-indigo-950/20 p-4">
            <h4 className="font-bold text-indigo-300 text-xs flex items-center gap-1.5 mb-2">
              <Sparkles className="h-3.5 w-3.5" /> High-Yield Probability Levers
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
              {predictionResult.simulationAdvice.map((adv, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="text-indigo-400 mt-0.5">•</span>
                  <span className="text-[11px] leading-relaxed">{adv}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
