import { 
  StudentProfile, 
  JobRole, 
  RecommendedProject, 
  CodingProblem, 
  InterviewApplication, 
  MockQuestion, 
  CampusPlacementStat,
  RoadmapPhase
} from '../types';

export const INITIAL_STUDENT_PROFILE: StudentProfile = {
  id: 'usr_janhvi_2025',
  name: 'Janhvi Rathore',
  email: 'janvirathore2603@gmail.com',
  avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
  rollNumber: '',
  degree: 'B.Tech',
  branch: 'Computer Science Engineering (CSE) – Core',
  department: 'Computer Science Engineering (CSE) – Core',
  academicYear: '2024–2025',
  graduationYear: 2025,
  cgpa: 8.5,
  collegeTier: 'Tier 1',
  targetRole: 'Full Stack Software Engineer',
  dsaRating: 1720,
  problemsSolved: 315,
  internshipsCount: 1,
  projectsCount: 3,
  certificationsCount: 2,
  hasActiveBacklogs: false,
  githubUrl: '',
  linkedinUrl: '',
  portfolioUrl: '',
  bio: 'B.Tech Computer Science Engineering (CSE) student passionate about modern software development, data structures, and building scalable tech solutions.',
  skills: [
    { name: 'Data Structures & Algorithms', level: 86, category: 'core_cs', verified: true },
    { name: 'JavaScript & TypeScript', level: 90, category: 'language', verified: true },
    { name: 'React & Next.js', level: 88, category: 'framework', verified: true },
    { name: 'Node.js & Express', level: 82, category: 'framework', verified: true },
    { name: 'PostgreSQL & SQL', level: 78, category: 'core_cs', verified: true },
    { name: 'System Design (LLD/HLD)', level: 64, category: 'core_cs', verified: false },
    { name: 'Docker & Containerization', level: 72, category: 'cloud_tool', verified: true },
    { name: 'Redis Caching', level: 68, category: 'core_cs', verified: false },
    { name: 'Operating Systems & Concurrency', level: 75, category: 'core_cs', verified: true },
    { name: 'DBMS & Query Optimization', level: 80, category: 'core_cs', verified: true },
    { name: 'Kubernetes & Cloud Infra', level: 45, category: 'cloud_tool', verified: false },
    { name: 'Technical Communication', level: 85, category: 'soft_skill', verified: true },
  ],
  targetCompanies: ['Google', 'Microsoft', 'Amazon', 'Razorpay', 'CRED', 'Atlassian', 'Swiggy', 'Zomato']
};

export interface RoleIntelligenceInfo {
  role: JobRole;
  category: string;
  matchScore: number;
  averageCtcLPA: { min: number; max: number };
  growthIndex: string;
  demandTrend: 'High Growth' | 'Surging' | 'Steady';
  openingsIndex: number;
  topCompanies: string[];
  primaryStack: string[];
  summary: string;
}

