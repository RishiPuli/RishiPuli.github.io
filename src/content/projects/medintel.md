---
title: 'MedIntel — Healthcare Intelligence & Predictive Analytics Platform'
shortTitle: 'MedIntel'
tagline: 'HIPAA Safe Harbor de-identification, leak-free XGBoost + SHAP readmission modeling (0.86 ROC-AUC), and hybrid BM25 + SupCon evidence retrieval (91.27% Recall@10).'
category: 'Healthcare ML'
date: 'May 2026'
status: 'Verified Repository'
featuredOrder: 2
repoUrl: 'https://github.com/RishiPuli/medintel'
stack:
  - 'Python 3.11'
  - 'XGBoost & SHAP'
  - 'scikit-learn & SciPy'
  - 'NumPy SupCon Bi-Encoder'
  - 'Okapi BM25'
  - 'FastAPI & Pydantic v2'
  - 'PostgreSQL 16 & SQLAlchemy 2.0'
  - 'Docker & Render'
highlightsRecruiter:
  - 'Research prototype integrating 30-day hospital readmission risk prediction (86.0% ROC-AUC) with real-time clinical evidence retrieval (91.27% Recall@10).'
  - 'Enforces HIPAA Safe Harbor de-identification (HMAC-SHA256 tokenization, age capping, zip3 suppression) and statistical FDR testing across 23 risk factors.'
  - 'Ships with FastAPI REST endpoints, PostgreSQL 16 persistence, interactive clinical dashboard, Docker Compose stack, and automated pytest suite (6/6 passing).'
highlightsEngineer:
  - 'Eliminates longitudinal patient leakage via StratifiedGroupKFold grouped by patient_token across 12,500 encounters (6,847 unique patients).'
  - 'Combines vectorized scipy.sparse Okapi BM25 with an OOV-free HashingVectorizer + TruncatedSVD(384) + Multi-Positive SupCon contrastive bi-encoder via RRF fusion.'
  - 'Computes exact TreeExplainer SHAP attributions per patient and triggers contextual evidence search in ~27.4 ms over 25,500 medical abstracts.'
metrics:
  - label: 'Readmission ROC-AUC'
    value: '0.8600'
    context: 'Held-out patient-grouped test set (2,454 encounters)'
  - label: 'Hybrid Recall@10'
    value: '91.27%'
    context: '25,500 medical abstracts · 210 graded clinical queries'
  - label: 'Hybrid NDCG@10'
    value: '0.9105'
    context: '27.42 ms average query latency'
  - label: 'Sensitivity / Specificity'
    value: '80.5% / 75.4%'
    context: 'Calibrated at optimal validation F1 threshold (0.26)'
  - label: 'Significant Risk Factors'
    value: '19 / 23'
    context: 'Welch t-test, Mann-Whitney U & Chi-Square (BH-FDR q < 0.05)'
role: 'Sole Developer — engineered the HIPAA de-identification pipeline, hypothesis-testing engine, XGBoost + SHAP training/inference stack, pure-NumPy SupCon bi-encoder, FastAPI backend, and PostgreSQL ORM layer.'
limitationsSummary: 'Research & decision-support prototype trained on synthetic/de-identified longitudinal EHR cohorts and PubMed-style abstracts; NOT a clinically validated or FDA-cleared medical device and must not be used for unsupervised clinical diagnosis.'
---

> **Research Prototype Notice:** MedIntel is an applied healthcare ML and clinical information retrieval **research prototype** evaluated on synthetic/de-identified patient cohorts (`12,500` encounters) and PubMed-style clinical abstracts (`25,500` documents). It is **not** a clinically validated diagnostic tool or regulated medical device.

---

## Healthcare Problem Addressed

