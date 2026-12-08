import React, { useState } from 'react';
import {
  FileText,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Check,
  Download,
  RefreshCw,
  Lightbulb,
  FileCheck2,
  Layers,
  Trash2,
} from 'lucide-react';
import { useCareer } from '../../context/CareerContext';
import { SAMPLE_RESUME_TEXT } from '../../services/resumeAnalyzer';

export const ResumeAnalyzerScreen: React.FC = () => {
  const {
    isDemoMode,
    resumeReport,
    resumeText,
    setResumeText,
    analyzeResume,
    studentProfile,
  } = useCareer();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [exportNotice, setExportNotice] = useState(false);

  const hasResume = Boolean(resumeText && resumeText.trim().length > 0);

  const handleRunAudit = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      analyzeResume(resumeText);
      setIsAnalyzing(false);
    }, 350);
  };

  const handleLoadSample = () => {
    setResumeText(SAMPLE_RESUME_TEXT);
    analyzeResume(SAMPLE_RESUME_TEXT);
  };

  const handleCopyRewrite = async (text: string, idx: number) => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      }
    } catch {
      // Ignore clipboard permission errors
    }
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleExportReport = () => {
    setExportNotice(true);
    const content = `CAREERAI RESUME AUDIT REPORT
Candidate: ${studentProfile.name}
Target Role: ${studentProfile.targetRole}
Overall ATS Score: ${resumeReport.score}/100
ATS Readability: ${resumeReport.atsReadability}%
Action Verb Score: ${resumeReport.impactVerbScore}%
Metric Quantification Score: ${resumeReport.quantificationScore}%
Keyword Match Rate: ${resumeReport.keywordMatchScore}%

MATCHED KEYWORDS:
${resumeReport.matchedKeywords.join(', ') || 'None yet'}

MISSING RECOMMENDED KEYWORDS:
${resumeReport.missingKeywords.join(', ') || 'None'}

SUMMARY:
${resumeReport.summary}
    `;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CareerAI_Resume_Audit_${(studentProfile.name || 'Student').replace(/\s+/g, '_')}.txt`;
    a.click();
    setTimeout(() => setExportNotice(false), 2500);
  };

  const getReadinessLabel = () => {
    if (!hasResume) return 'Awaiting Resume';
    if (resumeReport.score >= 80) return 'Highly Competitive';
    if (resumeReport.score >= 55) return 'Moderate Fit';
    return 'Needs Optimization';
  };

  const getTierTag = () => {
    if (!hasResume) return 'Not Scored Yet';
    if (resumeReport.score >= 85) return 'Tier-1 Ready';
    if (resumeReport.score >= 65) return 'Tier-2 Ready';
    return 'In Progress';
  };

  return (
    <div id="resume-analyzer-screen" className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-2xl font-bold text-white tracking-tight">
              AI Resume & ATS Intelligence Analyzer
            </h1>
            <span className="rounded-full bg-indigo-500/10 px-2.5 py-0.5 text-xs font-semibold text-indigo-400 border border-indigo-500/30">
              Target: {studentProfile.targetRole}
            </span>
          </div>
          <p className="text-xs md:text-sm text-slate-400 mt-1">
            Paste your own resume below to dynamically calculate your ATS score, matched keywords, missing role keywords, and bullet improvements for{' '}
            <span className="text-slate-200 font-medium">{studentProfile.targetRole}</span>.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {isDemoMode && (
            <button
              onClick={handleLoadSample}
              className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-700 hover:text-white transition-colors cursor-pointer"
            >
              Restore Demo Resume
            </button>
          )}
          {hasResume && (
            <button
              onClick={() => setResumeText('')}
              className="flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-rose-300 hover:border-rose-500/40 transition-colors cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Clear</span>
            </button>
          )}
          <button
            onClick={handleExportReport}
            disabled={!hasResume}
            className="flex items-center gap-1.5 rounded-lg border border-indigo-500/30 bg-indigo-950/40 px-3 py-1.5 text-xs font-semibold text-indigo-300 hover:bg-indigo-900/40 transition-colors disabled:opacity-40 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export Audit Dossier</span>
          </button>
        </div>
      </div>

      {exportNotice && (
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/30 p-3 text-xs text-emerald-300 flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <span>Audit dossier exported successfully as text file for your records.</span>
        </div>
      )}

      {/* Main Grid: Input Area (Left 5 cols) & Audit Results (Right 7 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Input text */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                <FileText className="h-4 w-4 text-indigo-400" /> Your Resume Text
              </span>
              <span className="text-[11px] text-slate-400 font-mono">
                {resumeText.trim().length} chars
              </span>
            </div>

            <textarea
              id="resume-input-textarea"
              rows={15}
              value={resumeText}
              onChange={e => setResumeText(e.target.value)}
              placeholder={`Paste your plain-text resume here (Education, Technical Skills, Projects, Experience)...\n\nCareerAI will instantly score your resume against ${studentProfile.targetRole} ATS keywords and update your Placement Readiness score.`}
              className="mt-3 w-full rounded-xl border border-slate-800 bg-slate-950 p-3 font-mono text-[11px] leading-relaxed text-slate-200 placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
            />

            <button
              id="run-ats-audit-btn"
              onClick={handleRunAudit}
              disabled={isAnalyzing || !hasResume}
              className="mt-3 w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 py-2.5 text-xs font-semibold text-white shadow-lg shadow-indigo-600/30 hover:from-indigo-500 hover:to-violet-500 transition-all disabled:opacity-40 cursor-pointer"
            >
              {isAnalyzing ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  <span>Scanning ATS Keywords & Impact...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>Analyze My Resume for {studentProfile.targetRole}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Scorecard, Keyword Matrix & Bullet Rewrites */}
        <div className="lg:col-span-7 space-y-5">
          {/* Top Score Summary Banner */}
          <div className="rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-900 via-indigo-950/20 to-slate-900 p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Overall ATS Compatibility Index
                </span>
                <div className="flex items-baseline gap-2 mt-1 flex-wrap">
                  <span className="text-4xl font-extrabold text-white tracking-tight">
                    {resumeReport.score}
                  </span>
                  <span className="text-slate-400 font-medium">/ 100</span>
                  <span
                    className={`ml-1 text-xs font-bold px-2.5 py-0.5 rounded-full border ${
                      !hasResume
                        ? 'bg-slate-800 text-slate-400 border-slate-700'
                        : resumeReport.score >= 80
                        ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                        : resumeReport.score >= 55
                        ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30'
                        : 'bg-amber-500/20 text-amber-400 border-amber-500/30'
                    }`}
                  >
                    {getReadinessLabel()}
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-300 max-w-md">{resumeReport.summary}</p>
              </div>

              <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/40 border border-slate-800 text-center shrink-0 min-w-[115px]">
                <FileCheck2
                  className={`h-7 w-7 mb-1 ${
                    !hasResume ? 'text-slate-500' : resumeReport.score >= 75 ? 'text-emerald-400' : 'text-amber-400'
                  }`}
                />
                <span className="text-[10px] text-slate-400 uppercase">ATS Status</span>
                <span className="text-xs font-bold text-white">{getTierTag()}</span>
              </div>
            </div>

            {/* 4 Pillars Breakdown */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5 border-t border-slate-800/80 pt-4 text-xs">
              <div className="rounded-xl bg-slate-800/30 p-2.5">
                <span className="text-[10px] text-slate-400 block">ATS Format</span>
                <span className="font-bold text-slate-200 text-sm">{resumeReport.atsReadability}%</span>
              </div>
              <div className="rounded-xl bg-slate-800/30 p-2.5">
                <span className="text-[10px] text-slate-400 block">Keyword Match</span>
                <span className="font-bold text-indigo-400 text-sm">{resumeReport.keywordMatchScore}%</span>
              </div>
              <div className="rounded-xl bg-slate-800/30 p-2.5">
                <span className="text-[10px] text-slate-400 block">Action Verbs</span>
                <span className="font-bold text-violet-400 text-sm">{resumeReport.impactVerbScore}%</span>
              </div>
              <div className="rounded-xl bg-slate-800/30 p-2.5">
                <span className="text-[10px] text-slate-400 block">Metrics & Data</span>
                <span className="font-bold text-emerald-400 text-sm">{resumeReport.quantificationScore}%</span>
              </div>
            </div>
          </div>

          {/* Keywords Match Matrix */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 space-y-3">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <Layers className="h-3.5 w-3.5 text-indigo-400" />
              Role Keyword Verification ({studentProfile.targetRole})
            </h3>

            {/* Matched */}
            <div>
              <span className="text-[11px] font-semibold text-emerald-400 block mb-1.5 flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3" /> Detected In Your Resume ({resumeReport.matchedKeywords.length}):
              </span>
              {resumeReport.matchedKeywords.length === 0 ? (
                <p className="text-[11px] text-slate-500">
                  {hasResume
                    ? 'No target role keywords detected yet. Check the missing keywords below.'
                    : 'Paste your resume on the left to detect matched keywords.'}
                </p>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {resumeReport.matchedKeywords.map(kw => (
                    <span
                      key={kw}
                      className="rounded-md bg-emerald-950/40 text-emerald-300 border border-emerald-800/40 px-2 py-0.5 text-[10px] font-mono"
                    >
                      ✓ {kw}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Missing */}
            {resumeReport.missingKeywords.length > 0 && (
              <div className="pt-2">
                <span className="text-[11px] font-semibold text-rose-400 block mb-1.5 flex items-center gap-1">
                  <AlertTriangle className="h-3 w-3" /> Missing Recommended Keywords ({resumeReport.missingKeywords.length}):
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {resumeReport.missingKeywords.map(kw => (
                    <span
                      key={kw}
                      className="rounded-md bg-rose-950/40 text-rose-300 border border-rose-800/40 px-2 py-0.5 text-[10px] font-mono"
                    >
                      + {kw}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Bullet Point Transformations */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800 gap-2 flex-wrap">
              <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                <Lightbulb className="h-3.5 w-3.5 text-amber-400" />
                ATS Audit & XYZ-Formula Suggestions
              </h3>
              <span className="text-[10px] text-slate-400">Accomplished [X] measured by [Y] by doing [Z]</span>
            </div>

            {!hasResume ? (
              <div className="rounded-xl border border-dashed border-slate-800 bg-slate-950/40 p-6 text-center space-y-2">
                <FileText className="h-7 w-7 text-slate-600 mx-auto" />
                <p className="text-xs font-semibold text-slate-300">No resume pasted yet</p>
                <p className="text-[11px] text-slate-500 max-w-md mx-auto">
                  Paste your resume text on the left to receive personalized ATS diagnostics, action-verb checks, and bullet rewrite suggestions for {studentProfile.targetRole}.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {resumeReport.bulletFeedback.map((item, idx) => (
                  <div key={idx} className="rounded-xl border border-slate-800 bg-slate-800/40 p-4 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-slate-200 text-xs">{item.title}</span>
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded shrink-0 ${
                          item.type === 'warning'
                            ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                            : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        }`}
                      >
                        {item.category}
                      </span>
                    </div>
                    <p className="text-slate-400 text-[11px] mt-1">{item.description}</p>

                    {item.originalText && item.suggestedRewrite && (
                      <div className="mt-3 space-y-2">
                        <div className="rounded-lg bg-slate-900/90 p-2.5 border border-slate-800 text-[11px]">
                          <span className="text-rose-400 font-bold block text-[10px] uppercase mb-0.5">
                            Example Weak Bullet:
                          </span>
                          <p className="text-slate-400 line-through">"{item.originalText}"</p>
                        </div>

                        <div className="rounded-lg bg-emerald-950/30 p-2.5 border border-emerald-500/30 text-[11px]">
                          <div className="flex items-center justify-between mb-0.5">
                            <span className="text-emerald-400 font-bold text-[10px] uppercase flex items-center gap-1">
                              <Sparkles className="h-3 w-3" /> High-Impact Formula Example:
                            </span>
                            <button
                              onClick={() => handleCopyRewrite(item.suggestedRewrite!, idx)}
                              className="flex items-center gap-1 text-[10px] font-semibold text-emerald-400 hover:text-emerald-300 cursor-pointer"
                            >
                              {copiedIndex === idx ? (
                                <>
                                  <Check className="h-3 w-3" /> Copied!
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3 w-3" /> Copy
                                </>
                              )}
                            </button>
                          </div>
                          <p className="text-emerald-100 font-medium">"{item.suggestedRewrite}"</p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