export const ROLE_INTELLIGENCE_CATALOG: RoleIntelligenceInfo[] = [
  {
    role: 'Full Stack Software Engineer',
    category: 'Software Engineering',
    matchScore: 92,
    averageCtcLPA: { min: 14, max: 32 },
    growthIndex: '+28% YoY',
    demandTrend: 'Surging',
    openingsIndex: 96,
    topCompanies: ['Razorpay', 'CRED', 'Google', 'Atlassian', 'Microsoft', 'Swiggy'],
    primaryStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'],
    summary: 'High demand across startups and tech giants. Requires mastery of end-to-end web architectures, responsive client rendering, and asynchronous backend microservices.'
  },
  {
    role: 'Machine Learning / AI Engineer',
    category: 'Artificial Intelligence',
    matchScore: 78,
    averageCtcLPA: { min: 18, max: 42 },
    growthIndex: '+44% YoY',
    demandTrend: 'Surging',
    openingsIndex: 91,
    topCompanies: ['Google DeepMind', 'Amazon AWS', 'Microsoft AI', 'NVIDIA', 'Flipkart'],
    primaryStack: ['Python', 'PyTorch', 'FastAPI', 'RAG / Vector DBs', 'Transformers', 'Docker'],
    summary: 'Rapidly accelerating recruitment sector for generative AI, agentic workflows, embeddings, and fine-tuning models on production data pipelines.'
  },
  {
    role: 'Cloud & DevOps Engineer',
    category: 'Infrastructure & Cloud',
    matchScore: 71,
    averageCtcLPA: { min: 15, max: 34 },
    growthIndex: '+31% YoY',
    demandTrend: 'High Growth',
    openingsIndex: 88,
    topCompanies: ['Cisco', 'Salesforce', 'Red Hat', 'AWS', 'Oracle Cloud', 'Arcesium'],
    primaryStack: ['Kubernetes', 'Terraform', 'Docker', 'AWS/GCP', 'CI/CD Pipelines', 'Linux'],
    summary: 'Crucial for modern high-availability platforms. Focuses on container orchestration, automated continuous deployment pipelines, and zero-downtime cluster management.'
  },
  {
    role: 'Data Engineer',
    category: 'Big Data & Analytics',
    matchScore: 74,
    averageCtcLPA: { min: 13, max: 28 },
    growthIndex: '+22% YoY',
    demandTrend: 'Steady',
    openingsIndex: 84,
    topCompanies: ['Walmart Global Tech', 'Target Tech', 'Morgan Stanley', 'JPMorgan Chase'],
    primaryStack: ['Python', 'SQL', 'Apache Spark', 'Kafka', 'Airflow', 'Snowflake'],
    summary: 'Builds robust distributed data pipelines and analytical storage engines serving real-time machine learning workflows and business reporting.'
  },
  {
    role: 'Systems / Embedded Engineer',
    category: 'Systems & Core',
    matchScore: 65,
    averageCtcLPA: { min: 14, max: 35 },
    growthIndex: '+18% YoY',
    demandTrend: 'Steady',
    openingsIndex: 76,
    topCompanies: ['Qualcomm', 'Intel', 'Texas Instruments', 'Apple', 'AMD', 'NVIDIA'],
    primaryStack: ['C/C++', 'Linux Kernel', 'RTOS', 'Multithreading', 'Sockets', 'Memory Systems'],
    summary: 'Hardware-adjacent and high-performance computing, developing firmware, drivers, operating system kernels, and latency-critical low-level applications.'
  },
  {
    role: 'Cybersecurity Analyst',
    category: 'Security & Compliance',
    matchScore: 61,
    averageCtcLPA: { min: 12, max: 26 },
    growthIndex: '+26% YoY',
    demandTrend: 'High Growth',
    openingsIndex: 79,
    topCompanies: ['Palo Alto Networks', 'CrowdStrike', 'EY', 'Deloitte Tech', 'PwC'],
    primaryStack: ['Network Security', 'Penetration Testing', 'SIEM', 'OWASP Top 10', 'Wireshark'],
    summary: 'Defends digital assets against malicious actors through proactive penetration testing, incident detection, cryptographic verification, and compliance auditing.'
  }
];

