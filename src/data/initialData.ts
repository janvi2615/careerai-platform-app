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
  id: 'usr_janhvi_2028',
  name: 'Janhvi Rathore',
  email: 'janvirathore2603@gmail.com',
  avatar: '/assets/aistudio/imgpro_4dd94fa7.png',
  rollNumber: '',
  degree: 'B.Tech',
  branch: 'Computer Science Engineering (CSE) – Core',
  department: 'Computer Science Engineering (CSE) – Core',
  academicYear: '2024–2028',
  graduationYear: 2028,
  cgpa: 8.5,
  collegeTier: 'Tier 1',
  targetRole: 'AI/ML Engineer',
  dsaRating: 1720,
  problemsSolved: 315,
  internshipsCount: 1,
  projectsCount: 3,
  certificationsCount: 2,
  hasActiveBacklogs: false,
  githubUrl: '',
  linkedinUrl: '',
  portfolioUrl: '',
  bio: 'B.Tech Computer Science Engineering (CSE) student passionate about Artificial Intelligence, Machine Learning, deep neural architectures, and data structures.',
  skills: [
    { name: 'Python Programming', level: 88, category: 'language', verified: true },
    { name: 'Data Structures & Algorithms', level: 86, category: 'core_cs', verified: true },
    { name: 'SQL & Relational Databases', level: 82, category: 'core_cs', verified: true },
    { name: 'NumPy & Pandas (Data Analysis)', level: 80, category: 'framework', verified: true },
    { name: 'Probability & Statistics for ML', level: 76, category: 'core_cs', verified: true },
    { name: 'Machine Learning Algorithms (Scikit-Learn)', level: 74, category: 'core_cs', verified: false },
    { name: 'Data Visualization (Matplotlib & Seaborn)', level: 78, category: 'framework', verified: true },
    { name: 'Deep Learning (PyTorch)', level: 66, category: 'framework', verified: false },
    { name: 'Natural Language Processing (NLP) & Transformers', level: 60, category: 'framework', verified: false },
    { name: 'Generative AI & Vector Search (RAG)', level: 62, category: 'framework', verified: false },
    { name: 'ML Model Deployment (FastAPI & Docker)', level: 56, category: 'cloud_tool', verified: false },
    { name: 'Technical Communication & Research', level: 85, category: 'soft_skill', verified: true },
  ],
  targetCompanies: ['Google DeepMind', 'Microsoft AI', 'Amazon AWS AI', 'NVIDIA', 'Razorpay AI', 'CRED', 'Swiggy Data Science', 'Atlassian']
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
    role: 'AI/ML Engineer',
    category: 'Artificial Intelligence & Machine Learning',
    matchScore: 94,
    averageCtcLPA: { min: 18, max: 44 },
    growthIndex: '+44% YoY',
    demandTrend: 'Surging',
    openingsIndex: 98,
    topCompanies: ['Google DeepMind', 'Microsoft AI', 'Amazon AWS AI', 'NVIDIA', 'Razorpay AI', 'CRED'],
    primaryStack: ['Python', 'NumPy', 'Pandas', 'PyTorch', 'Transformers', 'FastAPI', 'MLOps', 'Vector DBs'],
    summary: 'High-growth sector focused on training, fine-tuning, and deploying modern machine learning, deep learning, NLP, and generative AI models into low-latency production pipelines.'
  },
  {
    role: 'Full Stack Developer',
    category: 'Software Engineering',
    matchScore: 86,
    averageCtcLPA: { min: 10, max: 28 },
    growthIndex: '+29% YoY',
    demandTrend: 'Surging',
    openingsIndex: 97,
    topCompanies: ['Razorpay', 'Swiggy', 'CRED', 'Atlassian', 'Microsoft', 'Postman'],
    primaryStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'MongoDB', 'Docker'],
    summary: 'Versatile product engineering role building modern web interfaces, scalable REST/GraphQL backends, and production cloud deployments.'
  },
  {
    role: 'Software Development Engineer (SDE)',
    category: 'Core Software Engineering',
    matchScore: 89,
    averageCtcLPA: { min: 14, max: 42 },
    growthIndex: '+26% YoY',
    demandTrend: 'Surging',
    openingsIndex: 98,
    topCompanies: ['Google', 'Amazon', 'Microsoft', 'Atlassian', 'Uber', 'Adobe'],
    primaryStack: ['DSA', 'C++ / Java / Python', 'System Design', 'SQL', 'OS & CN', 'Microservices'],
    summary: 'Core engineering track focused on algorithmic problem-solving, scalable distributed backend systems, clean code architecture, and high-reliability services.'
  },
  {
    role: 'Data Analyst',
    category: 'Data & Business Analytics',
    matchScore: 82,
    averageCtcLPA: { min: 7, max: 18 },
    growthIndex: '+24% YoY',
    demandTrend: 'High Growth',
    openingsIndex: 92,
    topCompanies: ['Flipkart', 'Swiggy', 'Deloitte', 'Fractal Analytics', 'Mu Sigma', 'Amazon'],
    primaryStack: ['SQL', 'Python (Pandas)', 'Excel', 'Power BI', 'Tableau', 'Statistics'],
    summary: 'Transforms raw product and business data into executive KPI dashboards, cohort retention insights, and statistical A/B testing recommendations.'
  },
  {
    role: 'Full Stack Software Engineer',
    category: 'Software Engineering',
    matchScore: 88,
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
    title: 'End-to-End Multimodal RAG with Vector Search & Guardrails',
    badge: 'Generative AI Star',
    difficulty: 'Advanced',
    estimatedWeeks: 3,
    overview: 'Build an enterprise-grade Retrieval-Augmented Generation (RAG) platform using semantic embeddings, vector index partitioning, hybrid BM25 + dense re-ranking, and hallucination guardrails.',
    technologies: ['Python', 'FastAPI', 'PyTorch', 'Qdrant / Pinecone', 'LangChain', 'Docker'],
    keyArchitecturePoints: [
      'Hybrid sparse-dense retrieval pipeline with Cross-Encoder re-ranking for 94% precision',
      'Asynchronous FastAPI streaming response pipeline with Pydantic JSON schema guardrails',
      'Chunking optimization strategy with sliding window token overlaps and metadata filtering'
    ],
    resumeBulletExample: 'Architected multimodal RAG platform in Python & FastAPI serving 600 req/min with sub-180ms vector latency using Qdrant and hybrid re-ranking, reducing hallucination by 42%.',
    recruiterTakeaway: 'Demonstrates deep hands-on mastery of production LLM pipelines, vector databases, chunking strategies, and low-latency API architecture.',
    githubTemplatePrompt: 'FastAPI + Qdrant multimodal RAG repository with cross-encoder re-ranking and Docker compose environment'
  },
  {
    id: 'proj_2',
    title: 'Real-Time Distributed MLOps Pipeline & Drift Monitoring',
    badge: 'MLOps & Systems',
    difficulty: 'Advanced',
    estimatedWeeks: 4,
    overview: 'Production machine learning pipeline ingesting streaming event data, computing real-time features, running low-latency model inference, and tracking statistical concept drift and data distribution shift.',
    technologies: ['Python', 'Scikit-Learn', 'FastAPI', 'Docker', 'MLflow', 'Pandas', 'NumPy'],
    keyArchitecturePoints: [
      'Automated feature store with Pandas and NumPy vectorization handling real-time inference payloads',
      'Population Stability Index (PSI) and Kolmogorov-Smirnov statistical tests for data drift alerting',
      'Containerized inference microservice packaged with Docker and monitored via MLflow model registry'
    ],
    resumeBulletExample: 'Engineered automated MLOps inference engine in Python handling 1,200 req/sec, integrating real-time Kolmogorov-Smirnov drift detection to trigger automated re-training workflows.',
    recruiterTakeaway: 'Proves to hiring managers that candidate understands production engineering, continuous model reliability, telemetry, and automated ML lifecycle management.',
    githubTemplatePrompt: 'MLOps microservice with Scikit-Learn model registry, FastAPI serving, MLflow tracking, and Docker Compose'
  },
  {
    id: 'proj_3',
    title: 'Deep Learning Vision Classifier with Explainable AI',
    badge: 'Computer Vision',
    difficulty: 'Intermediate',
    estimatedWeeks: 3,
    overview: 'Train and optimize a deep Convolutional Neural Network (CNN) and Vision Transformer for high-accuracy defect detection, utilizing transfer learning, data augmentation, and Grad-CAM visual interpretability.',
    technologies: ['PyTorch', 'TorchVision', 'Python', 'OpenCV', 'Matplotlib', 'FastAPI', 'Docker'],
    keyArchitecturePoints: [
      'Transfer learning with PyTorch ResNet-50 backbone fine-tuned on custom industrial dataset',
      'Explainable AI via Grad-CAM generating activation heatmaps verifying model decision boundaries',
      'TensorRT/TorchScript model quantization reducing FP32 weights to INT8 with 3.2x inference speedup'
    ],
    resumeBulletExample: 'Trained PyTorch CNN achieving 97.4% accuracy on image classification; integrated Grad-CAM visual attribution to highlight critical feature activations for domain experts.',
    recruiterTakeaway: 'Shows strong foundation in deep neural architectures, PyTorch tensor manipulation, model interpretability, and practical optimization.',
    githubTemplatePrompt: 'PyTorch Vision Classifier with Grad-CAM heatmap visualization, FastAPI endpoint, and Streamlit demo interface'
  },
  {
    id: 'proj_4',
    title: 'NLP Domain Summarizer & Sentiment Engine with Fine-Tuning (LoRA)',
    badge: 'NLP & Transformers',
    difficulty: 'Intermediate',
    estimatedWeeks: 3,
    overview: 'Fine-tune a lightweight open-weights Large Language Model using Parameter-Efficient Fine-Tuning (PEFT/LoRA) for financial sentiment analysis and multi-document summarization.',
    technologies: ['Python', 'Hugging Face Transformers', 'PEFT (LoRA)', 'PyTorch', 'Pandas', 'FastAPI'],
    keyArchitecturePoints: [
      'Low-Rank Adaptation (LoRA) reducing trainable parameters by 98% while preserving benchmark accuracy',
      'Custom tokenization and masking pipeline handling multi-document domain vocabularies',
      'Inference optimization with FlashAttention-2 and 4-bit/8-bit QLoRA weight quantization'
    ],
    resumeBulletExample: 'Fine-tuned open-source Transformer model using PEFT/LoRA on 40,000 domain documents, achieving 91.2% ROUGE-L score with 75% lower GPU training memory overhead.',
    recruiterTakeaway: 'Highlights competence in transformer fine-tuning, parameter efficiency, evaluation metrics, and practical resource-conscious model training.',
    githubTemplatePrompt: 'Hugging Face LoRA fine-tuning script with PyTorch, automated ROUGE evaluation, and FastAPI serving wrapper'
  }
];

