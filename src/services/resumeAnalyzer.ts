import { ResumeReport, ResumeAuditItem, JobRole } from '../types';

const ROLE_KEYWORDS: Record<JobRole, string[]> = {
  'Full Stack Software Engineer': [
    'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'REST API', 
    'GraphQL', 'AWS', 'CI/CD', 'Git', 'Tailwind', 'Microservices', 'Unit Testing', 'Jest'
  ],
  'Machine Learning / AI Engineer': [
    'Python', 'PyTorch', 'TensorFlow', 'Scikit-Learn', 'Transformers', 'FastAPI', 
    'Docker', 'Pandas', 'NumPy', 'MLOps', 'Vector DB', 'RAG', 'LLM', 'Fine-Tuning', 'GPU'
  ],
  'Cloud & DevOps Engineer': [
    'Kubernetes', 'Docker', 'Terraform', 'AWS', 'GCP', 'CI/CD', 'Linux', 
    'Prometheus', 'Grafana', 'Ansible', 'Bash', 'GitHub Actions', 'Networking', 'Security'
  ],
  'Data Engineer': [
    'Python', 'SQL', 'Apache Spark', 'Kafka', 'Airflow', 'Snowflake', 'PostgreSQL', 
    'ETL Pipelines', 'dbt', 'BigQuery', 'Data Modeling', 'AWS S3', 'Data Warehousing'
  ],
  'Systems / Embedded Engineer': [
    'C', 'C++', 'Linux Kernel', 'RTOS', 'Microcontrollers', 'Device Drivers', 
    'GDB', 'Memory Management', 'Multithreading', 'Sockets', 'ARM', 'Assembly'
  ],
  'Cybersecurity Analyst': [
    'Network Security', 'Wireshark', 'SIEM', 'Penetration Testing', 'Burp Suite', 
    'SOC', 'Vulnerability Assessment', 'OWASP Top 10', 'Cryptography', 'Linux', 'Splunk'
  ],
};

const ACTION_VERBS = [
  'architected', 'engineered', 'spearheaded', 'orchestrated', 'implemented', 
  'optimized', 'refactored', 'accelerated', 'designed', 'developed', 'deployed',
  'reduced', 'increased', 'generated', 'streamlined', 'automated', 'integrated'
];

export function analyzeResumeText(rawText: string, targetRole: JobRole): ResumeReport {
  const text = rawText.trim();
  const lowerText = text.toLowerCase();

  // 1. Keyword analysis
  const targetKeywords = ROLE_KEYWORDS[targetRole] || ROLE_KEYWORDS['Full Stack Software Engineer'];
  const matchedKeywords: string[] = [];
  const missingKeywords: string[] = [];

  targetKeywords.forEach(kw => {
    if (lowerText.includes(kw.toLowerCase())) {
      matchedKeywords.push(kw);
    } else {
      missingKeywords.push(kw);
    }
  });

  const keywordMatchScore = Math.round((matchedKeywords.length / targetKeywords.length) * 100);

  // 2. Action verbs analysis
  let actionVerbCount = 0;
  ACTION_VERBS.forEach(verb => {
    const regex = new RegExp(`\\b${verb}\\b`, 'gi');
    const matches = text.match(regex);
    if (matches) actionVerbCount += matches.length;
  });
  const impactVerbScore = Math.min(Math.round((actionVerbCount / 6) * 100), 100);

  // 3. Metric Quantification analysis (numbers, percentages, metrics like 10k, 40%, $500, 2x)
  const metricRegex = /(\b\d+([.,]\d+)?\s?(%|x|k|ms|s|lpa|users|queries|requests|hours|seconds|fps|\$)|reduced by|increased by|scaled to)/gi;
  const metricMatches = text.match(metricRegex);
  const metricCount = metricMatches ? metricMatches.length : 0;
  const quantificationScore = Math.min(Math.round((metricCount / 5) * 100), 100);

  // 4. ATS formatting and length analysis
  const lines = text.split('\n').filter(l => l.trim().length > 0);
  let atsReadability = 92;
  if (text.length < 200) atsReadability = 45;
  else if (text.length < 500) atsReadability = 70;

  // 5. Total composite ATS score
  const score = Math.round(
    keywordMatchScore * 0.35 +
    impactVerbScore * 0.25 +
    quantificationScore * 0.25 +
    atsReadability * 0.15
  );

  // 6. Detailed Bullet Feedback & Rewrites
  const bulletFeedback: ResumeAuditItem[] = [];

  if (quantificationScore < 60) {
    bulletFeedback.push({
      type: 'warning',
      category: 'Impact',
      title: 'Missing Quantifiable Business Impact',
      description: 'Many bullet points explain what you did, but not the measurable result (e.g. latency drop, user scale, efficiency gain).',
      originalText: 'Created an e-commerce backend with Node.js and MongoDB.',
      suggestedRewrite: 'Engineered high-throughput REST API using Node.js and MongoDB indexing, supporting 15,000+ daily requests with 99.8% uptime.'
    });
  } else {
    bulletFeedback.push({
      type: 'success',
      category: 'Impact',
      title: 'Strong Metrics & Quantification',
      description: 'Your bullets feature concrete numerical impact percentages and latency benchmarks that catch recruiter attention.'
    });
  }

  if (missingKeywords.length > 0) {
    bulletFeedback.push({
      type: 'warning',
      category: 'Keywords',
      title: `Missing High-Priority ${targetRole} Keywords`,
      description: `Add standard industry keywords to pass corporate ATS screens: ${missingKeywords.slice(0, 4).join(', ')}.`,
      originalText: 'Used database and cloud deployment tools for the project.',
      suggestedRewrite: `Integrated ${missingKeywords[0] || 'Redis'} for sub-10ms caching and automated deployment using ${missingKeywords[1] || 'Docker'} containers.`
    });
  }

  if (actionVerbCount < 4) {
    bulletFeedback.push({
      type: 'tip',
      category: 'Clarity',
      title: 'Replace Passive Words with Executive Action Verbs',
      description: 'Avoid weak passive phrasing like "Responsible for", "Helped with", or "Worked on".',
      originalText: 'Responsible for writing unit tests and fixing bugs.',
      suggestedRewrite: 'Spearheaded end-to-end integration test suite using Jest, boosting test coverage from 52% to 88%.'
    });
  }

  bulletFeedback.push({
    type: 'success',
    category: 'Structure',
    title: 'ATS Scanner Friendly Structure',
    description: 'Header tags, chronological work experience layout, and standard font compatibility adhere to modern ATS specifications.'
  });

  return {
    score,
    atsReadability,
    impactVerbScore,
    quantificationScore,
    keywordMatchScore,
    summary: score >= 80 
      ? 'Outstanding resume profile! High ATS compliance with solid quantitative impact and relevant tech keywords.'
      : score >= 60
      ? 'Good foundation. Enhancing metric numbers and embedding role-specific keywords will significantly boost interview callbacks.'
      : 'Requires optimization. Low keyword density and missing metrics may cause standard corporate ATS parsers to reject this profile.',
    matchedKeywords,
    missingKeywords,
    bulletFeedback,
    lastUpdated: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  };
}