export const INITIAL_RECOMMENDED_PROJECTS: RecommendedProject[] = [
  {
    id: 'proj_1',
    title: 'Distributed In-Memory Cache & Consensus Engine',
    badge: 'System Architecture',
    difficulty: 'Advanced',
    estimatedWeeks: 3,
    overview: 'Build a distributed in-memory cache system inspired by Redis and Raft consensus. Supports multi-node cluster replication, heartbeat failover, LRU eviction, and RESP protocol emulation.',
    technologies: ['Go or C++', 'TCP Sockets', 'Raft Protocol', 'Concurrency', 'Docker'],
    keyArchitecturePoints: [
      'Custom implementation of Raft leader election and log replication',
      'Thread-safe concurrent hash map with lock stripping for high write throughput',
      'Configurable LRU/LFU memory eviction policy with bounded heap memory footprint'
    ],
    resumeBulletExample: 'Architected distributed in-memory cache in Go handling 22,000 req/sec with Raft consensus, maintaining 99.99% data consistency during simulated node failovers.',
    recruiterTakeaway: 'Proves to Tier-1 hiring committees that candidate understands low-level concurrency, race conditions, distributed fault-tolerance, and network protocols.',
    githubTemplatePrompt: 'Distributed key-value store with Raft consensus, CLI client, and Docker Compose 3-node cluster'
  },
  {
    id: 'proj_2',
    title: 'Enterprise Event-Driven Microservices E-Commerce Platform',
    badge: 'Full-Stack Star',
    difficulty: 'Intermediate',
    estimatedWeeks: 4,
    overview: 'Production-ready e-commerce platform decoupling auth, orders, inventory, and payment microservices via Apache Kafka event streaming, with Redis caching and Stripe webhooks.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Kafka', 'PostgreSQL', 'Redis', 'Docker'],
    keyArchitecturePoints: [
      'Event-driven communication preventing cascade failures during flash sales',
      'Optimistic locking on inventory database to eliminate double-booking race conditions',
      'Idempotent payment webhook consumer with distributed transaction rollback'
    ],
    resumeBulletExample: 'Engineered event-driven order processing pipeline with Kafka & Node.js, eliminating database locks and supporting 1,500 checkout operations per second.',
    recruiterTakeaway: 'Demonstrates deep understanding of enterprise architecture, message brokers, caching strategies, and robust distributed state management.',
    githubTemplatePrompt: 'Microservices mono-repo with Docker compose, Kafka event bus, PostgreSQL with Prisma, and Next.js frontend'
  },
  {
    id: 'proj_3',
    title: 'AI Multi-Agent Placement & Resume Intelligence Copilot',
    badge: 'AI Showcase',
    difficulty: 'Intermediate',
    estimatedWeeks: 3,
    overview: 'Context-aware intelligence platform that parses PDFs using semantic embeddings, conducts simulated live technical voice/text interview rounds, and calculates real-time ATS match scores.',
    technologies: ['React', 'TypeScript', 'Python FastAPI', 'Vector DB', 'Gemini / LLM', 'Tailwind'],
    keyArchitecturePoints: [
      'Retrieval-Augmented Generation (RAG) comparing applicant resume against company JD vectors',
      'Streaming token response architecture with automated JSON structural validation',
      'Client-side state hydration with offline persistence and encrypted local caching'
    ],
    resumeBulletExample: 'Created full-stack AI career intelligence copilot utilizing semantic vector search and LLMs, scoring 94% alignment with actual campus recruiter hiring benchmarks.',
    recruiterTakeaway: 'Directly aligns with the current generative AI wave while demonstrating solid web engineering fundamentals and API design discipline.',
    githubTemplatePrompt: 'FastAPI + Next.js template with Gemini API integration, Pinecone/Chroma vector search, and resume PDF parser'
  },
  {
    id: 'proj_4',
    title: 'Collaborative Real-Time Whiteboard & Diagramming Canvas',
    badge: 'High Recruiter Impact',
    difficulty: 'Advanced',
    estimatedWeeks: 4,
    overview: 'High-performance interactive vector drawing canvas supporting real-time multi-user cursor tracking, shape serialization, conflict resolution via CRDTs, and zero-lag rendering.',
    technologies: ['TypeScript', 'HTML5 Canvas / WebGL', 'WebSockets', 'Yjs (CRDT)', 'Node.js'],
    keyArchitecturePoints: [
      'Spatial indexing using R-Trees for instantaneous click detection on 10,000+ objects',
      'Conflict-Free Replicated Data Types (CRDTs) guaranteeing eventual consistency offline',
      'Binary WebSocket protocol packing vector updates into compact byte buffers'
    ],
    resumeBulletExample: 'Engineered collaborative whiteboard supporting 50+ simultaneous peers with sub-15ms delta synchronization using Yjs CRDTs and WebSockets.',
    recruiterTakeaway: 'Recruiters love canvas and real-time state synchronization projects because they immediately stand out from generic CRUD clones.',
    githubTemplatePrompt: 'HTML5 Canvas multi-user room with WebSockets server and Yjs state synchronization'
  }
];

