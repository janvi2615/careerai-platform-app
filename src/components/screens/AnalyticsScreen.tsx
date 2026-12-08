import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown,
  ArrowUp,
  ArrowDown,
  Layers, 
  Award, 
  DollarSign, 
  GraduationCap, 
  Sparkles, 
  Users,
  CheckCircle2,
  FileDown,
  Download
} from 'lucide-react';
import { useCareer } from '../../context/CareerContext';
import { CAMPUS_PLACEMENT_STATS } from '../../data/initialData';
import { CTCDistributionBarChart } from '../charts/CTCDistributionBarChart';
import { CampusStatsBarChart } from '../charts/CampusStatsBarChart';
import { computeSkillGaps } from '../../services/careerIntelligence';
import { PlacementReportModal } from '../analytics/PlacementReportModal';
import { generatePlacementPdf } from '../../utils/generatePlacementPdf';

export const AnalyticsScreen: React.FC = () => {
  const { studentProfile, predictionResult } = useCareer();
  const [ctcViewMode, setCtcViewMode] = useState<'chart' | 'rows' | 'both'>('both');
  const [branchViewMode, setBranchViewMode] = useState<'chart' | 'table' | 'both'>('both');
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isQuickDownloading, setIsQuickDownloading] = useState(false);

  const skillGaps = computeSkillGaps(studentProfile);

  const handleQuickDownload = () => {
    setIsQuickDownloading(true);
    try {
      const doc = generatePlacementPdf({
        profile: studentProfile,
        prediction: predictionResult,
        skillGaps,
      });
      const sanitizedName = studentProfile.name.replace(/\s+/g, '_');
      doc.save(`CareerAI_Placement_Report_${sanitizedName}.pdf`);
    } catch (err) {
      console.error('Failed to generate quick PDF:', err);
    } finally {
      setIsQuickDownloading(false);
    }
  };

  return (
    <div id="analytics-screen" className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Placement Analytics & Campus Cohort Intelligence
            </h1>
            <span className="rounded-full bg-indigo-500/10 px-2.5 py-0.5 text-xs font-semibold text-indigo-400 border border-indigo-500/30">
              Campus Drive (Cohort 2024–2028)
            </span>
            <span className="rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-semibold text-amber-400 border border-amber-500/30">
              Simulated Cohort Data (Demo)
            </span>
          </div>
          <p className="text-xs md:text-sm text-slate-400 mt-1">
            Macro campus recruitment statistics, CTC tier distributions, and comparative percentile benchmarking for your engineering cohort. (Simulated benchmark data until real university placement integration).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-2.5 text-xs flex items-center gap-2">
            <span className="text-slate-400">Readiness Percentile:</span>
            <span className="font-bold text-emerald-400 font-mono">Top {Math.max(1, 100 - predictionResult.percentileInBatch)}% ({predictionResult.overallProbability}%)</span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              id="analytics-export-pdf-btn"
              onClick={() => setIsReportModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-indigo-600/25 transition-all active:scale-95 cursor-pointer"
              title="Preview & Export Official PDF Placement Report"
            >
              <FileDown className="h-4 w-4 shrink-0" />
              <span>Export PDF Report</span>
            </button>

            <button
              id="analytics-quick-download-btn"
              onClick={handleQuickDownload}
              disabled={isQuickDownloading}
              className="p-2.5 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer"
              title="Instant Download .pdf"
            >
              <Download className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Top 4 Macro Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Average Campus Package</span>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-3xl font-extrabold text-white">₹16.8</span>
            <span className="text-xs text-slate-400 font-medium">LPA</span>
          </div>
          <span className="text-[11px] text-emerald-400 font-medium flex items-center gap-1 mt-1">
            <ArrowUp className="h-3 w-3 stroke-[2.5]" /> +14.2% YoY growth
          </span>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Highest CTC Offer</span>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-3xl font-extrabold text-emerald-400">₹54.0</span>
            <span className="text-xs text-slate-400 font-medium">LPA</span>
          </div>
          <span className="text-[11px] text-emerald-400 font-medium flex items-center gap-1 mt-1">
            <ArrowUp className="h-3 w-3 stroke-[2.5]" /> +8.0% YoY record
          </span>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Overall Placement Rate</span>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-3xl font-extrabold text-indigo-400">91.8%</span>
          </div>
          <span className="text-[11px] text-emerald-400 font-medium flex items-center gap-1 mt-1">
            <ArrowUp className="h-3 w-3 stroke-[2.5]" /> +3.4% YoY pass rate
          </span>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Product vs Service Split</span>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-3xl font-extrabold text-violet-400">68%</span>
            <span className="text-xs text-slate-400 font-medium">Product / R&D</span>
          </div>
          <span className="text-[11px] text-emerald-400 font-medium flex items-center gap-1 mt-1">
            <ArrowUp className="h-3 w-3 stroke-[2.5]" /> +5.2% Product ratio
          </span>
        </div>
      </div>

      {/* Mid Grid: CTC Tier Distribution Histogram + Candidate vs Cohort Benchmark */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* CTC Distribution (7 cols) */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-800 gap-3">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-emerald-400" />
                Campus CTC Distribution Histogram (LPA)
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Breakdown of final offered compensation tiers across graduating seniors
              </p>
            </div>

            <div className="flex items-center bg-slate-800/80 p-0.5 rounded-lg border border-slate-700/60 text-xs shrink-0 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setCtcViewMode('both')}
                className={`px-2.5 py-1 font-semibold rounded transition-all ${
                  ctcViewMode === 'both' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Combined
              </button>
              <button
                type="button"
                onClick={() => setCtcViewMode('chart')}
                className={`px-2.5 py-1 font-semibold rounded transition-all ${
                  ctcViewMode === 'chart' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Chart
              </button>
              <button
                type="button"
                onClick={() => setCtcViewMode('rows')}
                className={`px-2.5 py-1 font-semibold rounded transition-all ${
                  ctcViewMode === 'rows' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Rows
              </button>
            </div>
          </div>

          {/* Interactive Histogram Chart */}
          {(ctcViewMode === 'chart' || ctcViewMode === 'both') && (
            <div className="py-2">
              <CTCDistributionBarChart />
            </div>
          )}

          {/* Progress Bars View */}
          {(ctcViewMode === 'rows' || ctcViewMode === 'both') && (
            <div className="space-y-3.5 pt-2">
              {/* > 25 LPA */}
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-semibold text-slate-200">Elite Tier-1 (&gt; 25 LPA)</span>
                  <span className="font-bold text-emerald-400">18% of Offers (135 students)</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: '18%' }} />
                </div>
                <span className="text-[10px] text-slate-500 mt-0.5 block">Google, Microsoft, Uber, Razorpay, De Shaw</span>
              </div>

              {/* 14 - 25 LPA */}
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-semibold text-slate-200">Super Dream Unicorns (14 - 25 LPA)</span>
                  <span className="font-bold text-indigo-400">34% of Offers (255 students)</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full bg-indigo-500 rounded-full" style={{ width: '34%' }} />
                </div>
                <span className="text-[10px] text-slate-500 mt-0.5 block">Swiggy, CRED, Zomato, Walmart, Cisco, Oracle</span>
              </div>

              {/* 8 - 14 LPA */}
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-semibold text-slate-200">Growth Tech & Fintech (8 - 14 LPA)</span>
                  <span className="font-bold text-violet-400">28% of Offers (210 students)</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full bg-violet-500 rounded-full" style={{ width: '28%' }} />
                </div>
                <span className="text-[10px] text-slate-500 mt-0.5 block">Dell, SAP Labs, public listed SaaS enterprises</span>
              </div>

              {/* 4.5 - 8 LPA */}
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-semibold text-slate-200">Enterprise Digital & Mass (4.5 - 8 LPA)</span>
                  <span className="font-bold text-slate-400">20% of Offers (150 students)</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full bg-slate-500 rounded-full" style={{ width: '20%' }} />
                </div>
                <span className="text-[10px] text-slate-500 mt-0.5 block">TCS Digital, Infosys SP, Cognizant GenC Next</span>
              </div>
            </div>
          )}
        </div>

        {/* Candidate vs Batch Benchmark (5 cols) */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-900/80 p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2 mb-1">
              <Users className="h-4 w-4 text-indigo-400" />
              You vs. Benchmark Averages
            </h2>
            <p className="text-xs text-slate-400 mb-4">
              Live comparison of your entered profile against typical placed senior medians
            </p>

            {(() => {
              const cgpaDiffPct = Math.round(((studentProfile.cgpa - 7.62) / 7.62) * 100);
              const dsaDiff = studentProfile.problemsSolved - 150;
              const projStrong = studentProfile.projectsCount >= 3;
              return (
                <div className="space-y-3.5 text-xs">
                  <div className="rounded-xl border border-slate-800 bg-slate-800/40 p-3">
                    <div className="flex justify-between text-slate-300">
                      <span className="font-medium">Academic CGPA</span>
                      <span>Median: <strong className="text-slate-400">7.62</strong></span>
                    </div>
                    <div className="mt-1 flex items-baseline justify-between">
                      <span className={`text-sm font-bold ${studentProfile.cgpa >= 7.62 ? 'text-emerald-400' : 'text-amber-400'}`}>
                        Your CGPA: {studentProfile.cgpa.toFixed(2)}
                      </span>
                      <span className={`text-[10px] font-mono ${cgpaDiffPct >= 0 ? 'text-emerald-400' : 'text-amber-400'}`}>
                        {cgpaDiffPct >= 0 ? `+${cgpaDiffPct}% above median` : `${cgpaDiffPct}% vs median`}
                      </span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-800 bg-slate-800/40 p-3">
                    <div className="flex justify-between text-slate-300">
                      <span className="font-medium">DSA Problems Solved</span>
                      <span>Median: <strong className="text-slate-400">150 solved</strong></span>
                    </div>
                    <div className="mt-1 flex items-baseline justify-between">
                      <span className={`text-sm font-bold ${dsaDiff >= 0 ? 'text-emerald-400' : 'text-amber-400'}`}>
                        Your Solved: {studentProfile.problemsSolved}
                      </span>
                      <span className={`text-[10px] font-mono ${dsaDiff >= 0 ? 'text-emerald-400' : 'text-amber-400'}`}>
                        {dsaDiff >= 0 ? `+${dsaDiff} above median` : `${Math.abs(dsaDiff)} to reach median`}
                      </span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-800 bg-slate-800/40 p-3">
                    <div className="flex justify-between text-slate-300">
                      <span className="font-medium">Completed Projects</span>
                      <span>Median: <strong className="text-slate-400">2 projects</strong></span>
                    </div>
                    <div className="mt-1 flex items-baseline justify-between">
                      <span className="text-sm font-bold text-indigo-400">Your Projects: {studentProfile.projectsCount}</span>
                      <span className="text-[10px] text-indigo-300 font-mono">
                        {projStrong ? 'Strong Portfolio Depth' : studentProfile.projectsCount >= 1 ? 'Building Portfolio' : 'Build 1st Capstone'}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>

          <div className="mt-4 rounded-xl border border-indigo-500/20 bg-indigo-950/20 p-3 text-[11px] text-slate-300 leading-relaxed">
            <span className="font-bold text-indigo-300 block mb-1">Personalized Readiness Signal:</span>
            Your current {studentProfile.targetRole} readiness is {predictionResult.overallProbability}% (Tier-1 Product: {predictionResult.tierBreakdown.tier1Product}%, Tier-2 Startups: {predictionResult.tierBreakdown.tier2Unicorn}%).{' '}
            {predictionResult.simulationAdvice[0] || 'Keep executing your roadmap milestones to maximize final offer conversion.'}
          </div>
        </div>
      </div>

      {/* Branch Placement Statistics Section with Chart Toggle */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-800 gap-3">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-indigo-400" />
              Branch-Wise Campus Placement Statistics
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Verified campus placement records across major engineering disciplines
            </p>
          </div>

          <div className="flex items-center bg-slate-800/80 p-0.5 rounded-lg border border-slate-700/60 text-xs shrink-0 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setBranchViewMode('both')}
              className={`px-2.5 py-1 font-semibold rounded transition-all ${
                branchViewMode === 'both' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Combined
            </button>
            <button
              type="button"
              onClick={() => setBranchViewMode('chart')}
              className={`px-2.5 py-1 font-semibold rounded transition-all ${
                branchViewMode === 'chart' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Comparison Chart
            </button>
            <button
              type="button"
              onClick={() => setBranchViewMode('table')}
              className={`px-2.5 py-1 font-semibold rounded transition-all ${
                branchViewMode === 'table' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Data Table
            </button>
          </div>
        </div>

        {/* Comparison Chart View */}
        {(branchViewMode === 'chart' || branchViewMode === 'both') && (
          <div className="py-2 rounded-xl border border-slate-800/80 bg-slate-800/30 p-4">
            <div className="mb-2">
              <span className="text-xs font-bold text-slate-200 block">Cross-Branch Compensation & Placement Rate Benchmarks</span>
              <span className="text-[11px] text-slate-400">Compare average and maximum package outcomes across departments</span>
            </div>
            <CampusStatsBarChart />
          </div>
        )}

        {/* Data Table View */}
        {(branchViewMode === 'table' || branchViewMode === 'both') && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="py-3 px-4">Engineering Branch</th>
                  <th className="py-3 px-4">Placement Rate</th>
                  <th className="py-3 px-4">Average CTC</th>
                  <th className="py-3 px-4">Highest CTC</th>
                  <th className="py-3 px-4">Total Offers</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {CAMPUS_PLACEMENT_STATS.map((stat) => (
                  <tr key={stat.branch} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-4 font-bold text-white">{stat.branch}</td>
                    <td className="py-3 px-4">
                      <span className="font-semibold text-emerald-400 font-mono">{stat.placedPercentage}%</span>
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-200">₹{stat.averagePackageLPA} LPA</td>
                    <td className="py-3 px-4 font-mono font-bold text-emerald-400">₹{stat.highestPackageLPA} LPA</td>
                    <td className="py-3 px-4 font-mono text-slate-300">{stat.totalOffers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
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

