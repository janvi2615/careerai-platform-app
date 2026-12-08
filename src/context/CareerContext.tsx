import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import {
  StudentProfile,
  ActiveScreen,
  PredictionResult,
  ResumeReport,
  RoadmapPhase,
  RecommendedProject,
  CodingProblem,
  InterviewApplication,
  ApplicationStage,
  MockQuestion,
  JobRole,
  AuthUser,
} from '../types';
import {
  INITIAL_STUDENT_PROFILE,
  INITIAL_ROADMAP_PHASES,
  INITIAL_RECOMMENDED_PROJECTS,
  INITIAL_CODING_PROBLEMS,
  INITIAL_INTERVIEW_APPLICATIONS,
  MOCK_INTERVIEW_QUESTIONS,
} from '../data/initialData';
import { calculatePlacementPrediction } from '../services/mlPredictionEngine';
import { analyzeResumeText, SAMPLE_RESUME_TEXT } from '../services/resumeAnalyzer';
import { generateDynamicRoadmap, generateDynamicProjects } from '../services/careerIntelligence';
import {
  loginUser,
  signupUser,
  logoutUser,
  getStoredToken,
  getStoredUser,
  SignupPayload,
  setStoredToken,
  setStoredUser,
  forgotPassword,
  resetPassword,
  findRegisteredAccountByEmail,
} from '../services/authApi';

export interface NotificationItem {
  id: string;
  title: string;
  desc: string;
  time: string;
  read: boolean;
  type: 'urgent' | 'info' | 'success';
}

interface PersistedUserWorkspace {
  onboardingCompleted: boolean;
  profile: StudentProfile;
  resumeText: string;
  roadmapPhases: RoadmapPhase[];
  interviewApplications: InterviewApplication[];
  codingProblems: CodingProblem[];
  notifications: NotificationItem[];
}

interface CareerContextType {
  // Authentication & Multi-user isolation
  isAuthenticated: boolean;
  isDemoMode: boolean;
  needsOnboarding: boolean;
  completeOnboarding: (profileData: Partial<StudentProfile>) => void;
  authUser: AuthUser | null;
  authLoading: boolean;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  authModalTab: 'login' | 'signup' | 'forgot' | 'reset';
  openAuthModal: (tab?: 'login' | 'signup' | 'forgot' | 'reset') => void;
  closeAuthModal: () => void;
  resetToken: string | null;
  setResetToken: (token: string | null) => void;
  login: (email: string, password: string) => Promise<void>;
  signup: (payload: SignupPayload) => Promise<void>;
  forgotPasswordRequest: (email: string) => Promise<string | undefined>;
  resetPasswordAction: (password: string, confirmPassword?: string) => Promise<void>;
  logout: () => void;
  loginAsDemoStudent: () => void;

  // Platform Navigation & Data
  currentScreen: ActiveScreen;
  setCurrentScreen: (screen: ActiveScreen) => void;
  pendingOpenAddApplication: boolean;
  setPendingOpenAddApplication: (open: boolean) => void;
  openAddApplicationFlow: () => void;
  studentProfile: StudentProfile;
  updateStudentProfile: (partial: Partial<StudentProfile>) => void;
  predictionResult: PredictionResult;
  recalculatePrediction: () => void;
  resumeReport: ResumeReport;
  resumeText: string;
  setResumeText: (text: string) => void;
  analyzeResume: (text?: string) => void;
  roadmapPhases: RoadmapPhase[];
  toggleRoadmapTask: (phaseNumber: number, taskId: string) => void;
  recommendedProjects: RecommendedProject[];
  codingProblems: CodingProblem[];
  updateCodingProblemStatus: (id: string, status: CodingProblem['status'], notes?: string) => void;
  addCodingProblem: (problem: Omit<CodingProblem, 'id'>) => void;
  interviewApplications: InterviewApplication[];
  updateApplicationStage: (id: string, stage: ApplicationStage) => void;
  addInterviewApplication: (app: Omit<InterviewApplication, 'id'>) => void;
  deleteInterviewApplication: (id: string) => void;
  mockQuestions: MockQuestion[];
  activeMockQuestion: MockQuestion | null;
  setActiveMockQuestion: (q: MockQuestion | null) => void;
  isMockModalOpen: boolean;
  setIsMockModalOpen: (open: boolean) => void;
  notifications: NotificationItem[];
  markNotificationAsRead: (id: string) => void;
  clearAllNotifications: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectTargetRole: (role: JobRole) => void;
  resetAllData: () => void;
}