export const INITIAL_ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phaseNumber: 1,
    phaseTitle: 'Algorithmic Foundations & Core CS Review',
    durationWeeks: 'Weeks 1 - 3',
    goal: 'Master high-frequency campus placement DSA patterns and core OS/DBMS/CN questions.',
    tasks: [
      {
        id: 't_1',
        title: 'Two Pointers & Sliding Window Mastery',
        description: 'Solve 15 essential problems including Longest Substring Without Repeating Characters, Minimum Window Substring, and 3Sum.',
        completed: true,
        estimatedHours: 8,
        resourceTitle: 'NeetCode Roadmap - Sliding Window Patterns',
        resourceUrl: 'https://leetcode.com',
        type: 'coding'
      },
      {
        id: 't_2',
        title: 'Operating Systems: Threads, Deadlocks & Paging',
        description: 'Review critical interview questions: CPU scheduling algorithms, virtual memory, paging vs segmentation, mutex vs semaphore.',
        completed: true,
        estimatedHours: 6,
        resourceTitle: 'GeeksforGeeks Top 50 OS Interview Questions',
        resourceUrl: 'https://geeksforgeeks.org',
        type: 'concept'
      },
      {
        id: 't_3',
        title: 'Binary Trees, BST & DFS/BFS Traversals',
        description: 'Master Lowest Common Ancestor, Binary Tree Maximum Path Sum, and Serialize/Deserialize Binary Tree.',
        completed: true,
        estimatedHours: 10,
        resourceTitle: 'Striver SDE Sheet - Trees & Traversal',
        resourceUrl: 'https://takeuforward.org',
        type: 'coding'
      },
      {
        id: 't_4',
        title: 'DBMS Indexing & ACID Transactions Deep Dive',
        description: 'B-Trees vs B+ Trees, Normalization forms (1NF to BCNF), Isolation levels, and SQL query tuning.',
        completed: false,
        estimatedHours: 6,
        resourceTitle: 'CMU Database Systems Video Lectures',
        resourceUrl: 'https://youtube.com',
        type: 'concept'
      }
    ]
  },
  {
    phaseNumber: 2,
    phaseTitle: 'Advanced Data Structures & Online Assessment Speed',
    durationWeeks: 'Weeks 4 - 6',
    goal: 'Conquer Dynamic Programming, Graphs, and timed online assessment (OA) mock tests.',
    tasks: [
      {
        id: 't_5',
        title: 'Graphs: Dijkstra, Topological Sort & Disjoint Set Union',
        description: 'Network Delay Time, Course Schedule I & II, Number of Connected Components, Word Ladder.',
        completed: true,
        estimatedHours: 12,
        resourceTitle: 'Graph Theory Algorithms & Practice on LeetCode',
        resourceUrl: 'https://leetcode.com',
        type: 'coding'
      },
      {
        id: 't_6',
        title: 'Dynamic Programming: 1D & 2D Grid Patterns',
        description: 'Coin Change, Longest Increasing Subsequence, 0/1 Knapsack, Edit Distance, Maximal Square.',
        completed: false,
        estimatedHours: 14,
        resourceTitle: 'Dynamic Programming Patterns by Sean Prashad',
        resourceUrl: 'https://leetcode.com',
        type: 'coding'
      },
      {
        id: 't_7',
        title: 'Participate in 3 Timed Virtual Contest Sessions',
        description: 'Simulate 90-minute 4-problem company tests under strict exam conditions to build time management.',
        completed: false,
        estimatedHours: 6,
        resourceTitle: 'LeetCode Weekly / Biweekly Contest Simulator',
        resourceUrl: 'https://leetcode.com/contest',
        type: 'mock'
      }
    ]
  },
  {
    phaseNumber: 3,
    phaseTitle: 'System Design & High-Impact Capstone Project',
    durationWeeks: 'Weeks 7 - 9',
    goal: 'Acquire Low-Level Design (OOP patterns) and High-Level Design (caching, load balancers, rate limiters).',
    tasks: [
      {
        id: 't_8',
        title: 'Object-Oriented Design (LLD): Parking Lot & Tic-Tac-Toe',
        description: 'Apply SOLID principles, Factory, Strategy, Observer, and Singleton design patterns in code.',
        completed: false,
        estimatedHours: 8,
        resourceTitle: 'Grokking Low Level Design (LLD)',
        resourceUrl: 'https://github.com',
        type: 'concept'
      },
      {
        id: 't_9',
        title: 'High-Level Design (HLD): URL Shortener & Rate Limiter',
        description: 'Capacity estimation, hashing algorithms, Redis sliding-window counter, database sharding.',
        completed: false,
        estimatedHours: 10,
        resourceTitle: 'System Design Primer by Donne Martin',
        resourceUrl: 'https://github.com/donnemartin/system-design-primer',
        type: 'concept'
      },
      {
        id: 't_10',
        title: 'Deploy Capstone Microservices Project to Cloud',
        description: 'Host with custom domain, automated GitHub Actions CI/CD, and live monitoring dashboards.',
        completed: false,
        estimatedHours: 16,
        resourceTitle: 'Full Stack Deployment Playbook',
        resourceUrl: 'https://vercel.com',
        type: 'project'
      }
    ]
  },
  {
    phaseNumber: 4,
    phaseTitle: 'Mock Interviews, Resume Polish & HR Prep',
    durationWeeks: 'Weeks 10 - 12',
    goal: 'Perfect interview communication, behavioral STAR method answers, and company-specific rounds.',
    tasks: [
      {
        id: 't_11',
        title: 'Resume ATS Overhaul with Metric Benchmarks',
        description: 'Re-write all experience bullets with quantifiable metrics and targeted keywords.',
        completed: true,
        estimatedHours: 4,
        resourceTitle: 'CareerAI Resume Scorer',
        resourceUrl: '#resume',
        type: 'concept'
      },
      {
        id: 't_12',
        title: 'Complete 3 Live Peer/AI Mock Technical Interviews',
        description: 'Solve Medium/Hard problems out loud while communicating edge cases and time complexities.',
        completed: false,
        estimatedHours: 6,
        resourceTitle: 'CareerAI Mock Interview Simulator',
        resourceUrl: '#mock',
        type: 'mock'
      },
      {
        id: 't_13',
        title: 'Behavioral Preparation with STAR Stories',
        description: 'Prepare 5 compelling stories: leadership, conflict resolution, technical roadblock, failure & comeback.',
        completed: false,
        estimatedHours: 5,
        resourceTitle: 'Amazon Leadership Principles & Behavioral Mastery',
        resourceUrl: 'https://amazon.jobs',
        type: 'concept'
      }
    ]
  }
];