export const INITIAL_ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phaseNumber: 1,
    phaseTitle: 'Mathematics, Python & Exploratory Data Analysis (EDA)',
    durationWeeks: 'Weeks 1 - 3',
    goal: 'Master vectorized scientific computing, foundational linear algebra, probability, and exploratory data analysis.',
    tasks: [
      {
        id: 't_1',
        title: 'Vectorized NumPy & Data Manipulation with Pandas',
        description: 'Practice multi-dimensional array operations, broadcasting, grouping, aggregations, and missing value handling on tabular datasets.',
        completed: true,
        estimatedHours: 8,
        resourceTitle: 'NumPy & Pandas for Machine Learning - Official Tutorials',
        resourceUrl: 'https://numpy.org',
        type: 'coding'
      },
      {
        id: 't_2',
        title: 'Probability, Statistics & Linear Algebra for ML',
        description: 'Review eigenvalues, eigenvectors, matrix decompositions, Bayes theorem, probability distributions, hypothesis testing, and p-values.',
        completed: true,
        estimatedHours: 8,
        resourceTitle: 'Mathematics for Machine Learning (Deisenroth / 3Blue1Brown)',
        resourceUrl: 'https://mml-book.github.io',
        type: 'concept'
      },
      {
        id: 't_3',
        title: 'Exploratory Data Analysis & Visualization with Matplotlib',
        description: 'Build comprehensive distribution plots, heatmaps, boxplots, and correlation matrices to identify outliers and collinearity.',
        completed: true,
        estimatedHours: 6,
        resourceTitle: 'Matplotlib & Seaborn Data Visualization Mastery',
        resourceUrl: 'https://matplotlib.org',
        type: 'concept'
      },
      {
        id: 't_4',
        title: 'SQL for Feature Extraction & Data Wrangling',
        description: 'Master window functions, CTEs, rollups, and complex joins to query large datasets for machine learning feature pipelines.',
        completed: false,
        estimatedHours: 6,
        resourceTitle: 'Advanced SQL Query Optimization & Window Functions',
        resourceUrl: 'https://mode.com/sql-tutorial/',
        type: 'coding'
      }
    ]
  },
  {
    phaseNumber: 2,
    phaseTitle: 'Classical Machine Learning & Feature Engineering',
    durationWeeks: 'Weeks 4 - 6',
    goal: 'Conquer supervised and unsupervised learning, hyperparameter tuning, cross-validation, and algorithmic problem solving.',
    tasks: [
      {
        id: 't_5',
        title: 'Supervised Learning: Regressors, Decision Trees & XGBoost',
        description: 'Implement linear models, logistic regression, random forests, and gradient-boosted trees using Scikit-Learn and XGBoost.',
        completed: true,
        estimatedHours: 12,
        resourceTitle: 'Scikit-Learn Machine Learning Guide & Hands-On Labs',
        resourceUrl: 'https://scikit-learn.org',
        type: 'coding'
      },
      {
        id: 't_6',
        title: 'Unsupervised Learning: K-Means & PCA Dimensionality Reduction',
        description: 'Implement clustering, t-SNE, and Principal Component Analysis for high-dimensional feature compression and anomaly detection.',
        completed: false,
        estimatedHours: 10,
        resourceTitle: 'Dimensionality Reduction & Unsupervised Learning Primer',
        resourceUrl: 'https://scikit-learn.org',
        type: 'concept'
      },
      {
        id: 't_7',
        title: 'Model Evaluation, Bias-Variance Tradeoff & Regularization',
        description: 'Master precision, recall, F1, ROC-AUC, cross-validation strategies, and L1 (Lasso) vs L2 (Ridge) penalty mathematics.',
        completed: false,
        estimatedHours: 8,
        resourceTitle: 'Model Selection and Evaluation in Scikit-Learn',
        resourceUrl: 'https://scikit-learn.org',
        type: 'concept'
      },
      {
        id: 't_8',
        title: 'Timed Campus Assessment Coding & Algorithmic Practice',
        description: 'Solve LeetCode Top 100 Liked problems with emphasis on two pointers, graphs, binary search, and dynamic programming.',
        completed: false,
        estimatedHours: 10,
        resourceTitle: 'LeetCode Weekly Assessment Simulator',
        resourceUrl: 'https://leetcode.com',
        type: 'mock'
      }
    ]
  },
  {
    phaseNumber: 3,
    phaseTitle: 'Deep Learning, NLP & Generative AI Architectures',
    durationWeeks: 'Weeks 7 - 9',
    goal: 'Build neural networks in PyTorch, master transformers, and implement retrieval-augmented generation (RAG) systems.',
    tasks: [
      {
        id: 't_9',
        title: 'PyTorch Deep Learning & Neural Network Backpropagation',
        description: 'Build custom neural architectures with nn.Module, autograd tensors, loss functions, learning rate schedulers, and DataLoader pipelines.',
        completed: false,
        estimatedHours: 12,
        resourceTitle: 'PyTorch Deep Learning: A 60 Minute Blitz',
        resourceUrl: 'https://pytorch.org',
        type: 'coding'
      },
      {
        id: 't_10',
        title: 'Transformers, Self-Attention & Hugging Face Ecosystem',
        description: 'Understand query-key-value self-attention, positional encoding, BERT vs GPT architectures, and fine-tuning with PEFT/LoRA.',
        completed: false,
        estimatedHours: 12,
        resourceTitle: 'Hugging Face NLP & Transformer Architecture Course',
        resourceUrl: 'https://huggingface.co/course',
        type: 'concept'
      },
      {
        id: 't_11',
        title: 'Generative AI & Vector Search (RAG Pipelines)',
        description: 'Implement semantic vector search using LangChain/LlamaIndex, chunking strategies, embeddings, and vector databases (Qdrant/Pinecone).',
        completed: false,
        estimatedHours: 14,
        resourceTitle: 'Production RAG Playbook & Vector Search Optimization',
        resourceUrl: 'https://docs.langchain.com',
        type: 'project'
      }
    ]
  },
  {
    phaseNumber: 4,
    phaseTitle: 'MLOps, Model Serving & AI/ML Interview Mastery',
    durationWeeks: 'Weeks 10 - 12',
    goal: 'Package and deploy models with FastAPI and Docker, master ML system design, and excel in technical mock rounds.',
    tasks: [
      {
        id: 't_12',
        title: 'Model Packaging & REST Serving with FastAPI & Docker',
        description: 'Build low-latency inference microservice with FastAPI, Pydantic validation, multi-worker Uvicorn, and containerized Docker environments.',
        completed: false,
        estimatedHours: 10,
        resourceTitle: 'Made With ML - MLOps Production Packaging Guide',
        resourceUrl: 'https://madewithml.com',
        type: 'project'
      },
      {
        id: 't_13',
        title: 'Machine Learning System Design: Recommendation & Search',
        description: 'Design large-scale systems: 2-stage recommendation (retrieval + ranking), feature stores, offline/online metrics, and drift monitoring.',
        completed: false,
        estimatedHours: 8,
        resourceTitle: 'Machine Learning System Design Interview Primer',
        resourceUrl: 'https://github.com',
        type: 'concept'
      },
      {
        id: 't_14',
        title: 'AI/ML Technical Mock Interviews & Resume Metric Alignment',
        description: 'Participate in mock technical rounds explaining model trade-offs, gradient descent mechanics, and quantifiable project impact.',
        completed: false,
        estimatedHours: 6,
        resourceTitle: 'CareerAI Mock Interview Simulator',
        resourceUrl: '#mock',
        type: 'mock'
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
    notes: 'Used single-pass hash map for O(n) time and O(n) space. High-frequency campus assessment staple.',
    problemUrl: 'https://leetcode.com/problems/two-sum/',
    frequencyInCampusRounds: 'Very High'
  },
  {
    id: 'cp_2',
    title: 'Vector Dot Product & Cosine Similarity',
    platform: 'LeetCode',
    topic: 'Arrays & Hashing',
    difficulty: 'Medium',
    status: 'Solved',
    timesRevised: 2,
    notes: 'Sparse vector representation using hash maps or two pointers. Core calculation behind vector databases and semantic embedding retrieval.',
    problemUrl: 'https://leetcode.com/problems/dot-product-of-two-sparse-vectors/',
    frequencyInCampusRounds: 'Very High'
  },
  {
    id: 'cp_3',
    title: 'Course Schedule II (DAG Pipeline Order)',
    platform: 'LeetCode',
    topic: 'Trees & Graphs',
    difficulty: 'Medium',
    status: 'Solved',
    timesRevised: 1,
    notes: 'Kahns algorithm using in-degree array and queue. Essential for topological sort in data preprocessing and model execution graphs.',
    problemUrl: 'https://leetcode.com/problems/course-schedule-ii/',
    frequencyInCampusRounds: 'High'
  },
  {
    id: 'cp_4',
    title: 'Kth Largest Element in an Array (Quickselect)',
    platform: 'LeetCode',
    topic: 'Arrays & Hashing',
    difficulty: 'Medium',
    status: 'In Progress',
    timesRevised: 1,
    notes: 'Quickselect algorithm achieving O(n) average time. Fundamental for Top-K candidate generation in recommendation systems.',
    problemUrl: 'https://leetcode.com/problems/kth-largest-element-in-an-array/',
    frequencyInCampusRounds: 'Very High'
  },
  {
    id: 'cp_5',
    title: 'LRU Cache (Real-Time Feature Store)',
    platform: 'LeetCode',
    topic: 'System Design',
    difficulty: 'Medium',
    status: 'Solved',
    timesRevised: 2,
    notes: 'Hash map pointing to Doubly Linked List nodes for O(1) get and put operations. Used in ultra-low-latency ML inference feature caching.',
    problemUrl: 'https://leetcode.com/problems/lru-cache/',
    frequencyInCampusRounds: 'Very High'
  },
  {
    id: 'cp_6',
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
    title: 'Design Real-Time Inference Rate Limiter',
    platform: 'GeeksForGeeks',
    topic: 'System Design',
    difficulty: 'Medium',
    status: 'To Review',
    timesRevised: 0,
    notes: 'Token bucket vs sliding window counter in Redis. Protect GPU inference clusters from burst exhaustion.',
    problemUrl: 'https://github.com/donnemartin/system-design-primer',
    frequencyInCampusRounds: 'High'
  }
];

export const INITIAL_INTERVIEW_APPLICATIONS: InterviewApplication[] = [
  {
    id: 'app_1',
    company: 'Razorpay',
    logo: '💳',
    role: 'Machine Learning Engineer I (Risk & Fraud AI)',
    packageLPA: 24.0,
    stage: 'Tech Round 2',
    appliedDate: '2025-08-14',
    nextRoundDate: 'Tomorrow, 3:30 PM',
    nextRoundType: 'ML System Design & High-Throughput Inference',
    location: 'Bengaluru, India (Hybrid)',
    notes: 'Cleared OA with 100% test cases. Round 1 covered Vector Cosine Similarity & Gradient Descent convergence mechanics.',
    roundsCompleted: 2,
    totalRounds: 4
  },
  {
    id: 'app_2',
    company: 'Google',
    logo: '🌐',
    role: 'Associate AI/ML Engineer (Campus 2025)',
    packageLPA: 42.0,
    stage: 'Online Assessment',
    appliedDate: '2025-08-20',
    nextRoundDate: 'Sept 24, 6:00 PM',
    nextRoundType: 'Google Online Challenge (GOC)',
    location: 'Hyderabad / Bengaluru',
    notes: 'Referral confirmed by Senior Staff ML Engineer. 2 Coding questions in 60 minutes.',
    roundsCompleted: 0,
    totalRounds: 5
  },
  {
    id: 'app_3',
    company: 'CRED',
    logo: '💎',
    role: 'Machine Learning Engineer - Personalization Platform',
    packageLPA: 26.0,
    stage: 'Offer',
    appliedDate: '2025-07-28',
    nextRoundDate: undefined,
    nextRoundType: 'Letter of Intent Received',
    location: 'Bengaluru (On-site)',
    notes: 'Offer letter received! Base: 20 LPA + 4 LPA Joining Bonus + ESOPs. Acceptance deadline Oct 15.',
    roundsCompleted: 4,
    totalRounds: 4
  },
  {
    id: 'app_4',
    company: 'Amazon',
    logo: '📦',
    role: 'Applied AI Engineer - AWS Machine Learning',
    packageLPA: 34.0,
    stage: 'Tech Round 1',
    appliedDate: '2025-08-10',
    nextRoundDate: 'Sept 26, 11:00 AM',
    nextRoundType: 'Algorithmic Coding & Leadership Principles',
    location: 'Bengaluru',
    notes: 'Completed OA (Debugging + 2 Coding problems + Work Simulation). Preparing LP stories.',
    roundsCompleted: 1,
    totalRounds: 4
  },
  {
    id: 'app_5',
    company: 'Atlassian',
    logo: '🚀',
    role: 'Graduate AI/ML Engineer',
    packageLPA: 36.0,
    stage: 'Applied',
    appliedDate: '2025-08-28',
    nextRoundDate: 'Under Review',
    nextRoundType: 'Resume Shortlisting',
    location: 'Remote / Bengaluru',
    notes: 'Applied via CareerAI ATS-optimized resume. Matched 94% keywords for AI/ML Engineer.',
    roundsCompleted: 0,
    totalRounds: 4
  },
  {
    id: 'app_6',
    company: 'Swiggy',
    logo: '🛵',
    role: 'Machine Learning Engineer (Demand Prediction & Logistics)',
    packageLPA: 21.0,
    stage: 'HR Round',
    appliedDate: '2025-08-05',
    nextRoundDate: 'Sept 22, 2:00 PM',
    nextRoundType: 'Cultural Fit & Compensation Alignment',
    location: 'Bengaluru',
    notes: 'Technical rounds completed with strong feedback on feature engineering and time-series model validation.',
    roundsCompleted: 3,
    totalRounds: 4
  }
];

export const MOCK_INTERVIEW_QUESTIONS: MockQuestion[] = [
  {
    id: 'mq_1',
    category: 'DSA',
    question: 'How would you detect and handle cycle loops in a directed dependency graph representing a machine learning pipeline or build graph?',
    expectedKeyPoints: [
      'Representing ML pipeline tasks as nodes and dependencies as directed edges.',
      'Using Kahn algorithm with in-degree tracker or DFS with three colors (White, Gray, Black).',
      'Explain that a gray node encountered in DFS indicates a back-edge and hence a circular dependency.',
      'Time complexity O(V + E) and Space complexity O(V + E).'
    ],
    sampleStrongAnswer: 'In an ML training pipeline or DAG orchestrator, tasks form a Directed Graph. To detect cycles, I implement Kahn\'s Algorithm: compute in-degrees for all vertices and push zero-in-degree nodes into a queue. As we process each task, decrement the in-degree of dependent tasks. If total processed nodes are fewer than V, a circular dependency exists.'
  },
  {
    id: 'mq_2',
    category: 'System Design',
    question: 'Design an end-to-end Real-Time Recommendation ML Serving Pipeline processing 25,000 queries per second with sub-50ms p99 latency.',
    expectedKeyPoints: [
      'Two-stage architecture: Candidate Generation (Retrieval via Vector Search/ANN like HNSW) + Candidate Ranking (Cross-Encoder / GBDT).',
      'Low-latency real-time feature store using Redis or Feast caching precomputed user/item embeddings.',
      'Model packaging using ONNX Runtime / TensorRT with batched inference on GPUs.',
      'Monitoring online metrics (CTR, NDCG) and detecting statistical feature drift (PSI, KS-test).'
    ],
    sampleStrongAnswer: 'I would architect a two-stage funnel. First, Candidate Retrieval uses approximate nearest neighbor search (HNSW index) over vector embeddings to select the top 200 items in <10ms. Second, a lightweight ranking model (LightGBM or quantized transformer) scores the 200 items in <25ms using real-time features from a low-latency Redis feature store. Asynchronous telemetry logs inference payloads to Kafka for offline drift monitoring.'
  },
  {
    id: 'mq_3',
    category: 'Core CS (OS/DBMS/CN)',
    question: 'What is the Bias-Variance tradeoff in Machine Learning, and how do Regularization techniques (L1 Lasso vs L2 Ridge) mitigate overfitting mathematically?',
    expectedKeyPoints: [
      'Bias refers to error from erroneous assumptions; high bias causes underfitting.',
      'Variance refers to sensitivity to small fluctuations in the training set; high variance causes overfitting.',
      'L1 (Lasso) adds absolute magnitude penalty (lambda * sum(|w|)), driving weights to exact zeros (sparse feature selection).',
      'L2 (Ridge) adds squared magnitude penalty (lambda * sum(w^2)), shrinking weights smoothly towards zero without setting them strictly to zero.'
    ],
    sampleStrongAnswer: 'The Bias-Variance tradeoff balances underfitting and overfitting. High bias means the model is too simplistic to capture underlying patterns, while high variance means the model memorizes training noise. Regularization constrains model complexity by adding a penalty term to the loss function: L1 (Lasso) uses the L1-norm which produces sparsity by driving uninformative feature weights to zero, whereas L2 (Ridge) penalizes large weights proportionally, maintaining all features with smooth shrinkage.'
  },
  {
    id: 'mq_4',
    category: 'Behavioral / HR',
    question: 'Tell me about a time you faced a technical disagreement regarding model architecture or dataset choice. How did you resolve it?',
    expectedKeyPoints: [
      'STAR format: Situation, Task, Action, Result.',
      'Focus on empirical offline benchmarks, cross-validation metrics, and latency constraints.',
      'Demonstrate constructive communication, active listening, and team alignment.',
      'Highlight tangible impact on model accuracy, latency, and business value.'
    ],
    sampleStrongAnswer: 'During our placement prediction project, a peer wanted to use an oversized multi-billion parameter LLM for tabular feature classification, whereas I advocated gradient-boosted decision trees with XGBoost. Instead of arguing theoretically, I ran a benchmark comparing cross-validation F1-scores and inference latency. XGBoost achieved 94% accuracy with 4ms latency, while the LLM took 420ms with only 91% accuracy. The data made the decision obvious, saving compute costs while improving response speed.'
  }
];

export const CAMPUS_PLACEMENT_STATS: CampusPlacementStat[] = [
  { branch: 'Computer Science & Eng', placedPercentage: 94.2, averagePackageLPA: 19.8, highestPackageLPA: 54.0, totalOffers: 218 },
  { branch: 'Information Technology', placedPercentage: 91.5, averagePackageLPA: 17.2, highestPackageLPA: 48.0, totalOffers: 142 },
  { branch: 'Electronics & Comm (ECE)', placedPercentage: 86.0, averagePackageLPA: 14.5, highestPackageLPA: 38.0, totalOffers: 185 },
  { branch: 'Electrical Engineering', placedPercentage: 78.4, averagePackageLPA: 11.2, highestPackageLPA: 26.0, totalOffers: 110 },
  { branch: 'Mechanical Engineering', placedPercentage: 72.1, averagePackageLPA: 8.8, highestPackageLPA: 18.5, totalOffers: 95 }
];
