import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Sliders,
  AlertCircle,
  CheckCircle2,
  RefreshCw,
  BarChart,
  Layers,
} from 'lucide-react';
import { useCareer } from '../../context/CareerContext';
import { CollegeTier, StudentProfile } from '../../types';
import { TierLikelihoodDoughnutChart } from '../charts/TierLikelihoodDoughnutChart';
import { FeatureImportanceChart } from '../charts/FeatureImportanceChart';
import { PlacementCriteriaCard } from '../common/PlacementCriteriaCard';

export const PredictionScreen: React.FC = () => {
  const { studentProfile, updateStudentProfile, predictionResult, isDemoMode } = useCareer();

  const initialBaselineRef = useRef<StudentProfile>({ ...studentProfile });
  const [draftProfile, setDraftProfile] = useState<StudentProfile>({ ...studentProfile });
  const [hasSaved, setHasSaved] = useState(false);
  const [tierDisplayMode, setTierDisplayMode] = useState<'chart' | 'bars' | 'both'>('both');
  const [featureDisplayMode, setFeatureDisplayMode] = useState<'chart' | 'cards' | 'both'>('both');

  // Keep draft synchronized when user switches accounts or updates profile externally
  useEffect(() => {
    setDraftProfile({ ...studentProfile });
  }, [studentProfile]);

  const handleFieldChange = <K extends keyof StudentProfile>(key: K, value: StudentProfile[K]) => {
    const updated = { ...draftProfile, [key]: value };
    setDraftProfile(updated);
    updateStudentProfile({ [key]: value });
    setHasSaved(true);
    setTimeout(() => setHasSaved(false), 2000);
  };

  const resetToSavedBaseline = () => {
    const base = initialBaselineRef.current;
    updateStudentProfile({
      cgpa: base.cgpa,
      collegeTier: base.collegeTier,
      dsaRating: base.dsaRating,
      problemsSolved: base.problemsSolved,
      internshipsCount: base.internshipsCount,
      projectsCount: base.projectsCount,
      certificationsCount: base.certificationsCount,
      hasActiveBacklogs: base.hasActiveBacklogs,
    });
    setHasSaved(true);
    setTimeout(() => setHasSaved(false), 2000);
  };

  return (
    <div id="prediction-screen" className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Predictive Placement ML Engine
            </h1>
            <span className="rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-xs font-semibold text-indigo-300 border border-indigo-500/30">
              {isDemoMode ? 'Demo Account' : 'Transparent 4-Pillar Model'}
            </span>
          </div>
          <p className="text-xs md:text-sm text-slate-400 mt-1">
            Simulate how improvements in CGPA, DSA problems solved, projects, and backlogs change your placement probability and company tier eligibility in real time.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            id="reset-prediction-params-btn"
            onClick={resetToSavedBaseline}
            className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-700 transition-colors cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Reset to My Profile
          </button>
          {hasSaved && (
            <span className="flex items-center gap-1 text-xs text-emerald-400 font-medium animate-in fade-in">
              <CheckCircle2 className="h-3.5 w-3.5" /> Live Synced
            </span>
          )}
        </div>
      </div>

      {/* Transparent Placement Criteria & Company Tier Eligibility */}
      <PlacementCriteriaCard prediction={predictionResult} />

      {/* Main Grid: Left Controls (Sliders) & Right Output (Likelihood Gauges) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Interactive Levers & Sliders (7 cols) */}
        <div className="lg:col-span-7 space-y-5 rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Sliders className="h-4 w-4 text-indigo-400" />
              What-If Profile Simulator
            </h2>
            <span className="text-xs text-slate-400">Adjust sliders to test score impact</span>
          </div>

          {/* Academic CGPA Slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="input-cgpa" className="font-semibold text-slate-200">
                Academic Standing (CGPA out of 10) — 25% Weight
              </label>
              <span className="font-mono text-sm font-bold text-indigo-400 bg-indigo-950/60 px-2 py-0.5 rounded border border-indigo-800">
                {draftProfile.cgpa.toFixed(2)}
              </span>
            </div>
            <input
              id="input-cgpa"
              type="range"
              min="4.0"
              max="10.0"
              step="0.05"
              value={Math.max(draftProfile.cgpa, 4.0)}
              onChange={e => handleFieldChange('cgpa', parseFloat(e.target.value))}
              className="w-full accent-indigo-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-slate-500">
              <span>4.0</span>
              <span>7.0 (Tier-2 Cutoff)</span>
              <span>8.0+ (Tier-1 Cutoff)</span>
              <span>10.0</span>
            </div>
          </div>

          {/* College Tier Radio Cards */}
          <div className="space-y-2 pt-2">
            <label className="font-semibold text-xs text-slate-200">
              Institution Tier Classification
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              {(['Tier 1', 'Tier 2', 'Tier 3'] as CollegeTier[]).map(tier => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => handleFieldChange('collegeTier', tier)}
                  className={`rounded-xl border p-2.5 text-center transition-all cursor-pointer ${
                    draftProfile.collegeTier === tier
                      ? 'border-indigo-500 bg-indigo-950/50 text-white font-bold shadow-sm shadow-indigo-500/20'
                      : 'border-slate-800 bg-slate-800/40 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <p className="text-xs">{tier}</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">
                    {tier === 'Tier 1' ? 'IIT/NIT/BITS' : tier === 'Tier 2' ? 'State / Premier' : 'Affiliated / Regional'}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Problems Solved */}
          <div className="space-y-2 pt-2">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="input-problems" className="font-semibold text-slate-200">
                DSA Problems Solved — 30% Weight
              </label>
              <span className="font-mono text-sm font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800">
                {draftProfile.problemsSolved} problems
              </span>
            </div>
            <input
              id="input-problems"
              type="range"
              min="0"
              max="600"
              step="5"
              value={Math.min(draftProfile.problemsSolved, 600)}
              onChange={e => handleFieldChange('problemsSolved', parseInt(e.target.value, 10))}
              className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-slate-500">
              <span>0 (Starter)</span>
              <span>120+ (Tier-2)</span>
              <span>250+ (Tier-1)</span>
              <span>600+</span>
            </div>
          </div>

          {/* DSA Rating Slider */}
          <div className="space-y-2 pt-2">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="input-dsa" className="font-semibold text-slate-200">
                Contest / DSA Rating Equivalent
              </label>
              <span className="font-mono text-xs font-bold text-slate-200 bg-slate-800 px-2 py-0.5 rounded">
                {draftProfile.dsaRating}
              </span>
            </div>
            <input
              id="input-dsa"
              type="range"
              min="1200"
              max="2150"
              step="25"
              value={Math.max(draftProfile.dsaRating, 1200)}
              onChange={e => handleFieldChange('dsaRating', parseInt(e.target.value, 10))}
              className="w-full accent-indigo-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
            />
          </div>

          {/* Counters Grid: Internships, Projects, Certifications */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="rounded-xl border border-slate-800 bg-slate-800/40 p-3">
              <span className="text-[11px] text-slate-400 block mb-1">Completed Projects</span>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => handleFieldChange('projectsCount', Math.max(0, draftProfile.projectsCount - 1))}
                  className="h-7 w-7 rounded bg-slate-700 text-slate-200 hover:bg-slate-600 font-bold text-xs cursor-pointer"
                >
                  -
                </button>
                <span className="font-bold text-white text-sm">{draftProfile.projectsCount}</span>
                <button
                  type="button"
                  onClick={() => handleFieldChange('projectsCount', Math.min(10, draftProfile.projectsCount + 1))}
                  className="h-7 w-7 rounded bg-slate-700 text-slate-200 hover:bg-slate-600 font-bold text-xs cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-800/40 p-3">
              <span className="text-[11px] text-slate-400 block mb-1">Internships</span>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => handleFieldChange('internshipsCount', Math.max(0, draftProfile.internshipsCount - 1))}
                  className="h-7 w-7 rounded bg-slate-700 text-slate-200 hover:bg-slate-600 font-bold text-xs cursor-pointer"
                >
                  -
                </button>
                <span className="font-bold text-white text-sm">{draftProfile.internshipsCount}</span>
                <button
                  type="button"
                  onClick={() => handleFieldChange('internshipsCount', Math.min(5, draftProfile.internshipsCount + 1))}
                  className="h-7 w-7 rounded bg-slate-700 text-slate-200 hover:bg-slate-600 font-bold text-xs cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-800/40 p-3">
              <span className="text-[11px] text-slate-400 block mb-1">Certifications</span>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => handleFieldChange('certificationsCount', Math.max(0, draftProfile.certificationsCount - 1))}
                  className="h-7 w-7 rounded bg-slate-700 text-slate-200 hover:bg-slate-600 font-bold text-xs cursor-pointer"
                >
                  -
                </button>
                <span className="font-bold text-white text-sm">{draftProfile.certificationsCount}</span>
                <button
                  type="button"
                  onClick={() => handleFieldChange('certificationsCount', Math.min(10, draftProfile.certificationsCount + 1))}
                  className="h-7 w-7 rounded bg-slate-700 text-slate-200 hover:bg-slate-600 font-bold text-xs cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Active Backlogs Gatekeeper */}
          <div className="rounded-xl border border-slate-800 bg-slate-800/30 p-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className={`p-2 rounded-lg ${draftProfile.hasActiveBacklogs ? 'bg-rose-500/10 text-rose-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
                <AlertCircle className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-200">Active Academic Backlogs / Arrears</p>
                <p className="text-[11px] text-slate-400">Most campus portals require 0 active backlogs to sit for placements</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleFieldChange('hasActiveBacklogs', !draftProfile.hasActiveBacklogs)}
              className={`rounded-full px-3 py-1 text-xs font-bold transition-colors shrink-0 cursor-pointer ${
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
          <div className="rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900 via-indigo-950/20 to-slate-900 p-6 text-center shadow-lg">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Composite Placement Readiness
            </span>

            <div className="relative my-6 mx-auto flex h-40 w-40 items-center justify-center rounded-full border-4 border-slate-800 bg-slate-900/90 shadow-2xl">
              <svg className="absolute inset-0 h-full w-full -rotate-90">
                <circle cx="50%" cy="50%" r="72" className="stroke-slate-800" strokeWidth="8" fill="transparent" />
                <circle
                  cx="50%"
                  cy="50%"
                  r="72"
                  className={predictionResult.overallProbability >= 75 ? 'stroke-emerald-500' : 'stroke-indigo-500'}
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

            <div className="grid grid-cols-2 gap-3 border-t border-slate-800/80 pt-4 text-left">
              <div className="rounded-xl bg-slate-800/40 p-3">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Estimated CTC</span>
                <p className="text-sm font-bold text-emerald-400 mt-0.5">
                  ₹{predictionResult.expectedCtcRange.min} - {predictionResult.expectedCtcRange.max} LPA
                </p>
              </div>
              <div className="rounded-xl bg-slate-800/40 p-3">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Readiness Percentile</span>
                <p className="text-sm font-bold text-indigo-400 mt-0.5">
                  Top {Math.max(1, 100 - predictionResult.percentileInBatch)}% Estimate
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 space-y-4">
            <div className="flex items-center justify-between gap-2 flex-wrap pb-2 border-b border-slate-800">
              <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5 text-indigo-400" />
                Tier Shortlisting Odds
              </h3>
              <div className="flex items-center bg-slate-800/80 p-0.5 rounded-lg border border-slate-700/60 text-[11px]">
                {(['both', 'chart', 'bars'] as const).map(mode => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setTierDisplayMode(mode)}
                    className={`px-2 py-0.5 font-semibold rounded capitalize cursor-pointer ${
                      tierDisplayMode === mode ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {mode === 'chart' ? 'Donut' : mode}
                  </button>
                ))}
              </div>
            </div>

            {(tierDisplayMode === 'chart' || tierDisplayMode === 'both') && (
              <div className="py-2">
                <TierLikelihoodDoughnutChart
                  tierBreakdown={predictionResult.tierBreakdown}
                  overallProbability={predictionResult.overallProbability}
                />
              </div>
            )}

            {(tierDisplayMode === 'bars' || tierDisplayMode === 'both') && (
              <div className="space-y-2.5 text-xs">
                {[
                  { label: 'Tier-1 Product (FAANG / MNC)', val: predictionResult.tierBreakdown.tier1Product, bar: 'bg-emerald-500', text: 'text-emerald-400' },
                  { label: 'Tier-2 Startups & Unicorns', val: predictionResult.tierBreakdown.tier2Unicorn, bar: 'bg-indigo-500', text: 'text-indigo-400' },
                  { label: 'Funded Growth Startups', val: predictionResult.tierBreakdown.startupGrowth, bar: 'bg-violet-500', text: 'text-violet-400' },
                  { label: 'Service-Based / Enterprise', val: predictionResult.tierBreakdown.tier3Enterprise, bar: 'bg-slate-500', text: 'text-slate-300' },
                ].map(row => (
                  <div key={row.label}>
                    <div className="flex justify-between text-slate-300 mb-1">
                      <span>{row.label}</span>
                      <span className={`font-bold ${row.text}`}>{row.val}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                      <div className={`h-full rounded-full ${row.bar}`} style={{ width: `${row.val}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Feature Importance & Sensitivity Insights */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800 gap-3">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <BarChart className="h-4 w-4 text-indigo-400" />
              Score Drivers & Actionable Gaps
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              See which profile pillars are helping your score and what to improve next
            </p>
          </div>

          <div className="flex items-center bg-slate-800/80 p-0.5 rounded-lg border border-slate-700/60 text-xs shrink-0 self-start sm:self-auto">
            {(['both', 'chart', 'cards'] as const).map(mode => (
              <button
                key={mode}
                type="button"
                onClick={() => setFeatureDisplayMode(mode)}
                className={`px-2.5 py-1 font-semibold rounded capitalize transition-all cursor-pointer ${
                  featureDisplayMode === mode ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {mode === 'both' ? 'Combined' : mode === 'chart' ? 'Chart' : 'Cards'}
              </button>
            ))}
          </div>
        </div>

        {(featureDisplayMode === 'chart' || featureDisplayMode === 'both') && (
          <div className="mt-5 mb-6 rounded-xl border border-slate-800 bg-slate-800/30 p-4">
            <FeatureImportanceChart factors={predictionResult.keyFactors} />
          </div>
        )}

        {(featureDisplayMode === 'cards' || featureDisplayMode === 'both') && (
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
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-bold text-xs ${
                      f.impact === 'positive'
                        ? 'text-emerald-400'
                        : f.impact === 'negative'
                        ? 'text-rose-400'
                        : 'text-slate-300'
                    }`}
                  >
                    {f.factor}
                  </span>
                  <span className="font-mono text-[10px] text-slate-400 shrink-0">
                    {f.weight}% weight
                  </span>
                </div>
                <p className="text-slate-300 text-[11px] mt-2 leading-relaxed">{f.description}</p>
                {f.recommendation && (
                  <div className="mt-2.5 rounded bg-slate-900/80 p-2 text-[10px] text-amber-300 border border-slate-800">
                    <strong>Next Step:</strong> {f.recommendation}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {predictionResult.simulationAdvice.length > 0 && (
          <div className="mt-6 rounded-xl border border-indigo-500/20 bg-indigo-950/20 p-4">
            <h4 className="font-bold text-indigo-300 text-xs flex items-center gap-1.5 mb-2">
              <Sparkles className="h-3.5 w-3.5" /> Highest-Impact Actions to Improve Your Score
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
