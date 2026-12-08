import { StudentProfile, JobRole, SkillGapItem, RoadmapPhase, RecommendedProject } from '../types';

interface RoleBenchmarkSkill {
  name: string;
  aliases: string[];
  category: 'core' | 'framework' | 'fundamentals' | 'tools';
  requiredLevel: number;
  priority: 'High' | 'Medium' | 'Low';
  estimatedHours: number;
  resourceTitle: string;
  resourceType: 'Course' | 'Documentation' | 'Practice' | 'Video';
  resourceUrl: string;
}

const FULL_STACK_BENCHMARKS: RoleBenchmarkSkill[] = [
  {
    name: 'Data Structures & Algorithms',
    aliases: ['dsa', 'algorithms', 'data structures', 'leetcode', 'competitive programming'],
    category: 'core',
    requiredLevel: 85,
    priority: 'High',
    estimatedHours: 40,
    resourceTitle: 'Striver SDE Sheet & Blind 75 Must Do Problems',
    resourceType: 'Practice',
    resourceUrl: 'https://takeuforward.org'
  },
  {
    name: 'React & TypeScript Frontend',
    aliases: ['react', 'next.js', 'nextjs', 'typescript', 'javascript', 'frontend', 'html', 'css', 'tailwind'],
    category: 'framework',
    requiredLevel: 85,
    priority: 'High',
    estimatedHours: 22,
    resourceTitle: 'React Official Docs & TypeScript Handbook',
    resourceType: 'Documentation',
    resourceUrl: 'https://react.dev'
  },
  {
    name: 'Node.js, Express & REST APIs',
    aliases: ['node', 'node.js', 'nodejs', 'express', 'rest', 'backend', 'api', 'graphql', 'spring boot', 'django'],
    category: 'framework',
    requiredLevel: 85,
    priority: 'High',
    estimatedHours: 22,
    resourceTitle: 'Building Production APIs with Node.js & Express',
    resourceType: 'Course',
    resourceUrl: 'https://nodejs.org'
  },
  {
    name: 'PostgreSQL / MongoDB & SQL',
    aliases: ['sql', 'postgresql', 'postgres', 'mysql', 'mongodb', 'database', 'dbms', 'prisma'],
    category: 'fundamentals',
    requiredLevel: 82,
    priority: 'High',
    estimatedHours: 18,
    resourceTitle: 'Use The Index, Luke! - SQL & Database Modeling',
    resourceType: 'Documentation',
    resourceUrl: 'https://use-the-index-luke.com'
  },
  {
    name: 'System Design (LLD / HLD)',
    aliases: ['system design', 'lld', 'hld', 'architecture', 'microservices', 'distributed'],
    category: 'fundamentals',
    requiredLevel: 80,
    priority: 'High',
    estimatedHours: 26,
    resourceTitle: 'System Design Primer & Architecture Patterns',
    resourceType: 'Documentation',
    resourceUrl: 'https://github.com/donnemartin/system-design-primer'
  },
  {
    name: 'Docker, Git & CI/CD',
    aliases: ['docker', 'git', 'github', 'ci/cd', 'aws', 'cloud', 'devops', 'redis', 'linux'],
    category: 'tools',
    requiredLevel: 75,
    priority: 'Medium',
    estimatedHours: 14,
    resourceTitle: 'Docker & GitHub Actions Deployment Guide',
    resourceType: 'Video',
    resourceUrl: 'https://docs.docker.com'
  }
];

const AI_ML_BENCHMARKS: RoleBenchmarkSkill[] = [
  {
    name: 'Python & Scientific Computing (NumPy, Pandas)',
    aliases: ['python', 'numpy', 'pandas', 'scipy'],
    category: 'core',
    requiredLevel: 90,
    priority: 'High',
    estimatedHours: 24,
    resourceTitle: 'Advanced Python, NumPy & Vectorized Computation',
    resourceType: 'Practice',
    resourceUrl: 'https://numpy.org'
  },
  {
    name: 'Probability, Statistics & Linear Algebra',
    aliases: ['statistics', 'probability', 'linear algebra', 'math', 'mathematics'],
    category: 'fundamentals',
    requiredLevel: 85,
    priority: 'High',
    estimatedHours: 26,
    resourceTitle: 'Mathematics for Machine Learning (Deisenroth et al.)',
    resourceType: 'Documentation',
    resourceUrl: 'https://mml-book.github.io'
  },
  {
    name: 'Machine Learning Algorithms (Scikit-Learn)',
    aliases: ['machine learning', 'ml', 'scikit-learn', 'sklearn', 'xgboost', 'feature engineering'],
    category: 'core',
    requiredLevel: 88,
    priority: 'High',
    estimatedHours: 32,
    resourceTitle: 'Hands-On Machine Learning with Scikit-Learn',
    resourceType: 'Course',
    resourceUrl: 'https://scikit-learn.org'
  },
  {
    name: 'Deep Learning & PyTorch / TensorFlow',
    aliases: ['deep learning', 'pytorch', 'tensorflow', 'keras', 'neural networks', 'cnn', 'computer vision'],
    category: 'framework',
    requiredLevel: 85,
    priority: 'High',
    estimatedHours: 36,
    resourceTitle: 'Deep Learning with PyTorch Official Tutorials',
    resourceType: 'Documentation',
    resourceUrl: 'https://pytorch.org'
  },
  {
    name: 'NLP, Transformers & Generative AI (RAG)',
    aliases: ['nlp', 'transformers', 'llm', 'genai', 'generative ai', 'rag', 'langchain', 'hugging face'],
    category: 'framework',
    requiredLevel: 82,
    priority: 'High',
    estimatedHours: 28,
    resourceTitle: 'Hugging Face NLP & Production RAG Course',
    resourceType: 'Course',
    resourceUrl: 'https://huggingface.co/course'
  },
  {
    name: 'SQL & Data Wrangling',
    aliases: ['sql', 'postgresql', 'mysql', 'database', 'matplotlib', 'seaborn', 'eda'],
    category: 'fundamentals',
    requiredLevel: 80,
    priority: 'Medium',
    estimatedHours: 16,
    resourceTitle: 'SQL for Data Science & Feature Engineering',
    resourceType: 'Practice',
    resourceUrl: 'https://mode.com/sql-tutorial/'
  },
  {
    name: 'MLOps & Model Serving (FastAPI, Docker)',
    aliases: ['mlops', 'fastapi', 'docker', 'mlflow', 'flask', 'deployment', 'aws'],
    category: 'tools',
    requiredLevel: 80,
    priority: 'High',
    estimatedHours: 22,
    resourceTitle: 'Made With ML - MLOps & FastAPI Serving',
    resourceType: 'Course',
    resourceUrl: 'https://madewithml.com'
  }
];

