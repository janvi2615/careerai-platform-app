import React, { useState } from 'react';
import {
  Sparkles,
  GraduationCap,
  Code2,
  Layers,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Plus,
  X,
  LogOut,
  AlertCircle,
} from 'lucide-react';
import { useCareer } from '../../context/CareerContext';
import { CollegeTier, JobRole, StudentProfile } from '../../types';
import { SUGGESTED_SKILLS_BY_ROLE } from '../../services/careerIntelligence';

const TARGET_ROLE_OPTIONS: JobRole[] = [
  'Full Stack Developer',
  'AI/ML Engineer',
  'Data Analyst',
  'Software Development Engineer (SDE)',
  'Cloud & DevOps Engineer',
  'Data Engineer',
  'Systems / Embedded Engineer',
  'Cybersecurity Analyst',
];

const DEGREE_OPTIONS = ['B.Tech', 'B.E.', 'BCA', 'MCA', 'M.Tech', 'B.Sc Computer Science', 'B.Sc IT', 'Other'];

interface SelectedSkill {
  name: string;
  level: number;
  category: 'language' | 'framework' | 'core_cs' | 'cloud_tool' | 'soft_skill';
  verified: boolean;
}

export const ProfileOnboardingWizard: React.FC = () => {
  const { studentProfile, authUser, completeOnboarding, logout } = useCareer();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Step 1: Academic Details
  const [fullName, setFullName] = useState<string>(studentProfile.name || authUser?.name || '');
  const [degree, setDegree] = useState<string>(studentProfile.degree || 'B.Tech');
  const [branch, setBranch] = useState<string>(studentProfile.branch || '');
  const [graduationYear, setGraduationYear] = useState<string>(
    String(studentProfile.graduationYear || new Date().getFullYear() + 1)
  );
  const [cgpa, setCgpa] = useState<string>(studentProfile.cgpa > 0 ? String(studentProfile.cgpa) : '');
  const [collegeTier, setCollegeTier] = useState<CollegeTier>(studentProfile.collegeTier || 'Tier 2');

  // Step 2: Placement Metrics & Target Role
  const [targetRole, setTargetRole] = useState<JobRole>(studentProfile.targetRole || 'Full Stack Developer');
  const [problemsSolved, setProblemsSolved] = useState<string>('');
  const [projectsCount, setProjectsCount] = useState<string>('');
  const [internshipsCount, setInternshipsCount] = useState<string>('0');
  const [hasActiveBacklogs, setHasActiveBacklogs] = useState<boolean>(false);

  // Step 3: Technical Skills
  const [skills, setSkills] = useState<SelectedSkill[]>([]);
  const [customSkillInput, setCustomSkillInput] = useState<string>('');
  const [customSkillLevel, setCustomSkillLevel] = useState<number>(70);

  const suggestedSkills = SUGGESTED_SKILLS_BY_ROLE[targetRole] || SUGGESTED_SKILLS_BY_ROLE['Full Stack Developer'];

  const toggleSuggestedSkill = (skillName: string) => {
    setSkills(prev => {
      const exists = prev.some(s => s.name.toLowerCase() === skillName.toLowerCase());
      if (exists) {
        return prev.filter(s => s.name.toLowerCase() !== skillName.toLowerCase());
      }
      return [
        ...prev,
        {
          name: skillName,
          level: 70,
          category: 'framework',
          verified: false,
        },
      ];
    });
  };

  const handleAddCustomSkill = () => {
    const trimmed = customSkillInput.trim();
    if (!trimmed) return;
    if (skills.some(s => s.name.toLowerCase() === trimmed.toLowerCase())) {
      setCustomSkillInput('');
      return;
    }
    setSkills(prev => [
      ...prev,
      {
        name: trimmed,
        level: customSkillLevel,
        category: 'framework',
        verified: false,
      },
    ]);
    setCustomSkillInput('');
  };

  const updateSkillLevel = (name: string, level: number) => {
    setSkills(prev => prev.map(s => (s.name === name ? { ...s, level } : s)));
  };

  const removeSkill = (name: string) => {
    setSkills(prev => prev.filter(s => s.name !== name));
  };

  const validateStep1 = (): boolean => {
    setErrorMsg(null);
    if (!fullName.trim()) {
      setErrorMsg('Please enter your Full Name.');
      return false;
    }
    if (!branch.trim()) {
      setErrorMsg('Please enter your Branch or Specialization (e.g., Computer Science Engineering).');
      return false;
    }
    const parsedYear = parseInt(graduationYear, 10);
    if (isNaN(parsedYear) || parsedYear < 2020 || parsedYear > 2035) {
      setErrorMsg('Please enter a valid Graduation Year (e.g., 2026 or 2027).');
      return false;
    }
    const parsedCgpa = parseFloat(cgpa);
    if (isNaN(parsedCgpa) || parsedCgpa < 0 || parsedCgpa > 10) {
      setErrorMsg('Please enter your Current CGPA on a scale of 0.0 to 10.0.');
      return false;
    }
    return true;
  };

  const validateStep2 = (): boolean => {
    setErrorMsg(null);
    const parsedDsa = parseInt(problemsSolved, 10);
    if (problemsSolved.trim() === '' || isNaN(parsedDsa) || parsedDsa < 0) {
      setErrorMsg('Please enter how many DSA problems you have solved so far (enter 0 if just starting).');
      return false;
    }
    const parsedProjects = parseInt(projectsCount, 10);
    if (projectsCount.trim() === '' || isNaN(parsedProjects) || parsedProjects < 0) {
      setErrorMsg('Please enter your number of completed projects (enter 0 if none yet).');
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    } else if (step === 2 && validateStep2()) {
      setStep(3);
    }
  };

  const handleFinish = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (skills.length === 0) {
      setErrorMsg('Please select or add at least one technical skill so we can build your Skill-Gap Analysis and Roadmap.');
      return;
    }

    const parsedYear = parseInt(graduationYear, 10) || new Date().getFullYear() + 1;
    const parsedCgpa = Math.min(Math.max(parseFloat(cgpa) || 0, 0), 10);
    const parsedDsa = Math.max(parseInt(problemsSolved, 10) || 0, 0);
    const parsedProjects = Math.max(parseInt(projectsCount, 10) || 0, 0);
    const parsedInternships = Math.max(parseInt(internshipsCount, 10) || 0, 0);
    const startYear = parsedYear - 4;

    const payload: Partial<StudentProfile> = {
      name: fullName.trim(),
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(fullName.trim())}&backgroundColor=4f46e5`,
      degree,
      branch: branch.trim(),
      department: branch.trim(),
      graduationYear: parsedYear,
      academicYear: `${startYear}–${parsedYear}`,
      cgpa: Number(parsedCgpa.toFixed(2)),
      collegeTier,
      targetRole,
      problemsSolved: parsedDsa,
      dsaRating: Math.round(1200 + Math.min(parsedDsa, 450) * 1.6),
      projectsCount: parsedProjects,
      internshipsCount: parsedInternships,
      certificationsCount: 0,
      hasActiveBacklogs,
      skills,
      bio: `${degree} ${branch.trim()} student (Class of ${parsedYear}) preparing for ${targetRole} roles.`,
      targetCompanies: [],
    };

    completeOnboarding(payload);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Top Bar */}
      <header className="border-b border-slate-800/80 bg-slate-900/70 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-indigo-600 to-violet-700 text-white shadow-md shadow-indigo-600/30">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <span className="text-base font-bold text-white tracking-tight block leading-none">CareerAI</span>
              <span className="text-[11px] text-indigo-300 font-medium">Student Profile Setup</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {authUser?.email && (
              <span className="hidden sm:inline text-xs text-slate-400">{authUser.email}</span>
            )}
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-8 sm:px-6">
        <div className="w-full max-w-3xl">
          {/* Intro Heading */}
          <div className="text-center mb-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-300 mb-3">
              Step {step} of 3 • Personalize Your Placement Engine
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Build Your Student Profile
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1.5 max-w-xl mx-auto">
              Enter your real academic metrics, coding progress, and technical skills. Every prediction, skill gap, roadmap, and project recommendation will be computed strictly from your profile.
            </p>
          </div>

          {/* Stepper Bar */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-6">
            {[
              { num: 1, title: 'Academic Identity', icon: GraduationCap },
              { num: 2, title: 'DSA & Target Role', icon: Code2 },
              { num: 3, title: 'Technical Skills', icon: Layers },
            ].map(item => {
              const Icon = item.icon;
              const isActive = step === item.num;
              const isDone = step > item.num;
              return (
                <div
                  key={item.num}
                  className={`rounded-xl border p-3 flex items-center gap-2.5 transition-all ${
                    isActive
                      ? 'border-indigo-500/70 bg-indigo-950/40 text-white shadow-md shadow-indigo-950/30'
                      : isDone
                      ? 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
                      : 'border-slate-800 bg-slate-900/60 text-slate-500'
                  }`}
                >
                  <div
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                      isActive
                        ? 'bg-indigo-600 text-white'
                        : isDone
                        ? 'bg-emerald-600/30 text-emerald-300'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {isDone ? <CheckCircle2 className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-wider opacity-75">Step {item.num}</p>
                    <p className="text-xs font-semibold truncate">{item.title}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Card Container */}
          <form
            onSubmit={handleFinish}
            className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5 sm:p-7 shadow-2xl shadow-indigo-950/30 space-y-6"
          >
            {errorMsg && (
              <div className="flex items-start gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-300">
                <AlertCircle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* STEP 1: ACADEMIC DETAILS */}
            {step === 1 && (
              <div className="space-y-4">
                <div className="border-b border-slate-800 pb-3">
                  <h2 className="text-base font-bold text-white">Academic Background</h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Used to evaluate your CGPA standing (25% weight) and campus eligibility cutoffs.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="sm:col-span-2">
                    <label className="block text-slate-300 font-semibold mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Aarav Sharma"
                      value={fullName}
                      onChange={e => setFullName(e.target.value)}
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-semibold mb-1.5">Degree *</label>
                    <select
                      value={degree}
                      onChange={e => setDegree(e.target.value)}
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
                    >
                      {DEGREE_OPTIONS.map(opt => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-300 font-semibold mb-1.5">Branch / Specialization *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Computer Science, IT, ECE"
                      value={branch}
                      onChange={e => setBranch(e.target.value)}
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-semibold mb-1.5">Graduation Year *</label>
                    <input
                      type="number"
                      min={2020}
                      max={2035}
                      required
                      placeholder="e.g., 2027"
                      value={graduationYear}
                      onChange={e => setGraduationYear(e.target.value)}
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-semibold mb-1.5">Current CGPA (out of 10) *</label>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      max="10"
                      required
                      placeholder="e.g., 8.15"
                      value={cgpa}
                      onChange={e => setCgpa(e.target.value)}
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-slate-300 font-semibold mb-1.5">College Category</label>
                    <select
                      value={collegeTier}
                      onChange={e => setCollegeTier(e.target.value as CollegeTier)}
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
                    >
                      <option value="Tier 1">Tier 1 (IIT / NIT / BITS / Top IIIT)</option>
                      <option value="Tier 2">Tier 2 (State University / Premier Private / Autonomous)</option>
                      <option value="Tier 3">Tier 3 (Regional / Affiliated College)</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: CODING METRICS & TARGET ROLE */}
            {step === 2 && (
              <div className="space-y-4">
                <div className="border-b border-slate-800 pb-3">
                  <h2 className="text-base font-bold text-white">Coding Metrics & Target Job Role</h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Be honest with your current numbers—your roadmap and company eligibility tiers update automatically as you improve.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="sm:col-span-2">
                    <label className="block text-slate-300 font-semibold mb-1.5">Target Job Role *</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {TARGET_ROLE_OPTIONS.map(role => {
                        const selected = targetRole === role;
                        return (
                          <button
                            key={role}
                            type="button"
                            onClick={() => setTargetRole(role)}
                            className={`text-left rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                              selected
                                ? 'border-indigo-500 bg-indigo-600/20 text-white shadow-sm shadow-indigo-600/20'
                                : 'border-slate-800 bg-slate-950/70 text-slate-300 hover:border-slate-700 hover:text-white'
                            }`}
                          >
                            {role}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-300 font-semibold mb-1.5">
                      Number of DSA Problems Solved *
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="5000"
                      required
                      placeholder="e.g., 45 (or 0 if just starting)"
                      value={problemsSolved}
                      onChange={e => setProblemsSolved(e.target.value)}
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
                    />
                    <p className="text-[11px] text-slate-500 mt-1">LeetCode, CodeChef, GFG, HackerRank combined.</p>
                  </div>

                  <div>
                    <label className="block text-slate-300 font-semibold mb-1.5">
                      Completed Projects Count *
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="50"
                      required
                      placeholder="e.g., 2 (or 0 if none yet)"
                      value={projectsCount}
                      onChange={e => setProjectsCount(e.target.value)}
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
                    />
                    <p className="text-[11px] text-slate-500 mt-1">Personal, academic, or open-source software projects.</p>
                  </div>

                  <div>
                    <label className="block text-slate-300 font-semibold mb-1.5">
                      Internships Completed (Optional)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="20"
                      value={internshipsCount}
                      onChange={e => setInternshipsCount(e.target.value)}
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
                    />
                  </div>

                  <div className="flex items-end">
                    <label className="w-full flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2.5 cursor-pointer">
                      <div>
                        <span className="text-xs font-semibold text-slate-200 block">Any Active Backlogs?</span>
                        <span className="text-[10px] text-slate-500">Affects campus eligibility portals</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={hasActiveBacklogs}
                        onChange={e => setHasActiveBacklogs(e.target.checked)}
                        className="h-4 w-4 accent-indigo-500 rounded"
                      />
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: TECHNICAL SKILLS */}
            {step === 3 && (
              <div className="space-y-5">
                <div className="border-b border-slate-800 pb-3">
                  <h2 className="text-base font-bold text-white">Select Your Current Technical Skills</h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Pick skills you already know for <span className="text-indigo-400 font-semibold">{targetRole}</span> or type custom skills below. Unselected benchmark skills will appear in your personalized Skill-Gap Analysis & Learning Roadmap.
                  </p>
                </div>

                {/* Suggested Skills Chips */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">
                    Quick-Select Skills ({targetRole})
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {suggestedSkills.map(skillName => {
                      const isSelected = skills.some(s => s.name.toLowerCase() === skillName.toLowerCase());
                      return (
                        <button
                          key={skillName}
                          type="button"
                          onClick={() => toggleSuggestedSkill(skillName)}
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                            isSelected
                              ? 'border-indigo-500 bg-indigo-600/25 text-white'
                              : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                          }`}
                        >
                          {isSelected ? <CheckCircle2 className="h-3.5 w-3.5 text-indigo-400" /> : <Plus className="h-3.5 w-3.5" />}
                          <span>{skillName}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Add Custom Skill */}
                <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3.5 space-y-2.5">
                  <label className="block text-xs font-semibold text-slate-300">Add a Custom Skill</label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      placeholder="e.g., Flutter, Rust, GraphQL, Django..."
                      value={customSkillInput}
                      onChange={e => setCustomSkillInput(e.target.value)}
                      onKeyDown={e => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddCustomSkill();
                        }
                      }}
                      className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
                    />
                    <select
                      value={customSkillLevel}
                      onChange={e => setCustomSkillLevel(Number(e.target.value))}
                      className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-slate-200 focus:border-indigo-500 focus:outline-none"
                    >
                      <option value={45}>Beginner (45%)</option>
                      <option value={70}>Intermediate (70%)</option>
                      <option value={90}>Advanced (90%)</option>
                    </select>
                    <button
                      type="button"
                      onClick={handleAddCustomSkill}
                      className="inline-flex items-center justify-center gap-1 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500 transition-colors cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add Skill</span>
                    </button>
                  </div>
                </div>

                {/* Selected Skills with Proficiency Adjuster */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-slate-300">
                      Your Selected Skills ({skills.length})
                    </span>
                    <span className="text-[11px] text-slate-500">Adjust proficiency for each skill</span>
                  </div>

                  {skills.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-slate-800 bg-slate-950/40 p-5 text-center text-xs text-slate-500">
                      Click skills above or add your own technical skills to personalize your Skill-Gap Analysis.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-56 overflow-y-auto pr-1">
                      {skills.map(s => (
                        <div
                          key={s.name}
                          className="rounded-xl border border-slate-800 bg-slate-950/80 p-3 flex flex-col gap-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-white truncate">{s.name}</span>
                            <button
                              type="button"
                              onClick={() => removeSkill(s.name)}
                              className="text-slate-500 hover:text-rose-400 transition-colors cursor-pointer"
                              aria-label={`Remove ${s.name}`}
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <div className="flex items-center gap-2">
                            <input
                              type="range"
                              min={20}
                              max={100}
                              step={5}
                              value={s.level}
                              onChange={e => updateSkillLevel(s.name, Number(e.target.value))}
                              className="flex-1 accent-indigo-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
                            />
                            <span className="text-[11px] font-mono text-indigo-400 w-9 text-right">{s.level}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg(null);
                    setStep((step - 1) as 1 | 2 | 3);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:bg-slate-700 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back</span>
                </button>
              ) : (
                <div />
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-indigo-600/30 hover:from-indigo-500 hover:to-violet-500 transition-all cursor-pointer"
                >
                  <span>Continue</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-2.5 text-xs font-bold text-white shadow-lg shadow-indigo-600/30 hover:from-indigo-500 hover:to-violet-500 transition-all cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Build Dashboard & Run Analysis</span>
                </button>
              )}
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};
