import React, { useState } from 'react';
import { 
  CheckSquare, 
  Briefcase, 
  Code2, 
  Plus, 
  ExternalLink, 
  Calendar, 
  Clock, 
  Trash2, 
  CheckCircle2, 
  Filter,
  DollarSign,
  Building2,
  BookOpen,
  Play
} from 'lucide-react';
import { useCareer } from '../../context/CareerContext';
import { ApplicationStage, CodingProblem } from '../../types';

export const TrackerScreen: React.FC = () => {
  const { 
    interviewApplications, 
    updateApplicationStage, 
    addInterviewApplication, 
    deleteInterviewApplication,
    codingProblems,
    updateCodingProblemStatus,
    addCodingProblem,
    setIsMockModalOpen,
    setActiveMockQuestion,
    mockQuestions
  } = useCareer();

  const [activeTab, setActiveTab] = useState<'applications' | 'coding'>('applications');
  
  // Application Modal state
  const [isAddAppOpen, setIsAddAppOpen] = useState(false);
  const [newCompany, setNewCompany] = useState('');
  const [newRole, setNewRole] = useState('Software Development Engineer (SDE 1)');
  const [newPackage, setNewPackage] = useState('20');
  const [newStage, setNewStage] = useState<ApplicationStage>('Applied');
  const [newNextRound, setNewNextRound] = useState('');

  // Coding problem filter state
  const [selectedTopic, setSelectedTopic] = useState<string>('All');
  const [isAddProblemOpen, setIsAddProblemOpen] = useState(false);
  const [newProblemTitle, setNewProblemTitle] = useState('');
  const [newProblemTopic, setNewProblemTopic] = useState<CodingProblem['topic']>('Arrays & Hashing');
  const [newProblemDiff, setNewProblemDiff] = useState<CodingProblem['difficulty']>('Medium');
  const [newProblemUrl, setNewProblemUrl] = useState('https://leetcode.com');

  const STAGES: ApplicationStage[] = [
    'Applied', 
    'Online Assessment', 
    'Tech Round 1', 
    'Tech Round 2', 
    'HR Round', 
    'Offer'
  ];

  const handleCreateApplication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCompany.trim()) return;

    addInterviewApplication({
      company: newCompany.trim(),
      logo: '🏢',
      role: newRole,
      packageLPA: parseFloat(newPackage) || 12,
      stage: newStage,
      appliedDate: new Date().toISOString().split('T')[0],
      nextRoundDate: newNextRound.trim() || undefined,
      location: 'Bengaluru / Hybrid',
      notes: 'Added to CareerAI placement pipeline.',
      roundsCompleted: 0,
      totalRounds: 4
    });

    setNewCompany('');
    setNewNextRound('');
    setIsAddAppOpen(false);
  };

  const handleCreateProblem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProblemTitle.trim()) return;

    addCodingProblem({
      title: newProblemTitle.trim(),
      platform: 'LeetCode',
      topic: newProblemTopic,
      difficulty: newProblemDiff,
      status: 'In Progress',
      timesRevised: 1,
      notes: 'Logged into practice schedule.',
      problemUrl: newProblemUrl.trim() || 'https://leetcode.com',
      frequencyInCampusRounds: 'High'
    });

    setNewProblemTitle('');
    setIsAddProblemOpen(false);
  };

  const filteredProblems = codingProblems.filter(p => {
    if (selectedTopic === 'All') return true;
    return p.topic === selectedTopic;
  });

  const solvedCount = codingProblems.filter(p => p.status === 'Solved').length;

  return (
    <div id="tracker-screen" className="space-y-6 pb-12">
      {/* Header & Tabs */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Placement Pipeline & Coding Tracker
          </h1>
          <p className="text-xs md:text-sm text-slate-400 mt-1">
            Manage your company application Kanban, round deadlines, and high-frequency campus algorithmic practice. (Sample company pipeline data is provided for demo workflow).
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 p-1 rounded-xl self-start md:self-auto">
          <button
            onClick={() => setActiveTab('applications')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'applications'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Briefcase className="h-3.5 w-3.5" />
            <span>Interview Pipeline ({interviewApplications.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('coding')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'coding'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Code2 className="h-3.5 w-3.5" />
            <span>DSA Problems ({solvedCount}/{codingProblems.length})</span>
          </button>
        </div>
      </div>

      {/* TAB 1: INTERVIEW APPLICATIONS PIPELINE */}
      {activeTab === 'applications' && (
        <div className="space-y-5">
          {/* Actions Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-4 text-xs">
              <span className="text-slate-400">Pipeline Value: <strong className="text-emerald-400 font-mono">₹38.5 LPA Peak</strong></span>
              <span className="text-slate-400">Offers: <strong className="text-white font-mono">1 Active</strong></span>
              <span className="text-slate-400">Assessments Pending: <strong className="text-amber-400 font-mono">3</strong></span>
            </div>

            <button
              id="add-application-btn"
              onClick={() => setIsAddAppOpen(true)}
              className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500 shadow-md shadow-indigo-600/30 transition-all"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Track New Company</span>
            </button>
          </div>

          {/* Kanban / Stage Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {STAGES.map((stage) => {
              const stageApps = interviewApplications.filter(a => a.stage === stage);
              const stageBadgeColor = 
                stage === 'Offer' ? 'text-emerald-400 border-emerald-500/30 bg-emerald-950/20' :
                stage === 'HR Round' ? 'text-violet-400 border-violet-500/30 bg-violet-950/20' :
                stage === 'Tech Round 2' ? 'text-amber-400 border-amber-500/30 bg-amber-950/20' :
                stage === 'Tech Round 1' ? 'text-sky-400 border-sky-500/30 bg-sky-950/20' :
                stage === 'Online Assessment' ? 'text-indigo-400 border-indigo-500/30 bg-indigo-950/20' :
                'text-slate-400 border-slate-700 bg-slate-800/40';

              return (
                <div key={stage} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 flex flex-col">
                  {/* Column Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${stageBadgeColor}`}>
                      {stage}
                    </span>
                    <span className="text-xs text-slate-500 font-mono">
                      {stageApps.length}
                    </span>
                  </div>

                  {/* Cards inside column */}
                  <div className="mt-3 space-y-3 flex-1">
                    {stageApps.length === 0 ? (
                      <div className="py-8 text-center text-[11px] text-slate-600 border border-dashed border-slate-800/60 rounded-xl">
                        No applications in this stage
                      </div>
                    ) : (
                      stageApps.map((app) => (
                        <div
                          key={app.id}
                          className="rounded-xl border border-slate-800 bg-slate-800/60 p-3.5 hover:border-slate-700 transition-all text-xs space-y-2"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="text-xl">{app.logo}</span>
                              <div>
                                <h4 className="font-bold text-white text-xs">{app.company}</h4>
                                <p className="text-[10px] text-slate-400 truncate max-w-[140px]">{app.role}</p>
                              </div>
                            </div>

                            <button
                              onClick={() => deleteInterviewApplication(app.id)}
                              className="text-slate-500 hover:text-rose-400 transition-colors"
                              title="Delete application"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <div className="flex items-center justify-between text-[11px] text-slate-300">
                            <span className="font-mono font-bold text-emerald-400">₹{app.packageLPA} LPA</span>
                            {app.nextRoundDate && (
                              <span className="text-[10px] bg-amber-950/60 text-amber-300 border border-amber-800/40 px-1.5 py-0.5 rounded">
                                {app.nextRoundDate}
                              </span>
                            )}
                          </div>

                          {app.notes && (
                            <p className="text-[10px] text-slate-400 italic bg-slate-900/60 p-1.5 rounded border border-slate-800">
                              "{app.notes}"
                            </p>
                          )}

                          {/* Move to next stage selector */}
                          <div className="pt-2 border-t border-slate-700/60 flex items-center justify-between text-[10px]">
                            <span className="text-slate-500">Stage:</span>
                            <select
                              value={app.stage}
                              onChange={(e) => updateApplicationStage(app.id, e.target.value as ApplicationStage)}
                              className="rounded bg-slate-900 px-2 py-1 text-[11px] text-indigo-300 border border-slate-700 focus:outline-none"
                            >
                              {STAGES.map(s => (
                                <option key={s} value={s}>{s}</option>
                              ))}
                              <option value="Rejected">Rejected</option>
                            </select>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Add Application Modal */}
          {isAddAppOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
              <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl">
                <h3 className="text-base font-bold text-white mb-4">Track Company Application</h3>
                <form onSubmit={handleCreateApplication} className="space-y-3.5 text-xs">
                  <div>
                    <label className="text-slate-300 font-medium block mb-1">Company Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Microsoft, Uber, Zomato"
                      value={newCompany}
                      onChange={(e) => setNewCompany(e.target.value)}
                      className="w-full rounded-lg border border-slate-800 bg-slate-950 p-2.5 text-slate-200 focus:border-indigo-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-slate-300 font-medium block mb-1">Target Role</label>
                    <input
                      type="text"
                      value={newRole}
                      onChange={(e) => setNewRole(e.target.value)}
                      className="w-full rounded-lg border border-slate-800 bg-slate-950 p-2.5 text-slate-200 focus:border-indigo-500 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-slate-300 font-medium block mb-1">Offered CTC (LPA)</label>
                      <input
                        type="number"
                        step="0.5"
                        value={newPackage}
                        onChange={(e) => setNewPackage(e.target.value)}
                        className="w-full rounded-lg border border-slate-800 bg-slate-950 p-2.5 text-slate-200 focus:border-indigo-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-slate-300 font-medium block mb-1">Initial Stage</label>
                      <select
                        value={newStage}
                        onChange={(e) => setNewStage(e.target.value as ApplicationStage)}
                        className="w-full rounded-lg border border-slate-800 bg-slate-950 p-2.5 text-slate-200 focus:border-indigo-500 focus:outline-none"
                      >
                        {STAGES.map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-slate-300 font-medium block mb-1">Upcoming Round Date / Deadline (optional)</label>
                    <input
                      type="text"
                      placeholder="e.g. Next Monday, 2:00 PM"
                      value={newNextRound}
                      onChange={(e) => setNewNextRound(e.target.value)}
                      className="w-full rounded-lg border border-slate-800 bg-slate-950 p-2.5 text-slate-200 focus:border-indigo-500 focus:outline-none"
                    />
                  </div>

                  <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
                    <button
                      type="button"
                      onClick={() => setIsAddAppOpen(false)}
                      className="rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-1.5 font-medium text-slate-300 hover:bg-slate-700"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="rounded-lg bg-indigo-600 px-4 py-1.5 font-semibold text-white hover:bg-indigo-500"
                    >
                      Save Application
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: CODING & DSA PRACTICE PROBLEMS */}
      {activeTab === 'coding' && (
        <div className="space-y-5">
          {/* Controls: Topic Filters & Add Problem button */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
              <span className="text-xs text-slate-400 mr-1 flex items-center gap-1">
                <Filter className="h-3 w-3" /> Topic:
              </span>
              {(['All', 'Arrays & Hashing', 'Two Pointers & Sliding Window', 'Trees & Graphs', 'Dynamic Programming', 'Binary Search', 'System Design'] as const).map(topic => (
                <button
                  key={topic}
                  onClick={() => setSelectedTopic(topic)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                    selectedTopic === topic
                      ? 'bg-indigo-600 text-white font-semibold'
                      : 'border border-slate-800 bg-slate-800/40 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {topic.split(' ')[0]}
                </button>
              ))}
            </div>

            <button
              onClick={() => setIsAddProblemOpen(true)}
              className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500 shadow-md shadow-indigo-600/30 transition-all self-end sm:self-auto"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Log Problem</span>
            </button>
          </div>

          {/* Problems List / Table */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-800 bg-slate-900 text-[11px] uppercase tracking-wider text-slate-400">
                  <tr>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Problem Name & Link</th>
                    <th className="py-3 px-4">Topic</th>
                    <th className="py-3 px-4">Difficulty</th>
                    <th className="py-3 px-4">Campus Frequency</th>
                    <th className="py-3 px-4">Notes / Approach</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {filteredProblems.map((prob) => {
                    const diffColor = 
                      prob.difficulty === 'Easy' ? 'text-emerald-400 bg-emerald-950/40 border-emerald-800/40' :
                      prob.difficulty === 'Medium' ? 'text-amber-400 bg-amber-950/40 border-amber-800/40' :
                      'text-rose-400 bg-rose-950/40 border-rose-800/40';

                    return (
                      <tr key={prob.id} className="hover:bg-slate-800/40 transition-colors">
                        <td className="py-3.5 px-4">
                          <button
                            onClick={() => {
                              const nextStatus = prob.status === 'Solved' ? 'To Review' : prob.status === 'To Review' ? 'In Progress' : 'Solved';
                              updateCodingProblemStatus(prob.id, nextStatus);
                            }}
                            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border transition-colors ${
                              prob.status === 'Solved' 
                                ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' 
                                : prob.status === 'In Progress' 
                                ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' 
                                : 'bg-slate-800 text-slate-400 border-slate-700'
                            }`}
                          >
                            {prob.status === 'Solved' && <CheckCircle2 className="h-3 w-3" />}
                            <span>{prob.status}</span>
                          </button>
                        </td>

                        <td className="py-3.5 px-4">
                          <a
                            href={prob.problemUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="font-semibold text-white hover:text-indigo-400 flex items-center gap-1.5"
                          >
                            <span>{prob.title}</span>
                            <ExternalLink className="h-3 w-3 text-slate-500" />
                          </a>
                          <span className="text-[10px] text-slate-500">{prob.platform}</span>
                        </td>

                        <td className="py-3.5 px-4 text-slate-300">
                          {prob.topic}
                        </td>

                        <td className="py-3.5 px-4">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${diffColor}`}>
                            {prob.difficulty}
                          </span>
                        </td>

                        <td className="py-3.5 px-4">
                          <span className="text-[10px] font-mono text-indigo-400 bg-indigo-950/40 px-2 py-0.5 rounded border border-indigo-900/40">
                            {prob.frequencyInCampusRounds}
                          </span>
                        </td>

                        <td className="py-3.5 px-4 text-slate-400 max-w-xs truncate">
                          {prob.notes || '—'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Add Problem Modal */}
          {isAddProblemOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
              <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl">
                <h3 className="text-base font-bold text-white mb-4">Log LeetCode / Coding Problem</h3>
                <form onSubmit={handleCreateProblem} className="space-y-3.5 text-xs">
                  <div>
                    <label className="text-slate-300 font-medium block mb-1">Problem Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Trapping Rain Water, Course Schedule"
                      value={newProblemTitle}
                      onChange={(e) => setNewProblemTitle(e.target.value)}
                      className="w-full rounded-lg border border-slate-800 bg-slate-950 p-2.5 text-slate-200 focus:border-indigo-500 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-slate-300 font-medium block mb-1">Topic Category</label>
                      <select
                        value={newProblemTopic}
                        onChange={(e) => setNewProblemTopic(e.target.value as any)}
                        className="w-full rounded-lg border border-slate-800 bg-slate-950 p-2.5 text-slate-200 focus:border-indigo-500 focus:outline-none"
                      >
                        <option value="Arrays & Hashing">Arrays & Hashing</option>
                        <option value="Two Pointers & Sliding Window">Two Pointers</option>
                        <option value="Trees & Graphs">Trees & Graphs</option>
                        <option value="Dynamic Programming">Dynamic Programming</option>
                        <option value="Binary Search">Binary Search</option>
                        <option value="System Design">System Design</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-slate-300 font-medium block mb-1">Difficulty</label>
                      <select
                        value={newProblemDiff}
                        onChange={(e) => setNewProblemDiff(e.target.value as any)}
                        className="w-full rounded-lg border border-slate-800 bg-slate-950 p-2.5 text-slate-200 focus:border-indigo-500 focus:outline-none"
                      >
                        <option value="Easy">Easy</option>
                        <option value="Medium">Medium</option>
                        <option value="Hard">Hard</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-slate-300 font-medium block mb-1">Problem URL</label>
                    <input
                      type="url"
                      value={newProblemUrl}
                      onChange={(e) => setNewProblemUrl(e.target.value)}
                      className="w-full rounded-lg border border-slate-800 bg-slate-950 p-2.5 text-slate-200 focus:border-indigo-500 focus:outline-none"
                    />
                  </div>

                  <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
                    <button
                      type="button"
                      onClick={() => setIsAddProblemOpen(false)}
                      className="rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-1.5 font-medium text-slate-300 hover:bg-slate-700"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="rounded-lg bg-indigo-600 px-4 py-1.5 font-semibold text-white hover:bg-indigo-500"
                    >
                      Add Problem
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