const SDE_BENCHMARKS: RoleBenchmarkSkill[] = [
  {
    name: 'Data Structures & Algorithms',
    aliases: ['dsa', 'algorithms', 'data structures', 'leetcode', 'competitive programming'],
    category: 'core',
    requiredLevel: 92,
    priority: 'High',
    estimatedHours: 45,
    resourceTitle: 'Striver SDE Sheet & NeetCode 150',
    resourceType: 'Practice',
    resourceUrl: 'https://takeuforward.org'
  },
  {
    name: 'Core Programming (C++ / Java / Python)',
    aliases: ['c++', 'cpp', 'java', 'python', 'go', 'golang', 'c#', 'oops', 'oop'],
    category: 'core',
    requiredLevel: 88,
    priority: 'High',
    estimatedHours: 24,
    resourceTitle: 'Modern C++ / Java Concurrency & OOPS Deep Dive',
    resourceType: 'Documentation',
    resourceUrl: 'https://cppreference.com'
  },
  {
    name: 'System Design (LLD & HLD)',
    aliases: ['system design', 'lld', 'hld', 'microservices', 'distributed systems', 'caching', 'redis'],
    category: 'fundamentals',
    requiredLevel: 84,
    priority: 'High',
    estimatedHours: 28,
    resourceTitle: 'System Design Primer & Distributed Systems',
    resourceType: 'Documentation',
    resourceUrl: 'https://github.com/donnemartin/system-design-primer'
  },
  {
    name: 'Operating Systems & Computer Networks',
    aliases: ['os', 'operating systems', 'cn', 'computer networks', 'networking', 'linux', 'multithreading'],
    category: 'fundamentals',
    requiredLevel: 82,
    priority: 'High',
    estimatedHours: 20,
    resourceTitle: 'OSTEP: Operating Systems Three Easy Pieces',
    resourceType: 'Course',
    resourceUrl: 'https://pages.cs.wisc.edu/~remzi/OSTEP/'
  },
  {
    name: 'DBMS & SQL Query Optimization',
    aliases: ['sql', 'dbms', 'postgresql', 'mysql', 'database', 'mongodb'],
    category: 'fundamentals',
    requiredLevel: 82,
    priority: 'High',
    estimatedHours: 18,
    resourceTitle: 'Database Internals & SQL Indexing Guide',
    resourceType: 'Documentation',
    resourceUrl: 'https://use-the-index-luke.com'
  },
  {
    name: 'Backend APIs, Git & Testing',
    aliases: ['rest', 'api', 'node.js', 'spring boot', 'fastapi', 'git', 'docker', 'testing', 'ci/cd'],
    category: 'tools',
    requiredLevel: 78,
    priority: 'Medium',
    estimatedHours: 16,
    resourceTitle: 'Backend Engineering & Automated Testing Essentials',
    resourceType: 'Practice',
    resourceUrl: 'https://roadmap.sh/backend'
  }
];

const DATA_ANALYST_BENCHMARKS: RoleBenchmarkSkill[] = [
  {
    name: 'SQL & Relational Querying',
    aliases: ['sql', 'mysql', 'postgresql', 'bigquery', 'snowflake', 'database'],
    category: 'core',
    requiredLevel: 90,
    priority: 'High',
    estimatedHours: 24,
    resourceTitle: 'Mode SQL Analytics & Window Functions Mastery',
    resourceType: 'Practice',
    resourceUrl: 'https://mode.com/sql-tutorial/'
  },
  {
    name: 'Python (Pandas & NumPy) for Analysis',
    aliases: ['python', 'pandas', 'numpy', 'jupyter', 'data cleaning'],
    category: 'core',
    requiredLevel: 84,
    priority: 'High',
    estimatedHours: 24,
    resourceTitle: 'Python for Data Analysis by Wes McKinney',
    resourceType: 'Course',
    resourceUrl: 'https://pandas.pydata.org'
  },
  {
    name: 'BI Dashboards (Power BI / Tableau)',
    aliases: ['power bi', 'powerbi', 'tableau', 'looker', 'data visualization', 'dashboard', 'matplotlib', 'seaborn'],
    category: 'tools',
    requiredLevel: 85,
    priority: 'High',
    estimatedHours: 22,
    resourceTitle: 'Power BI & Tableau Interactive Dashboard Design',
    resourceType: 'Course',
    resourceUrl: 'https://learn.microsoft.com/en-us/power-bi/'
  },
  {
    name: 'Advanced Excel & Business Modeling',
    aliases: ['excel', 'spreadsheets', 'google sheets', 'pivot tables', 'vba'],
    category: 'tools',
    requiredLevel: 85,
    priority: 'High',
    estimatedHours: 16,
    resourceTitle: 'Excel Analytics, Pivot Tables & Power Query',
    resourceType: 'Video',
    resourceUrl: 'https://support.microsoft.com/excel'
  },
  {
    name: 'Statistics, Hypothesis & A/B Testing',
    aliases: ['statistics', 'probability', 'a/b testing', 'hypothesis', 'experimentation', 'eda'],
    category: 'fundamentals',
    requiredLevel: 82,
    priority: 'High',
    estimatedHours: 20,
    resourceTitle: 'Practical Statistics for Data Analysts',
    resourceType: 'Documentation',
    resourceUrl: 'https://www.khanacademy.org/math/statistics-probability'
  },
  {
    name: 'Data Storytelling & ETL Basics',
    aliases: ['etl', 'dbt', 'airflow', 'communication', 'reporting', 'storytelling'],
    category: 'fundamentals',
    requiredLevel: 78,
    priority: 'Medium',
    estimatedHours: 14,
    resourceTitle: 'Storytelling with Data & KPI Metric Frameworks',
    resourceType: 'Documentation',
    resourceUrl: 'https://www.storytellingwithdata.com'
  }
];

