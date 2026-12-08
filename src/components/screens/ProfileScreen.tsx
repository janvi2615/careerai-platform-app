import React, { useState, useEffect } from 'react';
import { 
  User, 
  Mail, 
  GraduationCap, 
  Building, 
  Github, 
  Linkedin, 
  Globe, 
  Award, 
  Plus, 
  X, 
  CheckCircle2, 
  Save, 
  Sparkles,
  ShieldCheck,
  Camera,
  Upload
} from 'lucide-react';
import { useCareer } from '../../context/CareerContext';
import { CollegeTier, JobRole } from '../../types';

export const ProfileScreen: React.FC = () => {
  const { isDemoMode, studentProfile, updateStudentProfile } = useCareer();
  const [formData, setFormData] = useState({ ...studentProfile });
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillLevel, setNewSkillLevel] = useState(80);
  const [newCompany, setNewCompany] = useState('');
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    setFormData({ ...studentProfile });
  }, [studentProfile]);

  const fallbackAvatar = isDemoMode
    ? '/assets/aistudio/imgpro_4dd94fa7.png'
    : `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(formData.name || studentProfile.name || 'Student')}&backgroundColor=4f46e5`;

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          const updated = { ...formData, avatar: reader.result };
          setFormData(updated);
          updateStudentProfile(updated);
          setSavedSuccess(true);
          setTimeout(() => setSavedSuccess(false), 2500);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateStudentProfile(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;
    const updatedSkills = [
      ...formData.skills,
      {
        name: newSkillName.trim(),
        level: newSkillLevel,
        category: 'framework' as const,
        verified: true
      }
    ];
    setFormData(prev => ({ ...prev, skills: updatedSkills }));
    setNewSkillName('');
  };

  const handleRemoveSkill = (skillName: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s.name !== skillName)
    }));
  };

  const handleAddCompany = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCompany.trim() || formData.targetCompanies.includes(newCompany.trim())) return;
    setFormData(prev => ({
      ...prev,
      targetCompanies: [...prev.targetCompanies, newCompany.trim()]
    }));
    setNewCompany('');
  };

  const handleRemoveCompany = (company: string) => {
    setFormData(prev => ({
      ...prev,
      targetCompanies: prev.targetCompanies.filter(c => c !== company)
    }));
  };

  return (
    <div id="profile-screen" className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Student Profile & Placement Credentials
            </h1>
            <span className="rounded-full bg-indigo-500/10 px-2.5 py-0.5 text-xs font-semibold text-indigo-400 border border-indigo-500/30">
              Verified Candidate
            </span>
          </div>
          <p className="text-xs md:text-sm text-slate-400 mt-1">
            Maintain accurate academic records, verified technical skills, and target company preferences.
          </p>
        </div>

        {savedSuccess && (
          <div className="flex items-center gap-1.5 rounded-lg bg-emerald-950/60 border border-emerald-500/40 px-3 py-1.5 text-xs font-semibold text-emerald-300 animate-in fade-in">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            <span>Profile credentials updated and synced!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Verified Profile Photo */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Camera className="h-4 w-4 text-indigo-400" />
              Verified Profile Photo
            </h2>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-0.5 text-[11px] font-medium text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Verified Profile Photo
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 pt-2">
            <div className="relative shrink-0">
              <img
                src={formData.avatar || studentProfile.avatar || fallbackAvatar}
                alt={studentProfile.name}
                onError={(e) => {
                  const target = e.currentTarget;
                  target.onerror = null;
                  target.src = fallbackAvatar;
                }}
                className="h-28 w-28 md:h-32 md:w-32 rounded-2xl object-cover border-2 border-indigo-500/50 shadow-xl shadow-indigo-950/50"
              />
              <div className="absolute -bottom-2 -right-2 rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] font-bold text-white border-2 border-slate-900 flex items-center gap-1 shadow">
                <CheckCircle2 className="h-3 w-3" /> Active
              </div>
            </div>

            <div className="flex-1 space-y-3 text-center sm:text-left">
              <div>
                <h3 className="text-lg font-bold text-white tracking-tight">{formData.name}</h3>
                <p className="text-xs text-indigo-400 font-medium mt-0.5">
                  {formData.degree || 'B.Tech'} • {formData.branch || 'Computer Science Engineering (CSE) – Core'}
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  Target Role: <span className="text-emerald-400 font-semibold">{formData.targetRole}</span> • Academic Year: <span className="text-white font-semibold">{formData.academicYear || '2024–2028'}</span> • CGPA: <span className="text-white font-semibold">{formData.cgpa}/10</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <label className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-500 active:scale-95 transition-all cursor-pointer shadow-md shadow-indigo-600/30">
                  <Upload className="h-3.5 w-3.5" />
                  <span>Upload Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </label>

                <button
                  type="button"
                  onClick={() => {
                    const updated = { ...formData, avatar: fallbackAvatar };
                    setFormData(updated);
                    updateStudentProfile(updated);
                    setSavedSuccess(true);
                    setTimeout(() => setSavedSuccess(false), 2500);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-xs font-medium text-slate-300 hover:bg-slate-700 hover:text-white transition-all"
                >
                  <Camera className="h-3.5 w-3.5 text-slate-400" />
                  <span>Reset to Default Photo</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Basic Identity & Academic Information */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <User className="h-4 w-4 text-indigo-400" />
              Candidate Academic Details
            </h2>
            <button
              type="submit"
              className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500 transition-all shadow-md shadow-indigo-600/30"
            >
              <Save className="h-3.5 w-3.5" />
              <span>Save Changes</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="text-slate-300 font-medium block mb-1">Full Legal Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full rounded-lg border border-slate-800 bg-slate-950 p-2.5 text-slate-200 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-slate-300 font-medium block mb-1">Degree</label>
              <input
                type="text"
                value={formData.degree || 'B.Tech'}
                onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                className="w-full rounded-lg border border-slate-800 bg-slate-950 p-2.5 text-slate-200 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-slate-300 font-medium block mb-1">Branch / Specialization</label>
              <input
                type="text"
                value={formData.branch || formData.department}
                onChange={(e) => setFormData({ ...formData, branch: e.target.value, department: e.target.value })}
                className="w-full rounded-lg border border-slate-800 bg-slate-950 p-2.5 text-slate-200 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-slate-300 font-medium block mb-1">Academic Year</label>
              <input
                type="text"
                value={formData.academicYear || '2024–2028'}
                onChange={(e) => setFormData({ ...formData, academicYear: e.target.value })}
                className="w-full rounded-lg border border-slate-800 bg-slate-950 p-2.5 text-slate-200 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-slate-300 font-medium block mb-1">Academic CGPA (out of 10)</label>
              <input
                type="number"
                step="0.05"
                min="0"
                max="10.0"
                value={formData.cgpa}
                onChange={(e) => setFormData({ ...formData, cgpa: parseFloat(e.target.value) || 0 })}
                className="w-full rounded-lg border border-slate-800 bg-slate-950 p-2.5 text-slate-200 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-slate-300 font-medium block mb-1">DSA Problems Solved</label>
              <input
                type="number"
                min="0"
                max="5000"
                value={formData.problemsSolved}
                onChange={(e) => setFormData({ ...formData, problemsSolved: parseInt(e.target.value, 10) || 0 })}
                className="w-full rounded-lg border border-slate-800 bg-slate-950 p-2.5 text-slate-200 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-slate-300 font-medium block mb-1">Completed Projects Count</label>
              <input
                type="number"
                min="0"
                max="50"
                value={formData.projectsCount}
                onChange={(e) => setFormData({ ...formData, projectsCount: parseInt(e.target.value, 10) || 0 })}
                className="w-full rounded-lg border border-slate-800 bg-slate-950 p-2.5 text-slate-200 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-slate-300 font-medium block mb-1">College Tier Category</label>
              <select
                value={formData.collegeTier}
                onChange={(e) => setFormData({ ...formData, collegeTier: e.target.value as CollegeTier })}
                className="w-full rounded-lg border border-slate-800 bg-slate-950 p-2.5 text-slate-200 focus:border-indigo-500 focus:outline-none"
              >
                <option value="Tier 1">Tier 1 (IIT / NIT / BITS / Top IIIT)</option>
                <option value="Tier 2">Tier 2 (Top State Univ / Premier Autonomous)</option>
                <option value="Tier 3">Tier 3 (Affiliated / Regional College)</option>
              </select>
            </div>

            <div>
              <label className="text-slate-300 font-medium block mb-1">Primary Career Target Role</label>
              <select
                value={formData.targetRole}
                onChange={(e) => setFormData({ ...formData, targetRole: e.target.value as JobRole })}
                className="w-full rounded-lg border border-slate-800 bg-slate-950 p-2.5 text-emerald-400 font-medium focus:border-indigo-500 focus:outline-none"
              >
                <option value="Full Stack Developer">Full Stack Developer</option>
                <option value="Full Stack Software Engineer">Full Stack Software Engineer</option>
                <option value="AI/ML Engineer">AI/ML Engineer</option>
                <option value="Data Analyst">Data Analyst</option>
                <option value="Software Development Engineer (SDE)">Software Development Engineer (SDE)</option>
                <option value="Cloud & DevOps Engineer">Cloud & DevOps Engineer</option>
                <option value="Data Engineer">Data Engineer</option>
                <option value="Systems / Embedded Engineer">Systems / Embedded Engineer</option>
                <option value="Cybersecurity Analyst">Cybersecurity Analyst</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-slate-300 font-medium block mb-1 text-xs">Professional Bio / Executive Summary</label>
            <textarea
              rows={3}
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              className="w-full rounded-lg border border-slate-800 bg-slate-950 p-2.5 text-xs text-slate-200 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          {/* Social Links */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs pt-2">
            <div>
              <label className="text-slate-300 font-medium block mb-1 flex items-center gap-1">
                <Github className="h-3.5 w-3.5" /> GitHub Profile URL
              </label>
              <input
                type="url"
                value={formData.githubUrl}
                onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                className="w-full rounded-lg border border-slate-800 bg-slate-950 p-2.5 text-slate-200 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-slate-300 font-medium block mb-1 flex items-center gap-1">
                <Linkedin className="h-3.5 w-3.5" /> LinkedIn URL
              </label>
              <input
                type="url"
                value={formData.linkedinUrl}
                onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })}
                className="w-full rounded-lg border border-slate-800 bg-slate-950 p-2.5 text-slate-200 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-slate-300 font-medium block mb-1 flex items-center gap-1">
                <Globe className="h-3.5 w-3.5" /> Personal Portfolio URL
              </label>
              <input
                type="url"
                value={formData.portfolioUrl}
                onChange={(e) => setFormData({ ...formData, portfolioUrl: e.target.value })}
                className="w-full rounded-lg border border-slate-800 bg-slate-950 p-2.5 text-slate-200 focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Verified Skills Management */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Award className="h-4 w-4 text-indigo-400" />
              Technical Skills & Verified Proficiencies
            </h2>
            <span className="text-xs text-slate-400">{formData.skills.length} Registered Skills</span>
          </div>

          {/* Existing Skills Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {formData.skills.map((skill) => (
              <div 
                key={skill.name}
                className="rounded-xl border border-slate-800 bg-slate-800/40 p-3 flex items-center justify-between text-xs"
              >
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-slate-200">{skill.name}</span>
                    {skill.verified && <span title="Verified Skill"><ShieldCheck className="h-3 w-3 text-emerald-400" /></span>}
                  </div>
                  <span className="text-[10px] text-indigo-400 font-mono">Level: {skill.level}%</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveSkill(skill.name)}
                  className="text-slate-500 hover:text-rose-400 transition-colors p-1"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>

          {/* Add Skill Row */}
          <div className="flex flex-col sm:flex-row items-center gap-2.5 pt-3 border-t border-slate-800 text-xs">
            <input
              type="text"
              placeholder="Skill name (e.g. Redis, GraphQL, Kubernetes)..."
              value={newSkillName}
              onChange={(e) => setNewSkillName(e.target.value)}
              className="w-full sm:flex-1 rounded-lg border border-slate-800 bg-slate-950 p-2 text-slate-200 focus:border-indigo-500 focus:outline-none"
            />
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <span className="text-slate-400 shrink-0">Proficiency: {newSkillLevel}%</span>
              <input
                type="range"
                min="30"
                max="100"
                value={newSkillLevel}
                onChange={(e) => setNewSkillLevel(parseInt(e.target.value))}
                className="w-24 accent-indigo-500"
              />
              <button
                type="button"
                onClick={handleAddSkill}
                className="flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-2 font-semibold text-white hover:bg-indigo-500 shrink-0"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add</span>
              </button>
            </div>
          </div>
        </div>

        {/* Target Dream Companies */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Building className="h-4 w-4 text-emerald-400" />
              Target Campus & Off-Campus Companies
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {formData.targetCompanies.map((c) => (
              <span
                key={c}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs text-slate-200"
              >
                <span>{c}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveCompany(c)}
                  className="text-slate-400 hover:text-rose-400 transition-colors"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2 max-w-sm pt-2 text-xs">
            <input
              type="text"
              placeholder="Add company (e.g. Atlassian, Stripe)..."
              value={newCompany}
              onChange={(e) => setNewCompany(e.target.value)}
              className="w-full rounded-lg border border-slate-800 bg-slate-950 p-2 text-slate-200 focus:border-indigo-500 focus:outline-none"
            />
            <button
              type="button"
              onClick={handleAddCompany}
              className="rounded-lg bg-slate-800 px-3 py-2 font-semibold text-slate-200 hover:bg-slate-700 border border-slate-700 shrink-0"
            >
              Add
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
