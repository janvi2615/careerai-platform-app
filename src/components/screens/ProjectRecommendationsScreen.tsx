import React, { useState } from 'react';
import { 
  FolderGit2, 
  Sparkles, 
  Copy, 
  Check, 
  ExternalLink, 
  Clock, 
  Layers, 
  ShieldCheck, 
  Terminal, 
  Award,
  ChevronRight
} from 'lucide-react';
import { useCareer } from '../../context/CareerContext';

export const ProjectRecommendationsScreen: React.FC = () => {
  const { recommendedProjects, studentProfile } = useCareer();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyPrompt = async (prompt: string, id: string) => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(prompt);
      }
    } catch {
      // Ignore clipboard permission or iframe focus errors
    }
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div id="project-recommendations-screen" className="space-y-6 pb-12">
      {/* Header */}
      <div className="border-b border-slate-800 pb-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl font-bold text-white tracking-tight">
                Recommended Portfolio Projects
              </h1>
              <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-400 border border-emerald-500/30">
                Tailored for {studentProfile.targetRole}
              </span>
            </div>
            <p className="text-xs md:text-sm text-slate-400 mt-1">
              Capstone blueprints dynamically selected to strengthen your <span className="text-slate-200 font-semibold">{studentProfile.targetRole}</span> portfolio and close your highest-priority technical skill gaps.
            </p>
          </div>

          <div className="rounded-xl border border-indigo-500/20 bg-indigo-950/30 p-3 text-xs text-indigo-300 max-w-sm">
            <span className="font-semibold flex items-center gap-1 text-white">
              <Sparkles className="h-3.5 w-3.5 text-indigo-400" /> Recruiter Rule:
            </span>
            <p className="text-[11px] text-slate-300 mt-0.5">
              1 deployed project with measurable benchmarks beats 5 tutorial clones in technical hiring reviews.
            </p>
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {recommendedProjects.map((proj) => {
          const badgeStyle = 
            proj.badge === 'System Architecture' ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30' :
            proj.badge === 'High Recruiter Impact' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' :
            proj.badge === 'Full-Stack Star' ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' :
            'bg-violet-500/10 text-violet-400 border-violet-500/30';

          return (
            <div
              key={proj.id}
              className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 flex flex-col justify-between hover:border-slate-700 transition-all shadow-md"
            >
              <div>
                {/* Title & Badge */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider border mb-2 ${badgeStyle}`}>
                      {proj.badge}
                    </span>
                    <h3 className="text-lg font-bold text-white tracking-tight">
                      {proj.title}
                    </h3>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-xs font-mono text-slate-400 block">
                      {proj.difficulty}
                    </span>
                    <span className="text-[10px] text-slate-500 flex items-center gap-1 mt-0.5">
                      <Clock className="h-3 w-3" /> ~{proj.estimatedWeeks} weeks
                    </span>
                  </div>
                </div>

                {/* Overview */}
                <p className="mt-3 text-xs text-slate-300 leading-relaxed">
                  {proj.overview}
                </p>

                {/* Technologies */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {proj.technologies.map(tech => (
                    <span 
                      key={tech}
                      className="rounded-md bg-slate-800 px-2 py-0.5 text-[11px] font-mono text-slate-300 border border-slate-700/60"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Architecture Highlights */}
                <div className="mt-5 rounded-xl border border-slate-800 bg-slate-800/30 p-3.5 text-xs space-y-2">
                  <span className="text-[11px] font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                    <Layers className="h-3.5 w-3.5 text-indigo-400" /> Architectural Challenges:
                  </span>
                  <ul className="space-y-1.5 text-[11px] text-slate-300 pl-4 list-disc">
                    {proj.keyArchitecturePoints.map((pt, i) => (
                      <li key={i} className="leading-relaxed">{pt}</li>
                    ))}
                  </ul>
                </div>

                {/* Resume Bullet Example */}
                <div className="mt-4 rounded-xl border border-emerald-500/20 bg-emerald-950/20 p-3 text-xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 block mb-1">
                    Pre-Formulated Resume Impact Bullet:
                  </span>
                  <p className="text-[11px] text-emerald-200 font-medium italic">
                    "{proj.resumeBulletExample}"
                  </p>
                </div>

                {/* Recruiter Takeaway */}
                <p className="mt-3 text-[11px] text-slate-400 flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-indigo-400 shrink-0" />
                  <span><strong>Recruiter Takeaway:</strong> {proj.recruiterTakeaway}</span>
                </p>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                <button
                  onClick={() => handleCopyPrompt(proj.githubTemplatePrompt, proj.id)}
                  className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
                >
                  {copiedId === proj.id ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied Starter Prompt!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Scaffold Prompt</span>
                    </>
                  )}
                </button>

                <span className="text-[11px] text-indigo-400 font-semibold flex items-center gap-1">
                  Ready for GitHub Portfolio <ChevronRight className="h-3 w-3" />
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