export const ROLE_BENCHMARK_SKILLS: Record<JobRole, RoleBenchmarkSkill[]> = {
  'Full Stack Developer': FULL_STACK_BENCHMARKS,
  'Full Stack Software Engineer': FULL_STACK_BENCHMARKS,
  'AI/ML Engineer': AI_ML_BENCHMARKS,
  'Machine Learning / AI Engineer': AI_ML_BENCHMARKS,
  'Software Development Engineer (SDE)': SDE_BENCHMARKS,
  'Data Analyst': DATA_ANALYST_BENCHMARKS,
  'Cloud & DevOps Engineer': [
    {
      name: 'Docker & Kubernetes Orchestration',
      aliases: ['docker', 'kubernetes', 'k8s', 'containers'],
      category: 'tools',
      requiredLevel: 88,
      priority: 'High',
      estimatedHours: 32,
      resourceTitle: 'Kubernetes Up & Running and CKA Curriculum',
      resourceType: 'Course',
      resourceUrl: 'https://kubernetes.io'
    },
    {
      name: 'AWS / GCP Cloud Architecture',
      aliases: ['aws', 'gcp', 'azure', 'cloud', 'ec2', 's3'],
      category: 'core',
      requiredLevel: 85,
      priority: 'High',
      estimatedHours: 28,
      resourceTitle: 'AWS Solutions Architect Core Services Guide',
      resourceType: 'Documentation',
      resourceUrl: 'https://aws.amazon.com/training/'
    },
    {
      name: 'Terraform & Infrastructure as Code',
      aliases: ['terraform', 'iac', 'ansible', 'cloudformation'],
      category: 'tools',
      requiredLevel: 82,
      priority: 'High',
      estimatedHours: 22,
      resourceTitle: 'HashiCorp Certified Terraform Associate',
      resourceType: 'Documentation',
      resourceUrl: 'https://developer.hashicorp.com/terraform'
    },
    {
      name: 'Linux Administration & Shell Scripting',
      aliases: ['linux', 'bash', 'shell', 'networking', 'os'],
      category: 'fundamentals',
      requiredLevel: 85,
      priority: 'High',
      estimatedHours: 20,
      resourceTitle: 'The Linux Command Line & Networking Basics',
      resourceType: 'Documentation',
      resourceUrl: 'https://linuxcommand.org'
    },
    {
      name: 'CI/CD & Observability (GitHub Actions, Prometheus)',
      aliases: ['ci/cd', 'github actions', 'jenkins', 'prometheus', 'grafana', 'git'],
      category: 'tools',
      requiredLevel: 80,
      priority: 'Medium',
      estimatedHours: 16,
      resourceTitle: 'CI/CD Pipelines & Monitoring with Prometheus/Grafana',
      resourceType: 'Practice',
      resourceUrl: 'https://github.com/features/actions'
    }
  ],
  'Data Engineer': [
    {
      name: 'SQL & Data Warehousing (Snowflake / BigQuery)',
      aliases: ['sql', 'snowflake', 'bigquery', 'postgresql', 'data warehousing', 'data modeling'],
      category: 'fundamentals',
      requiredLevel: 90,
      priority: 'High',
      estimatedHours: 24,
      resourceTitle: 'Advanced SQL & Cloud Data Warehouse Modeling',
      resourceType: 'Documentation',
      resourceUrl: 'https://docs.snowflake.com'
    },
    {
      name: 'Python & ETL Pipeline Engineering',
      aliases: ['python', 'etl', 'pandas', 'dbt', 'airflow'],
      category: 'core',
      requiredLevel: 86,
      priority: 'High',
      estimatedHours: 26,
      resourceTitle: 'Apache Airflow & dbt Production ETL Guide',
      resourceType: 'Course',
      resourceUrl: 'https://airflow.apache.org'
    },
    {
      name: 'Apache Spark & Distributed Processing',
      aliases: ['spark', 'apache spark', 'pyspark', 'hadoop', 'distributed'],
      category: 'core',
      requiredLevel: 86,
      priority: 'High',
      estimatedHours: 32,
      resourceTitle: 'Spark: The Definitive Guide',
      resourceType: 'Course',
      resourceUrl: 'https://spark.apache.org'
    },
    {
      name: 'Apache Kafka & Event Streaming',
      aliases: ['kafka', 'streaming', 'pubsub', 'kinesis'],
      category: 'tools',
      requiredLevel: 82,
      priority: 'High',
      estimatedHours: 20,
      resourceTitle: 'Kafka: The Definitive Guide by Confluent',
      resourceType: 'Documentation',
      resourceUrl: 'https://developer.confluent.io'
    },
    {
      name: 'Cloud Storage & Docker (AWS S3 / GCP)',
      aliases: ['aws', 's3', 'gcp', 'docker', 'linux', 'git'],
      category: 'tools',
      requiredLevel: 78,
      priority: 'Medium',
      estimatedHours: 16,
      resourceTitle: 'Data Lakes on AWS S3 & Containerized Pipelines',
      resourceType: 'Documentation',
      resourceUrl: 'https://aws.amazon.com/big-data/'
    }
  ],
  'Systems / Embedded Engineer': [
    {
      name: 'C / C++ & Memory Management',
      aliases: ['c', 'c++', 'cpp', 'pointers', 'memory'],
      category: 'core',
      requiredLevel: 92,
      priority: 'High',
      estimatedHours: 35,
      resourceTitle: 'Modern C++ & Low-Level Memory Management',
      resourceType: 'Course',
      resourceUrl: 'https://isocpp.org'
    },
    {
      name: 'Operating Systems, Multithreading & Linux Kernel',
      aliases: ['os', 'operating systems', 'linux', 'kernel', 'multithreading', 'rtos'],
      category: 'fundamentals',
      requiredLevel: 88,
      priority: 'High',
      estimatedHours: 30,
      resourceTitle: 'Linux Kernel Development & RTOS Concepts',
      resourceType: 'Documentation',
      resourceUrl: 'https://kernel.org'
    },
    {
      name: 'Computer Architecture & Embedded Microcontrollers',
      aliases: ['arm', 'assembly', 'microcontrollers', 'embedded', 'drivers', 'hardware'],
      category: 'fundamentals',
      requiredLevel: 85,
      priority: 'High',
      estimatedHours: 28,
      resourceTitle: 'Computer Organization and Embedded Systems',
      resourceType: 'Documentation',
      resourceUrl: 'https://developer.arm.com'
    },
    {
      name: 'Networking, Sockets & Debugging (GDB)',
      aliases: ['sockets', 'networking', 'gdb', 'dsa', 'algorithms'],
      category: 'tools',
      requiredLevel: 80,
      priority: 'Medium',
      estimatedHours: 18,
      resourceTitle: 'Beej Guide to Network Programming & GDB Debugging',
      resourceType: 'Practice',
      resourceUrl: 'https://beej.us/guide/bgnet/'
    }
  ],
  'Cybersecurity Analyst': [
    {
      name: 'Network Security & Packet Analysis',
      aliases: ['networking', 'network security', 'wireshark', 'tcp/ip', 'firewalls'],
      category: 'fundamentals',
      requiredLevel: 88,
      priority: 'High',
      estimatedHours: 28,
      resourceTitle: 'Wireshark Network Analysis & TCP/IP Security',
      resourceType: 'Practice',
      resourceUrl: 'https://www.wireshark.org'
    },
    {
      name: 'OWASP Top 10 & Web Application Security',
      aliases: ['owasp', 'burp suite', 'penetration testing', 'pentesting', 'web security', 'vulnerability'],
      category: 'tools',
      requiredLevel: 85,
      priority: 'High',
      estimatedHours: 25,
      resourceTitle: 'PortSwigger Web Security Academy',
      resourceType: 'Practice',
      resourceUrl: 'https://portswigger.net/web-security'
    },
    {
      name: 'SIEM, SOC Operations & Threat Detection',
      aliases: ['siem', 'soc', 'splunk', 'incident response', 'logging'],
      category: 'tools',
      requiredLevel: 82,
      priority: 'High',
      estimatedHours: 22,
      resourceTitle: 'SOC Analyst & Splunk SIEM Fundamentals',
      resourceType: 'Course',
      resourceUrl: 'https://tryhackme.com'
    },
    {
      name: 'Linux, Cryptography & Python Scripting',
      aliases: ['linux', 'python', 'cryptography', 'bash', 'security'],
      category: 'core',
      requiredLevel: 82,
      priority: 'Medium',
      estimatedHours: 20,
      resourceTitle: 'Linux Security & Python Automation for Defenders',
      resourceType: 'Practice',
      resourceUrl: 'https://overthewire.org'
    }
  ]
};

