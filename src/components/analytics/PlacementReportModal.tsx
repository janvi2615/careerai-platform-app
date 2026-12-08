import React, { useState } from 'react';
import { 
  X, 
  Download, 
  Printer, 
  FileText, 
  CheckCircle2, 
  TrendingUp, 
  ArrowUp,
  AlertTriangle,
  Award, 
  Sparkles,
  ExternalLink,
  ShieldCheck,
  Building2,
  Calendar,
  GraduationCap
} from 'lucide-react';
import { StudentProfile, PredictionResult, SkillGapItem } from '../../types';
import { generatePlacementPdf } from '../../utils/generatePlacementPdf';

interface PlacementReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: StudentProfile;
  prediction: PredictionResult;
  skillGaps: SkillGapItem[];
}

export const PlacementReportModal: React.FC<PlacementReportModalProps> = ({
  isOpen,
  onClose,
  profile,
  prediction,
  skillGaps,
}) => {
  const [isExporting, setIsExporting] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!isOpen) return null;

  const handleDownloadPdf = () => {
    setIsExporting(true);
    try {
      const doc = generatePlacementPdf({
        profile,
        prediction,
        skillGaps,
      });

      const sanitizedName = profile.name.replace(/\s+/g, '_');
      doc.save(`CareerAI_Placement_Report_${sanitizedName}.pdf`);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 4000);
    } catch (err) {
      console.error('Failed to export PDF:', err);
    } finally {
      setIsExporting(false);
    }
  };

  const handlePrint = () => {
    try {
      window.print();
    } catch (err) {
      console.error('Print trigger failed:', err);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl border border-slate-700/80 bg-slate-900 shadow-2xl shadow-indigo-950/50 overflow-hidden my-auto">
        
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800 bg-slate-900/90 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white">Placement & Skill Performance Audit Report</h3>
                <span className="hidden sm:inline-flex rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-400 border border-emerald-500/30">
                  Ready to Export
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Official CareerAI PDF generation for campus placement & hiring evaluations
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              type="button"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-700 transition-colors"
              title="Print Report"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print</span>
            </button>

            <button
              id="download-pdf-btn"
              onClick={handleDownloadPdf}
              disabled={isExporting}
              type="button"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 active:scale-95 rounded-xl shadow-lg shadow-indigo-600/30 transition-all disabled:opacity-50"
            >
              <Download className="h-4 w-4 shrink-0" />
              <span>{isExporting ? 'Generating...' : 'Download PDF'}</span>
            </button>

            <button
              onClick={onClose}
              type="button"
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors ml-1"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Download Success Banner */}
        {downloadSuccess && (
          <div className="bg-emerald-500/15 border-b border-emerald-500/30 px-5 py-2.5 flex items-center justify-between text-xs text-emerald-300">
            <span className="flex items-center gap-2 font-medium">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              PDF downloaded successfully! Check your browser downloads folder.
            </span>
            <span className="font-mono text-[11px] text-emerald-400">CareerAI_Placement_Report_{profile.name.replace(/\s+/g, '_')}.pdf</span>
          </div>
        )}

        {/* Document Printable View Container */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 bg-slate-950/60 print:bg-white print:text-black print:p-0">
          
          {/* Document Sheet Simulation */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-5 sm:p-7 shadow-lg space-y-6 print:border-none print:shadow-none print:bg-white print:text-slate-900">
            
            {/* Report Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-slate-800 gap-4">
              <div className="flex items-center gap-3.5">
                {(() => {
                  const fallbackAvatar = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(profile.name || 'Student')}&backgroundColor=4f46e5`;
                  return (
                    <img
                      src={profile.avatar || fallbackAvatar}
                      alt={profile.name}
                      onError={(e) => {
                        const target = e.currentTarget;
                        target.onerror = null;
                        target.src = fallbackAvatar;
                      }}
                      className="h-14 w-14 rounded-xl object-cover border-2 border-indigo-500/40 shadow shrink-0"
                    />
                  );
                })()}
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-xl font-bold text-white print:text-slate-900">{profile.name}</h2>
                    <span className="rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-300 border border-indigo-500/30">
                      Top {Math.max(1, 100 - prediction.percentileInBatch)}% Projected Standing
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 print:text-slate-600 mt-0.5">
                    {profile.degree} • {profile.branch} • Batch {profile.academicYear}
                  </p>
                  <p className="text-xs text-slate-400 print:text-slate-500 mt-0.5">
                    Target Role: <strong className="text-indigo-400 print:text-indigo-700 font-semibold">{profile.targetRole}</strong>{profile.rollNumber ? ` • Roll No: ${profile.rollNumber}` : ''}
                  </p>
                </div>
              </div>

              <div className="flex sm:flex-col items-end justify-between sm:justify-center border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-800 text-right">
                <span className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">Cumulative CGPA</span>
                <span className="text-2xl font-extrabold text-white print:text-slate-900">{profile.cgpa.toFixed(1)} <span className="text-xs text-slate-400 font-normal">/ 10</span></span>
                <span className="text-[11px] text-emerald-400 font-medium">{prediction.percentileInBatch}th Percentile Benchmark</span>
              </div>
            </div>

            {/* Predictive Placement Key Metrics */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                  1. Predictive Placement Metrics & CTC Forecast
                </h4>
                <span className="text-[11px] font-mono text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                  Weighted 25/30/25/20 Rubric
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-xl border border-slate-800 bg-slate-800/40 p-3.5">
                  <span className="text-[11px] text-slate-400 uppercase tracking-wider block">Placement Readiness</span>
                  <div className="text-2xl font-bold text-emerald-400 mt-1">{prediction.overallProbability}%</div>
                  <span className="text-[10px] text-slate-400 font-medium block mt-0.5">
                    Live weighted evaluation
                  </span>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-800/40 p-3.5">
                  <span className="text-[11px] text-slate-400 uppercase tracking-wider block">Projected CTC</span>
                  <div className="text-2xl font-bold text-white mt-1">
                    ₹{prediction.expectedCtcRange.min.toFixed(1)} - {prediction.expectedCtcRange.max.toFixed(1)} <span className="text-xs font-normal text-slate-400">LPA</span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium block mt-0.5">
                    Based on current profile
                  </span>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-800/40 p-3.5">
                  <span className="text-[11px] text-slate-400 uppercase tracking-wider block">Batch Standing</span>
                  <div className="text-2xl font-bold text-indigo-400 mt-1">{prediction.percentileInBatch}th</div>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Top {Math.max(1, 100 - prediction.percentileInBatch)}% projected cohort</span>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-800/40 p-3.5">
                  <span className="text-[11px] text-slate-400 uppercase tracking-wider block">DSA Problem Count</span>
                  <div className="text-2xl font-bold text-violet-400 mt-1">{profile.problemsSolved}</div>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Projects: {profile.projectsCount} • Internships: {profile.internshipsCount}</span>
                </div>
              </div>
            </div>

            {/* Tier-wise Breakdown Table */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Campus Tier Conversion Likelihood
              </h4>
              <div className="rounded-xl border border-slate-800 overflow-hidden bg-slate-900/40">
                <div className="grid grid-cols-12 px-4 py-2 bg-slate-800/60 text-[11px] font-semibold text-slate-400">
                  <div className="col-span-6 sm:col-span-5">Company Tier & CTC Bracket</div>
                  <div className="col-span-3 sm:col-span-4">Conversion Likelihood</div>
                  <div className="col-span-3 sm:col-span-3 text-right">Readiness Band</div>
                </div>
                <div className="divide-y divide-slate-800/60 text-xs">
                  <div className="grid grid-cols-12 px-4 py-2.5 items-center">
                    <div className="col-span-6 sm:col-span-5 font-medium text-white">Tier 1 Product / Tech (₹18-45 LPA)</div>
                    <div className="col-span-3 sm:col-span-4 flex items-center gap-2">
                      <span className="font-bold text-emerald-400 font-mono">{prediction.tierBreakdown.tier1Product}%</span>
                      <div className="hidden sm:block flex-1 bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${prediction.tierBreakdown.tier1Product}%` }} />
                      </div>
                    </div>
                    <div className="col-span-3 sm:col-span-3 text-right text-slate-300 font-medium text-[11px]">
                      {prediction.tierBreakdown.tier1Product >= 70 ? 'Competitive' : prediction.tierBreakdown.tier1Product >= 45 ? 'In Progress' : 'Needs Upskilling'}
                    </div>
                  </div>

                  <div className="grid grid-cols-12 px-4 py-2.5 items-center">
                    <div className="col-span-6 sm:col-span-5 font-medium text-white">Tier 2 Startups / Unicorns (₹10-22 LPA)</div>
                    <div className="col-span-3 sm:col-span-4 flex items-center gap-2">
                      <span className="font-bold text-indigo-400 font-mono">{prediction.tierBreakdown.tier2Unicorn}%</span>
                      <div className="hidden sm:block flex-1 bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${prediction.tierBreakdown.tier2Unicorn}%` }} />
                      </div>
                    </div>
                    <div className="col-span-3 sm:col-span-3 text-right text-slate-300 font-medium text-[11px]">
                      {prediction.tierBreakdown.tier2Unicorn >= 70 ? 'Strong Fit' : prediction.tierBreakdown.tier2Unicorn >= 45 ? 'Moderate Fit' : 'Building Fit'}
                    </div>
                  </div>

                  <div className="grid grid-cols-12 px-4 py-2.5 items-center">
                    <div className="col-span-6 sm:col-span-5 font-medium text-white">Funded Fast-Paced Startups (₹10-18 LPA)</div>
                    <div className="col-span-3 sm:col-span-4 flex items-center gap-2">
                      <span className="font-bold text-sky-400 font-mono">{prediction.tierBreakdown.startupGrowth}%</span>
                      <div className="hidden sm:block flex-1 bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-sky-500 h-full rounded-full" style={{ width: `${prediction.tierBreakdown.startupGrowth}%` }} />
                      </div>
                    </div>
                    <div className="col-span-3 sm:col-span-3 text-right text-slate-300 font-medium text-[11px]">
                      {prediction.tierBreakdown.startupGrowth >= 70 ? 'Strong Fit' : prediction.tierBreakdown.startupGrowth >= 45 ? 'Moderate Fit' : 'Building Fit'}
                    </div>
                  </div>

                  <div className="grid grid-cols-12 px-4 py-2.5 items-center">
                    <div className="col-span-6 sm:col-span-5 font-medium text-white">Service & Enterprise IT (₹4-9 LPA)</div>
                    <div className="col-span-3 sm:col-span-4 flex items-center gap-2">
                      <span className="font-bold text-violet-400 font-mono">{prediction.tierBreakdown.tier3Enterprise}%</span>
                      <div className="hidden sm:block flex-1 bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-violet-500 h-full rounded-full" style={{ width: `${prediction.tierBreakdown.tier3Enterprise}%` }} />
                      </div>
                    </div>
                    <div className="col-span-3 sm:col-span-3 text-right text-slate-300 font-medium text-[11px]">
                      {prediction.tierBreakdown.tier3Enterprise >= 75 ? 'Eligible' : 'Foundation'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Verified Skills Table */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                2. Candidate Technical Competencies
              </h4>
              {profile.skills.length === 0 ? (
                <div className="p-3 rounded-lg border border-slate-800 bg-slate-800/30 text-xs text-slate-400">
                  No technical skills added yet. Update your Profile to include your stack.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {profile.skills.slice(0, 6).map((skill) => (
                    <div key={skill.name} className="flex items-center justify-between p-2.5 rounded-lg border border-slate-800 bg-slate-800/30 text-xs">
                      <div>
                        <span className="font-semibold text-white block">{skill.name}</span>
                        <span className="text-[10px] text-slate-400 uppercase">{skill.category.replace('_', ' ')}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-mono font-bold text-indigo-400">{skill.level}%</span>
                        <span className="text-[10px] text-emerald-400 block font-medium">{skill.verified ? 'Verified ✓' : 'Self-Reported'}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Skill Gap Remediation Plan */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-rose-300 uppercase tracking-wider flex items-center gap-2">
                <AlertTriangle className="h-3.5 w-3.5 text-rose-400" />
                3. High-Priority Skill-Gap Audit & Action Items
              </h4>
              <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-3.5 space-y-2.5">
                {skillGaps.slice(0, 3).map((gap) => (
                  <div key={gap.skill} className="flex flex-col sm:flex-row sm:items-center justify-between text-xs pb-2 border-b border-rose-500/10 last:border-none last:pb-0 gap-1.5">
                    <div>
                      <span className="font-semibold text-white">{gap.skill}</span>
                      <span className="text-slate-400 ml-2">
                        Current: {gap.currentLevel}% • Required: {gap.requiredLevel}%
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-rose-400 font-mono">-{gap.gap}% deficit</span>
                      <span className="rounded bg-rose-500/20 px-2 py-0.5 text-[10px] font-semibold text-rose-300">
                        {gap.priority} Priority
                      </span>
                      <span className="text-slate-400 text-[11px]">{gap.estimatedHours}h effort</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Official Report Footer */}
            <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between text-[11px] text-slate-400 gap-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <span>CareerAI Placement Intelligence Engine • Report ID: #CAI-{new Date().getFullYear()}-{profile.id.slice(-6).toUpperCase()}</span>
              </div>
              <div>Generated for {profile.name} • {profile.degree} {profile.branch} ({profile.academicYear})</div>
            </div>

          </div>

        </div>

        {/* Modal Bottom Action Footer */}
        <div className="px-5 py-3.5 border-t border-slate-800 bg-slate-900/90 flex items-center justify-between shrink-0">
          <span className="text-xs text-slate-400">
            Export format: <strong className="text-slate-300">A4 PDF (.pdf)</strong> vector graphics
          </span>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              type="button"
              className="px-3.5 py-1.5 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
            >
              Close
            </button>
            <button
              id="modal-download-footer-btn"
              onClick={handleDownloadPdf}
              disabled={isExporting}
              type="button"
              className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 active:scale-95 rounded-lg shadow-md shadow-indigo-600/30 transition-all"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{isExporting ? 'Generating PDF...' : 'Download PDF Report'}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