const CareerContext = createContext<CareerContextType | null>(null);

const safeStorage = {
  getItem: (key: string): string | null => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        return window.localStorage.getItem(key);
      }
    } catch {
      // ignore
    }
    return null;
  },
  setItem: (key: string, value: string): void => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(key, value);
      }
    } catch {
      // ignore
    }
  },
  removeItem: (key: string): void => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.removeItem(key);
      }
    } catch {
      // ignore
    }
  },
};

const DEMO_EMAIL = 'janvirathore2603@gmail.com';
const DEMO_TOKEN = 'demo_jwt_token_janhvi_rathore_verified_2026';

const DEMO_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif_1',
    title: 'Razorpay ML Tech Round 2 Tomorrow',
    desc: 'Scheduled for 3:30 PM. Review ML System Design & Real-Time Inference Pipelines in your tracker.',
    time: '10m ago',
    read: false,
    type: 'urgent',
  },
  {
    id: 'notif_2',
    title: 'Placement Prediction Update',
    desc: 'Your AI/ML Engineer Tier-1 placement likelihood increased based on recent coding & resume updates.',
    time: '2h ago',
    read: false,
    type: 'success',
  },
  {
    id: 'notif_3',
    title: 'Google Online Challenge (GOC)',
    desc: 'Campus recruitment drive deadline approaching on Sept 24th.',
    time: '1d ago',
    read: true,
    type: 'info',
  },
];

function getUserWorkspaceKey(email: string): string {
  return `careerai_user_data_${email.trim().toLowerCase()}`;
}

function isDemoSession(user: AuthUser | null, token?: string | null): boolean {
  if (!user) return false;
  return Boolean(user.isDemo || token === DEMO_TOKEN);
}

/**
 * Clean blank student skeleton for newly registered users — zero hardcoded/dummy skills,
 * zero dummy problems solved, zero dummy projects, zero dummy applications, blank resume.
 */