export const INITIAL_CODING_PROBLEMS: CodingProblem[] = [
  {
    id: 'cp_1',
    title: 'Two Sum',
    platform: 'LeetCode',
    topic: 'Arrays & Hashing',
    difficulty: 'Easy',
    status: 'Solved',
    timesRevised: 3,
    notes: 'Used single-pass hash map for O(n) time and O(n) space. Beware of duplicate elements.',
    problemUrl: 'https://leetcode.com/problems/two-sum/',
    frequencyInCampusRounds: 'Very High'
  },
  {
    id: 'cp_2',
    title: 'Trapping Rain Water',
    platform: 'LeetCode',
    topic: 'Two Pointers & Sliding Window',
    difficulty: 'Hard',
    status: 'Solved',
    timesRevised: 2,
    notes: 'Two-pointer approach achieves O(1) extra space. Track leftMax and rightMax simultaneously.',
    problemUrl: 'https://leetcode.com/problems/trapping-rain-water/',
    frequencyInCampusRounds: 'Very High'
  },
  {
    id: 'cp_3',
    title: 'Course Schedule II (Topological Sort)',
    platform: 'LeetCode',
    topic: 'Trees & Graphs',
    difficulty: 'Medium',
    status: 'Solved',
    timesRevised: 1,
    notes: 'Kahns algorithm using in-degree array and queue. Cycle detection if visited count < numCourses.',
    problemUrl: 'https://leetcode.com/problems/course-schedule-ii/',
    frequencyInCampusRounds: 'High'
  },
  {
    id: 'cp_4',
    title: 'Coin Change (Fewest Coins)',
    platform: 'LeetCode',
    topic: 'Dynamic Programming',
    difficulty: 'Medium',
    status: 'In Progress',
    timesRevised: 1,
    notes: 'Bottom-up DP array dp[i] = min(dp[i], dp[i - coin] + 1). Initialize with infinity.',
    problemUrl: 'https://leetcode.com/problems/coin-change/',
    frequencyInCampusRounds: 'Very High'
  },
  {
    id: 'cp_5',
    title: 'LRU Cache Implementation',
    platform: 'LeetCode',
    topic: 'System Design',
    difficulty: 'Medium',
    status: 'Solved',
    timesRevised: 2,
    notes: 'Hash map of keys pointing to Doubly Linked List nodes for O(1) get and put operations.',
    problemUrl: 'https://leetcode.com/problems/lru-cache/',
    frequencyInCampusRounds: 'Very High'
  },
  {
    id: 'cp_6',
    title: 'Word Search II (Trie + Backtracking)',
    platform: 'LeetCode',
    topic: 'Trees & Graphs',
    difficulty: 'Hard',
    status: 'To Review',
    timesRevised: 0,
    notes: 'Build Prefix Tree (Trie) from word list, DFS with backtracking on matrix. Prune matched leaves.',
    problemUrl: 'https://leetcode.com/problems/word-search-ii/',
    frequencyInCampusRounds: 'Medium'
  },
  {
    id: 'cp_7',
    title: 'Search in Rotated Sorted Array',
    platform: 'LeetCode',
    topic: 'Binary Search',
    difficulty: 'Medium',
    status: 'Solved',
    timesRevised: 2,
    notes: 'Identify which half is strictly sorted (nums[low] <= nums[mid]), then check if target is in that range.',
    problemUrl: 'https://leetcode.com/problems/search-in-rotated-sorted-array/',
    frequencyInCampusRounds: 'Very High'
  },
  {
    id: 'cp_8',
    title: 'Design Rate Limiter (Token Bucket)',
    platform: 'GeeksForGeeks',
    topic: 'System Design',
    difficulty: 'Medium',
    status: 'To Review',
    timesRevised: 0,
    notes: 'Token bucket vs sliding window counter in Redis. Handle concurrency race conditions with Lua scripts.',
    problemUrl: 'https://github.com/donnemartin/system-design-primer',
    frequencyInCampusRounds: 'High'
  }
];

