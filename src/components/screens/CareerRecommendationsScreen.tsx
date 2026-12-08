import React, { useState } from 'react';
import { 
  Compass, 
  Sparkles, 
  CheckCircle2, 
  TrendingUp, 
  ArrowRight, 
  Building2, 
  Layers, 
  DollarSign, 
  Briefcase,
  Search,
  Check
} from 'lucide-react';
import { useCareer } from '../../context/CareerContext';
import { ROLE_INTELLIGENCE_CATALOG } from '../../data/initialData';
import { computeDynamicRoleMatch } from '../../services/careerIntelligence';
import { JobRole } from '../../types';

export const CareerRecommendationsScreen: React.FC = () => {
  const { studentProfile, selectTargetRole, setCurrentScreen } = useCareer();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [roleSearch, setRoleSearch] = useState<string>('');

  const categories = ['All', 'Software Engineering', 'Artificial Intelligence', 'Data & Business Analytics', 'Infrastructure & Cloud', 'Security & Compliance'];

  const rankedRoles = ROLE_INTELLIGENCE_CATALOG.map(item => ({
    ...item,
    dynamicMatchScore: computeDynamicRoleMatch(studentProfile, item.role),
  })).sort((a, b) => b.dynamicMatchScore - a.dynamicMatchScore);

  const filteredRoles = rankedRoles.filter(item => {
    const matchesCategory =
      selectedCategory === 'All' ||
      item.category.toLowerCase().includes(selectedCategory.toLowerCase().split(' ')[0]);
    const matchesSearch =
      item.role.toLowerCase().includes(roleSearch.toLowerCase()) ||
      item.primaryStack.some(s => s.toLowerCase().includes(roleSearch.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleSelectRole = (role: JobRole) => {
    selectTargetRole(role);
  };

  return (
    <div id="career-recommendations-screen" className="space-y-6 pb-12">
      {/* Header */}
      <div className="border-b border-slate-800 pb-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl font-bold text-white tracking-tight">
                Career Intelligence & Role Match Matrix
              </h1>
              <span className="rounded-full bg-indigo-500/10 px-2.5 py-0.5 text-xs font-semibold text-indigo-400 border border-indigo-500/30">
                Matched to Your Skills
              </span>
            </div>
            <p className="text-xs md:text-sm text-slate-400 mt-1">
              Tech career pathways ranked dynamically by comparing your entered technical skills, DSA progress, and CGPA against role hiring benchmarks.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-slate-400">Current Target Role:</span>
            <span className="rounded-lg bg-indigo-600 px-3 py-1 text-xs font-bold text-white shadow-sm">
              {studentProfile.targetRole}
            </span>
          </div>
        </div>

        {/* Filters */}
        <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white font-semibold'
                    : 'border border-slate-800 bg-slate-800/60 text-slate-400 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Filter by role or tech stack..."
              value={roleSearch}
              onChange={(e) => setRoleSearch(e.target.value)}
              className="w-full rounded-lg border border-slate-800 bg-slate-900 pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Role Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredRoles.map((roleInfo) => {
          const isCurrent = studentProfile.targetRole === roleInfo.role;
          return (
            <div
              key={roleInfo.role}
              className={`rounded-2xl border p-6 transition-all flex flex-col justify-between ${
                isCurrent 
                  ? 'border-indigo-500/80 bg-gradient-to-br from-slate-900 via-indigo-950/30 to-slate-900 shadow-xl shadow-indigo-500/10 ring-1 ring-indigo-500/50' 
                  : 'border-slate-800 bg-slate-900/70 hover:border-slate-700 hover:bg-slate-900'
              }`}
            >
              <div>
                {/* Card Top: Match Score & Badge */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 block mb-1">
                      {roleInfo.category}
                    </span>
                    <h3 className="text-lg font-bold text-white tracking-tight">
                      {roleInfo.role}
                    </h3>
                  </div>

                  <div className="text-right shrink-0">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      roleInfo.dynamicMatchScore >= 75 
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' 
                        : 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/30'
                    }`}>
                      <Sparkles className="h-3 w-3" /> {roleInfo.dynamicMatchScore}% Match
                    </span>
                    <span className="text-[10px] text-slate-400 block mt-1 font-mono">
                      {roleInfo.growthIndex}
                    </span>
                  </div>
                </div>

                {/* Summary */}
                <p className="mt-3 text-xs text-slate-300 leading-relaxed">
                  {roleInfo.summary}
                </p>

                {/* Compensation & Openings Banner */}
                <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl border border-slate-800 bg-slate-800/40 p-3 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Average Campus CTC</span>
                    <span className="font-bold text-emerald-400 text-sm mt-0.5 block">
                      ₹{roleInfo.averageCtcLPA.min} - ₹{roleInfo.averageCtcLPA.max} LPA
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Hiring Velocity</span>
                    <span className="font-semibold text-indigo-400 text-xs mt-1 block flex items-center gap-1">
                      <TrendingUp className="h-3 w-3" /> {roleInfo.demandTrend}
                    </span>
                  </div>
                </div>

                {/* Required Tech Stack */}
                <div className="mt-4">
                  <span className="text-[11px] font-semibold text-slate-400 block mb-1.5">
                    Core Technical Ecosystem:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {roleInfo.primaryStack.map((tech) => (
                      <span 
                        key={tech} 
                        className="rounded-md bg-slate-800/90 px-2 py-0.5 text-[11px] font-mono text-slate-300 border border-slate-700/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Hiring Leaders */}
                <div className="mt-4">
                  <span className="text-[11px] font-semibold text-slate-400 block mb-1.5 flex items-center gap-1">
                    <Building2 className="h-3 w-3 text-slate-400" /> Prominent Hiring Companies:
                  </span>
                  <p className="text-xs text-slate-300 font-medium">
                    {roleInfo.topCompanies.join(' • ')}
                  </p>
                </div>
              </div>

              {/* Card Footer Action */}
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                {isCurrent ? (
                  <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-400">
                    <CheckCircle2 className="h-4 w-4" /> Active Target Role
                  </span>
                ) : (
                  <button
                    onClick={() => handleSelectRole(roleInfo.role)}
                    className="flex items-center gap-1.5 rounded-lg border border-indigo-500/40 bg-indigo-950/40 px-3 py-1.5 text-xs font-semibold text-indigo-300 hover:bg-indigo-900/60 hover:text-white transition-all"
                  >
                    <span>Set as Dream Target</span>
                  </button>
                )}

                <button
                  onClick={() => {
                    handleSelectRole(roleInfo.role);
                    setCurrentScreen('skill_gap');
                  }}
                  className="text-xs font-semibold text-slate-400 hover:text-white flex items-center gap-1 transition-colors"
                >
                  Analyze Skill Gap <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