Predicting 30-day hospital readmissions is a high-stakes operational and clinical problem, yet many academic ML prototypes fail in real healthcare settings for three reasons:
1. **Patient Leakage**: Naive row-level `train_test_split` places different visits of the same patient in both train and test folds, inflating accuracy.
2. **Opaque Risk Scores**: Clinicians cannot act on a bare probability without knowing *which* clinical drivers (`bnp_elevated`, `num_prior_inpatient_visits`, missed follow-up) pushed risk up and *what* published evidence supports transitional care.
3. **Vocabulary Mismatch in Evidence Search**: Lexical search (BM25) misses paraphrased clinical queries (e.g., `"high natriuretic peptide"` vs. `"elevated NT-proBNP"`).

**MedIntel** unifies HIPAA Safe Harbor de-identification, FDR-controlled statistical validation, patient-grouped gradient-boosted modeling with SHAP explanations, and hybrid lexical + contrastive dense retrieval behind a single FastAPI + PostgreSQL service.

---

## End-to-End Pipeline & Data Processing

1. **HIPAA Safe Harbor De-identification (`src/medintel/data/deidentify.py`)**:
   - Strips direct PHI (`patient_name`, `mrn`, `ssn`, `phone`, `email`, `street_address`, `dob`).
   - Tokenizes MRNs deterministically via salted **HMAC-SHA256** (`PT-...` `patient_token`).
   - Caps ages `> 89` at `90` (`age_capped_90plus` flag), generalizes 5-digit ZIP codes to 3-digit `zip3` prefixes (suppressing sparse `< 20,000` population prefixes to `"000"`), and shifts dates deterministically per patient.
   - Audits structural compliance automatically with `verify_hipaa_compliance()`.
2. **Cohort Generation & Feature Engineering (`patient_generator.py`, `ml/features.py`)**:
   - Generates `12,500` longitudinal encounters across `6,847` unique patients (`29.74%` overall readmission rate; `30.15%` in test split) and constructs clinical interaction features (`prior_total_visits`, `acute_visit_ratio`, `comorbidity_los_interaction`, `renal_polypharmacy_risk`, `hf_unfollowed_bnp_risk`).
3. **Statistical Hypothesis Testing (`analytics/hypothesis_testing.py`)**:
   - Tests `23` clinical and utilization features before modeling using conservative `max(Welch t-test, Mann-Whitney U)` for continuous features and Pearson Chi-Square for categorical features, adjusted via **Benjamini-Hochberg FDR (`q < 0.05`)**.
   - **19 / 23 features** pass significance testing (persisted in `artifacts/reports/hypothesis_tests.json`), led by `num_prior_inpatient_visits` (Cohen’s $d = +0.99$), `charlson_comorbidity_index` ($d = +0.90$), and `polypharmacy_flag` (Odds Ratio $= 3.17$).

---

## Readmission Model & Explainability (`src/medintel/ml/`)

- **Zero-Leakage Splitting**: Uses `StratifiedGroupKFold(n_splits=5)` grouped by `patient_token` for both the outer 80/20 split (`8,032` train / `2,014` val / `2,454` test) and inner validation early-stopping split (`best_iteration = 283`). `OneHotEncoder` inside `ColumnTransformer` is fit strictly on training folds.
- **Model & Calibration (`xgb-readmit-v1.0`)**:
  - **ROC-AUC**: `0.8600` (`86.0%`)
  - **PR-AUC**: `0.7656`
  - **Brier Score**: `0.1307`
  - **Threshold Tuning**: Validation F1 sweep selects `0.26` over `0.50` given ~30% class prevalence, yielding **80.54% sensitivity**, **75.38% specificity**, **0.6780 F1**, and **76.94% accuracy**, mapped to 4 care tiers (`Low < 0.18`, `Moderate 0.18–0.38`, `High 0.38–0.65`, `Critical >= 0.65`).
- **SHAP (`TreeExplainer`)**: Top global drivers (`ml_eval.json`) include `num_prior_inpatient_visits` (`9.60%`), `follow_up_scheduled` (`9.45%`), `acute_visit_ratio` (`8.73%`), `comorbidity_los_interaction` (`7.90%`), `discharge_disposition_Home` (`6.78%`), and `bnp_elevated` (`6.35%`).

