import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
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
  JobRole
} from '../types';
import { 
  INITIAL_STUDENT_PROFILE, 
  INITIAL_ROADMAP_PHASES, 
  INITIAL_RECOMMENDED_PROJECTS, 
  INITIAL_CODING_PROBLEMS, 
  INITIAL_INTERVIEW_APPLICATIONS, 
  MOCK_INTERVIEW_QUESTIONS,
  ROLE_INTELLIGENCE_CATALOG
} from '../data/initialData';
import { calculatePlacementPrediction } from '../services/mlPredictionEngine';
import { analyzeResumeText, SAMPLE_RESUME_TEXT } from '../services/resumeAnalyzer';

export interface NotificationItem {
  id: string;
  title: string;
  desc: string;
  time: string;
  read: boolean;
  type: 'urgent' | 'info' | 'success';
}

interface CareerContextType {
  currentScreen: ActiveScreen;
  setCurrentScreen: (screen: ActiveScreen) => void;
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

const STORAGE_KEY_PROFILE = 'careerai_student_profile_v5';
const STORAGE_KEY_ROADMAP = 'careerai_roadmap_v3';
const STORAGE_KEY_PROBLEMS = 'careerai_problems_v3';
const STORAGE_KEY_APPLICATIONS = 'careerai_applications_v3';

// Safe storage wrapper that guards against SSR, restricted iframes, or quota errors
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
  }
};