export const INITIAL_INTERVIEW_APPLICATIONS: InterviewApplication[] = [
  {
    id: 'app_1',
    company: 'Razorpay',
    logo: '💳',
    role: 'Software Development Engineer I (Backend)',
    packageLPA: 22.0,
    stage: 'Tech Round 2',
    appliedDate: '2025-08-14',
    nextRoundDate: 'Tomorrow, 3:30 PM',
    nextRoundType: 'System Design & High-Throughput APIs',
    location: 'Bengaluru, India (Hybrid)',
    notes: 'Cleared OA with 100% test cases. Round 1 covered LRU Cache & Multi-threaded producer-consumer.',
    roundsCompleted: 2,
    totalRounds: 4
  },
  {
    id: 'app_2',
    company: 'Google',
    logo: '🌐',
    role: 'Associate Software Engineer (Campus 2025)',
    packageLPA: 38.5,
    stage: 'Online Assessment',
    appliedDate: '2025-08-20',
    nextRoundDate: 'Sept 24, 6:00 PM',
    nextRoundType: 'Google Online Challenge (GOC)',
    location: 'Hyderabad / Bengaluru',
    notes: 'Referral confirmed by Senior Staff Engineer. 2 Coding questions in 60 minutes.',
    roundsCompleted: 0,
    totalRounds: 5
  },
  {
    id: 'app_3',
    company: 'CRED',
    logo: '💎',
    role: 'Software Engineer - Platform & Data',
    packageLPA: 24.0,
    stage: 'Offer',
    appliedDate: '2025-07-28',
    nextRoundDate: undefined,
    nextRoundType: 'Letter of Intent Received',
    location: 'Bengaluru (On-site)',
    notes: 'Offer letter received! Base: 18 LPA + 4 LPA Joining Bonus + ESOPs. Acceptance deadline Oct 15.',
    roundsCompleted: 4,
    totalRounds: 4
  },
  {
    id: 'app_4',
    company: 'Amazon',
    logo: '📦',
    role: 'Software Development Engineer - SDE 1',
    packageLPA: 32.0,
    stage: 'Tech Round 1',
    appliedDate: '2025-08-10',
    nextRoundDate: 'Sept 26, 11:00 AM',
    nextRoundType: 'DSA Live Coding & Leadership Principles',
    location: 'Bengaluru',
    notes: 'Completed OA (Debugging + 2 Coding problems + Work Simulation). Preparing LP stories.',
    roundsCompleted: 1,
    totalRounds: 4
  },
  {
    id: 'app_5',
    company: 'Atlassian',
    logo: '🚀',
    role: 'Graduate Software Engineer',
    packageLPA: 35.0,
    stage: 'Applied',
    appliedDate: '2025-08-28',
    nextRoundDate: 'Under Review',
    nextRoundType: 'Resume Shortlisting',
    location: 'Remote / Bengaluru',
    notes: 'Applied via CareerAI ATS-optimized resume. Matched 91% keywords.',
    roundsCompleted: 0,
    totalRounds: 4
  },
  {
    id: 'app_6',
    company: 'Swiggy',
    logo: '🛵',
    role: 'Software Development Engineer (Instamart)',
    packageLPA: 19.5,
    stage: 'HR Round',
    appliedDate: '2025-08-05',
    nextRoundDate: 'Sept 22, 2:00 PM',
    nextRoundType: 'Cultural Fit & Compensation Alignment',
    location: 'Bengaluru',
    notes: 'Technical rounds completed with strong feedback on database locking and concurrency answers.',
    roundsCompleted: 3,
    totalRounds: 4
  }
];

