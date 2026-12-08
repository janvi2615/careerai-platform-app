import React from 'react';
import {
  Scale,
  CheckCircle2,
  AlertCircle,
  Building2,
  Rocket,
  Briefcase,
  Info,
} from 'lucide-react';
import { PredictionResult } from '../../types';

interface PlacementCriteriaCardProps {
  prediction: PredictionResult;
  compact?: boolean;
}

export const PlacementCriteriaCard: React.FC<PlacementCriteriaCardProps> = ({
  prediction,
  compact = false,
}) => {
  const criteria = prediction.criteriaBreakdown || [];
  const tiers = prediction.tierEligibility || [];

  const getStatusStyle = (status: 'strong' | 'moderate' | 'needs_work') => {
    if (status === 'strong') {
      return {
        bar: 'bg-emerald-500',
        badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
        label: 'Strong',
      };
    }
    if (status === 'moderate') {
      return {
        bar: 'bg-amber-500',
        badge: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
        label: 'Developing',
      };
    }
    return {
      bar: 'bg-rose-500',
      badge: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
      label: 'Needs Focus',
    };
  };

  const getTierIcon = (tier: string) => {
    if (tier === 'Tier-1 Product') return Building2;
    if (tier === 'Tier-2 Startups') return Rocket;
    return Briefcase;
  };

  return (
    <section
      id="placement-criteria-breakdown"
      className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 sm:p-6 shadow-sm space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400 border border-indigo-500/30">
            <Scale className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
              Placement Evaluation Criteria & Weightage
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Transparent breakdown of how your <span className="text-indigo-300 font-semibold">{prediction.overallProbability}%</span> placement readiness score is calculated from your real profile.
            </p>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-500/30 bg-indigo-950/40 px-3 py-1.5 text-xs font-semibold text-indigo-300 self-start sm:self-center shrink-0">
          <Info className="h-3.5 w-3.5 text-indigo-400" />
          <span>25% CGPA • 30% DSA • 25% Skills • 20% Projects/ATS</span>
        </div>
      </div>

      {/* 4 Evaluation Pillars */}
      <div className={`grid grid-cols-1 ${compact ? 'md:grid-cols-2 xl:grid-cols-4' : 'md:grid-cols-2 lg:grid-cols-4'} gap-4`}>
        {criteria.map(item => {
          const style = getStatusStyle(item.status);
          return (
            <div
              key={item.id}
              className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-white">{item.label}</span>
                  <span className="rounded-md bg-indigo-500/15 border border-indigo-500/30 px-2 py-0.5 text-[10px] font-bold text-indigo-300 shrink-0">
                    {item.weightPercent}% Weight
                  </span>
                </div>

                <div className="flex items-baseline justify-between">
                  <span className="text-xl font-extrabold text-white">
                    {item.weightedPoints}
                    <span className="text-xs font-medium text-slate-400"> / {item.weightPercent} pts</span>
                  </span>
                  <span className={`rounded-md border px-1.5 py-0.5 text-[10px] font-semibold ${style.badge}`}>
                    {style.label}
                  </span>
                </div>

                <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${style.bar}`}
                    style={{ width: `${Math.min(Math.max(item.scoreOutOf100, 0), 100)}%` }}
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800/80 space-y-1 text-[11px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">Your Profile:</span>
                  <span className="text-slate-200 font-medium text-right truncate">{item.currentSummary}</span>
                </div>
                <p className="text-[10px] text-slate-400">Target: {item.targetBenchmark}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Company Tier Eligibility Matrix */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white">
            Company Tier Eligibility Benchmarks
          </h3>
          <span className="text-[11px] text-slate-400">
            Live check against your CGPA, DSA, Skills & Projects
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {tiers.map(tier => {
            const Icon = getTierIcon(tier.tier);
            const metCount = tier.requirements.filter(r => r.met).length;
            return (
              <div
                key={tier.tier}
                className={`rounded-xl border p-4 space-y-3 ${
                  tier.eligible
                    ? 'border-emerald-500/40 bg-emerald-950/15'
                    : 'border-slate-800 bg-slate-950/50'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                        tier.eligible
                          ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
                          : 'bg-slate-800 border-slate-700 text-indigo-400'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-white truncate">{tier.tier}</h4>
                      <p className="text-[11px] text-slate-400 truncate">{tier.examples}</p>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-md border px-2 py-0.5 text-[10px] font-bold ${
                      tier.eligible
                        ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                        : 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                    }`}
                  >
                    {tier.eligible ? 'Eligible' : `${metCount}/${tier.requirements.length} Met`}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[11px] rounded-lg bg-slate-900/80 border border-slate-800/80 px-2.5 py-1.5">
                  <span className="text-slate-400">Typical CTC: <span className="text-white font-semibold">{tier.ctcRange}</span></span>
                  <span className="font-mono font-bold text-indigo-400">{tier.readinessScore}% Ready</span>
                </div>

                <ul className="space-y-1.5 text-xs">
                  {tier.requirements.map(req => (
                    <li key={req.label} className="flex items-center justify-between gap-2 text-[11px]">
                      <div className="flex items-center gap-1.5 min-w-0">
                        {req.met ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                        ) : (
                          <AlertCircle className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                        )}
                        <span className="text-slate-300 truncate">{req.label}:</span>
                        <span className="text-slate-500 truncate">{req.target}</span>
                      </div>
                      <span
                        className={`font-mono font-semibold shrink-0 ${
                          req.met ? 'text-emerald-400' : 'text-amber-300'
                        }`}
                      >
                        {req.actual}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
