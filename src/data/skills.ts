export interface SkillItem {
  name: string;
  projects: { label: string; slug: string }[];
  verifiedVia: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'Primary languages used across production APIs, ML pipelines, and DSA.',
    items: [
      {
        name: 'Python',
        projects: [
          { label: 'AutoDev', slug: 'autodev' },
          { label: 'MedIntel', slug: 'medintel' },
          { label: 'AgriTech', slug: 'agritech' },
        ],
        verifiedVia: 'FastAPI, Flask, CrewAI, XGBoost, TensorFlow codebases',
      },
      {
        name: 'TypeScript',
        projects: [{ label: 'AutoDev', slug: 'autodev' }],
        verifiedVia: 'AutoDev React studio UI & Portfolio Astro architecture',
      },
      {
        name: 'JavaScript',
        projects: [
          { label: 'AutoDev', slug: 'autodev' },
          { label: 'MedIntel', slug: 'medintel' },
          { label: 'AgriTech', slug: 'agritech' },
        ],
        verifiedVia: 'Frontend clients & interactive clinical/analytics dashboards',
      },
      {
        name: 'SQL',
        projects: [{ label: 'MedIntel', slug: 'medintel' }],
        verifiedVia: 'PostgreSQL / SQLAlchemy queries, AWS Redshift & Resume skills',
      },
      {
        name: 'C++',
        projects: [],
        verifiedVia: 'LeetCode 150+ DSA solutions & university systems coursework',
      },
      {
        name: 'Java',
        projects: [],
        verifiedVia: 'Certified Programming in Java & resume core languages',
      },
    ],
  },
  {
    id: 'ai-ml',
    title: 'Artificial Intelligence & Machine Learning',
    description: 'Supervised modeling, computer vision, explainability, and statistical validation.',
    items: [
      {
        name: 'XGBoost & scikit-learn',
        projects: [{ label: 'MedIntel', slug: 'medintel' }],
        verifiedVia: 'StratifiedGroupKFold readmission classifier (0.86 ROC-AUC) & SVD/Hashing',
      },
      {
        name: 'TensorFlow & Keras',
        projects: [{ label: 'AgriTech', slug: 'agritech' }],
        verifiedVia: 'EfficientNetB0 leaf pathology classifier (train.py / app.py)',
      },
      {
        name: 'SHAP Explainability',
        projects: [{ label: 'MedIntel', slug: 'medintel' }],
        verifiedVia: 'TreeExplainer global cohort drivers & per-patient risk attributions',
      },
      {
        name: 'OpenCV',
        projects: [{ label: 'AgriTech', slug: 'agritech' }],
        verifiedVia: 'HSV LeafSegmenter morphological masking & image preprocessing',
      },
      {
        name: 'Statistical Hypothesis Testing',
        projects: [{ label: 'MedIntel', slug: 'medintel' }],
        verifiedVia: 'Welch t-test, Mann-Whitney U, Chi-Square & Benjamini-Hochberg FDR',
      },
      {
        name: 'NumPy, Pandas & SciPy',
        projects: [
          { label: 'MedIntel', slug: 'medintel' },
          { label: 'AutoDev', slug: 'autodev' },
          { label: 'AgriTech', slug: 'agritech' },
        ],
        verifiedVia: 'Vectorized Okapi BM25 csr_matrix, SupCon bi-encoder & data pipelines',
      },
    ],
  },
  {
    id: 'genai-llm',
    title: 'Generative AI, LLMs & Retrieval',
    description: 'Vector search, lexical-dense fusion, local LLM serving, and RAG systems.',
    items: [
      {
        name: 'FAISS (IndexFlatIP)',
        projects: [{ label: 'AutoDev', slug: 'autodev' }],
        verifiedVia: '384-d cosine similarity vector memory with chunked pattern retrieval',
      },
      {
        name: 'Hybrid IR (Okapi BM25 + SupCon Dense)',
        projects: [{ label: 'MedIntel', slug: 'medintel' }],
        verifiedVia: 'RRF fusion achieving 91.27% Recall@10 over 25.5K abstracts',
      },
      {
        name: 'Ollama & LiteLLM',
        projects: [{ label: 'AutoDev', slug: 'autodev' }],
        verifiedVia: 'Local LLM inference (deepseek-coder, codellama:13b, llama3:8b)',
      },
      {
        name: 'RAG Architecture & Prompt Engineering',
        projects: [{ label: 'AutoDev', slug: 'autodev' }],
        verifiedVia: 'Chunked context injection & role-scoped prompt templates',
      },
    ],
  },
  {
    id: 'agentic',
    title: 'Agentic AI & Orchestration',
    description: 'Multi-agent role composition, tool calling, sandboxing, and self-healing loops.',
    items: [
      {
        name: 'CrewAI',
        projects: [{ label: 'AutoDev', slug: 'autodev' }],
        verifiedVia: '7-agent SDLC pipeline (Requirement through Security Review)',
      },
      {
        name: 'LangChain (langchain-ollama)',
        projects: [{ label: 'AutoDev', slug: 'autodev' }],
        verifiedVia: 'AutoDev backend dependencies & agentic coursework',
      },
      {
        name: 'DAG Task Planning & Tool Calling',
        projects: [{ label: 'AutoDev', slug: 'autodev' }],
        verifiedVia: 'TaskPlanner dependency graph, BaseTool wrappers & path-safe sandboxing',
      },
      {
        name: 'Bounded Self-Healing Loops',
        projects: [{ label: 'AutoDev', slug: 'autodev' }],
        verifiedVia: 'Pytest stack-trace capture + 3-retry DebugAgent recovery',
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'Async APIs, real-time WebSocket streaming, schema contracts, and ORM persistence.',
    items: [
      {
        name: 'FastAPI & Uvicorn',
        projects: [
          { label: 'AutoDev', slug: 'autodev' },
          { label: 'MedIntel', slug: 'medintel' },
        ],
        verifiedVia: 'Async REST APIs, OpenAPI schemas & background pipeline execution',
      },
      {
        name: 'Flask',
        projects: [{ label: 'AgriTech', slug: 'agritech' }],
        verifiedVia: 'REST inference server (/predict, /history, /update_analytics)',
      },
      {
        name: 'WebSockets',
        projects: [{ label: 'AutoDev', slug: 'autodev' }],
        verifiedVia: 'Real-time log streaming (/ws/logs/{run_id}) with polling fallback',
      },
      {
        name: 'Pydantic v2 & SQLAlchemy 2.0',
        projects: [{ label: 'MedIntel', slug: 'medintel' }],
        verifiedVia: 'Strict clinical payload validation & 6-table relational ORM',
      },
      {
        name: 'Node.js',
        projects: [],
        verifiedVia: 'Verified across resumes & full-stack tooling',
      },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Type-safe component architectures, interactive visualizations, and static-first sites.',
    items: [
      {
        name: 'React & Vite',
        projects: [{ label: 'AutoDev', slug: 'autodev' }],
        verifiedVia: 'AutoDev Studio multi-view dashboard, code viewer & log terminal',
      },
      {
        name: 'Astro & Tailwind CSS',
        projects: [],
        verifiedVia: 'Static-first portfolio architecture with React islands',
      },
      {
        name: 'Plotly.js',
        projects: [{ label: 'AgriTech', slug: 'agritech' }],
        verifiedVia: 'Disease distribution & confidence trend charts',
      },
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Vector Stores',
    description: 'Relational persistence and high-throughput vector/sparse indexing.',
    items: [
      {
        name: 'PostgreSQL',
        projects: [{ label: 'MedIntel', slug: 'medintel' }],
        verifiedVia: 'PostgreSQL 16 Docker stack, bulk seeding & clinical audit logs',
      },
      {
        name: 'SQLite & MySQL',
        projects: [{ label: 'MedIntel', slug: 'medintel' }],
        verifiedVia: 'Automatic SQLite fallback in MedIntel & SQL coursework',
      },
      {
        name: 'FAISS & Sparse Matrices',
        projects: [
          { label: 'AutoDev', slug: 'autodev' },
          { label: 'MedIntel', slug: 'medintel' },
        ],
        verifiedVia: 'FAISS IndexFlatIP & scipy.sparse Okapi BM25 indices',
      },
    ],
  },
  {
    id: 'cloud-devops',
    title: 'Cloud Computing & DevOps',
    description: 'AWS cloud services, containerization, CI/CD, and automated testing.',
    items: [
      {
        name: 'AWS (Glue, S3, Redshift, IAM)',
        projects: [],
        verifiedVia: 'AWS Certified Cloud & AI Practitioner + EduSkills virtual internships',
      },
      {
        name: 'Docker & Docker Compose',
        projects: [
          { label: 'AutoDev', slug: 'autodev' },
          { label: 'MedIntel', slug: 'medintel' },
        ],
        verifiedVia: 'Multi-container stacks (Ollama+API+Nginx; Postgres 16+FastAPI)',
      },
      {
        name: 'Nginx',
        projects: [{ label: 'AutoDev', slug: 'autodev' }],
        verifiedVia: 'SPA serving + /api/ and /ws/ reverse-proxy configuration',
      },
      {
        name: 'Git, GitHub Actions & Pytest',
        projects: [
          { label: 'AutoDev', slug: 'autodev' },
          { label: 'MedIntel', slug: 'medintel' },
        ],
        verifiedVia: 'Automated test suites, benchmark runners & static Pages CI/CD',
      },
    ],
  },
  {
    id: 'cs-core',
    title: 'Computer Science Fundamentals',
    description: 'Core engineering theory backing system design and algorithmic problem solving.',
    items: [
      {
        name: 'Data Structures & Algorithms',
        projects: [{ label: 'AutoDev', slug: 'autodev' }],
        verifiedVia: 'LeetCode 1,414 rating (150+ solved) & DAG scheduling',
      },
      {
        name: 'System Design & Distributed Systems',
        projects: [
          { label: 'AutoDev', slug: 'autodev' },
          { label: 'MedIntel', slug: 'medintel' },
        ],
        verifiedVia: 'Stateless APIs, concurrent DAG execution & HIPAA data pipelines',
      },
      {
        name: 'Operating Systems & Computer Networks',
        projects: [],
        verifiedVia: 'SRMIST core curriculum & containerized Linux runtime workflows',
      },
    ],
  },
];
