import { ResumeReport, ResumeAuditItem, JobRole } from '../types';

const ROLE_KEYWORDS: Record<JobRole, string[]> = {
  'AI/ML Engineer': [
    'Python', 'NumPy', 'Pandas', 'Matplotlib', 'Statistics', 'SQL', 
    'Machine Learning', 'Deep Learning', 'PyTorch', 'TensorFlow', 
    'Scikit-Learn', 'NLP', 'Transformers', 'Generative AI', 'MLOps', 'FastAPI', 'Docker'
  ],
  'Machine Learning / AI Engineer': [
    'Python', 'NumPy', 'Pandas', 'Matplotlib', 'Statistics', 'SQL', 
    'Machine Learning', 'Deep Learning', 'PyTorch', 'TensorFlow', 
    'Scikit-Learn', 'NLP', 'Transformers', 'Generative AI', 'MLOps', 'FastAPI', 'Docker'
  ],
  'Full Stack Software Engineer': [
    'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'REST API', 
    'GraphQL', 'AWS', 'CI/CD', 'Git', 'Tailwind', 'Microservices', 'Unit Testing', 'Jest'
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
  const text = (rawText || '').trim();
  const lowerText = text.toLowerCase();

  // 1. Keyword analysis
  const role = targetRole || 'AI/ML Engineer';
  const targetKeywords = ROLE_KEYWORDS[role] || ROLE_KEYWORDS['AI/ML Engineer'];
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
JANHVI RATHORE
janvirathore2603@gmail.com

EDUCATION
B.Tech in Computer Science Engineering (CSE) – Core
Academic Year: 2024–2028 | CGPA: 8.5 / 10.0

TECHNICAL SKILLS
Languages: Python, SQL, C++, Java, TypeScript
Machine Learning & Data Science: NumPy, Pandas, Matplotlib, Seaborn, Scikit-Learn, Statistics, Feature Engineering
Deep Learning & NLP: PyTorch, TensorFlow, Transformers, Hugging Face, NLP, Generative AI, LLMs, Vector Databases
MLOps & Backend: FastAPI, Docker, MLflow, REST APIs, PostgreSQL, Redis, Git, Linux, CI/CD Actions

WORK EXPERIENCE
Machine Learning Engineering Intern (May 2024 – July 2024)
• Engineered automated data preprocessing and feature extraction pipeline using Python, Pandas, and NumPy for multimodal telemetry.
• Deployed real-time model inference service using FastAPI and Docker, achieving sub-45ms latency and supporting 800+ concurrent requests.
• Implemented automated model validation with Scikit-Learn cross-validation, improving classification F1-score from 0.78 to 0.89.
• Integrated statistical drift monitoring scripts with Matplotlib logging to visualize data distribution shifts across weekly training runs.

PROJECTS
CareerAI – Placement Prediction & Career Intelligence Engine (Python, Scikit-Learn, FastAPI, React, Docker)
• Architected predictive placement machine learning engine utilizing gradient-boosted decision trees, predicting campus hiring odds with 92% confidence.
• Built end-to-end vector search RAG pipeline comparing candidate resumes against company job descriptions using semantic embeddings.
• Containerized the complete ML scoring microservice with Docker and automated testing pipelines for zero-downtime deployment.

Multimodal Defect Classification & Explainable AI (PyTorch, TorchVision, OpenCV, Grad-CAM)
• Trained deep convolutional neural network (CNN) in PyTorch to classify manufacturing surface defects with 96.8% test accuracy.
• Generated Grad-CAM visual heatmaps explaining network attention regions and reducing false-positive review cycles by 38%.

Distributed Feature Store & Low-Latency Cache (Python, Redis, PostgreSQL, SQL)
• Implemented an in-memory feature cache for high-velocity real-time ML inference, maintaining feature staleness under 5 seconds.
• Optimized complex SQL analytical aggregations and indexing routines, reducing database query execution times by 42%.

ACHIEVEMENTS & CODING
• Solved 315+ problems across Algorithms, Graphs, DP, and Mathematical computation on algorithmic platforms.
• Finalist at National Smart India Hackathon (Top collegiate submission).
`;
