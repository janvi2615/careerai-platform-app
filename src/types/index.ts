export type CollegeTier = 'Tier 1' | 'Tier 2' | 'Tier 3';

export type JobRole = 
  | 'AI/ML Engineer'
  | 'Full Stack Developer'
  | 'Full Stack Software Engineer'
  | 'Software Development Engineer (SDE)'
  | 'Data Analyst'
  | 'Machine Learning / AI Engineer'
  | 'Cloud & DevOps Engineer'
  | 'Data Engineer'
  | 'Systems / Embedded Engineer'
  | 'Cybersecurity Analyst';

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  rollNumber: string;
  degree: string;
  branch: string;
  department: string;
  academicYear: string;
  graduationYear: number;
  cgpa: number;
  collegeTier: CollegeTier;
  targetRole: JobRole;
  dsaRating: number; // e.g., 1650 on LeetCode/CodeChef
  problemsSolved: number;
  internshipsCount: number;
  projectsCount: number;
  certificationsCount: number;
  hasActiveBacklogs: boolean;
  githubUrl: string;
  linkedinUrl: string;
  portfolioUrl: string;
  bio: string;
  skills: {
    name: string;
    level: number; // 1-100
    category: 'language' | 'framework' | 'core_cs' | 'cloud_tool' | 'soft_skill';
    verified: boolean;
  }[];
  targetCompanies: string[];
}

export interface PredictionFactor {
  factor: string;
  impact: 'positive' | 'negative' | 'neutral';
  weight: number; // percentage or relative point contribution
  description: string;
  recommendation?: string;
}

export interface CriteriaScoreItem {
  id: 'cgpa' | 'dsa' | 'skills' | 'projects_resume';
  label: string;
  weightPercent: number;
  scoreOutOf100: number;
  weightedPoints: number;
  currentSummary: string;
  targetBenchmark: string;
  status: 'strong' | 'moderate' | 'needs_work';
}

export interface TierEligibilityItem {
  tier: 'Tier-1 Product' | 'Tier-2 Startups' | 'Service-Based';
  examples: string;
  ctcRange: string;
  readinessScore: number;
  eligible: boolean;
  requirements: {
    label: string;
    target: string;
    actual: string;
    met: boolean;
  }[];
}

export interface PredictionResult {
  overallProbability: number; // 0 - 100%
  tierBreakdown: {
    tier1Product: number; // e.g., Google, Microsoft, Atlassian (CTC 18-45 LPA)
    tier2Unicorn: number; // e.g., Swiggy, Razorpay, CRED (CTC 12-20 LPA)
    tier3Enterprise: number; // e.g., TCS Digital, Infosys SP, Cognizant (CTC 6-10 LPA)
    startupGrowth: number; // e.g., Fast paced funded startups (CTC 10-18 LPA)
  };
  criteriaBreakdown: CriteriaScoreItem[];
  tierEligibility: TierEligibilityItem[];
  confidenceScore: number;
  expectedCtcRange: {
    min: number;
    max: number;
    currency: string;
  };
  percentileInBatch: number;
  keyFactors: PredictionFactor[];
  simulationAdvice: string[];
  calculatedAt: string;
}

export interface SkillGapItem {
  skill: string;
  category: 'core' | 'framework' | 'fundamentals' | 'tools';
  requiredLevel: number; // 1 - 100
  currentLevel: number; // 1 - 100
  gap: number; // required - current
  priority: 'High' | 'Medium' | 'Low';
  estimatedHours: number;
  recommendedResource: {
    title: string;
    type: 'Course' | 'Documentation' | 'Practice' | 'Video';
    url: string;
  };
}

export interface ResumeAuditItem {
  type: 'success' | 'warning' | 'error' | 'tip';
  category: 'Impact' | 'Keywords' | 'Structure' | 'Clarity';
  title: string;
  description: string;
  originalText?: string;
  suggestedRewrite?: string;
}