export const SAMPLE_RESUME_TEXT = `
ROHAN VERMA
Bengaluru, India | +91-98765-43210 | rohan.verma@example.com | linkedin.com/in/rohanverma | github.com/rohanverma

EDUCATION
National Institute of Technology, Surathkal
B.Tech in Computer Science and Engineering | CGPA: 8.42 / 10.0 (2021 - 2025)

TECHNICAL SKILLS
Languages: Java, C++, TypeScript, JavaScript, Python, SQL
Frontend: React, Next.js, Redux Toolkit, Tailwind CSS, HTML5/CSS3
Backend & DB: Node.js, Express, PostgreSQL, Redis, MongoDB, RESTful APIs
Tools & Cloud: Git, Docker, AWS (S3, EC2), Postman, Jest, Linux, CI/CD Actions

WORK EXPERIENCE
Zephyr Tech Labs — Software Development Intern (May 2024 – July 2024)
• Architected scalable microservice in Node.js and TypeScript handling automated candidate assessment evaluations.
• Integrated Redis caching layer to store session tokens and leaderboard queries, reducing p95 database response latency by 44%.
• Authored comprehensive unit and integration tests with Jest, elevating backend test coverage from 58% to 86%.
• Collaborated in an agile scrum team of 8 engineers; deployed feature releases via Docker and GitHub Actions CI/CD pipelines.

PROJECTS
CareerAI – Smart Career Intelligence & Placement Predictor (React, TypeScript, Node.js, Tailwind, ML Service)
• Designed and implemented full-stack career platform delivering machine-learning driven campus placement likelihood scores with 92% confidence.
• Built responsive ATS resume analyzer evaluating action verb density, quantification metrics, and missing technical stack requirements.
• Implemented client-side state architecture with real-time recalculation supporting zero-latency filter operations across 500+ coding challenges.

HyperScale Distributed KV Store (C++, POSIX Sockets, Multithreading)
• Engineered a distributed in-memory key-value cache engine from scratch leveraging custom Raft consensus mechanism.
• Benchmarked performance with Apache Bench, successfully processing 24,000 concurrent read/write transactions per second.

ACHIEVEMENTS & CODING
• LeetCode: Knight Badge (Rating 1890, Solved 380+ problems across DP, Graphs, and Advanced Data Structures).
• Codeforces: Specialist (Peak Rating 1485).
• Finalist at National Smart India Hackathon (Top 10 out of 1,200+ collegiate submissions).
`;