---

## Hybrid Lexical + Contrastive Dense Retrieval (`src/medintel/retrieval/`)

Over **25,500 PubMed-style medical abstracts** across 14 clinical subtopics and **210 graded evaluation queries** (`retrieval_eval.json`):

| Retrieval Mode | Recall@10 | NDCG@10 | Avg Query Latency | Role in System |
| --- | --- | --- | --- | --- |
| **Okapi BM25** (`scipy.sparse`, $k_1=1.5, b=0.75$) | 11.93% | 0.1069 | 26.76 ms | Exact drug, lab code, and biomarker matching |
| **SupCon Dense Bi-Encoder** (`Hashing+SVD 384 → 256-d`) | 95.16% | 0.9438 | 26.26 ms | Synonym & clinical paraphrase alignment |
| **Hybrid Fusion** (`0.35 BM25 + 0.65 Dense + RRF`) | **91.27%** | **0.9105** | **27.42 ms** | Balanced precision + semantic recall in production |

### Key Retrieval Design Challenges Solved
- **Fixing OOV Collapse**: Fitting TF-IDF only on formal corpus abstracts dropped lay/synonym query terms to zero vectors. Switching to an OOV-free `FeatureUnion` of word `(1,2)` + `char_wb (3,5)` `HashingVectorizer` followed by `TruncatedSVD(384)` eliminated out-of-vocabulary failures.
- **Fixing InfoNCE False Negatives**: Random mini-batches contain multiple abstracts from the same clinical subtopic; standard InfoNCE treats them as negatives and pushes them apart. Replacing InfoNCE with **Multi-Positive Supervised Contrastive (SupCon) loss** (`pos_mask = (sig[:, None] == sig[None, :])`) aligned same-scenario evidence clusters cleanly.

---

## Backend Services, Persistence & Verification

- **FastAPI + Pydantic v2 (`src/medintel/api/`)**: Exposes 9 endpoints (`/health`, `/api/v1/analytics/summary`, `/api/v1/analytics/risk-factors`, `/api/v1/patients`, `/api/v1/predict`, `/api/v1/predict/batch`, `/api/v1/predictions`, `/api/v1/evidence/search`, `/api/v1/evidence/{pmid}`) plus a built-in interactive clinical dashboard (`/`). At inference time, `POST /api/v1/predict` synthesizes a patient-specific evidence query from primary diagnosis, lab flags, and top local SHAP drivers.
- **PostgreSQL 16 + SQLAlchemy 2.0 (`src/medintel/db/`)**: 6 ORM tables storing encounters, abstracts, hypothesis test results, prediction SHAP audit logs, and retrieval telemetry—with automatic SQLite fallback (`medintel_local.db`) for zero-friction local execution and fail-fast PostgreSQL enforcement in Docker / Render (`render.yaml`).
- **Automated Verification**: `pytest tests` passes **6 / 6** unit & API integration tests covering HIPAA compliance, FDR hypothesis testing, XGBoost + SHAP inference, IR metrics, and DB persistence.

---

## Limitations & Responsible Clinical Positioning

1. **Prototype vs. Clinical Validation**: Trained on synthetic/de-identified cohorts rather than prospective multi-hospital EHR trials; external calibration and clinician-in-the-loop prospective validation would be required prior to any clinical deployment.
2. **Corpus Scope**: The 25,500-abstract corpus tests controlled clinical subtopics and synonym retrieval; real PubMed scale (35M+ records) would require ANN indexing (FAISS IVF/HNSW or Qdrant) and biomedical pretrained bi-encoders.
3. **Fairness & Subgroup Calibration**: Demographic columns (`race`, `sex`) were tested in FDR analysis (non-significant in cohort), yet production clinical systems require formal subgroup calibration audits across care settings.