export interface ResumeReport {
  score: number; // 0-100
  atsReadability: number;
  impactVerbScore: number;
  quantificationScore: number;
  keywordMatchScore: number;
  summary: string;
  matchedKeywords: string[];
  missingKeywords: string[];
  bulletFeedback: ResumeAuditItem[];
  analyzedFileName?: string;
  lastUpdated: string;
}

export interface RoadmapTask {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  estimatedHours: number;
  resourceTitle: string;
  resourceUrl: string;
  type: 'concept' | 'coding' | 'project' | 'mock';
}

export interface RoadmapPhase {
  phaseNumber: number;
  phaseTitle: string;
  durationWeeks: string;
  goal: string;
  tasks: RoadmapTask[];
}

export interface RecommendedProject {
  id: string;
  title: string;
  badge: 'High Recruiter Impact' | 'System Architecture' | 'Full-Stack Star' | 'AI Showcase' | 'Generative AI Star' | 'MLOps & Systems' | 'Computer Vision' | 'NLP & Transformers';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedWeeks: number;
  overview: string;
  technologies: string[];
  keyArchitecturePoints: string[];
  resumeBulletExample: string;
  recruiterTakeaway: string;
  githubTemplatePrompt: string;
}

export interface CodingProblem {
  id: string;
  title: string;
  platform: 'LeetCode' | 'CodeChef' | 'HackerRank' | 'GeeksForGeeks';
  topic: 'Arrays & Hashing' | 'Two Pointers & Sliding Window' | 'Trees & Graphs' | 'Dynamic Programming' | 'Stack & Queue' | 'Binary Search' | 'System Design';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  status: 'Solved' | 'In Progress' | 'To Review';
  timesRevised: number;
  notes: string;
  problemUrl: string;
  frequencyInCampusRounds: 'Very High' | 'High' | 'Medium';
}

export type ApplicationStage = 
  | 'Applied'
  | 'Online Assessment'
  | 'Tech Round 1'
  | 'Tech Round 2'
  | 'HR Round'
  | 'Offer'
  | 'Rejected';

export interface InterviewApplication {
  id: string;
  company: string;
  logo: string;
  role: string;
  packageLPA: number;
  stage: ApplicationStage;
  appliedDate: string;
  nextRoundDate?: string;
  nextRoundType?: string;
  location: string;
  notes: string;
  roundsCompleted: number;
  totalRounds: number;
}

export interface MockQuestion {
  id: string;
  category: 'DSA' | 'System Design' | 'Behavioral / HR' | 'Core CS (OS/DBMS/CN)';
  question: string;
  expectedKeyPoints: string[];
  sampleStrongAnswer: string;
}

export interface CampusPlacementStat {
  branch: string;
  placedPercentage: number;
  averagePackageLPA: number;
  highestPackageLPA: number;
  totalOffers: number;
}

export type ActiveScreen = 
  | 'dashboard'
  | 'prediction'
  | 'career_recommendations'
  | 'skill_gap'
  | 'resume_analyzer'
  | 'roadmap'
  | 'projects'
  | 'tracker'
  | 'analytics'
  | 'profile'
  | 'settings'
  | 'admin';

export interface AuthUser {
  id: number;
  email: string;
  name?: string;
  role: 'student' | 'admin';
  isVerified: boolean;
  isActive: boolean;
  isDemo?: boolean;
  createdAt?: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: AuthUser | null;
  token: string | null;
  isLoading: boolean;
}

export interface AdminUserItem {
  id: number;
  email: string;
  role: 'student' | 'admin';
  is_verified: boolean;
  is_active: boolean;
  suspended_reason?: string | null;
  full_name?: string | null;
  degree?: string | null;
  target_role?: string | null;
  cgpa?: number | null;
  created_at?: string;
  verified_at?: string | null;
}

export interface PlatformStats {
  total_users: number;
  verified_users: number;
  unverified_users: number;
  active_users: number;
  suspended_users: number;
  admin_users: number;
  verification_rate_percent: number;
}

export interface AuditLogRecord {
  id: number;
  user_id?: number | null;
  target_user_id?: number | null;
  action: string;
  details?: string | null;
  ip_address?: string | null;
  created_at: string;
}