export const SUGGESTED_SKILLS_BY_ROLE: Record<JobRole, string[]> = {
  'Full Stack Developer': [
    'JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Tailwind CSS', 'REST APIs', 'Git', 'Docker', 'DSA', 'System Design'
  ],
  'Full Stack Software Engineer': [
    'JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js', 'Express', 'PostgreSQL', 'Redis', 'REST APIs', 'GraphQL', 'Git', 'Docker', 'DSA', 'System Design'
  ],
  'AI/ML Engineer': [
    'Python', 'NumPy', 'Pandas', 'Scikit-Learn', 'PyTorch', 'TensorFlow', 'SQL', 'Statistics', 'NLP', 'Transformers', 'Generative AI / RAG', 'FastAPI', 'Docker', 'DSA'
  ],
  'Machine Learning / AI Engineer': [
    'Python', 'NumPy', 'Pandas', 'Scikit-Learn', 'PyTorch', 'TensorFlow', 'SQL', 'Statistics', 'NLP', 'Transformers', 'MLOps', 'FastAPI', 'Docker', 'DSA'
  ],
  'Software Development Engineer (SDE)': [
    'DSA', 'C++', 'Java', 'Python', 'System Design', 'SQL', 'DBMS', 'Operating Systems', 'Computer Networks', 'Git', 'REST APIs', 'Docker', 'OOPS', 'Multithreading'
  ],
  'Data Analyst': [
    'SQL', 'Python', 'Pandas', 'NumPy', 'Excel', 'Power BI', 'Tableau', 'Statistics', 'A/B Testing', 'Data Visualization', 'PostgreSQL', 'ETL'
  ],
  'Cloud & DevOps Engineer': [
    'Linux', 'Docker', 'Kubernetes', 'AWS', 'Terraform', 'CI/CD', 'GitHub Actions', 'Bash', 'Networking', 'Prometheus', 'Grafana', 'Python'
  ],
  'Data Engineer': [
    'Python', 'SQL', 'Apache Spark', 'Apache Kafka', 'Airflow', 'Snowflake', 'dbt', 'PostgreSQL', 'AWS S3', 'Docker', 'Data Modeling'
  ],
  'Systems / Embedded Engineer': [
    'C', 'C++', 'Linux Kernel', 'RTOS', 'Operating Systems', 'Multithreading', 'Computer Architecture', 'Sockets', 'GDB', 'Microcontrollers'
  ],
  'Cybersecurity Analyst': [
    'Network Security', 'Linux', 'Wireshark', 'OWASP Top 10', 'Burp Suite', 'SIEM', 'Splunk', 'Penetration Testing', 'Cryptography', 'Python'
  ]
};

function findMatchingUserSkillLevel(profile: StudentProfile, bench: RoleBenchmarkSkill): number {
  const profileSkills = Array.isArray(profile?.skills) ? profile.skills : [];
  if (profileSkills.length === 0) return 0;

  const benchNameLower = bench.name.toLowerCase();
  let bestLevel = 0;

  for (const s of profileSkills) {
    const userSkillLower = (s.name || '').trim().toLowerCase();
    if (!userSkillLower) continue;

    const exactOrSubstring =
      userSkillLower.includes(benchNameLower) ||
      benchNameLower.includes(userSkillLower);

    const aliasMatch = bench.aliases.some(alias => {
      const a = alias.toLowerCase();
      return userSkillLower === a || userSkillLower.includes(a) || (userSkillLower.length >= 3 && a.includes(userSkillLower));
    });

    if (exactOrSubstring || aliasMatch) {
      bestLevel = Math.max(bestLevel, s.level || 0);
    }
  }

  return bestLevel;
}

export function computeSkillGaps(profile: StudentProfile): SkillGapItem[] {
  const targetRole = profile?.targetRole || 'Full Stack Developer';
  const benchmarks = ROLE_BENCHMARK_SKILLS[targetRole] || ROLE_BENCHMARK_SKILLS['Full Stack Developer'];

  return benchmarks.map(bench => {
    const currentLevel = findMatchingUserSkillLevel(profile, bench);
    const gap = Math.max(bench.requiredLevel - currentLevel, 0);

    return {
      skill: bench.name,
      category: bench.category,
      requiredLevel: bench.requiredLevel,
      currentLevel,
      gap,
      priority: bench.priority,
      estimatedHours: gap > 0 ? Math.max(4, Math.round((gap / 100) * bench.estimatedHours)) : 0,
      recommendedResource: {
        title: bench.resourceTitle,
        type: bench.resourceType,
        url: bench.resourceUrl
      }
    };
  }).sort((a, b) => b.gap - a.gap);
}

/**
 * Returns 0-100 role-specific skill readiness score by comparing the student's actual
 * skills against the benchmark skills for their target role.
 */
export function computeRoleSkillReadiness(profile: Partial<StudentProfile>, roleOverride?: JobRole): number {
  const role = roleOverride || profile?.targetRole || 'Full Stack Developer';
  const tempProfile = { ...profile, targetRole: role } as StudentProfile;
  const gaps = computeSkillGaps(tempProfile);
  if (gaps.length === 0) return 0;

  const totalRatio = gaps.reduce((sum, g) => {
    const ratio = Math.min(g.currentLevel / Math.max(g.requiredLevel, 1), 1);
    return sum + ratio;
  }, 0);

  return Math.round((totalRatio / gaps.length) * 100);
}

export function computeDynamicRoleMatch(profile: StudentProfile, role: JobRole): number {
  const skillScore = computeRoleSkillReadiness(profile, role);
  const dsaBonus = Math.min((profile.problemsSolved || 0) / 300, 1) * 15;
  const cgpaBonus = Math.min(Math.max(((profile.cgpa || 0) - 5) / 5, 0), 1) * 10;
  return Math.round(Math.min(Math.max(skillScore * 0.75 + dsaBonus + cgpaBonus, 10), 99));
}

/**
 * Dynamically generates a step-by-step personalized learning roadmap strictly based on
 * the student's selected target role and computed missing skills. All tasks start unchecked (false).
 */
