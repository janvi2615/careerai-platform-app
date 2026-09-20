import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Layers, 
  Award, 
  DollarSign, 
  GraduationCap, 
  Sparkles, 
  Users,
  CheckCircle2
} from 'lucide-react';
import { useCareer } from '../../context/CareerContext';
import { CAMPUS_PLACEMENT_STATS } from '../../data/initialData';

export const AnalyticsScreen: React.FC = () => {
  const { studentProfile, predictionResult } = useCareer();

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

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-2.5 text-xs flex items-center gap-3">
          <span className="text-slate-400">Your Batch Standing:</span>
          <span className="font-bold text-emerald-400 font-mono">Top {100 - predictionResult.percentileInBatch}% (Rank #42)</span>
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
            <TrendingUp className="h-3 w-3" /> +14.2% YoY growth
          </span>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Highest CTC Offer</span>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-3xl font-extrabold text-emerald-400">₹54.0</span>
            <span className="text-xs text-slate-400 font-medium">LPA</span>
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">Offered by Atlassian & Google</span>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Overall Placement Rate</span>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-3xl font-extrabold text-indigo-400">91.8%</span>
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">750+ Offers Across 120 Companies</span>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Product vs Service Split</span>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-3xl font-extrabold text-violet-400">68%</span>
            <span className="text-xs text-slate-400 font-medium">Product / R&D</span>
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">32% Enterprise Consulting</span>
        </div>
      </div>

      {/* Mid Grid: CTC Tier Distribution Histogram + Candidate vs Cohort Benchmark */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* CTC Distribution (7 cols) */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
          <h2 className="text-base font-bold text-white flex items-center gap-2 mb-1">
            <DollarSign className="h-4 w-4 text-emerald-400" />
            Campus CTC Distribution Histogram (LPA)
          </h2>
          <p className="text-xs text-slate-400 mb-5">
            Breakdown of final offered compensation tiers across graduating seniors
          </p>

          <div className="space-y-4">
            {/* > 25 LPA */}
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-semibold text-slate-200">Elite Tier-1 (&gt; 25 LPA)</span>
                <span className="font-bold text-emerald-400">18% of Offers (135 students)</span>
              </div>
              <div className="h-3 w-full rounded-full bg-slate-800 overflow-hidden">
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
              <div className="h-3 w-full rounded-full bg-slate-800 overflow-hidden">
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
              <div className="h-3 w-full rounded-full bg-slate-800 overflow-hidden">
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
              <div className="h-3 w-full rounded-full bg-slate-800 overflow-hidden">
                <div className="h-full bg-slate-500 rounded-full" style={{ width: '20%' }} />
              </div>
              <span className="text-[10px] text-slate-500 mt-0.5 block">TCS Digital, Infosys SP, Cognizant GenC Next</span>
            </div>
          </div>
        </div>

        {/* Candidate vs Batch Benchmark (5 cols) */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-900/80 p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2 mb-1">
              <Users className="h-4 w-4 text-indigo-400" />
              You vs. Batch Averages
            </h2>
            <p className="text-xs text-slate-400 mb-4">
              Direct comparison against median CSE senior metrics
            </p>

            <div className="space-y-3.5 text-xs">
              <div className="rounded-xl border border-slate-800 bg-slate-800/40 p-3">
                <div className="flex justify-between text-slate-300">
                  <span className="font-medium">Academic CGPA</span>
                  <span>Batch Avg: <strong className="text-slate-400">7.62</strong></span>
                </div>
                <div className="mt-1 flex items-baseline justify-between">
                  <span className="text-sm font-bold text-emerald-400">Your Score: {studentProfile.cgpa}</span>
                  <span className="text-[10px] text-emerald-400 font-mono">+10.5% above median</span>
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-800/40 p-3">
                <div className="flex justify-between text-slate-300">
                  <span className="font-medium">DSA / Contest Rating</span>
                  <span>Batch Avg: <strong className="text-slate-400">1,410</strong></span>
                </div>
                <div className="mt-1 flex items-baseline justify-between">
                  <span className="text-sm font-bold text-emerald-400">Your Score: {studentProfile.dsaRating}</span>
                  <span className="text-[10px] text-emerald-400 font-mono">+22% above median</span>
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-800/40 p-3">
                <div className="flex justify-between text-slate-300">
                  <span className="font-medium">Production Projects</span>
                  <span>Batch Avg: <strong className="text-slate-400">1.8 proj</strong></span>
                </div>
                <div className="mt-1 flex items-baseline justify-between">
                  <span className="text-sm font-bold text-indigo-400">Your Projects: {studentProfile.projectsCount}</span>
                  <span className="text-[10px] text-indigo-400 font-mono">Strong Architectural Depth</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-indigo-500/20 bg-indigo-950/20 p-3 text-[11px] text-slate-300 leading-relaxed">
            <span className="font-bold text-indigo-300 block mb-1">Hiring Committee Signal:</span>
            Your candidate profile exhibits top-decile algorithmic readiness and high ML systems aptitude. Maintaining this momentum through technical rounds ensures 86%+ Tier-1 conversion.
          </div>
        </div>
      </div>

      {/* Branch Placement Table */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
        <h2 className="text-base font-bold text-white flex items-center gap-2 mb-1">
          <GraduationCap className="h-4 w-4 text-indigo-400" />
          Branch-Wise Campus Placement Statistics
        </h2>
        <p className="text-xs text-slate-400 mb-4">
          Verified campus placement records across major engineering disciplines
        </p>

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
      </div>
    </div>
  );
};
