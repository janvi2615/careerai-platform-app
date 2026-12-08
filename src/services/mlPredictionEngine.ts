import {
  StudentProfile,
  PredictionResult,
  PredictionFactor,
  CriteriaScoreItem,
  TierEligibilityItem,
} from '../types';
import { computeRoleSkillReadiness } from './careerIntelligence';

/**
 * CareerAI Transparent Placement Evaluation Engine
 * Uses an explicit, student-auditable 100-point rubric:
 *  - CGPA (Academic Standing):         25%
 *  - DSA & Problem Solving:            30%
 *  - Role-Specific Technical Skills:   25%
 *  - Projects & Resume ATS Score:      20%
 */
export function calculatePlacementPrediction(
  profile?: Partial<StudentProfile>,
  resumeAtsScore: number = 0
): PredictionResult {
  const p = profile || {};
  const cgpa = typeof p.cgpa === 'number' && !isNaN(p.cgpa) ? Math.min(Math.max(p.cgpa, 0), 10) : 0;
  const collegeTier = p.collegeTier || 'Tier 2';
  const problemsSolved = typeof p.problemsSolved === 'number' && !isNaN(p.problemsSolved) ? Math.max(p.problemsSolved, 0) : 0;
  const dsaRating =
    typeof p.dsaRating === 'number' && !isNaN(p.dsaRating) && p.dsaRating > 0
      ? p.dsaRating
      : Math.round(1200 + Math.min(problemsSolved, 450) * 1.6);
  const projectsCount = typeof p.projectsCount === 'number' && !isNaN(p.projectsCount) ? Math.max(p.projectsCount, 0) : 0;
  const internshipsCount = typeof p.internshipsCount === 'number' && !isNaN(p.internshipsCount) ? Math.max(p.internshipsCount, 0) : 0;
  const hasActiveBacklogs = Boolean(p.hasActiveBacklogs);
  const safeResumeAts = Math.min(Math.max(Math.round(resumeAtsScore || 0), 0), 100);

  // 1. CGPA Score (25% weight) — 0 to 100
  // 5.0 CGPA -> 20%, 6.5 -> 50%, 7.5 -> 70%, 8.5 -> 90%, 9.0+ -> 100%
  const cgpaScore100 =
    cgpa <= 0
      ? 0
      : Math.round(Math.min(Math.max(((cgpa - 4.0) / 5.2) * 100, 0), 100));

  // 2. DSA & Problem Solving Score (30% weight) — 0 to 100
  // Combines problems solved (target 300+ for full marks) with DSA contest rating
  const problemsNorm = Math.min(problemsSolved / 300, 1) * 100;
  const ratingNorm = Math.min(Math.max((dsaRating - 1200) / 700, 0), 1) * 100;
  const dsaScore100 = problemsSolved === 0 ? 0 : Math.round(problemsNorm * 0.7 + ratingNorm * 0.3);

  // 3. Role-Specific Technical Skills Score (25% weight) — 0 to 100
  const roleSkillsScore100 = computeRoleSkillReadiness(p);

  // 4. Projects & Resume ATS Score (20% weight) — 0 to 100
  // Projects contribute 60% of this pillar (3+ solid projects = 100%), Resume ATS contributes 40%
  const projectsSubScore = Math.min(projectsCount / 3, 1) * 100;
  const projectsResumeScore100 = Math.round(projectsSubScore * 0.6 + safeResumeAts * 0.4);

  // Exact Weighted Points (sum to 100 max)
  const cgpaWeighted = Number(((cgpaScore100 * 25) / 100).toFixed(1));
  const dsaWeighted = Number(((dsaScore100 * 30) / 100).toFixed(1));
  const skillsWeighted = Number(((roleSkillsScore100 * 25) / 100).toFixed(1));
  const projResumeWeighted = Number(((projectsResumeScore100 * 20) / 100).toFixed(1));

  // Internship bonus (up to +4 pts) & backlog penalty (-25%)
  const internshipBonus = Math.min(internshipsCount * 2, 4);
  let compositeScore = cgpaWeighted + dsaWeighted + skillsWeighted + projResumeWeighted + internshipBonus;
  if (hasActiveBacklogs) {
    compositeScore *= 0.72;
  }

  const overallProbability = Math.round(Math.min(Math.max(compositeScore, 0), 98));

  const getStatus = (score: number): 'strong' | 'moderate' | 'needs_work' => {
    if (score >= 75) return 'strong';
    if (score >= 50) return 'moderate';
    return 'needs_work';
  };

  const criteriaBreakdown: CriteriaScoreItem[] = [
    {
      id: 'cgpa',
      label: 'Academic CGPA',
      weightPercent: 25,
      scoreOutOf100: cgpaScore100,
      weightedPoints: cgpaWeighted,
      currentSummary: `${cgpa.toFixed(2)} / 10.0${hasActiveBacklogs ? ' (Active Backlog)' : ''}`,
      targetBenchmark: '≥ 8.0 for Tier-1, ≥ 7.0 for Tier-2',
      status: hasActiveBacklogs ? 'needs_work' : getStatus(cgpaScore100),
    },
    {
      id: 'dsa',
      label: 'DSA & Problem Solving',
      weightPercent: 30,
      scoreOutOf100: dsaScore100,
      weightedPoints: dsaWeighted,
      currentSummary: `${problemsSolved} problems solved`,
      targetBenchmark: '250+ problems for Tier-1, 120+ for Tier-2',
      status: getStatus(dsaScore100),
    },
    {
      id: 'skills',
      label: 'Role-Specific Skills',
      weightPercent: 25,
      scoreOutOf100: roleSkillsScore100,
      weightedPoints: skillsWeighted,
      currentSummary: `${roleSkillsScore100}% match for ${p.targetRole || 'Target Role'}`,
      targetBenchmark: '≥ 80% core stack coverage',
      status: getStatus(roleSkillsScore100),
    },
    {
      id: 'projects_resume',
      label: 'Projects & Resume ATS',
      weightPercent: 20,
      scoreOutOf100: projectsResumeScore100,
      weightedPoints: projResumeWeighted,
      currentSummary: `${projectsCount} projects • ${safeResumeAts}% ATS`,
      targetBenchmark: '3+ projects & 75%+ Resume ATS',
      status: getStatus(projectsResumeScore100),
    },
  ];

  // Tier-wise readiness calculations
  const tierFactor = collegeTier === 'Tier 1' ? 1.05 : collegeTier === 'Tier 2' ? 1.0 : 0.94;

  const tier1Product = Math.round(
    Math.min(
      Math.max(
        (dsaScore100 * 0.35 + roleSkillsScore100 * 0.25 + cgpaScore100 * 0.20 + projectsResumeScore100 * 0.20) *
          tierFactor *
          (hasActiveBacklogs ? 0.35 : 1),
        0
      ),
      hasActiveBacklogs ? 25 : 96
    )
  );

  const tier2Unicorn = Math.round(
    Math.min(
      Math.max(
        (roleSkillsScore100 * 0.30 + projectsResumeScore100 * 0.30 + dsaScore100 * 0.25 + cgpaScore100 * 0.15) *
          (hasActiveBacklogs ? 0.55 : 1.04),
        0
      ),
      hasActiveBacklogs ? 40 : 96
    )
  );

  const startupGrowth = Math.round(
    Math.min(
      Math.max(
        (projectsResumeScore100 * 0.38 + roleSkillsScore100 * 0.37 + dsaScore100 * 0.15 + cgpaScore100 * 0.10) * 1.06,
        0
      ),
      96
    )
  );

  const tier3Enterprise = Math.round(
    Math.min(
      Math.max(
        (cgpaScore100 * 0.45 + dsaScore100 * 0.20 + roleSkillsScore100 * 0.20 + projectsResumeScore100 * 0.15) *
          (hasActiveBacklogs ? 0.4 : 1.15),
        0
      ),
      hasActiveBacklogs ? 35 : 98
    )
  );

  // Explicit Company Tier Eligibility Criteria
  const tier1Reqs = [
    { label: 'CGPA Cutoff', target: '≥ 8.0 / 10', actual: `${cgpa.toFixed(2)}`, met: cgpa >= 8.0 && !hasActiveBacklogs },
    { label: 'DSA Problems', target: '250+ solved', actual: `${problemsSolved} solved`, met: problemsSolved >= 250 },
    { label: 'Role Skills', target: '≥ 80% match', actual: `${roleSkillsScore100}%`, met: roleSkillsScore100 >= 80 },
    { label: 'Projects & ATS', target: '3+ proj & 75+ ATS', actual: `${projectsCount} proj, ${safeResumeAts} ATS`, met: projectsCount >= 3 && safeResumeAts >= 75 },
  ];

  const tier2Reqs = [
    { label: 'CGPA Cutoff', target: '≥ 7.0 / 10', actual: `${cgpa.toFixed(2)}`, met: cgpa >= 7.0 && !hasActiveBacklogs },
    { label: 'DSA Problems', target: '120+ solved', actual: `${problemsSolved} solved`, met: problemsSolved >= 120 },
    { label: 'Role Skills', target: '≥ 65% match', actual: `${roleSkillsScore100}%`, met: roleSkillsScore100 >= 65 },
    { label: 'Projects & ATS', target: '2+ proj & 60+ ATS', actual: `${projectsCount} proj, ${safeResumeAts} ATS`, met: projectsCount >= 2 && safeResumeAts >= 60 },
  ];

  const serviceReqs = [
    { label: 'CGPA Cutoff', target: '≥ 6.5 / 10 (0 Backlogs)', actual: `${cgpa.toFixed(2)}${hasActiveBacklogs ? ' (Backlog)' : ''}`, met: cgpa >= 6.5 && !hasActiveBacklogs },
    { label: 'DSA Problems', target: '40+ solved', actual: `${problemsSolved} solved`, met: problemsSolved >= 40 },
    { label: 'Role Skills', target: '≥ 45% match', actual: `${roleSkillsScore100}%`, met: roleSkillsScore100 >= 45 },
    { label: 'Projects', target: '1+ project', actual: `${projectsCount} proj`, met: projectsCount >= 1 },
  ];

  const tierEligibility: TierEligibilityItem[] = [
    {
      tier: 'Tier-1 Product',
      examples: 'Google, Microsoft, Amazon, Atlassian, Adobe',
      ctcRange: '₹18 - 45 LPA',
      readinessScore: tier1Product,
      eligible: tier1Reqs.every(r => r.met),
      requirements: tier1Reqs,
    },
    {
      tier: 'Tier-2 Startups',
      examples: 'Razorpay, Swiggy, CRED, Postman, Zepto',
      ctcRange: '₹10 - 22 LPA',
      readinessScore: tier2Unicorn,
      eligible: tier2Reqs.every(r => r.met),
      requirements: tier2Reqs,
    },
    {
      tier: 'Service-Based',
      examples: 'TCS Digital, Infosys SP, Cognizant, Wipro, Accenture',
      ctcRange: '₹4.5 - 9 LPA',
      readinessScore: tier3Enterprise,
      eligible: serviceReqs.every(r => r.met),
      requirements: serviceReqs,
    },
  ];

  // Expected CTC Range
  let minCtc = 4.0;
  let maxCtc = 7.0;

  if (tier1Product >= 78 && !hasActiveBacklogs) {
    minCtc = 18.0;
    maxCtc = 42.0;
  } else if (tier1Product >= 62 || tier2Unicorn >= 72) {
    minCtc = 12.0;
    maxCtc = 24.0;
  } else if (tier2Unicorn >= 52 || startupGrowth >= 60) {
    minCtc = 8.0;
    maxCtc = 15.0;
  } else if (overallProbability >= 45) {
    minCtc = 5.0;
    maxCtc = 9.0;
  }

  const percentileInBatch = Math.min(Math.max(Math.round(overallProbability * 0.96), 5), 99);

  // Key Diagnostic Factors
  const keyFactors: PredictionFactor[] = [];

  if (cgpa >= 8.0 && !hasActiveBacklogs) {
    keyFactors.push({
      factor: `Strong Academic Standing (CGPA ${cgpa.toFixed(2)})`,
      impact: 'positive',
      weight: 25,
      description: 'Clears Tier-1, Tier-2, and Service-based academic cutoffs smoothly.',
    });
  } else if (cgpa < 7.0) {
    keyFactors.push({
      factor: `Academic Cutoff Risk (CGPA ${cgpa.toFixed(2)})`,
      impact: 'negative',
      weight: 25,
      description: 'Below the 7.0–7.5 CGPA cutoff enforced by many on-campus Tier-1 portals.',
      recommendation: 'Focus on off-campus coding challenges, hackathons, and strong deployed projects.',
    });
  } else {
    keyFactors.push({
      factor: `Eligible Academic Standing (CGPA ${cgpa.toFixed(2)})`,
      impact: 'neutral',
      weight: 25,
      description: 'Qualifies for Tier-2 startups and Service-based drives; 8.0+ unlocks all Tier-1 portals.',
    });
  }

  if (problemsSolved >= 250) {
    keyFactors.push({
      factor: `Strong DSA Mastery (${problemsSolved} Solved)`,
      impact: 'positive',
      weight: 30,
      description: 'Well-prepared to clear Online Assessments (OA) and timed live coding rounds.',
    });
  } else if (problemsSolved >= 100) {
    keyFactors.push({
      factor: `Developing DSA Profile (${problemsSolved} Solved)`,
      impact: 'neutral',
      weight: 30,
      description: 'Solid start for Tier-2 and Service rounds; target 250+ problems for Tier-1 OAs.',
      recommendation: `Solve ${Math.max(250 - problemsSolved, 30)} more Medium/Hard DSA problems in Graphs, Trees, and DP.`,
    });
  } else {
    keyFactors.push({
      factor: `DSA Practice Needed (${problemsSolved} Solved)`,
      impact: 'negative',
      weight: 30,
      description: 'DSA carries 30% evaluation weight and is the primary Online Assessment filter.',
      recommendation: 'Start solving 2–3 curated DSA problems daily using the Striver / NeetCode sheet.',
    });
  }

  if (roleSkillsScore100 >= 75) {
    keyFactors.push({
      factor: `High ${p.targetRole || 'Role'} Skill Alignment (${roleSkillsScore100}%)`,
      impact: 'positive',
      weight: 25,
      description: 'Your technical skill set closely matches hiring benchmarks for your selected target role.',
    });
  } else {
    keyFactors.push({
      factor: `Role Skill Gaps Detected (${roleSkillsScore100}% Match)`,
      impact: 'negative',
      weight: 25,
      description: `Missing core technologies expected in ${p.targetRole || 'your target role'} interviews.`,
      recommendation: 'Check Skill-Gap Analysis & Learning Roadmap to close your highest-priority gaps.',
    });
  }

  if (projectsCount >= 3 && safeResumeAts >= 75) {
    keyFactors.push({
      factor: `Strong Portfolio & Resume ATS (${projectsCount} Projects, ${safeResumeAts}% ATS)`,
      impact: 'positive',
      weight: 20,
      description: 'Strong proof-of-work paired with an ATS-friendly resume maximizes shortlisting odds.',
    });
  } else {
    keyFactors.push({
      factor: `Projects & Resume ATS (${projectsCount} Projects, ${safeResumeAts}% ATS)`,
      impact: safeResumeAts === 0 || projectsCount < 2 ? 'negative' : 'neutral',
      weight: 20,
      description:
        safeResumeAts === 0
          ? 'You have not analyzed your resume yet. Pasting your resume unlocks full ATS scoring.'
          : 'Building deployed projects and raising your ATS score above 75% boosts recruiter callbacks.',
      recommendation:
        safeResumeAts === 0
          ? 'Open the Resume ATS Analyzer and paste your resume to earn up to 8% extra readiness.'
          : 'Ship at least 2–3 deployed projects and quantify resume bullets with metrics.',
    });
  }

  if (hasActiveBacklogs) {
    keyFactors.push({
      factor: 'Active Academic Backlog',
      impact: 'negative',
      weight: 25,
      description: 'Most campus placement portals require 0 active backlogs during registration.',
      recommendation: 'Clear active backlogs first to unlock full campus drive eligibility.',
    });
  }

  // Actionable Simulation Advice
  const simulationAdvice: string[] = [];
  if (safeResumeAts === 0) {
    simulationAdvice.push('Paste your resume in the Resume ATS Analyzer to compute your ATS score (worth up to 8% of your total placement score).');
  } else if (safeResumeAts < 75) {
    simulationAdvice.push(`Raising your Resume ATS score from ${safeResumeAts}% to 80%+ adds an immediate boost to Projects & Resume weightage.`);
  }
  if (problemsSolved < 250) {
    simulationAdvice.push(`Solving ${250 - problemsSolved} more DSA problems unlocks full Tier-1 Online Assessment readiness (30% weight).`);
  }
  if (roleSkillsScore100 < 80) {
    simulationAdvice.push(`Closing your missing ${p.targetRole || 'role'} skills raises your Role-Specific Skills pillar from ${roleSkillsScore100}% toward 85%+.`);
  }
  if (projectsCount < 3) {
    simulationAdvice.push(`Building ${3 - projectsCount} more deployed capstone project(s) strengthens your Portfolio & ATS score (20% weight).`);
  }
  if (cgpa < 8.0) {
    simulationAdvice.push('Target startups and off-campus drives where strong projects and DSA scores outweigh strict 8.0+ CGPA filters.');
  }

  return {
    overallProbability,
    tierBreakdown: {
      tier1Product,
      tier2Unicorn,
      tier3Enterprise,
      startupGrowth,
    },
    criteriaBreakdown,
    tierEligibility,
    confidenceScore: safeResumeAts > 0 && (p.skills?.length || 0) > 0 ? 94.0 : 86.5,
    expectedCtcRange: {
      min: minCtc,
      max: maxCtc,
      currency: 'LPA',
    },
    percentileInBatch,
    keyFactors,
    simulationAdvice,
    calculatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };
}