export function generateDynamicRoadmap(profile: StudentProfile): RoadmapPhase[] {
  const role = profile?.targetRole || 'Full Stack Developer';
  const gaps = computeSkillGaps(profile);

  const highGapSkills = gaps.filter(g => g.gap >= 30);
  const mediumGapSkills = gaps.filter(g => g.gap > 0 && g.gap < 30);
  const masteredOrAll = gaps;

  // Phase 1: Close highest-priority missing core skills
  const phase1Source = highGapSkills.length > 0 ? highGapSkills.slice(0, 3) : masteredOrAll.slice(0, 3);
  const phase1Tasks = phase1Source.map((g, idx) => ({
    id: `dyn_p1_${idx + 1}`,
    title: g.currentLevel === 0 ? `Learn ${g.skill} from Scratch` : `Strengthen ${g.skill} (${g.currentLevel}% → ${g.requiredLevel}%)`,
    description: g.currentLevel === 0
      ? `You haven't added ${g.skill} to your profile yet. Build foundational fluency required for ${role} screening rounds.`
      : `Close the ${g.gap}% skill gap in ${g.skill} to meet hiring bar benchmarks for ${role}.`,
    completed: false,
    estimatedHours: Math.max(6, g.estimatedHours || 10),
    resourceTitle: g.recommendedResource.title,
    resourceUrl: g.recommendedResource.url,
    type: g.category === 'core' ? ('coding' as const) : ('concept' as const),
  }));

  // Phase 2: Remaining technical gaps + DSA problem-solving target
  const remainingGaps = [...highGapSkills.slice(3), ...mediumGapSkills].slice(0, 2);
  const dsaTarget = profile.problemsSolved < 150 ? 150 : profile.problemsSolved < 300 ? 300 : profile.problemsSolved + 50;
  const phase2Tasks = [
    ...remainingGaps.map((g, idx) => ({
      id: `dyn_p2_${idx + 1}`,
      title: `Master ${g.skill} for Production Readiness`,
      description: `Close your remaining ${g.gap}% gap in ${g.skill} through hands-on labs and documentation.`,
      completed: false,
      estimatedHours: Math.max(6, g.estimatedHours || 8),
      resourceTitle: g.recommendedResource.title,
      resourceUrl: g.recommendedResource.url,
      type: 'concept' as const,
    })),
    {
      id: 'dyn_p2_dsa',
      title: `Reach ${dsaTarget}+ Solved DSA & Algorithmic Problems`,
      description: `You currently have ${profile.problemsSolved || 0} problems logged. Practice Arrays, Trees, Graphs, and Dynamic Programming to clear Online Assessments.`,
      completed: false,
      estimatedHours: 16,
      resourceTitle: 'NeetCode 150 & Striver SDE Sheet',
      resourceUrl: 'https://takeuforward.org',
      type: 'coding' as const,
    }
  ];

  // Phase 3: Role-specific capstone project & ATS resume alignment
  const topMissingNames = gaps.filter(g => g.gap > 0).slice(0, 3).map(g => g.skill.split('(')[0].trim());
  const phase3Tasks = [
    {
      id: 'dyn_p3_proj',
      title: `Build & Deploy a Production ${role} Capstone Project`,
      description: topMissingNames.length > 0
        ? `Apply ${topMissingNames.join(', ')} in a live deployed project with GitHub README, architecture diagram, and measurable benchmarks.`
        : `Ship a scalable ${role} capstone with production deployment, telemetry, and automated tests.`,
      completed: false,
      estimatedHours: 18,
      resourceTitle: `CareerAI ${role} Project Blueprints`,
      resourceUrl: '#projects',
      type: 'project' as const,
    },
    {
      id: 'dyn_p3_resume',
      title: `Optimize Resume ATS Score above 80% for ${role}`,
      description: `Paste your resume in the Resume ATS Analyzer, add missing ${role} keywords, and quantify project results with metrics.`,
      completed: false,
      estimatedHours: 5,
      resourceTitle: 'CareerAI Resume ATS Analyzer',
      resourceUrl: '#resume',
      type: 'project' as const,
    },
    {
      id: 'dyn_p3_mock',
      title: `Complete 3 Timed ${role} Mock Technical Interviews`,
      description: `Practice explaining your projects, trade-offs, and core ${role} fundamentals under timed interview pressure.`,
      completed: false,
      estimatedHours: 6,
      resourceTitle: 'CareerAI Mock Interview Simulator',
      resourceUrl: '#mock',
      type: 'mock' as const,
    }
  ];

  return [
    {
      phaseNumber: 1,
      phaseTitle: `Core ${role} Foundations & Priority Skill Gaps`,
      durationWeeks: 'Weeks 1 - 3',
      goal: `Close your highest-priority missing skills for ${role} based on your current profile.`,
      tasks: phase1Tasks,
    },
    {
      phaseNumber: 2,
      phaseTitle: 'Applied Specialization & DSA Assessment Readiness',
      durationWeeks: 'Weeks 4 - 6',
      goal: `Build Online Assessment problem-solving speed and reinforce secondary ${role} skills.`,
      tasks: phase2Tasks,
    },
    {
      phaseNumber: 3,
      phaseTitle: 'Capstone Deployment, ATS Optimization & Interviews',
      durationWeeks: 'Weeks 7 - 9',
      goal: `Convert your skills into deployed proof-of-work, a 80+ ATS resume, and interview-ready confidence.`,
      tasks: phase3Tasks,
    }
  ];
}

/**
 * Dynamically recommends capstone projects strictly tailored to the user's target role
 * and missing skills across all supported roles.
 */