export const MOCK_INTERVIEW_QUESTIONS: MockQuestion[] = [
  {
    id: 'mq_1',
    category: 'DSA',
    question: 'How would you detect and handle cycle loops in a directed dependency graph representing a software build pipeline?',
    expectedKeyPoints: [
      'Representing build tasks as nodes and dependencies as directed edges.',
      'Using Kahn algorithm with in-degree tracker or DFS with three colors (White, Gray, Black).',
      'Explain that a gray node encountered in DFS indicates a back-edge and hence a circular dependency.',
      'Time complexity O(V + E) and Space complexity O(V + E).'
    ],
    sampleStrongAnswer: 'In a build pipeline like Make or Gradle, tasks form a Directed Graph. To detect cycles, I would implement Kahn\'s Algorithm: compute in-degrees for all vertices and push zero-in-degree nodes into a queue. As we process each task, decrement the in-degree of dependent tasks. If the total processed nodes are fewer than V, a circular dependency exists.'
  },
  {
    id: 'mq_2',
    category: 'System Design',
    question: 'Design a distributed Rate Limiter for a high-traffic payment gateway processing 50,000 requests per second.',
    expectedKeyPoints: [
      'Choosing between Token Bucket, Leaky Bucket, and Sliding Window Log algorithms.',
      'Using centralized Redis cluster with Lua scripts to prevent race conditions.',
      'Handling Redis cluster latency and failover with local in-memory token buffers.',
      'Returning HTTP 429 Too Many Requests with Retry-After header.'
    ],
    sampleStrongAnswer: 'For a payment API, I would recommend the Token Bucket algorithm backed by Redis. To avoid round-trip latency and race conditions among distributed worker nodes, the token deduction is executed atomically inside a Redis Lua script. For catastrophic Redis network partition, we implement a fallback circuit breaker with local rate limits.'
  },
  {
    id: 'mq_3',
    category: 'Core CS (OS/DBMS/CN)',
    question: 'What is the difference between Optimistic Concurrency Control and Pessimistic Locking in database transactions? When would you use each?',
    expectedKeyPoints: [
      'Pessimistic locking uses SELECT FOR UPDATE, holding row locks until commit/rollback.',
      'Optimistic locking relies on a version or timestamp column, verifying version hasn\'t changed at update time.',
      'Pessimistic is suited for high-conflict financial transactions to avoid rollback cost.',
      'Optimistic is best for high-throughput reads with low contention, avoiding deadlock risk.'
    ],
    sampleStrongAnswer: 'Pessimistic locking prevents concurrent access by locking rows immediately, ideal when contention is high and rollbacks are expensive. In contrast, Optimistic Concurrency Control assumes conflicts are rare; it reads data with a version number and verifies it at commit time. It scales much better for read-heavy microservices.'
  },
  {
    id: 'mq_4',
    category: 'Behavioral / HR',
    question: 'Tell me about a time you faced a severe technical disagreement with a teammate or lead. How did you resolve it?',
    expectedKeyPoints: [
      'STAR format: Situation, Task, Action, Result.',
      'Focus on objective data and benchmarks rather than subjective opinions.',
      'Show professional respect, active listening, and collective ownership.',
      'Demonstrate positive business or engineering outcome.'
    ],
    sampleStrongAnswer: 'During our capstone project, my teammate advocated using MongoDB while I proposed PostgreSQL. Rather than debating theoretically, I drafted a quick benchmark measuring our specific query patterns—involving relational joins and transactional consistency. The metrics demonstrated PostgreSQL reduced latency by 35% with ACID safety. We agreed as a team, documented the decision, and finished on schedule.'
  }
];

export const CAMPUS_PLACEMENT_STATS: CampusPlacementStat[] = [
  { branch: 'Computer Science & Eng', placedPercentage: 94.2, averagePackageLPA: 19.8, highestPackageLPA: 54.0, totalOffers: 218 },
  { branch: 'Information Technology', placedPercentage: 91.5, averagePackageLPA: 17.2, highestPackageLPA: 48.0, totalOffers: 142 },
  { branch: 'Electronics & Comm (ECE)', placedPercentage: 86.0, averagePackageLPA: 14.5, highestPackageLPA: 38.0, totalOffers: 185 },
  { branch: 'Electrical Engineering', placedPercentage: 78.4, averagePackageLPA: 11.2, highestPackageLPA: 26.0, totalOffers: 110 },
  { branch: 'Mechanical Engineering', placedPercentage: 72.1, averagePackageLPA: 8.8, highestPackageLPA: 18.5, totalOffers: 95 }
];