export const CareerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentScreen, setCurrentScreen] = useState<ActiveScreen>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [isMockModalOpen, setIsMockModalOpen] = useState(false);
  const [activeMockQuestion, setActiveMockQuestion] = useState<MockQuestion | null>(null);

  // Student Profile State
  const [studentProfile, setStudentProfile] = useState<StudentProfile>(() => {
    try {
      safeStorage.removeItem('careerai_student_profile_v2');
      safeStorage.removeItem('careerai_student_profile_v3');
      const saved = safeStorage.getItem(STORAGE_KEY_PROFILE) || safeStorage.getItem('careerai_student_profile_v4');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          return {
            ...INITIAL_STUDENT_PROFILE,
            ...parsed,
            name: 'Janhvi Rathore',
            degree: 'B.Tech',
            branch: 'Computer Science Engineering (CSE) – Core',
            department: 'Computer Science Engineering (CSE) – Core',
            academicYear: '2024–2028',
            graduationYear: 2028,
            cgpa: 8.5,
            targetRole: 'AI/ML Engineer',
            avatar: (parsed.avatar && typeof parsed.avatar === 'string' && !parsed.avatar.includes('unsplash.com')) ? parsed.avatar : '/screen.png',
            skills: (Array.isArray(parsed.skills) && parsed.skills.length > 0) ? parsed.skills : INITIAL_STUDENT_PROFILE.skills,
            targetCompanies: (Array.isArray(parsed.targetCompanies) && parsed.targetCompanies.length > 0) ? parsed.targetCompanies : INITIAL_STUDENT_PROFILE.targetCompanies
          };
        }
      }
    } catch (e) {
      console.error('Error reading profile from storage:', e);
    }
    return INITIAL_STUDENT_PROFILE;
  });

  // Roadmap State
  const [roadmapPhases, setRoadmapPhases] = useState<RoadmapPhase[]>(() => {
    try {
      const saved = safeStorage.getItem(STORAGE_KEY_ROADMAP);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error(e);
    }
    return INITIAL_ROADMAP_PHASES;
  });

  // Coding Problems State
  const [codingProblems, setCodingProblems] = useState<CodingProblem[]>(() => {
    try {
      const saved = safeStorage.getItem(STORAGE_KEY_PROBLEMS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error(e);
    }
    return INITIAL_CODING_PROBLEMS;
  });

  // Interview Applications State
  const [interviewApplications, setInterviewApplications] = useState<InterviewApplication[]>(() => {
    try {
      const saved = safeStorage.getItem(STORAGE_KEY_APPLICATIONS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error(e);
    }
    return INITIAL_INTERVIEW_APPLICATIONS;
  });

  // Recommended Projects
  const [recommendedProjects] = useState<RecommendedProject[]>(INITIAL_RECOMMENDED_PROJECTS);

  // Mock Questions
  const [mockQuestions] = useState<MockQuestion[]>(MOCK_INTERVIEW_QUESTIONS);

  // Resume State
  const [resumeText, setResumeText] = useState(SAMPLE_RESUME_TEXT);
  const [resumeReport, setResumeReport] = useState<ResumeReport>(() => 
    analyzeResumeText(SAMPLE_RESUME_TEXT, INITIAL_STUDENT_PROFILE.targetRole)
  );

  // Notifications State
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'notif_1',
      title: 'Razorpay ML Tech Round 2 Tomorrow',
      desc: 'Scheduled for 3:30 PM. Review ML System Design & Real-Time Inference Pipelines in your tracker.',
      time: '10m ago',
      read: false,
      type: 'urgent'
    },
    {
      id: 'notif_2',
      title: 'Placement Prediction Update',
      desc: 'Your AI/ML Engineer Tier-1 placement likelihood increased to 86% based on recent model & coding submissions.',
      time: '2h ago',
      read: false,
      type: 'success'
    },
    {
      id: 'notif_3',
      title: 'Google Online Challenge (GOC)',
      desc: 'Campus recruitment drive deadline approaching on Sept 24th.',
      time: '1d ago',
      read: true,
      type: 'info'
    }
  ]);

  // Persist Profile
  useEffect(() => {
    safeStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(studentProfile));
  }, [studentProfile]);

  // Persist Roadmap
  useEffect(() => {
    safeStorage.setItem(STORAGE_KEY_ROADMAP, JSON.stringify(roadmapPhases));
  }, [roadmapPhases]);

  // Persist Problems
  useEffect(() => {
    safeStorage.setItem(STORAGE_KEY_PROBLEMS, JSON.stringify(codingProblems));
  }, [codingProblems]);

  // Persist Applications
  useEffect(() => {
    safeStorage.setItem(STORAGE_KEY_APPLICATIONS, JSON.stringify(interviewApplications));
  }, [interviewApplications]);

  // Reactive ML Prediction Result
  const predictionResult = useMemo(() => {
    return calculatePlacementPrediction(studentProfile);
  }, [studentProfile]);

  const recalculatePrediction = () => {
    // Triggers recalculation
    setStudentProfile(prev => ({ ...prev }));
  };

  const updateStudentProfile = (partial: Partial<StudentProfile>) => {
    setStudentProfile(prev => ({
      ...prev,
      ...partial
    }));
  };

  const selectTargetRole = (role: JobRole) => {
    setStudentProfile(prev => ({
      ...prev,
      targetRole: role
    }));
    // Re-analyze current resume with new role keywords
    setResumeReport(analyzeResumeText(resumeText, role));
  };

  const analyzeResume = (text?: string) => {
    const targetText = text !== undefined ? text : resumeText;
    setResumeText(targetText);
    const report = analyzeResumeText(targetText, studentProfile.targetRole);
    setResumeReport(report);
  };

  const toggleRoadmapTask = (phaseNumber: number, taskId: string) => {
    setRoadmapPhases(prev => 
      prev.map(phase => {
        if (phase.phaseNumber !== phaseNumber) return phase;
        return {
          ...phase,
          tasks: phase.tasks.map(t => {
            if (t.id !== taskId) return t;
            return { ...t, completed: !t.completed };
          })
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
          timesRevised: status === 'Solved' ? p.timesRevised + 1 : p.timesRevised
        };
      })
    );
  };

  const addCodingProblem = (newProblem: Omit<CodingProblem, 'id'>) => {
    const id = `cp_${Date.now()}`;
    setCodingProblems(prev => [
      { ...newProblem, id },
      ...prev
    ]);
  };

  const updateApplicationStage = (id: string, stage: ApplicationStage) => {
    setInterviewApplications(prev => 
      prev.map(app => {
        if (app.id !== id) return app;
        return { ...app, stage };
      })
    );
  };

  const addInterviewApplication = (newApp: Omit<InterviewApplication, 'id'>) => {
    const id = `app_${Date.now()}`;
    setInterviewApplications(prev => [
      { ...newApp, id },
      ...prev
    ]);
  };

  const deleteInterviewApplication = (id: string) => {
    setInterviewApplications(prev => prev.filter(a => a.id !== id));
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const resetAllData = () => {
    safeStorage.removeItem(STORAGE_KEY_PROFILE);
    safeStorage.removeItem('careerai_student_profile_v4');
    safeStorage.removeItem('careerai_student_profile_v3');
    safeStorage.removeItem('careerai_student_profile_v2');
    safeStorage.removeItem(STORAGE_KEY_ROADMAP);
    safeStorage.removeItem(STORAGE_KEY_PROBLEMS);
    safeStorage.removeItem(STORAGE_KEY_APPLICATIONS);
    setStudentProfile(INITIAL_STUDENT_PROFILE);
    setRoadmapPhases(INITIAL_ROADMAP_PHASES);
    setCodingProblems(INITIAL_CODING_PROBLEMS);
    setInterviewApplications(INITIAL_INTERVIEW_APPLICATIONS);
    setResumeText(SAMPLE_RESUME_TEXT);
    setResumeReport(analyzeResumeText(SAMPLE_RESUME_TEXT, INITIAL_STUDENT_PROFILE.targetRole));
  };

  return (
    <CareerContext.Provider
      value={{
        currentScreen,
        setCurrentScreen,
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