export function generateDynamicProjects(profile: StudentProfile): RecommendedProject[] {
  const role = profile?.targetRole || 'Full Stack Developer';
  const gaps = computeSkillGaps(profile);
  const topGapSkill = gaps[0]?.skill || role;

  const catalogByRole: Record<string, RecommendedProject[]> = {
    fullstack: [
      {
        id: 'fs_1',
        title: 'Real-Time Collaborative Workspace & Task Engine',
        badge: 'Full-Stack Star',
        difficulty: 'Intermediate',
        estimatedWeeks: 3,
        overview: 'Build a multi-user SaaS workspace with role-based auth, real-time WebSocket updates, PostgreSQL schema migrations, and Redis caching.',
        technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'],
        keyArchitecturePoints: [
          'JWT + refresh token session security with strict per-tenant data isolation',
          'Optimistic UI updates synced via WebSockets and Redis pub/sub',
          'Indexed PostgreSQL queries with pagination and rate-limited REST APIs'
        ],
        resumeBulletExample: 'Engineered multi-tenant React/TypeScript & Node.js workspace supporting 500+ concurrent WebSocket sessions with Redis caching and sub-40ms API latency.',
        recruiterTakeaway: `Directly strengthens your ${topGapSkill} profile with end-to-end production full-stack engineering proof.`,
        githubTemplatePrompt: 'React + TypeScript + Node.js + PostgreSQL + Redis real-time collaborative workspace with Docker Compose'
      },
      {
        id: 'fs_2',
        title: 'High-Throughput E-Commerce Checkout & Inventory API',
        badge: 'System Architecture',
        difficulty: 'Advanced',
        estimatedWeeks: 4,
        overview: 'Architect a fault-tolerant checkout backend preventing overselling with database row locks, idempotent payment webhooks, and CI/CD pipelines.',
        technologies: ['Node.js', 'Express', 'PostgreSQL', 'TypeScript', 'Docker', 'GitHub Actions'],
        keyArchitecturePoints: [
          'ACID transactions and idempotency keys preventing duplicate order charges',
          'Automated unit & integration test suite running in GitHub Actions CI',
          'Containerized deployment with health checks and structured API logging'
        ],
        resumeBulletExample: 'Built idempotent checkout microservice in Node.js & PostgreSQL handling 1,000+ concurrent inventory updates with zero race-condition oversells.',
        recruiterTakeaway: 'Demonstrates backend reliability, concurrency handling, and database mastery prized by product companies.',
        githubTemplatePrompt: 'Node.js TypeScript e-commerce transactional checkout API with PostgreSQL locks and Jest tests'
      },
      {
        id: 'fs_3',
        title: 'API Analytics & Uptime Monitoring Dashboard',
        badge: 'High Recruiter Impact',
        difficulty: 'Intermediate',
        estimatedWeeks: 3,
        overview: 'Create an automated endpoint monitor that pings user services on schedules, computes p95 latency percentiles, and renders live SLA charts.',
        technologies: ['React', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'REST API', 'Docker'],
        keyArchitecturePoints: [
          'Background cron worker pool recording HTTP status codes and response latency',
          'Time-series SQL aggregations powering p50/p95/p99 uptime dashboards',
          'Alert webhook dispatcher with failure cooldown deduplication'
        ],
        resumeBulletExample: 'Developed full-stack API monitoring platform tracking 200+ endpoints with p95 latency telemetry and automated incident alerting.',
        recruiterTakeaway: 'Shows strong product sense, clean frontend data visualization, and background worker architecture.',
        githubTemplatePrompt: 'React + Node.js API uptime monitor with PostgreSQL time-series aggregations and alert webhooks'
      }
    ],
    aiml: [
      {
        id: 'ai_1',
        title: 'Production RAG Knowledge Assistant with Hybrid Search',
        badge: 'Generative AI Star',
        difficulty: 'Advanced',
        estimatedWeeks: 3,
        overview: 'Build a Retrieval-Augmented Generation pipeline combining BM25 + dense vector embeddings, cross-encoder reranking, and evaluation metrics.',
        technologies: ['Python', 'FastAPI', 'PyTorch', 'Vector DB', 'LangChain', 'Docker'],
        keyArchitecturePoints: [
          'Hybrid dense + sparse retrieval with chunk overlap tuning and metadata filtering',
          'FastAPI async inference endpoint with Pydantic schema validation',
          'Automated retrieval precision/recall benchmark suite on domain documents'
        ],
        resumeBulletExample: 'Architected hybrid RAG pipeline in Python & FastAPI achieving 92% retrieval precision and sub-200ms query latency across 10k+ indexed document chunks.',
        recruiterTakeaway: `Directly closes gaps in ${topGapSkill} while proving modern production LLM engineering capability.`,
        githubTemplatePrompt: 'FastAPI + Python hybrid RAG pipeline with vector search, reranking, and Docker deployment'
      },
      {
        id: 'ai_2',
        title: 'End-to-End Tabular ML Pipeline with Drift Monitoring',
        badge: 'MLOps & Systems',
        difficulty: 'Intermediate',
        estimatedWeeks: 3,
        overview: 'Train, validate, and serve a Scikit-Learn / XGBoost prediction model via FastAPI with automated experiment tracking and data drift detection.',
        technologies: ['Python', 'Scikit-Learn', 'Pandas', 'NumPy', 'FastAPI', 'MLflow', 'Docker'],
        keyArchitecturePoints: [
          'Reproducible feature preprocessing pipeline preventing train/test data leakage',
          'MLflow experiment registry comparing cross-validated F1 and ROC-AUC metrics',
          'Dockerized REST serving endpoint with real-time feature distribution monitoring'
        ],
        resumeBulletExample: 'Engineered containerized Scikit-Learn/XGBoost inference service in FastAPI with MLflow tracking, improving F1-score by 14% at <35ms latency.',
        recruiterTakeaway: 'Proves you can take a model beyond Jupyter notebooks into reliable production software.',
        githubTemplatePrompt: 'Scikit-Learn + MLflow + FastAPI + Docker end-to-end MLOps pipeline with drift detection'
      },
      {
        id: 'ai_3',
        title: 'Deep Learning Classifier with Explainable AI (Grad-CAM)',
        badge: 'Computer Vision',
        difficulty: 'Intermediate',
        estimatedWeeks: 3,
        overview: 'Fine-tune a PyTorch neural architecture with transfer learning, data augmentation, and visual interpretability heatmaps.',
        technologies: ['PyTorch', 'Python', 'NumPy', 'Matplotlib', 'FastAPI', 'Docker'],
        keyArchitecturePoints: [
          'Transfer learning training loop with cosine LR schedule and early stopping',
          'Grad-CAM visual attribution explaining model predictions for error analysis',
          'ONNX export benchmarking inference speedup on CPU/GPU'
        ],
        resumeBulletExample: 'Trained PyTorch transfer-learning classifier reaching 96% validation accuracy and 2.8x faster inference via ONNX quantization.',
        recruiterTakeaway: 'Highlights deep learning fluency, PyTorch engineering, and model interpretability.',
        githubTemplatePrompt: 'PyTorch image classifier with transfer learning, Grad-CAM explainability, and ONNX export'
      }
    ],
    sde: [
      {
        id: 'sde_1',
        title: 'Distributed Key-Value Store & In-Memory Cache Engine',
        badge: 'System Architecture',
        difficulty: 'Advanced',
        estimatedWeeks: 4,
        overview: 'Implement a thread-safe concurrent key-value cache supporting LRU/LFU eviction, TTL expiration, write-ahead logging, and consistent hashing.',
        technologies: ['C++ / Java / Go', 'Multithreading', 'DSA', 'Sockets', 'System Design', 'Docker'],
        keyArchitecturePoints: [
          'O(1) LRU cache with fine-grained reader-writer locks for concurrent throughput',
          'Append-only Write-Ahead Log (WAL) enabling crash recovery on restart',
          'Consistent hashing ring partitioning keys across multiple storage nodes'
        ],
        resumeBulletExample: 'Built concurrent in-memory key-value engine supporting 45,000 ops/sec with O(1) LRU eviction, WAL persistence, and consistent-hash sharding.',
        recruiterTakeaway: `Directly strengthens ${topGapSkill} and gives you deep systems talking points for Tier-1 SDE interviews.`,
        githubTemplatePrompt: 'Concurrent LRU key-value store with write-ahead log and consistent hashing benchmark suite'
      },
      {
        id: 'sde_2',
        title: 'Distributed Rate Limiter & API Gateway Service',
        badge: 'High Recruiter Impact',
        difficulty: 'Intermediate',
        estimatedWeeks: 3,
        overview: 'Build a reverse-proxy API gateway enforcing token-bucket and sliding-window rate limits backed by Redis atomic Lua scripts.',
        technologies: ['Java / Go / Node.js', 'Redis', 'REST API', 'Docker', 'System Design'],
        keyArchitecturePoints: [
          'Atomic Redis Lua scripts eliminating race conditions across gateway replicas',
          'Configurable per-user and per-IP burst policies with standard HTTP 429 headers',
          'Load-tested benchmark comparing token bucket vs sliding window latency'
        ],
        resumeBulletExample: 'Engineered distributed API rate limiter with Redis Lua scripts sustaining 12,000 req/sec under sub-8ms p99 overhead.',
        recruiterTakeaway: 'One of the most frequently asked SDE System Design topics — building it proves practical mastery.',
        githubTemplatePrompt: 'Distributed rate limiter gateway using Redis atomic Lua scripts and load test benchmarks'
      },
      {
        id: 'sde_3',
        title: 'High-Concurrency Job Scheduler & Task Queue',
        badge: 'System Architecture',
        difficulty: 'Intermediate',
        estimatedWeeks: 3,
        overview: 'Design a fault-tolerant job scheduler supporting delayed execution, exponential retry backoff, dead-letter queues, and worker heartbeats.',
        technologies: ['Java / Python / C++', 'PostgreSQL', 'Multithreading', 'SQL', 'Docker'],
        keyArchitecturePoints: [
          'Worker pool consuming priority-ordered tasks using SKIP LOCKED SQL queries',
          'Automatic failure retries with exponential backoff and dead-letter inspection',
          'REST status API and automated concurrency unit tests'
        ],
        resumeBulletExample: 'Developed fault-tolerant job scheduler processing 5,000+ async jobs/min with exponential retry backoff and zero duplicate execution.',
        recruiterTakeaway: 'Showcases core CS fundamentals: OS concurrency, DBMS locking, and clean object-oriented design.',
        githubTemplatePrompt: 'Fault-tolerant task queue and job scheduler with PostgreSQL SKIP LOCKED and worker heartbeats'
      }
    ],
    data_analyst: [
      {
        id: 'da_1',
        title: 'E-Commerce Funnel, Cohort Retention & Churn Analytics Suite',
        badge: 'High Recruiter Impact',
        difficulty: 'Intermediate',
        estimatedWeeks: 2,
        overview: 'Analyze real transactional datasets using advanced SQL window functions, Python Pandas cleaning, and an interactive Power BI / Tableau executive dashboard.',
        technologies: ['SQL', 'Python', 'Pandas', 'Power BI / Tableau', 'Excel', 'Statistics'],
        keyArchitecturePoints: [
          'SQL CTEs & window functions computing 30/60/90-day cohort retention curves',
          'RFM customer segmentation identifying top revenue drivers and churn risk',
          'Interactive KPI dashboard with dynamic date, region, and category drilldowns'
        ],
        resumeBulletExample: 'Built SQL + Power BI retention and RFM segmentation suite across 250k+ transactions, uncovering a 19% repeat-purchase drop-off in week 3.',
        recruiterTakeaway: `Directly strengthens ${topGapSkill} with recruiter-ready business analytics storytelling.`,
        githubTemplatePrompt: 'E-commerce cohort retention and RFM analysis using PostgreSQL queries, Pandas EDA, and Power BI dashboard'
      },
      {
        id: 'da_2',
        title: 'Product A/B Testing & Experimentation Statistical Engine',
        badge: 'AI Showcase',
        difficulty: 'Intermediate',
        estimatedWeeks: 2,
        overview: 'Design an end-to-end A/B test analysis notebook and reporting dashboard computing sample size power, p-values, confidence intervals, and lift.',
        technologies: ['Python', 'Statistics', 'SQL', 'Pandas', 'NumPy', 'Data Visualization'],
        keyArchitecturePoints: [
          'Power analysis and sample ratio mismatch (SRM) sanity checks',
          'Two-proportion z-test, t-test, and bootstrap confidence intervals in Python',
          'Executive decision memo translating statistical significance into revenue impact'
        ],
        resumeBulletExample: 'Evaluated checkout UX A/B experiment across 80k user sessions using Python hypothesis testing, validating a +4.6% conversion lift (p < 0.01).',
        recruiterTakeaway: 'Product analytics teams heavily interview on experimentation, SQL metrics, and statistical rigor.',
        githubTemplatePrompt: 'Python A/B testing statistical evaluation toolkit with power analysis, SRM checks, and executive report'
      },
      {
        id: 'da_3',
        title: 'Automated Sales & Inventory KPI ETL Reporting Pipeline',
        badge: 'System Architecture',
        difficulty: 'Beginner',
        estimatedWeeks: 2,
        overview: 'Automate raw CSV/Excel data ingestion, cleaning, SQL warehouse modeling, and daily KPI executive reporting.',
        technologies: ['SQL', 'Python', 'Excel', 'PostgreSQL', 'ETL', 'Tableau / Power BI'],
        keyArchitecturePoints: [
          'Automated Python validation script handling nulls, duplicates, and schema drift',
          'Star-schema SQL tables (facts & dimensions) optimized for fast BI refreshes',
          'Executive Excel + BI workbook tracking gross margin, stockouts, and MoM growth'
        ],
        resumeBulletExample: 'Automated daily ETL pipeline in Python & SQL unifying 12 regional CSV feeds into a star-schema dashboard, saving 8 hours/week of manual reporting.',
        recruiterTakeaway: 'Shows practical day-one readiness for real business data cleaning and stakeholder reporting.',
        githubTemplatePrompt: 'Automated Python + PostgreSQL star-schema ETL pipeline feeding a KPI dashboard'
      }
    ],
    devops: [
      {
        id: 'do_1',
        title: 'Zero-Downtime Kubernetes Microservices Deployment with IaC',
        badge: 'MLOps & Systems',
        difficulty: 'Advanced',
        estimatedWeeks: 3,
        overview: 'Provision cloud infrastructure with Terraform, containerize a multi-service app, deploy to Kubernetes with rolling updates, and monitor via Prometheus/Grafana.',
        technologies: ['Kubernetes', 'Docker', 'Terraform', 'GitHub Actions', 'Prometheus', 'Grafana'],
        keyArchitecturePoints: [
          'Terraform modules provisioning VPC, subnets, and managed cluster reproducibly',
          'GitHub Actions CI/CD building multi-stage Docker images and running security scans',
          'Prometheus + Grafana dashboards alerting on CPU, memory, and HTTP 5xx spikes'
        ],
        resumeBulletExample: 'Automated Kubernetes & Terraform deployment pipeline with GitHub Actions and Prometheus monitoring, cutting release time from 40 mins to 4 mins.',
        recruiterTakeaway: `Closes gaps in ${topGapSkill} with complete infrastructure-as-code and observability proof.`,
        githubTemplatePrompt: 'Terraform + Kubernetes + GitHub Actions CI/CD stack with Prometheus and Grafana monitoring'
      },
      {
        id: 'do_2',
        title: 'Automated Multi-Environment CI/CD & Container Security Pipeline',
        badge: 'System Architecture',
        difficulty: 'Intermediate',
        estimatedWeeks: 2,
        overview: 'Build a hardened CI/CD workflow with automated testing, Trivy container vulnerability scanning, staging previews, and one-click rollback.',
        technologies: ['Docker', 'CI/CD', 'GitHub Actions', 'Linux', 'AWS', 'Bash'],
        keyArchitecturePoints: [
          'Multi-stage Dockerfiles shrinking image sizes by 70% with non-root users',
          'Automated vulnerability gating and secret scanning prior to registry push',
          'Blue-green deployment script with automated health-check rollback'
        ],
        resumeBulletExample: 'Engineered hardened CI/CD pipeline with multi-stage Docker builds and Trivy scanning, reducing image size by 68% and eliminating critical CVEs.',
        recruiterTakeaway: 'Proves production DevSecOps maturity valued across cloud engineering roles.',
        githubTemplatePrompt: 'Hardened GitHub Actions CI/CD pipeline with multi-stage Docker, Trivy scan, and blue-green deploy'
      }
    ],
    data_eng: [
      {
        id: 'de_1',
        title: 'Real-Time Streaming ETL Pipeline with Kafka, Spark & Warehouse',
        badge: 'System Architecture',
        difficulty: 'Advanced',
        estimatedWeeks: 4,
        overview: 'Ingest simulated high-velocity clickstream events via Apache Kafka, transform with PySpark structured streaming, and load partitioned Parquet tables.',
        technologies: ['Python', 'Apache Kafka', 'Apache Spark', 'SQL', 'Airflow', 'Docker'],
        keyArchitecturePoints: [
          'Kafka producer/consumer topics with schema validation and dead-letter handling',
          'PySpark windowed aggregations writing partitioned Parquet files',
          'Airflow DAG orchestrating nightly warehouse quality checks and dbt models'
        ],
        resumeBulletExample: 'Built real-time Kafka + PySpark streaming pipeline processing 50k events/min into partitioned SQL tables with automated Airflow quality checks.',
        recruiterTakeaway: `Targets ${topGapSkill} directly with real distributed data engineering architecture.`,
        githubTemplatePrompt: 'Dockerized Kafka + PySpark + Airflow + PostgreSQL streaming ETL data engineering pipeline'
      },
      {
        id: 'de_2',
        title: 'Modern ELT Analytics Warehouse with dbt & Data Quality Tests',
        badge: 'High Recruiter Impact',
        difficulty: 'Intermediate',
        estimatedWeeks: 3,
        overview: 'Design a medallion architecture (Bronze/Silver/Gold) data warehouse using SQL, dbt transformations, incremental models, and automated lineage docs.',
        technologies: ['SQL', 'dbt', 'Python', 'PostgreSQL / Snowflake', 'Airflow', 'Git'],
        keyArchitecturePoints: [
          'Bronze-Silver-Gold layered SQL transformations with incremental materialization',
          'Automated dbt schema tests (uniqueness, not-null, referential integrity)',
          'CI workflow verifying SQL model builds on every pull request'
        ],
        resumeBulletExample: 'Architected Bronze-Silver-Gold ELT warehouse in SQL & dbt with 35+ automated data quality tests, cutting analytical query runtime by 52%.',
        recruiterTakeaway: 'Demonstrates clean data modeling and reliability standards used by modern data teams.',
        githubTemplatePrompt: 'dbt + PostgreSQL medallion architecture ELT project with automated schema tests and Airflow'
      }
    ],
    systems: [
      {
        id: 'sys_1',
        title: 'Custom Multithreaded HTTP Server & Thread Pool in C++',
        badge: 'System Architecture',
        difficulty: 'Advanced',
        estimatedWeeks: 3,
        overview: 'Build a POSIX socket HTTP/1.1 server from scratch in modern C++ with epoll/non-blocking I/O, custom thread pool, and memory leak verification.',
        technologies: ['C++', 'Linux', 'Sockets', 'Multithreading', 'GDB', 'CMake'],
        keyArchitecturePoints: [
          'Event-driven non-blocking I/O loop paired with lock-free/bounded worker queue',
          'Zero memory leaks verified via Valgrind and AddressSanitizer under load',
          'Benchmarked throughput against concurrent wrk HTTP stress tests'
        ],
        resumeBulletExample: 'Implemented multithreaded C++ POSIX HTTP server using epoll handling 15,000 concurrent connections with zero Valgrind memory leaks.',
        recruiterTakeaway: `Directly proves low-level mastery of ${topGapSkill}, OS internals, and memory safety.`,
        githubTemplatePrompt: 'Modern C++ epoll multithreaded HTTP server with CMake and Valgrind stress benchmarks'
      },
      {
        id: 'sys_2',
        title: 'Custom Memory Allocator (malloc/free) & Profiler in C',
        badge: 'High Recruiter Impact',
        difficulty: 'Intermediate',
        estimatedWeeks: 2,
        overview: 'Implement a segregated free-list memory allocator in C supporting block coalescing, alignment, and fragmentation benchmarking.',
        technologies: ['C', 'Memory Management', 'Linux', 'Operating Systems', 'GDB'],
        keyArchitecturePoints: [
          'Boundary-tag coalescing preventing external heap fragmentation',
          '16-byte aligned allocations with thread-safe locking benchmarks',
          'Unit test suite validating edge cases, realloc, and stress workloads'
        ],
        resumeBulletExample: 'Built custom segregated free-list C memory allocator achieving 94% memory utilization and 2.1x faster small-block allocation.',
        recruiterTakeaway: 'Classic high-signal systems project prized by semiconductor and core systems teams.',
        githubTemplatePrompt: 'Custom C memory allocator with boundary-tag coalescing and fragmentation benchmarks'
      }
    ],
    security: [
      {
        id: 'sec_1',
        title: 'Automated Web Vulnerability Scanner & OWASP Audit Toolkit',
        badge: 'High Recruiter Impact',
        difficulty: 'Intermediate',
        estimatedWeeks: 3,
        overview: 'Build a Python security scanner that audits authorized test web apps for missing security headers, misconfigured CORS, SQLi patterns, and XSS vectors.',
        technologies: ['Python', 'OWASP Top 10', 'Network Security', 'HTTP', 'Linux'],
        keyArchitecturePoints: [
          'Automated header, TLS, cookie flag, and reflection checks with severity scoring',
          'Generates clean JSON/HTML remediation reports mapped to OWASP Top 10 IDs',
          'Validated safely against local intentionally vulnerable DVWA/Juice Shop targets'
        ],
        resumeBulletExample: 'Developed Python OWASP audit toolkit scanning 15+ vulnerability classes and generating CVSS-prioritized remediation reports.',
        recruiterTakeaway: `Proves hands-on defensive & offensive security fluency in ${topGapSkill}.`,
        githubTemplatePrompt: 'Python OWASP security header and misconfiguration scanner with HTML remediation reports'
      },
      {
        id: 'sec_2',
        title: 'Real-Time Network Intrusion & Log Anomaly SIEM Dashboard',
        badge: 'System Architecture',
        difficulty: 'Intermediate',
        estimatedWeeks: 3,
        overview: 'Parse Linux auth and network traffic logs in Python to detect brute-force SSH attempts, port scans, and suspicious IP bursts with real-time alerting.',
        technologies: ['Python', 'Linux', 'Wireshark', 'SIEM', 'SQL', 'Networking'],
        keyArchitecturePoints: [
          'Rule-based + statistical spike detection flagging brute-force and port-scan signatures',
          'Structured alert timeline stored in SQL with GeoIP enrichment',
          'Incident response playbook mapping alerts to MITRE ATT&CK tactics'
        ],
        resumeBulletExample: 'Built Python log-analysis SIEM engine detecting simulated SSH brute-force and port-scan events within 3 seconds mapped to MITRE ATT&CK.',
        recruiterTakeaway: 'Demonstrates SOC analyst readiness, packet/log fluency, and threat-hunting automation.',
        githubTemplatePrompt: 'Python SIEM log anomaly detector for SSH brute-force and port scans with MITRE ATT&CK mapping'
      }
    ]
  };

  if (role === 'AI/ML Engineer' || role === 'Machine Learning / AI Engineer') {
    return catalogByRole.aiml;
  }
  if (role === 'Software Development Engineer (SDE)') {
    return catalogByRole.sde;
  }
  if (role === 'Data Analyst') {
    return catalogByRole.data_analyst;
  }
  if (role === 'Cloud & DevOps Engineer') {
    return catalogByRole.devops;
  }
  if (role === 'Data Engineer') {
    return catalogByRole.data_eng;
  }
  if (role === 'Systems / Embedded Engineer') {
    return catalogByRole.systems;
  }
  if (role === 'Cybersecurity Analyst') {
    return catalogByRole.security;
  }
  return catalogByRole.fullstack;
}
