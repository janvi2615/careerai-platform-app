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
  'Full Stack Developer': [
    'React', 'TypeScript', 'JavaScript', 'Node.js', 'Express', 'PostgreSQL', 'MongoDB',
    'REST API', 'Tailwind', 'Git', 'Docker', 'Redis', 'AWS', 'CI/CD', 'Testing'
  ],
  'Full Stack Software Engineer': [
    'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'REST API',
    'GraphQL', 'AWS', 'CI/CD', 'Git', 'Tailwind', 'Microservices', 'Unit Testing', 'Jest'
  ],
  'Software Development Engineer (SDE)': [
    'Data Structures', 'Algorithms', 'C++', 'Java', 'Python', 'System Design',
    'SQL', 'Operating Systems', 'Distributed Systems', 'REST API', 'Git', 'Docker',
    'Multithreading', 'Microservices', 'Unit Testing'
  ],
  'Data Analyst': [
    'SQL', 'Python', 'Excel', 'Power BI', 'Tableau', 'Pandas', 'NumPy',
    'Statistics', 'Data Visualization', 'ETL', 'A/B Testing', 'PostgreSQL',
    'Data Cleaning', 'Dashboard', 'Reporting'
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
  'reduced', 'increased', 'generated', 'streamlined', 'automated', 'integrated',
  'built', 'analyzed', 'created', 'led', 'improved'
];

export function analyzeResumeText(rawText: string, targetRole: JobRole): ResumeReport {
  const text = (rawText || '').trim();
  const role = targetRole || 'Full Stack Developer';
  const targetKeywords = ROLE_KEYWORDS[role] || ROLE_KEYWORDS['Full Stack Developer'];

  // Clean zeroed empty state when the student has not pasted a resume yet
  if (!text) {
    return {
      score: 0,
      atsReadability: 0,
      impactVerbScore: 0,
      quantificationScore: 0,
      keywordMatchScore: 0,
      summary: `Paste your resume text to calculate your ATS score, matched keywords, and missing ${role} keywords.`,
      matchedKeywords: [],
      missingKeywords: [...targetKeywords],
      bulletFeedback: [],
      lastUpdated: 'Not analyzed yet',
    };
  }

  const lowerText = text.toLowerCase();

  // 1. Keyword analysis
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

  // 3. Metric Quantification analysis
  const metricRegex = /(\b\d+([.,]\d+)?\s?(%|x|k|ms|s|lpa|users|queries|requests|hours|seconds|fps|\$)|reduced by|increased by|scaled to)/gi;
  const metricMatches = text.match(metricRegex);
  const metricCount = metricMatches ? metricMatches.length : 0;
  const quantificationScore = Math.min(Math.round((metricCount / 5) * 100), 100);

  // 4. ATS formatting and length analysis
  const lines = text.split('\n').filter(l => l.trim().length > 0);
  let atsReadability = 92;
  if (text.length < 150) atsReadability = 35;
  else if (text.length < 350) atsReadability = 62;
  else if (text.length < 600) atsReadability = 78;
  if (lines.length < 4) atsReadability = Math.min(atsReadability, 50);

  // 5. Total composite ATS score
  const score = Math.round(
    keywordMatchScore * 0.40 +
    impactVerbScore * 0.22 +
    quantificationScore * 0.23 +
    atsReadability * 0.15
  );

  // 6. Detailed Bullet Feedback & Rewrites
  const bulletFeedback: ResumeAuditItem[] = [];

  if (quantificationScore < 60) {
    bulletFeedback.push({
      type: 'warning',
      category: 'Impact',
      title: 'Add Quantifiable Impact Metrics',
      description: 'Include concrete numbers (latency drop, users served, accuracy %, query speedup) to prove engineering impact.',
      originalText: 'Built a web application backend with a database.',
      suggestedRewrite: 'Engineered REST APIs with indexed SQL queries supporting 10,000+ daily requests and cutting p95 latency by 38%.'
    });
  } else {
    bulletFeedback.push({
      type: 'success',
      category: 'Impact',
      title: 'Strong Metrics & Quantification',
      description: 'Your resume bullets include measurable numbers and outcomes that stand out to technical recruiters.'
    });
  }

  if (missingKeywords.length > 0) {
    bulletFeedback.push({
      type: 'warning',
      category: 'Keywords',
      title: `Missing High-Priority ${role} Keywords`,
      description: `Include relevant skills you have worked with to pass ATS filters: ${missingKeywords.slice(0, 5).join(', ')}.`,
      originalText: 'Worked on backend and deployment tools for my project.',
      suggestedRewrite: `Implemented ${missingKeywords[0] || 'core tooling'} and automated delivery workflows with ${missingKeywords[1] || 'CI/CD'}.`
    });
  } else {
    bulletFeedback.push({
      type: 'success',
      category: 'Keywords',
      title: `Complete ${role} Keyword Coverage`,
      description: 'All primary ATS benchmark keywords for your target role were detected.'
    });
  }

  if (actionVerbCount < 4) {
    bulletFeedback.push({
      type: 'tip',
      category: 'Clarity',
      title: 'Start Bullets with Strong Action Verbs',
      description: 'Lead every project and experience bullet with ownership verbs like Engineered, Architected, Optimized, or Automated.',
      originalText: 'Responsible for writing tests and fixing bugs.',
      suggestedRewrite: 'Automated end-to-end test suite, raising code coverage from 48% to 86% and eliminating regression defects.'
    });
  }

  if (text.length >= 350) {
    bulletFeedback.push({
      type: 'success',
      category: 'Structure',
      title: 'ATS-Friendly Text Structure',
      description: 'Clean plain-text layout with clear sections parses reliably across standard corporate ATS engines.'
    });
  } else {
    bulletFeedback.push({
      type: 'warning',
      category: 'Structure',
      title: 'Resume Content Too Short',
      description: 'Add your Education, Technical Skills, Projects (with 2–3 bullets each), and Experience/Achievements sections for an accurate ATS audit.'
    });
  }

  return {
    score,
    atsReadability,
    impactVerbScore,
    quantificationScore,
    keywordMatchScore,
    summary: score >= 80
      ? `Strong ${role} resume! High ATS keyword alignment, solid action verbs, and clear measurable impact.`
      : score >= 55
      ? `Good foundation for ${role}. Adding missing role keywords and quantified project metrics will boost shortlisting odds.`
      : `Needs optimization for ${role}. Add core role technologies, structured project bullets, and measurable outcomes.`,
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
