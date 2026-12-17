export interface Profile {
  name: string;
  shortName: string;
  headline: string;
  positioning: string[];
  introRecruiter: string;
  introEngineer: string;
  availability: {
    status: string;
    detail: string;
  };
  university: string;
  location: string;
  degree: string;
  graduationYear: number;
  studyPeriod: string;
  cgpa: string;
  coursework: string[];
  email: string;
  github: string;
  githubUsername: string;
  linkedin: string;
  siteUrl: string;
  interests: string[];
  about: {
    academicBackground: string;
    problemSolvingApproach: string;
    engineeringFocus: string;
    learningJourney: string;
    aspirations: string;
  };
}

export const PROFILE: Profile = {
  name: 'Puli Rishi Kamal',
  shortName: 'Rishi Kamal',
  headline: 'Building intelligent systems that solve real-world problems.',
  positioning: ['AI/ML Engineer', 'Agentic AI Developer', 'Software Engineer'],
  introRecruiter:
    'Computer Science (AI/ML) undergraduate at SRMIST (9.8/10 CGPA, Class of 2027) building verifiable multi-agent workflows, healthcare ML pipelines, and vision inference APIs. AWS Certified AI & Cloud Practitioner and Top 5% finisher in Amazon ML Challenge 2025.',
  introEngineer:
    'Early-career engineer focused on multi-agent orchestration (CrewAI, FAISS RAG, AST-verified repair loops), calibrated tabular & retrieval ML (XGBoost + SHAP, Okapi BM25 + SupCon dense encoders), and production-ready FastAPI/Docker backends.',
  availability: {
    status: 'Open to 2026/2027 Internships & 2027 New Grad Roles',
    detail: 'AI/ML Engineering, Agentic Systems, and Backend / Software Engineering',
  },
  university: 'SRM Institute of Science and Technology',
  location: 'Kattankulathur, Tamil Nadu, India',
  degree: 'B.Tech in Computer Science and Engineering — Artificial Intelligence & Machine Learning',
  graduationYear: 2027,
  studyPeriod: 'Aug 2023 – May 2027',
  cgpa: '9.8 / 10.0',
  coursework: [
    'Data Structures & Algorithms',
    'Machine Learning',
    'Deep Learning & Computer Vision',
    'Natural Language Processing',
    'Database Systems',
    'Operating Systems',
    'Computer Networks (TCP/IP)',
    'Distributed Systems',
    'Software Engineering',
  ],
  email: 'rishikamal.puli@gmail.com',
  github: 'https://github.com/RishiPuli',
  githubUsername: 'RishiPuli',
  linkedin: 'https://linkedin.com/in/rishipuli',
  siteUrl: 'https://rishipuli.github.io',
  interests: [
    'Artificial Intelligence',
    'Machine Learning',
    'Generative AI',
    'Agentic AI',
    'Software Engineering',
    'Cloud Computing',
    'System Design',
    'Backend Engineering',
    'Scalable Applications',
  ],
  about: {
    academicBackground:
      'Pursuing a B.Tech in Computer Science & Engineering (AI/ML) at SRM Institute of Science and Technology (Aug 2023 – May 2027) with a 9.8/10.0 CGPA across core systems and machine learning coursework.',
    problemSolvingApproach:
      'Start by decomposing ambiguity into measurable baselines and failure modes. Before shipping an LLM prompt or model, build deterministic checks—unit test harnesses, AST verification, patient-grouped validation splits, or statistical FDR tests—so every claim can be verified.',
    engineeringFocus:
      'Closing the gap between promising ML prototypes and reliable software systems: bounded self-healing agent loops, low-latency hybrid search, leak-free tabular pipelines, and clean API contracts.',
    learningJourney:
      'Progressed from foundational Python, C++, and computer vision classifiers (Plant-Disease-Detection) to cloud data engineering labs via AWS Academy / EduSkills, competitive ML pipelines (Amazon ML Challenge 2025), and multi-agent & clinical retrieval systems (AutoDev, MedIntel).',
    aspirations:
      'Seeking software engineering and AI/ML engineering internships and 2027 graduate roles at product-driven engineering teams building reliable, high-impact developer tools, data platforms, or applied AI products.',
  },
};
