import { StudentProfile, JobRole, SkillGapItem } from '../types';

interface RoleBenchmarkSkill {
  name: string;
  category: 'core' | 'framework' | 'fundamentals' | 'tools';
  requiredLevel: number;
  priority: 'High' | 'Medium' | 'Low';
  estimatedHours: number;
  resourceTitle: string;
  resourceType: 'Course' | 'Documentation' | 'Practice' | 'Video';
  resourceUrl: string;
}

const ROLE_BENCHMARK_SKILLS: Record<JobRole, RoleBenchmarkSkill[]> = {
  'Full Stack Software Engineer': [
    {
      name: 'Data Structures & Algorithms',
      category: 'core',
      requiredLevel: 90,
      priority: 'High',
      estimatedHours: 40,
      resourceTitle: 'Striver SDE Sheet & Blind 75 Must Do Problems',
      resourceType: 'Practice',
      resourceUrl: 'https://takeuforward.org'
    },
    {
      name: 'System Design (LLD/HLD)',
      category: 'fundamentals',
      requiredLevel: 85,
      priority: 'High',
      estimatedHours: 30,
      resourceTitle: 'System Design Primer & Grokking Modern System Design',
      resourceType: 'Documentation',
      resourceUrl: 'https://github.com/donnemartin/system-design-primer'
    },
    {
      name: 'React & Next.js',
      category: 'framework',
      requiredLevel: 85,
      priority: 'High',
      estimatedHours: 15,
      resourceTitle: 'React Official Docs & Deep Dive Patterns',
      resourceType: 'Documentation',
      resourceUrl: 'https://react.dev'
    },
    {
      name: 'Node.js & Express',
      category: 'framework',
      requiredLevel: 85,
      priority: 'High',
      estimatedHours: 18,
      resourceTitle: 'Building Production Microservices with Node.js',
      resourceType: 'Course',
      resourceUrl: 'https://nodejs.org'
    },
    {
      name: 'Redis Caching & In-Memory DBs',
      category: 'tools',
      requiredLevel: 80,
      priority: 'Medium',
      estimatedHours: 12,
      resourceTitle: 'Redis University - Caching at Scale',
      resourceType: 'Course',
      resourceUrl: 'https://redis.io'
    },
    {
      name: 'PostgreSQL & SQL Query Optimization',
      category: 'fundamentals',
      requiredLevel: 85,
      priority: 'High',
      estimatedHours: 20,
      resourceTitle: 'Use The Index, Luke! - SQL Indexing Mastery',
      resourceType: 'Documentation',
      resourceUrl: 'https://use-the-index-luke.com'
    },
    {
      name: 'Docker & Containerization',
      category: 'tools',
      requiredLevel: 75,
      priority: 'Medium',
      estimatedHours: 10,
      resourceTitle: 'Docker Deep Dive by Nigel Poulton',
      resourceType: 'Video',
      resourceUrl: 'https://docker.com'
    },
    {
      name: 'Operating Systems & Concurrency',
      category: 'fundamentals',
      requiredLevel: 80,
      priority: 'High',
      estimatedHours: 16,
      resourceTitle: 'OSTEP: Operating Systems Three Easy Pieces',
      resourceType: 'Course',
      resourceUrl: 'https://pages.cs.wisc.edu/~remzi/OSTEP/'
    }
  ],
  'AI/ML Engineer': [
    {
      name: 'Python & Scientific Computing (NumPy, Pandas)',
      category: 'core',
      requiredLevel: 92,
      priority: 'High',
      estimatedHours: 25,
      resourceTitle: 'Advanced Python, NumPy & Vectorized Computation',
      resourceType: 'Practice',
      resourceUrl: 'https://numpy.org'
    },
    {
      name: 'Probability, Statistics & Linear Algebra for ML',
      category: 'fundamentals',
      requiredLevel: 88,
      priority: 'High',
      estimatedHours: 28,
      resourceTitle: 'Mathematics for Machine Learning (Deisenroth et al.)',
      resourceType: 'Documentation',
      resourceUrl: 'https://mml-book.github.io'
    },
    {
      name: 'Machine Learning Algorithms (Scikit-Learn)',
      category: 'core',
      requiredLevel: 90,
      priority: 'High',
      estimatedHours: 35,
      resourceTitle: 'Hands-On Machine Learning with Scikit-Learn & PyTorch',
      resourceType: 'Course',
      resourceUrl: 'https://scikit-learn.org'
    },
    {
      name: 'Deep Learning & Neural Networks (PyTorch)',
      category: 'framework',
      requiredLevel: 88,
      priority: 'High',
      estimatedHours: 42,
      resourceTitle: 'Deep Learning with PyTorch: A 60 Minute Blitz & Architectures',
      resourceType: 'Documentation',
      resourceUrl: 'https://pytorch.org'
    },
    {
      name: 'Natural Language Processing (NLP) & Transformers',
      category: 'framework',
      requiredLevel: 85,
      priority: 'High',
      estimatedHours: 30,
      resourceTitle: 'Hugging Face NLP & Transformers Specialization',
      resourceType: 'Course',
      resourceUrl: 'https://huggingface.co/course'
    },
    {
      name: 'Generative AI, LLMs & Vector DBs (RAG Pipelines)',
      category: 'core',
      requiredLevel: 84,
      priority: 'High',
      estimatedHours: 26,
      resourceTitle: 'Building Production RAG Systems with LangChain & LlamaIndex',
      resourceType: 'Video',
      resourceUrl: 'https://docs.langchain.com'
    },
    {
      name: 'Data Visualization & EDA (Matplotlib & Seaborn)',
      category: 'tools',
      requiredLevel: 82,
      priority: 'Medium',
      estimatedHours: 15,
      resourceTitle: 'Exploratory Data Analysis & Statistical Plotting with Matplotlib',
      resourceType: 'Documentation',
      resourceUrl: 'https://matplotlib.org'
    },
    {
      name: 'SQL & Data Wrangling for ML Pipelines',
      category: 'fundamentals',
      requiredLevel: 85,
      priority: 'High',
      estimatedHours: 20,
      resourceTitle: 'Advanced SQL Query Optimization & Feature Engineering',
      resourceType: 'Practice',
      resourceUrl: 'https://mode.com/sql-tutorial/'
    },
    {
      name: 'ML Model Deployment & MLOps (FastAPI, Docker, MLflow)',
      category: 'tools',
      requiredLevel: 84,
      priority: 'High',
      estimatedHours: 24,
      resourceTitle: 'Made With ML - MLOps Course & FastAPI Model Serving',
      resourceType: 'Course',
      resourceUrl: 'https://madewithml.com'
    }
  ],
  'Machine Learning / AI Engineer': [
    {
      name: 'Python & Scientific Computing (NumPy, Pandas)',
      category: 'core',
      requiredLevel: 92,
      priority: 'High',
      estimatedHours: 25,
      resourceTitle: 'Advanced Python, NumPy & Vectorized Computation',
      resourceType: 'Practice',
      resourceUrl: 'https://numpy.org'
    },
    {
      name: 'Probability, Statistics & Linear Algebra for ML',
      category: 'fundamentals',
      requiredLevel: 88,
      priority: 'High',
      estimatedHours: 28,
      resourceTitle: 'Mathematics for Machine Learning (Deisenroth et al.)',
      resourceType: 'Documentation',
      resourceUrl: 'https://mml-book.github.io'
    },
    {
      name: 'Machine Learning Algorithms (Scikit-Learn)',
      category: 'core',
      requiredLevel: 90,
      priority: 'High',
      estimatedHours: 35,
      resourceTitle: 'Hands-On Machine Learning with Scikit-Learn & PyTorch',
      resourceType: 'Course',
      resourceUrl: 'https://scikit-learn.org'
    },
    {
      name: 'Deep Learning & Neural Networks (PyTorch)',
      category: 'framework',
      requiredLevel: 88,
      priority: 'High',
      estimatedHours: 42,
      resourceTitle: 'Deep Learning with PyTorch: A 60 Minute Blitz & Architectures',
      resourceType: 'Documentation',
      resourceUrl: 'https://pytorch.org'
    },
    {
      name: 'Natural Language Processing (NLP) & Transformers',
      category: 'framework',
      requiredLevel: 85,
      priority: 'High',
      estimatedHours: 30,
      resourceTitle: 'Hugging Face NLP & Transformers Specialization',
      resourceType: 'Course',
      resourceUrl: 'https://huggingface.co/course'
    },
    {
      name: 'Generative AI, LLMs & Vector DBs (RAG Pipelines)',
      category: 'core',
      requiredLevel: 84,
      priority: 'High',
      estimatedHours: 26,
      resourceTitle: 'Building Production RAG Systems with LangChain & LlamaIndex',
      resourceType: 'Video',
      resourceUrl: 'https://docs.langchain.com'
    },
    {
      name: 'Data Visualization & EDA (Matplotlib & Seaborn)',
      category: 'tools',
      requiredLevel: 82,
      priority: 'Medium',
      estimatedHours: 15,
      resourceTitle: 'Exploratory Data Analysis & Statistical Plotting with Matplotlib',
      resourceType: 'Documentation',
      resourceUrl: 'https://matplotlib.org'
    },
    {
      name: 'SQL & Data Wrangling for ML Pipelines',
      category: 'fundamentals',
      requiredLevel: 85,
      priority: 'High',
      estimatedHours: 20,
      resourceTitle: 'Advanced SQL Query Optimization & Feature Engineering',
      resourceType: 'Practice',
      resourceUrl: 'https://mode.com/sql-tutorial/'
    },
    {
      name: 'ML Model Deployment & MLOps (FastAPI, Docker, MLflow)',
      category: 'tools',
      requiredLevel: 84,
      priority: 'High',
      estimatedHours: 24,
      resourceTitle: 'Made With ML - MLOps Course & FastAPI Model Serving',
      resourceType: 'Course',
      resourceUrl: 'https://madewithml.com'
    }
  ],
  'Cloud & DevOps Engineer': [
    {
      name: 'Kubernetes & Container Orchestration',
      category: 'tools',
      requiredLevel: 88,
      priority: 'High',
      estimatedHours: 35,
      resourceTitle: 'Kubernetes Up & Running and CKA Curriculum',
      resourceType: 'Course',
      resourceUrl: 'https://kubernetes.io'
    },
    {
      name: 'Terraform & Infrastructure as Code',
      category: 'tools',
      requiredLevel: 82,
      priority: 'High',
      estimatedHours: 22,
      resourceTitle: 'HashiCorp Certified Terraform Associate',
      resourceType: 'Documentation',
      resourceUrl: 'https://terraform.io'
    },
    {
      name: 'Linux System Administration & Bash',
      category: 'fundamentals',
      requiredLevel: 85,
      priority: 'High',
      estimatedHours: 20,
      resourceTitle: 'The Linux Command Line by William Shotts',
      resourceType: 'Documentation',
      resourceUrl: 'https://linuxcommand.org'
    },
    {
      name: 'CI/CD Automation (GitHub Actions)',
      category: 'tools',
      requiredLevel: 80,
      priority: 'Medium',
      estimatedHours: 14,
      resourceTitle: 'Continuous Delivery and GitHub Actions Workflows',
      resourceType: 'Practice',
      resourceUrl: 'https://github.com/features/actions'
    }
  ],
  'Data Engineer': [
    {
      name: 'Apache Spark & Distributed Computing',
      category: 'core',
      requiredLevel: 86,
      priority: 'High',
      estimatedHours: 32,
      resourceTitle: 'Spark: The Definitive Guide',
      resourceType: 'Course',
      resourceUrl: 'https://spark.apache.org'
    },
    {
      name: 'SQL & Data Warehousing (Snowflake/BigQuery)',
      category: 'fundamentals',
      requiredLevel: 90,
      priority: 'High',
      estimatedHours: 24,
      resourceTitle: 'Advanced Data Modeling for Cloud Warehouses',
      resourceType: 'Documentation',
      resourceUrl: 'https://snowflake.com'
    },
    {
      name: 'Apache Kafka Event Streaming',
      category: 'tools',
      requiredLevel: 82,
      priority: 'High',
      estimatedHours: 20,
      resourceTitle: 'Kafka: The Definitive Guide by Confluent',
      resourceType: 'Documentation',
      resourceUrl: 'https://confluent.io'
    }
  ],
  'Systems / Embedded Engineer': [
    {
      name: 'C/C++ Memory Management & Pointers',
      category: 'core',
      requiredLevel: 92,
      priority: 'High',
      estimatedHours: 35,
      resourceTitle: 'Modern C++ Programming Techniques',
      resourceType: 'Course',
      resourceUrl: 'https://isocpp.org'
    },
    {
      name: 'Computer Architecture & Assembly',
      category: 'fundamentals',
      requiredLevel: 85,
      priority: 'High',
      estimatedHours: 30,
      resourceTitle: 'Computer Organization and Design by Patterson & Hennessy',
      resourceType: 'Documentation',
      resourceUrl: 'https://arm.com'
    }
  ],
  'Cybersecurity Analyst': [
    {
      name: 'Network Security & Packet Analysis',
      category: 'fundamentals',
      requiredLevel: 88,
      priority: 'High',
      estimatedHours: 28,
      resourceTitle: 'Wireshark Network Analysis Training',
      resourceType: 'Practice',
      resourceUrl: 'https://wireshark.org'
    },
    {
      name: 'OWASP Top 10 & Web Vulnerability Assessment',
      category: 'tools',
      requiredLevel: 85,
      priority: 'High',
      estimatedHours: 25,
      resourceTitle: 'PortSwigger Web Security Academy',
      resourceType: 'Practice',
      resourceUrl: 'https://portswigger.net/web-security'
    }
  ]
};

