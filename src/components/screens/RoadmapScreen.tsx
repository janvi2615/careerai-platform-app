import React, { useState } from 'react';
import { 
  Map, 
  CheckCircle2, 
  Circle, 
  ExternalLink, 
  Clock, 
  BookOpen, 
  Code2, 
  Bot, 
  Plus, 
  Sparkles, 
  ChevronDown, 
  ChevronUp,
  FolderGit2
} from 'lucide-react';
import { useCareer } from '../../context/CareerContext';
import { RoadmapPhase } from '../../types';
import { RoadmapProgressChart } from '../charts/RoadmapProgressChart';

export const RoadmapScreen: React.FC = () => {
  const { roadmapPhases, toggleRoadmapTask, studentProfile, setCurrentScreen, setIsMockModalOpen, setActiveMockQuestion, mockQuestions } = useCareer();
  const [showVelocityChart, setShowVelocityChart] = useState(true);
  const [expandedPhases, setExpandedPhases] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: true,
    4: true
  });

  const togglePhase = (phaseNumber: number) => {
    setExpandedPhases(prev => ({ ...prev, [phaseNumber]: !prev[phaseNumber] }));
  };

  const allTasks = roadmapPhases.flatMap(p => p.tasks);
  const completedTasks = allTasks.filter(t => t.completed);
  const progressPercent = Math.round((completedTasks.length / (allTasks.length || 1)) * 100);
  const totalHoursLeft = allTasks.filter(t => !t.completed).reduce((acc, curr) => acc + curr.estimatedHours, 0);
  const activePhase = roadmapPhases.find(p => p.tasks.some(t => !t.completed));

  return (
    <div id="roadmap-screen" className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Personalized Learning Roadmap
            </h1>
            <span className="rounded-full bg-indigo-500/10 px-2.5 py-0.5 text-xs font-semibold text-indigo-400 border border-indigo-500/30">
              {studentProfile.targetRole}
            </span>
          </div>
          <p className="text-xs md:text-sm text-slate-400 mt-1">
            Step-by-step milestones dynamically generated from your missing {studentProfile.targetRole} skills, DSA target, and project goals.
          </p>
        </div>

        {/* Overall Progress Widget */}
        <div className="flex items-center gap-4 bg-slate-900 border border-slate-800 p-3 rounded-xl shrink-0">
          <div className="text-right">
            <span className="text-[10px] uppercase text-slate-400 font-semibold block">Curriculum Progress</span>
            <span className="text-lg font-bold text-emerald-400">{progressPercent}% Completed</span>
          </div>
          <div className="h-10 w-10 relative flex items-center justify-center">
            <svg className="h-full w-full -rotate-90">
              <circle cx="20" cy="20" r="16" className="stroke-slate-800" strokeWidth="3" fill="none" />
              <circle 
                cx="20" 
                cy="20" 
                r="16" 
                className="stroke-emerald-500" 
                strokeWidth="3" 
                fill="none"
                strokeDasharray="100"
                strokeDashoffset={100 - progressPercent}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute text-[10px] font-bold text-slate-200">{completedTasks.length}/{allTasks.length}</span>
          </div>
        </div>
      </div>

      {/* Overview Stat Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Remaining Effort</span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-white">{totalHoursLeft}</span>
            <span className="text-xs text-indigo-400">hours to complete all milestones</span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Current Active Phase</span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-sm sm:text-base font-bold text-indigo-300 truncate">
              {activePhase ? `Phase ${activePhase.phaseNumber}: ${activePhase.phaseTitle}` : 'All Phases Completed!'}
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Pace Recommendation</span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-xl font-bold text-emerald-400">10 - 14 hrs / week</span>
          </div>
        </div>
      </div>

      {/* Curriculum Velocity & Completion Progress Chart */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-800 gap-3">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Map className="h-4 w-4 text-emerald-400" />
              <span>Curriculum Velocity & Phase Completion Curve</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Dual-axis tracking of invested study hours vs verified milestone completion percentage across curriculum phases
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowVelocityChart(!showVelocityChart)}
            className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-700 transition-colors shrink-0 self-start sm:self-auto"
          >
            {showVelocityChart ? (
              <>
                <ChevronUp className="h-3.5 w-3.5" />
                <span>Hide Velocity Chart</span>
              </>
            ) : (
              <>
                <ChevronDown className="h-3.5 w-3.5" />
                <span>Show Velocity Chart</span>
              </>
            )}
          </button>
        </div>

        {showVelocityChart && (
          <div className="py-2">
            <RoadmapProgressChart roadmapPhases={roadmapPhases} />
            <div className="mt-3 flex items-center justify-center gap-6 text-[11px] text-slate-400 flex-wrap">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500 inline-block" />
                Line: Completion Rate (%)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded bg-indigo-500 inline-block" />
                Indigo Bar: Invested Hours
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded bg-slate-700 inline-block" />
                Gray Bar: Total Planned Hours
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Phases Timeline List */}
      <div className="space-y-6">
        {roadmapPhases.map((phase) => {
          const isExpanded = !!expandedPhases[phase.phaseNumber];
          const phaseTasks = phase.tasks;
          const phaseCompleted = phaseTasks.filter(t => t.completed).length;
          const isPhaseDone = phaseCompleted === phaseTasks.length;

          return (
            <div 
              key={phase.phaseNumber}
              className={`rounded-2xl border transition-all ${
                isPhaseDone 
                  ? 'border-emerald-500/30 bg-slate-900/70' 
                  : 'border-slate-800 bg-slate-900/90'
              }`}
            >
              {/* Phase Header */}
              <div 
                onClick={() => togglePhase(phase.phaseNumber)}
                className="cursor-pointer flex items-center justify-between p-5 border-b border-slate-800/80 hover:bg-slate-800/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={`flex h-8 w-8 items-center justify-center rounded-xl text-xs font-bold ${
                    isPhaseDone 
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                      : 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30'
                  }`}>
                    P{phase.phaseNumber}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-base font-bold text-white tracking-tight">
                        {phase.phaseTitle}
                      </h2>
                      <span className="text-xs font-mono text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                        {phase.durationWeeks}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">{phase.goal}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold text-slate-300 font-mono">
                    {phaseCompleted} / {phaseTasks.length} Done
                  </span>
                  <button className="text-slate-400 hover:text-white">
                    {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Tasks List */}
              {isExpanded && (
                <div className="p-5 space-y-3">
                  {phase.tasks.map((task) => {
                    const taskBadge = 
                      task.type === 'coding' ? { label: 'DSA Coding', bg: 'bg-indigo-950/60 text-indigo-300 border-indigo-800' } :
                      task.type === 'concept' ? { label: 'Core Concept', bg: 'bg-violet-950/60 text-violet-300 border-violet-800' } :
                      task.type === 'project' ? { label: 'Project Capstone', bg: 'bg-amber-950/60 text-amber-300 border-amber-800' } :
                      { label: 'Mock Interview', bg: 'bg-emerald-950/60 text-emerald-300 border-emerald-800' };

                    return (
                      <div
                        key={task.id}
                        className={`rounded-xl border p-4 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                          task.completed 
                            ? 'border-emerald-500/20 bg-emerald-950/10 text-slate-400' 
                            : 'border-slate-800 bg-slate-800/40 text-slate-200 hover:border-slate-700'
                        }`}
                      >
                        {/* Checkbox & Task details */}
                        <div className="flex items-start gap-3">
                          <button
                            onClick={() => toggleRoadmapTask(phase.phaseNumber, task.id)}
                            className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                              task.completed 
                                ? 'border-emerald-500 bg-emerald-500 text-slate-950 font-bold text-xs' 
                                : 'border-slate-600 bg-slate-800 hover:border-indigo-400'
                            }`}
                            title={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
                          >
                            {task.completed && '✓'}
                          </button>

                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className={`text-xs md:text-sm font-semibold ${task.completed ? 'line-through text-slate-400' : 'text-slate-100'}`}>
                                {task.title}
                              </span>
                              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${taskBadge.bg}`}>
                                {taskBadge.label}
                              </span>
                            </div>
                            <p className="text-xs text-slate-400 leading-relaxed max-w-2xl">
                              {task.description}
                            </p>
                          </div>
                        </div>

                        {/* Right: Est time & External/Internal Resource Link */}
                        <div className="flex items-center gap-3 sm:self-center shrink-0 pl-8 sm:pl-0">
                          <span className="flex items-center gap-1 text-[11px] text-slate-400 font-mono">
                            <Clock className="h-3 w-3" /> {task.estimatedHours}h
                          </span>

                          {task.resourceUrl.startsWith('#') ? (
                            <button
                              type="button"
                              onClick={() => {
                                if (task.resourceUrl === '#projects') setCurrentScreen('projects');
                                else if (task.resourceUrl === '#resume') setCurrentScreen('resume_analyzer');
                                else if (task.resourceUrl === '#mock') {
                                  setActiveMockQuestion(mockQuestions[0]);
                                  setIsMockModalOpen(true);
                                }
                              }}
                              className="flex items-center gap-1 text-xs font-semibold text-indigo-400 hover:text-indigo-300 rounded bg-slate-800/80 px-2.5 py-1 border border-slate-700 transition-colors cursor-pointer"
                            >
                              <span>Open Tool</span>
                              <ExternalLink className="h-3 w-3" />
                            </button>
                          ) : (
                            <a
                              href={task.resourceUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="flex items-center gap-1 text-xs font-semibold text-indigo-400 hover:text-indigo-300 rounded bg-slate-800/80 px-2.5 py-1 border border-slate-700 transition-colors"
                            >
                              <span>{task.resourceTitle.split(' ')[0]}</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