function createCleanBlankProfile(user: AuthUser, initialData?: Partial<StudentProfile>): StudentProfile {
  const name = (initialData?.name || user.name || user.email.split('@')[0]).trim();
  const targetRole = (initialData?.targetRole as JobRole) || 'Full Stack Developer';
  return {
    id: `usr_${user.id}`,
    name,
    email: user.email,
    avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}&backgroundColor=4f46e5`,
    rollNumber: '',
    degree: initialData?.degree || '',
    branch: initialData?.branch || '',
    department: initialData?.branch || '',
    academicYear: initialData?.academicYear || '',
    graduationYear: initialData?.graduationYear || new Date().getFullYear() + 1,
    cgpa: typeof initialData?.cgpa === 'number' ? initialData.cgpa : 0,
    collegeTier: initialData?.collegeTier || 'Tier 2',
    targetRole,
    dsaRating: 1200,
    problemsSolved: 0,
    internshipsCount: 0,
    projectsCount: 0,
    certificationsCount: 0,
    hasActiveBacklogs: false,
    githubUrl: '',
    linkedinUrl: '',
    portfolioUrl: '',
    bio: '',
    skills: [],
    targetCompanies: [],
  };
}

function createDemoWorkspace(): PersistedUserWorkspace {
  return {
    onboardingCompleted: true,
    profile: { ...INITIAL_STUDENT_PROFILE },
    resumeText: SAMPLE_RESUME_TEXT,
    roadmapPhases: INITIAL_ROADMAP_PHASES,
    interviewApplications: INITIAL_INTERVIEW_APPLICATIONS,
    codingProblems: INITIAL_CODING_PROBLEMS,
    notifications: DEMO_NOTIFICATIONS,
  };
}

function createBlankWorkspaceForUser(user: AuthUser, initialData?: Partial<StudentProfile>): PersistedUserWorkspace {
  const profile = createCleanBlankProfile(user, initialData);
  return {
    onboardingCompleted: false,
    profile,
    resumeText: '',
    roadmapPhases: generateDynamicRoadmap(profile),
    interviewApplications: [],
    codingProblems: [],
    notifications: [],
  };
}

function loadUserWorkspace(user: AuthUser | null, token?: string | null): PersistedUserWorkspace {
  if (!user) {
    return createDemoWorkspace();
  }
  if (isDemoSession(user, token)) {
    return createDemoWorkspace();
  }

  const key = getUserWorkspaceKey(user.email);
  const raw = safeStorage.getItem(key);
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as Partial<PersistedUserWorkspace>;
      if (parsed && parsed.profile) {
        return {
          onboardingCompleted: Boolean(parsed.onboardingCompleted),
          profile: parsed.profile,
          resumeText: typeof parsed.resumeText === 'string' ? parsed.resumeText : '',
          roadmapPhases: Array.isArray(parsed.roadmapPhases) && parsed.roadmapPhases.length > 0
            ? parsed.roadmapPhases
            : generateDynamicRoadmap(parsed.profile),
          interviewApplications: Array.isArray(parsed.interviewApplications) ? parsed.interviewApplications : [],
          codingProblems: Array.isArray(parsed.codingProblems) ? parsed.codingProblems : [],
          notifications: Array.isArray(parsed.notifications) ? parsed.notifications : [],
        };
      }
    } catch {
      // fall through to blank workspace
    }
  }

  const account = findRegisteredAccountByEmail(user.email);
  return createBlankWorkspaceForUser(
    user,
    account
      ? {
          name: account.name,
          targetRole: account.targetRole as JobRole,
          degree: account.degree,
          branch: account.branch,
          academicYear: account.academicYear,
        }
      : undefined
  );
}

function saveUserWorkspace(email: string, workspace: PersistedUserWorkspace): void {
  if (!email) return;
  safeStorage.setItem(getUserWorkspaceKey(email), JSON.stringify(workspace));
}

export const CareerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initialToken = getStoredToken();
  const initialUser = getStoredUser();
  const initialWorkspace = useMemo(
    () => loadUserWorkspace(initialUser, initialToken),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  // Auth States
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => Boolean(initialToken && initialUser));
  const [authUser, setAuthUser] = useState<AuthUser | null>(() => initialUser);
  const [isDemoMode, setIsDemoMode] = useState<boolean>(() => isDemoSession(initialUser, initialToken));
  const [onboardingCompleted, setOnboardingCompleted] = useState<boolean>(() => initialWorkspace.onboardingCompleted);
  const [authLoading] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authModalTab, setAuthModalTab] = useState<'login' | 'signup' | 'forgot' | 'reset'>('login');
  const [resetToken, setResetToken] = useState<string | null>(null);

  // Navigation & UI state
  const [currentScreen, setCurrentScreen] = useState<ActiveScreen>('dashboard');
  const [pendingOpenAddApplication, setPendingOpenAddApplication] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMockModalOpen, setIsMockModalOpen] = useState(false);
  const [activeMockQuestion, setActiveMockQuestion] = useState<MockQuestion | null>(null);

  // Per-User Isolated Workspace State
  const [studentProfile, setStudentProfile] = useState<StudentProfile>(() => initialWorkspace.profile);
  const [roadmapPhases, setRoadmapPhases] = useState<RoadmapPhase[]>(() => initialWorkspace.roadmapPhases);
  const [codingProblems, setCodingProblems] = useState<CodingProblem[]>(() => initialWorkspace.codingProblems);
  const [interviewApplications, setInterviewApplications] = useState<InterviewApplication[]>(() => initialWorkspace.interviewApplications);
  const [resumeText, setResumeTextState] = useState<string>(() => initialWorkspace.resumeText);
  const [notifications, setNotifications] = useState<NotificationItem[]>(() => initialWorkspace.notifications);
  const [mockQuestions] = useState<MockQuestion[]>(MOCK_INTERVIEW_QUESTIONS);

  // Check optional password reset query param on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const resetTokenParam = params.get('reset_token');
      if (resetTokenParam) {
        setResetToken(resetTokenParam);
        setAuthModalTab('reset');
        setIsAuthModalOpen(true);
      }
    }
  }, []);

  // Persist complete per-user workspace keyed by email (never pollute demo account storage)
  useEffect(() => {
    if (isAuthenticated && authUser && !isDemoMode) {
      saveUserWorkspace(authUser.email, {
        onboardingCompleted,
        profile: studentProfile,
        resumeText,
        roadmapPhases,
        interviewApplications,
        codingProblems,
        notifications,
      });
    }
  }, [
    isAuthenticated,
    authUser,
    isDemoMode,
    onboardingCompleted,
    studentProfile,
    resumeText,
    roadmapPhases,
    interviewApplications,
    codingProblems,
    notifications,
  ]);

  // Reactive Resume ATS Report (strictly derived from user's own resumeText + targetRole)
  const resumeReport = useMemo<ResumeReport>(() => {
    return analyzeResumeText(resumeText, studentProfile.targetRole);
  }, [resumeText, studentProfile.targetRole]);

  // Reactive ML Placement Prediction (incorporates real CGPA, DSA, Role Skills, Projects & Resume ATS)
  const predictionResult = useMemo<PredictionResult>(() => {
    return calculatePlacementPrediction(studentProfile, resumeReport.score);
  }, [studentProfile, resumeReport.score]);

  // Reactive Project Recommendations (Demo gets Janhvi's AI/ML projects; real users get dynamic role-tailored projects)
  const recommendedProjects = useMemo<RecommendedProject[]>(() => {
    if (isDemoMode) return INITIAL_RECOMMENDED_PROJECTS;
    return generateDynamicProjects(studentProfile);
  }, [isDemoMode, studentProfile]);

  const applyWorkspace = useCallback((ws: PersistedUserWorkspace) => {
    setOnboardingCompleted(ws.onboardingCompleted);
    setStudentProfile(ws.profile);
    setResumeTextState(ws.resumeText);
    setRoadmapPhases(ws.roadmapPhases);
    setInterviewApplications(ws.interviewApplications);
    setCodingProblems(ws.codingProblems);
    setNotifications(ws.notifications);
  }, []);

  // Auth Operations
  const openAuthModal = useCallback((tab: 'login' | 'signup' | 'forgot' | 'reset' = 'login') => {
    setAuthModalTab(tab);
    setIsAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setIsAuthModalOpen(false);
  }, []);

  const login = async (email: string, password: string) => {
    const data = await loginUser({ email, password });

    const user: AuthUser = {
      id: data.user.id,
      email: data.user.email,
      name: data.profile?.full_name || data.user.email.split('@')[0],
      role: data.role || data.user.role || 'student',
      isVerified: true,
      isActive: true,
      isDemo: false,
      createdAt: data.user.created_at,
    };

    const ws = loadUserWorkspace(user, data.access_token);
    saveUserWorkspace(user.email, ws);

    setIsDemoMode(false);
    setAuthUser(user);
    applyWorkspace(ws);
    setIsAuthenticated(true);
    setIsAuthModalOpen(false);
    setCurrentScreen(user.role === 'admin' ? 'admin' : 'dashboard');
  };

  const signup = async (payload: SignupPayload) => {
    const data = await signupUser(payload);

    const user: AuthUser = {
      id: data.user.id,
      email: data.user.email,
      name: data.profile?.full_name || payload.full_name?.trim() || data.user.email.split('@')[0],
      role: data.role || data.user.role || 'student',
      isVerified: true,
      isActive: true,
      isDemo: false,
      createdAt: data.user.created_at,
    };

    // Always start newly registered users with a 100% clean slate + mandatory onboarding wizard
    const blankWs = createBlankWorkspaceForUser(user, {
      name: user.name,
      targetRole: ((data.profile?.targetRole || payload.target_role || 'Full Stack Developer') as JobRole),
    });
    saveUserWorkspace(user.email, blankWs);

    setIsDemoMode(false);
    setAuthUser(user);
    applyWorkspace(blankWs);
    setIsAuthenticated(true);
    setIsAuthModalOpen(false);
    setCurrentScreen('dashboard');
  };

  const completeOnboarding = (profileData: Partial<StudentProfile>) => {
    const updatedProfile: StudentProfile = {
      ...studentProfile,
      ...profileData,
      department: profileData.branch || studentProfile.branch || studentProfile.department,
      dsaRating:
        typeof profileData.dsaRating === 'number' && profileData.dsaRating > 0
          ? profileData.dsaRating
          : Math.round(1200 + Math.min(profileData.problemsSolved ?? studentProfile.problemsSolved ?? 0, 450) * 1.6),
    };

    const freshRoadmap = generateDynamicRoadmap(updatedProfile);
    const welcomeNotif: NotificationItem = {
      id: `notif_welcome_${Date.now()}`,
      title: `Profile Ready for ${updatedProfile.targetRole}`,
      desc: 'Your placement criteria breakdown, skill-gap matrix, and personalized roadmap have been computed from your profile.',
      time: 'Just now',
      read: false,
      type: 'success',
    };

    setStudentProfile(updatedProfile);
    setRoadmapPhases(freshRoadmap);
    setNotifications([welcomeNotif]);
    setOnboardingCompleted(true);
    setCurrentScreen('dashboard');

    if (authUser && !isDemoMode) {
      saveUserWorkspace(authUser.email, {
        onboardingCompleted: true,
        profile: updatedProfile,
        resumeText,
        roadmapPhases: freshRoadmap,
        interviewApplications,
        codingProblems,
        notifications: [welcomeNotif],
      });
    }
  };

  const forgotPasswordRequest = async (email: string) => {
    const res = await forgotPassword(email);
    if (res.reset_token) {
      setResetToken(res.reset_token);
      setAuthModalTab('reset');
    }
    return res.reset_token;
  };

  const resetPasswordAction = async (password: string, confirmPassword?: string) => {
    if (!resetToken) throw new Error('No account selected for password reset.');
    await resetPassword({ token: resetToken, password, confirm_password: confirmPassword });
    setResetToken(null);
    setAuthModalTab('login');
  };

  const logout = () => {
    logoutUser();
    setIsAuthenticated(false);
    setIsDemoMode(false);
    setAuthUser(null);
    setCurrentScreen('dashboard');
  };

  const loginAsDemoStudent = () => {
    const demoUser: AuthUser = {
      id: 1,
      email: DEMO_EMAIL,
      name: 'Janhvi Rathore',
      role: 'student',
      isVerified: true,
      isActive: true,
      isDemo: true,
      createdAt: '2024-09-01T00:00:00Z',
    };
    setStoredUser(demoUser);
    setStoredToken(DEMO_TOKEN);
    setAuthUser(demoUser);
    setIsDemoMode(true);
    applyWorkspace(createDemoWorkspace());
    setIsAuthenticated(true);
    setCurrentScreen('dashboard');
    setIsAuthModalOpen(false);
  };

  const openAddApplicationFlow = useCallback(() => {
    setPendingOpenAddApplication(true);
    setCurrentScreen('tracker');
  }, []);

  const recalculatePrediction = () => {
    setStudentProfile(prev => ({ ...prev }));
  };

  const updateStudentProfile = (partial: Partial<StudentProfile>) => {
    setStudentProfile(prev => {
      const next: StudentProfile = {
        ...prev,
        ...partial,
      };
      if (partial.problemsSolved !== undefined && partial.dsaRating === undefined) {
        next.dsaRating = Math.round(1200 + Math.min(Math.max(partial.problemsSolved, 0), 450) * 1.6);
      }
      // If non-demo user changes role or skills, refresh roadmap while preserving any checked titles
      if (!isDemoMode && (partial.targetRole !== undefined || partial.skills !== undefined)) {
        setRoadmapPhases(currentPhases => {
          const completedTitles = new Set(
            currentPhases.flatMap(ph => ph.tasks.filter(t => t.completed).map(t => t.title))
          );
          const regenerated = generateDynamicRoadmap(next);
          return regenerated.map(ph => ({
            ...ph,
            tasks: ph.tasks.map(t => ({
              ...t,
              completed: completedTitles.has(t.title),
            })),
          }));
        });
      }
      return next;
    });
  };

  const selectTargetRole = (role: JobRole) => {
    updateStudentProfile({ targetRole: role });
  };

  const setResumeText = (text: string) => {
    setResumeTextState(text);
  };

  const analyzeResume = (text?: string) => {
    if (text !== undefined) {
      setResumeTextState(text);
    }
  };

  const toggleRoadmapTask = (phaseNumber: number, taskId: string) => {
    setRoadmapPhases(prev =>
      prev.map(phase => {
        if (phase.phaseNumber !== phaseNumber) return phase;
        return {
          ...phase,
          tasks: phase.tasks.map(t => (t.id === taskId ? { ...t, completed: !t.completed } : t)),
        };
      })
    );
  };

  const updateCodingProblemStatus = (id: string, status: CodingProblem['status'], notes?: string) => {
    setCodingProblems(prev =>
      prev.map(p => {
        if (p.id !== id) return p;
        return {
          ...p,
          status,
          notes: notes !== undefined ? notes : p.notes,
          timesRevised: status === 'Solved' ? p.timesRevised + 1 : p.timesRevised,
        };
      })
    );
  };

  const addCodingProblem = (newProblem: Omit<CodingProblem, 'id'>) => {
    const id = `cp_${Date.now()}`;
    setCodingProblems(prev => [{ ...newProblem, id }, ...prev]);
    if (newProblem.status === 'Solved') {
      setStudentProfile(prev => ({
        ...prev,
        problemsSolved: (prev.problemsSolved || 0) + 1,
      }));
    }
  };

  const updateApplicationStage = (id: string, stage: ApplicationStage) => {
    setInterviewApplications(prev =>
      prev.map(app => (app.id === id ? { ...app, stage } : app))
    );
  };

  const addInterviewApplication = (newApp: Omit<InterviewApplication, 'id'>) => {
    const id = `app_${Date.now()}`;
    setInterviewApplications(prev => [{ ...newApp, id }, ...prev]);
  };

  const deleteInterviewApplication = (id: string) => {
    setInterviewApplications(prev => prev.filter(a => a.id !== id));
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => (n.id === id ? { ...n, read: true } : n)));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const resetAllData = () => {
    if (isDemoMode) {
      applyWorkspace(createDemoWorkspace());
      return;
    }
    if (authUser) {
      const blankWs = createBlankWorkspaceForUser(authUser, {
        name: studentProfile.name,
        targetRole: studentProfile.targetRole,
      });
      saveUserWorkspace(authUser.email, blankWs);
      applyWorkspace(blankWs);
    }
  };

  const needsOnboarding = Boolean(isAuthenticated && !isDemoMode && authUser?.role !== 'admin' && !onboardingCompleted);

  return (
    <CareerContext.Provider
      value={{
        isAuthenticated,
        isDemoMode,
        needsOnboarding,
        completeOnboarding,
        authUser,
        authLoading,
        isAuthModalOpen,
        setIsAuthModalOpen,
        authModalTab,
        openAuthModal,
        closeAuthModal,
        resetToken,
        setResetToken,
        login,
        signup,
        forgotPasswordRequest,
        resetPasswordAction,
        logout,
        loginAsDemoStudent,
        currentScreen,
        setCurrentScreen,
        pendingOpenAddApplication,
        setPendingOpenAddApplication,
        openAddApplicationFlow,
        studentProfile,
        updateStudentProfile,
        predictionResult,
        recalculatePrediction,
        resumeReport,
        resumeText,
        setResumeText,
        analyzeResume,
        roadmapPhases,
        toggleRoadmapTask,
        recommendedProjects,
        codingProblems,
        updateCodingProblemStatus,
        addCodingProblem,
        interviewApplications,
        updateApplicationStage,
        addInterviewApplication,
        deleteInterviewApplication,
        mockQuestions,
        activeMockQuestion,
        setActiveMockQuestion,
        isMockModalOpen,
        setIsMockModalOpen,
        notifications,
        markNotificationAsRead,
        clearAllNotifications,
        searchQuery,
        setSearchQuery,
        selectTargetRole,
        resetAllData,
      }}
    >
      {children}
    </CareerContext.Provider>
  );
};

export const useCareer = () => {
  const context = useContext(CareerContext);
  if (!context) {
    throw new Error('useCareer must be used within a CareerProvider');
  }
  return context;
};