export function computeSkillGaps(profile: StudentProfile): SkillGapItem[] {
  const targetRole = profile?.targetRole || 'AI/ML Engineer';
  const benchmarks = ROLE_BENCHMARK_SKILLS[targetRole] || ROLE_BENCHMARK_SKILLS['AI/ML Engineer'];
  const profileSkills = Array.isArray(profile?.skills) ? profile.skills : [];
  
  return benchmarks.map(bench => {
    // Find matching skill in profile
    const existing = profileSkills.find(
      s => s.name.toLowerCase().includes(bench.name.toLowerCase()) || 
           bench.name.toLowerCase().includes(s.name.toLowerCase())
    );

    const currentLevel = existing ? existing.level : 20; // baseline if not mentioned
    const gap = Math.max(bench.requiredLevel - currentLevel, 0);

    return {
      skill: bench.name,
      category: bench.category,
      requiredLevel: bench.requiredLevel,
      currentLevel,
      gap,
      priority: bench.priority,
      estimatedHours: Math.round((gap / 100) * bench.estimatedHours + (gap > 0 ? 4 : 0)),
      recommendedResource: {
        title: bench.resourceTitle,
        type: bench.resourceType,
        url: bench.resourceUrl
      }
    };
  }).sort((a, b) => b.gap - a.gap);
}
