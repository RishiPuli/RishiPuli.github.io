export interface BeyondSection {
  id: string;
  title: string;
  subtitle: string;
  points: {
    heading: string;
    detail: string;
  }[];
}

export const BEYOND_RESUME: BeyondSection[] = [
  {
    id: 'philosophy',
    title: 'Engineering Philosophy',
    subtitle: 'How I approach ambiguity, reliability, and applied AI.',
    points: [
      {
        heading: 'Deterministic verification around probabilistic models',
        detail:
          'LLMs and classifiers fail silently without strict checks. In AutoDev, I paired CrewAI agents with AST syntax validation and isolated pytest execution; in MedIntel, I paired XGBoost with patient-grouped CV splits and Benjamini-Hochberg FDR testing.',
      },
      {
        heading: 'Start simple, measure bottlenecks, optimize with evidence',
        detail:
          'In MedIntel, lexical BM25 only reached 11.93% Recall@10 on synonym-heavy clinical queries, which directly motivated building a SupCon contrastive dense encoder and Reciprocal Rank Fusion—lifting Hybrid Recall@10 to 91.27% at 27.42 ms.',
      },
      {
        heading: 'Bounded autonomy over infinite loops',
        detail:
          'Agentic systems need hard guardrails: path-traversal resolution against run workspaces, role-scoped tool sets, and a 3-retry ceiling on debug loops so failures degrade predictably instead of burning compute.',
      },
    ],
  },
  {
    id: 'hard-problems',
    title: 'Hard Engineering Problems Solved',
    subtitle: 'Concrete bugs and architectural trade-offs encountered in codebases.',
    points: [
      {
        heading: 'Eliminating patient data leakage in longitudinal EHR splits',
        detail:
          'Random row splitting leaks repeat hospitalizations from the same patient across train and test sets. Switching MedIntel to StratifiedGroupKFold grouped by HMAC-SHA256 patient_token kept zero patient overlap while preserving readmission prevalence.',
      },
      {
        heading: 'Solving OOV collapse and false negatives in contrastive retrieval',
        detail:
          'Fitting TF-IDF strictly on formal medical abstracts caused lay query synonyms to become zero vectors. Moving to OOV-free HashingVectorizer (word 1–2 + char_wb 3–5) + TruncatedSVD(384) and Multi-Positive SupCon loss eliminated OOV drops and avoided pushing same-scenario abstracts apart.',
      },
      {
        heading: 'Recovering first-pass LLM coding failures without human hand-holding',
        detail:
          'Routing exact pytest stderr tracebacks and RAG-retrieved debug patterns back into a dedicated DebugAgent recovered 11 of 21 initial task failures across a 105-task benchmark (lifting success from 80.0% to 90.48%).',
      },
    ],
  },
  {
    id: 'lessons-learning',
    title: 'Lessons Learned & Current Focus',
    subtitle: 'What building these systems taught me and what I am studying next.',
    points: [
      {
        heading: 'Honest evaluation exposes overfitting early',
        detail:
          'Inspecting AgriTech’s training curves revealed validation variance on small split sizes—reinforcing why confusion matrices and held-out validation matter more than training accuracy alone.',
      },
      {
        heading: 'Current focus areas',
        detail:
          'Deepening distributed backend engineering (Redis/Celery task queues, gVisor/micro-VM sandboxing for untrusted code execution), production vector stores (pgvector/Qdrant), and Graph/RAG evaluation harnesses.',
      },
      {
        heading: 'Open-source & community interest',
        detail:
          'Applied as a prospective contributor for Google Summer of Code (GSoC) 2026 and actively publish reproducible ML & agentic engineering architectures on GitHub.',
      },
    ],
  },
];
