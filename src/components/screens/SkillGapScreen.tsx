import React, { useState } from 'react';
import { 
  Target, 
  Sparkles, 
  Clock, 
  ExternalLink, 
  BookOpen, 
  CheckCircle2, 
  AlertTriangle, 
  Filter, 
  PlusCircle, 
  ArrowRight,
  Zap
} from 'lucide-react';
import { useCareer } from '../../context/CareerContext';
import { computeSkillGaps } from '../../services/careerIntelligence';
import { SkillRadarChart } from '../charts/SkillRadarChart';
import { SkillGapBarChart } from '../charts/SkillGapBarChart';

export const SkillGapScreen: React.FC = () => {
  const { studentProfile, setCurrentScreen, toggleRoadmapTask, roadmapPhases } = useCareer();
  const [filterPriority, setFilterPriority] = useState<'All' | 'High' | 'Medium' | 'Low'>('All');
  const [chartMode, setChartMode] = useState<'both' | 'radar' | 'bars'>('both');
  const [addedSkills, setAddedSkills] = useState<Record<string, boolean>>({});

  const skillGaps = computeSkillGaps(studentProfile);

  const filteredGaps = skillGaps.filter(item => {
    if (filterPriority === 'All') return true;
    return item.priority === filterPriority;
  });

  const totalGapHours = skillGaps.reduce((acc, curr) => acc + curr.estimatedHours, 0);
  const criticalGapsCount = skillGaps.filter(s => s.priority === 'High' && s.gap > 0).length;

  const handleAddToPlan = (skillName: string) => {
    setAddedSkills(prev => ({ ...prev, [skillName]: true }));
  };

  return (
    <div id="skill-gap-screen" className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Skill-Gap Analysis & Benchmark Engine
            </h1>
            <span className="rounded-full bg-rose-500/10 px-2.5 py-0.5 text-xs font-semibold text-rose-400 border border-rose-500/30">
              {criticalGapsCount} High-Priority Gaps
            </span>
          </div>
          <p className="text-xs md:text-sm text-slate-400 mt-1">
            Comparing your verified profile against hiring standards for <span className="font-semibold text-white">{studentProfile.targetRole}</span>.
          </p>
        </div>

        <button
          onClick={() => setCurrentScreen('roadmap')}
          className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-indigo-600/30 hover:bg-indigo-500 transition-all self-start md:self-auto"
        >
          <span>Open Synchronized Roadmap</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Est. Time to Bridge All Gaps</span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white tracking-tight">{totalGapHours}</span>
            <span className="text-xs text-indigo-400 font-medium">hours of targeted practice</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Roughly 3.5 weeks at 15 hrs/week study velocity</p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Target Role Standard</span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-xl font-bold text-indigo-300 truncate">{studentProfile.targetRole}</span>
            <span className="text-xs text-emerald-400 font-mono">Tier-1 Threshold</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Calibrated from Google, Amazon & Atlassian rubrics</p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Fastest Velocity Win</span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-lg font-bold text-amber-400 truncate">
              {skillGaps.find(g => g.gap > 0)?.skill || 'MLOps & Model Deployment'}
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">
            Bridging this +{skillGaps.find(g => g.gap > 0)?.gap || 20}% gap unlocks +14% Tier-1 placement probability
          </p>
        </div>
      </div>

      {/* Visual Benchmark Charts Section */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-800 gap-3">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Target className="h-4 w-4 text-indigo-400" />
              <span>Interactive Skill Benchmarking Visualizations</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Multi-dimensional competency assessment against Tier-1 <strong className="text-indigo-300">{studentProfile.targetRole}</strong> hiring bars
            </p>
          </div>

          <div className="flex items-center bg-slate-800/80 p-0.5 rounded-lg border border-slate-700/60 text-xs shrink-0 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setChartMode('both')}
              className={`px-2.5 py-1 font-semibold rounded transition-all ${
                chartMode === 'both' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Side-by-Side
            </button>
            <button
              type="button"
              onClick={() => setChartMode('radar')}
              className={`px-2.5 py-1 font-semibold rounded transition-all ${
                chartMode === 'radar' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Radar Spider
            </button>
            <button
              type="button"
              onClick={() => setChartMode('bars')}
              className={`px-2.5 py-1 font-semibold rounded transition-all ${
                chartMode === 'bars' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Deficit Bars
            </button>
          </div>
        </div>

        <div className={`grid gap-6 ${chartMode === 'both' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'}`}>
          {/* Radar Chart Card */}
          {(chartMode === 'radar' || chartMode === 'both') && (
            <div className="rounded-xl border border-slate-800/80 bg-slate-800/30 p-4 flex flex-col justify-between">
              <div className="mb-2">
                <span className="text-xs font-bold text-slate-200 block">Candidate vs Role Competency Radar</span>
                <span className="text-[11px] text-slate-400">Comparing your validated mastery with industry standard</span>
              </div>
              <SkillRadarChart studentProfile={studentProfile} limit={7} />
              <span className="text-[10px] text-center text-slate-500 mt-2 block">
                Inner shaded area: Your proficiency | Dashed outline: Tier-1 Cutoff
              </span>
            </div>
          )}

          {/* Horizontal Deficit Bar Chart Card */}
          {(chartMode === 'bars' || chartMode === 'both') && (
            <div className="rounded-xl border border-slate-800/80 bg-slate-800/30 p-4 flex flex-col justify-between">
              <div className="mb-2">
                <span className="text-xs font-bold text-slate-200 block">Current Level vs Required Cutoff (Top Gaps)</span>
                <span className="text-[11px] text-slate-400">Horizontal breakdown of current readiness and targeted goal</span>
              </div>
              <SkillGapBarChart skillGaps={skillGaps} limit={6} />
              <span className="text-[10px] text-center text-slate-500 mt-2 block">
                Indigo: Current verified score | Emerald: Minimum hiring benchmark
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Priority Filter */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
        <Filter className="h-3.5 w-3.5 text-slate-400" />
        <span className="text-xs text-slate-400 mr-2">Filter Priority:</span>
        {(['All', 'High', 'Medium', 'Low'] as const).map(p => (
          <button
            key={p}
            onClick={() => setFilterPriority(p)}
            className={`rounded-lg px-3 py-1 text-xs font-medium transition-colors ${
              filterPriority === p
                ? 'bg-indigo-600 text-white font-semibold'
                : 'border border-slate-800 bg-slate-800/40 text-slate-400 hover:text-slate-200'
            }`}
          >
            {p} {p !== 'All' ? 'Priority' : ''}
          </button>
        ))}
      </div>

      {/* Detailed Skill Rows */}
      <div className="space-y-4">
        {filteredGaps.map((item, idx) => {
          const isSatisfied = item.gap === 0;
          return (
            <div 
              key={idx}
              className={`rounded-2xl border p-5 transition-all ${
                item.priority === 'High' && item.gap > 0
                  ? 'border-rose-500/20 bg-gradient-to-r from-slate-900 via-rose-950/10 to-slate-900'
                  : 'border-slate-800 bg-slate-900/70'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                {/* Left: Skill title & status */}
                <div className="space-y-1 max-w-md">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm md:text-base font-bold text-white">
                      {item.skill}
                    </h3>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                      item.priority === 'High' 
                        ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' 
                        : item.priority === 'Medium' 
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' 
                        : 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                    }`}>
                      {item.priority} Priority
                    </span>
                    <span className="text-[10px] text-slate-400 capitalize bg-slate-800 px-2 py-0.5 rounded">
                      {item.category}
                    </span>
                  </div>

                  <p className="text-xs text-slate-400">
                    Recommended Resource: <strong className="text-slate-200">{item.recommendedResource.title}</strong>
                  </p>
                </div>

                {/* Center: Numerical comparison */}
                <div className="flex items-center gap-6 text-xs shrink-0">
                  <div className="text-center">
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Your Level</span>
                    <span className="font-bold text-slate-200 text-sm">{item.currentLevel}%</span>
                  </div>
                  <div className="text-center">
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Target Expectation</span>
                    <span className="font-bold text-indigo-400 text-sm">{item.requiredLevel}%</span>
                  </div>
                  <div className="text-center">
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Deficit</span>
                    <span className={`font-bold text-sm ${item.gap > 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
                      {item.gap > 0 ? `-${item.gap}%` : 'Goal Met'}
                    </span>
                  </div>
                  <div className="text-center">
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Est. Time</span>
                    <span className="font-mono text-emerald-400 font-bold text-xs">{item.estimatedHours} hrs</span>
                  </div>
                </div>

                {/* Right: Actions */}
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={item.recommendedResource.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Resource</span>
                    <ExternalLink className="h-3 w-3 text-slate-500" />
                  </a>

                  {item.gap > 0 && (
                    <button
                      onClick={() => handleAddToPlan(item.skill)}
                      className={`flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                        addedSkills[item.skill]
                          ? 'bg-emerald-600/30 text-emerald-300 border border-emerald-500/40'
                          : 'bg-indigo-600 text-white hover:bg-indigo-500'
                      }`}
                    >
                      {addedSkills[item.skill] ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                          <span>In Roadmap</span>
                        </>
                      ) : (
                        <>
                          <PlusCircle className="h-3.5 w-3.5" />
                          <span>Add to Prep</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>

              {/* Progress Dual Bar */}
              <div className="mt-4 relative">
                <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden relative">
                  {/* Current proficiency bar */}
                  <div 
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all duration-500"
                    style={{ width: `${item.currentLevel}%` }}
                  />
                </div>
                {/* Target marker notch */}
                <div 
                  className="absolute top-0 -mt-1 h-4 w-1 bg-white rounded shadow-md pointer-events-none"
                  style={{ left: `${item.requiredLevel}%` }}
                  title={`Required benchmark: ${item.requiredLevel}%`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
