---
title: 'AutoDev — Autonomous Multi-Agent Software Engineering Platform'
shortTitle: 'AutoDev'
tagline: '7-agent CrewAI + FAISS RAG pipeline with DAG scheduling, AST validation, and a bounded 3-retry pytest self-healing loop.'
category: 'Agentic AI'
date: 'Jan 2026 – May 2026'
status: 'Verified Repository'
featuredOrder: 1
repoUrl: 'https://github.com/RishiPuli/autodev-studio'
stack:
  - 'Python 3.12'
  - 'FastAPI'
  - 'CrewAI 0.95'
  - 'FAISS (IndexFlatIP)'
  - 'Ollama & LiteLLM'
  - 'React + TypeScript'
  - 'WebSockets'
  - 'Docker & Nginx'
  - 'Pytest & Python AST'
highlightsRecruiter:
  - 'Architected a 7-agent autonomous software engineering pipeline converting natural-language specs into tested, Dockerized repositories.'
  - 'Validated across a 105-task benchmark suite, improving task completion from 80.0% first-pass to 90.48% final success via automated pytest debugging.'
  - 'Cut average task resolution latency by 32.41% (4,618 ms to 3,121 ms) using DAG-concurrent execution and contextual FAISS retrieval.'
highlightsEngineer:
  - 'Decomposes SDLC into 7 role-scoped CrewAI agents (Requirement, Architect, Coding, Testing, Debug, Deploy, Review) backed by local Ollama LLMs via LiteLLM.'
  - 'Implements a 384-d feature-hashed token + char-trigram FAISS IndexFlatIP store (600-char chunks, 100-char overlap) with pure-NumPy fallback.'
  - 'Bounds self-healing to 3 DebugAgent retries fed by real pytest stderr stack traces, ast.parse syntax checks, and Path.resolve() workspace sandboxing.'
metrics:
  - label: 'First-Pass Success'
    value: '80.0%'
    context: '84 / 105 benchmark tasks pass initial generation'
  - label: 'Final Task Success'
    value: '90.48%'
    context: '95 / 105 tasks pass after 3-retry DebugAgent loop'
  - label: 'Latency Reduction'
    value: '32.41%'
    context: '4,618.1 ms sequential baseline → 3,121.4 ms DAG+RAG'
  - label: 'Debug Recovery Rate'
    value: '52.38%'
    context: '11 / 21 first-pass failures resolved autonomously'
  - label: 'Avg AST Quality'
    value: '98.19 / 100'
    context: 'Verified across 6 categories via Python AST scorer'
role: 'Sole Architect & Full-Stack AI Engineer — designed the 7-agent orchestrator, DAG task planner, FAISS RAG memory, evaluation suite, FastAPI/WebSocket backend, and React studio UI.'
limitationsSummary: 'Single-process in-memory run registry (_runs dict) requires Redis/PostgreSQL for horizontal scaling; generated tests run in backend subprocesses rather than isolated micro-VMs; feature-hashed embeddings prioritize lexical/identifier fidelity over deep semantic paraphrasing.'
---

## Problem Statement

Single-prompt LLM code generation breaks down quickly on multi-file engineering tasks: context dilutes across requirements, architecture, implementation, and deployment concerns; syntax or boundary-condition bugs go uncaught; and there is no deterministic verification loop before code is handed to a developer.

**AutoDev** addresses this by modeling software generation as an orchestrated, tool-augmented multi-agent pipeline with compiler-level syntax validation, isolated `pytest` execution, contextual retrieval, and bounded automated repair.

---

## Multi-Agent Architecture & Responsibilities

Implemented in `autodev-backend/core/agent_orchestrator.py` and `autodev-backend/agents/`, the pipeline decomposes execution across **7 specialized CrewAI agents** (`crewai==0.95.0` with `langchain-ollama` / LiteLLM `ollama/...` provider abstraction):

| # | Agent | Source File | Bound Tools | Responsibility |
| --- | --- | --- | --- | --- |
| 1 | **RequirementAgent** | `agents/requirement_agent.py` | `rag_retrieve_context` | Converts raw prompt into FR/NFR specs, user stories, data models, and API contracts. |
| 2 | **ArchitectAgent** | `agents/architect_agent.py` | `rag_retrieve_context`, `list_workspace_files` | Retrieves engineering patterns from FAISS and produces component architecture + DB schema. |
| 3 | **CodingAgent** | `agents/coding_agent.py` | `rag`, `list/read/write_workspace_file`, `validate_python_syntax` | Writes modular, type-annotated source files into `workspace/{run_id}` and verifies syntax via `ast.parse`. |
| 4 | **TestingAgent** | `agents/testing_agent.py` | `rag`, `list/read/write_workspace_file`, `run_pytest` | Generates unit, integration, and edge-case `pytest` suites and executes them via `TestRunner`. |
| 5 | **DebugAgent** | `agents/debug_agent.py` | All 6 tools (`rag`, `list`, `read`, `write`, `validate_python_syntax`, `run_pytest`) | Inspects failing test stdout/stderr tracebacks + RAG debug fixes and applies targeted code patches. |
| 6 | **DeployAgent** | `agents/deploy_agent.py` | `rag`, `list/read/write_workspace_file` | Produces multi-stage `Dockerfile`, `docker-compose.yml`, `.dockerignore`, and healthchecks. |
| 7 | **ReviewAgent** | `agents/review_agent.py` | `rag`, `list/read/write_workspace_file`, `validate_python_syntax` | Computes AST-backed quality score (1–100) and optional OWASP Top 10 SAST security findings. |

---

## Orchestration: Sequential vs. DAG-Concurrent Execution

`TaskPlanner` (`core/task_planner.py`) constructs a dependency DAG (`t1`–`t7`) supporting two execution modes:

- **Sequential mode (`execution_mode="sequential"`)**: Executes stages strictly in order (`Requirement → Architect → Coding → Testing → Debug (if failing) → Deploy → Review`).
- **DAG-Concurrent mode (`_run_concurrent` with `asyncio.gather`)**: Removes artificial edges between independent stages—running **Requirement + Architect** concurrently in Phase 1 and **Testing + Deploy** concurrently once **Coding** completes.

Combined with RAG-guided first-pass accuracy (fewer tasks entering expensive debug loops), DAG concurrency reduced average task resolution time from **4,618.1 ms** to **3,121.43 ms** (**32.41% reduction**) in benchmark validation.

---

## Contextual Retrieval (FAISS RAG)

`VectorMemory` (`memory/vector_store.py`) provides deterministic, offline-safe retrieval without external embedding model downloads:

1. **Indexing**: Initializes a 384-dimensional **FAISS `IndexFlatIP`** index (exact inner product over unit L2-normalized vectors = cosine similarity), with an automatic pure-NumPy cosine fallback when `faiss` is absent.
2. **Pre-seeded Engineering Patterns**: Loads curated architecture, FastAPI CRUD, JWT auth, Clean Architecture, pytest fixtures, common Python debug fixes, Docker, OWASP, and algorithm patterns from `memory/knowledge_base.py`.
3. **Dynamic Run Enrichment**: As each agent finishes, its output is split into **600-character overlapping chunks (100-character overlap)** and indexed into FAISS.
4. **Feature-Hashed Token + Trigram Vectors**: `_text_to_vector` hashes word unigrams (`weight=2.0`), word bigrams (`1.5`), and character trigrams (`0.5`) via `blake2b`, applies sublinear log damping, and L2-normalizes—preserving exact identifier matches (`fastapi`, `jwt`) alongside subword morphology.

---

## Error Detection, Self-Healing & Guardrails

### Bounded 3-Retry Self-Healing Loop
When `TestRunner` (`services/test_runner.py`) runs `pytest` inside the isolated `workspace/{run_id}` directory and detects test failures:
1. Failure tracebacks + current source files + RAG-retrieved `pattern:debug_common_fixes` snippets are passed to `DebugAgent`.
2. `DebugAgent` applies surgical edits and re-runs `validate_python_syntax` (`ast.parse`) and `run_pytest`.
3. The loop is strictly **bounded to a maximum of 3 retries** (`debug_attempts`), preventing runaway token/compute loops on unsolvable edge cases.

### Guardrails, Observability & Failure Management
- **Path-Traversal Sandboxing**: Every workspace tool resolves paths against `workspace/{run_id}` via `Path.resolve()` and asserts that `root` is in `target.parents`, raising `ValueError` on `../` escapes and recording failed attempts in `ToolTracker`.
- **Real-Time Observability**: `LogService` emits UTC-timestamped structured logs pushed over WebSockets (`/ws/logs/{run_id}` in `api/websocket.py`), while the React client (`src/hooks/useAutodev.ts`) automatically falls back to 1.5s HTTP polling if WebSockets are blocked.
- **Tool Telemetry**: `ToolTracker` tracks invocation counts and success rates across all agent tool calls (`100.0%` tool-call success rate in the persisted evaluation report).

---

## Evaluation Framework & Verified Benchmark Results

Implemented in `evaluation/evaluator.py`, `evaluation/metrics.py`, and `evaluation/tasks_benchmark.py`, and persisted in `evaluation/reports/latest_eval.json` across **105 Python coding tasks** spanning 6 engineering categories:

| Category | Tasks | First-Pass Rate | Final Rate | Avg AST Quality |
| --- | --- | --- | --- | --- |
| Algorithms & Data Structures | 19 | 73.68% | 89.47% | 97.89 |
| API, Auth & Validation | 18 | 77.78% | 88.89% | 98.33 |
| Concurrency & Utilities | 16 | 81.25% | 93.75% | 98.75 |
| Data & Analytics | 18 | 88.89% | 94.44% | 99.17 |
| Graph & Dynamic Programming | 16 | 81.25% | 87.50% | 98.75 |
| String & Text Processing | 18 | 77.78% | 88.89% | 96.39 |
| **Overall Suite** | **105** | **80.0% (84/105)** | **90.48% (95/105)** | **98.19 / 100** |

Additional observed metrics from `latest_eval.json`:
- **Debug Recovery Rate**: `52.38%` (11 / 21 first-pass failures resolved within 3 retries)
- **RAG Retrieval Precision**: `100.0%` top-3 pattern hit rate
- **Tool-Call Success Rate**: `100.0%`

---

## Key Technology Decisions & Alternatives

- **CrewAI + LiteLLM (`ollama/...`) vs. Raw LangChain / LangGraph**: Selected CrewAI (`0.95.0`) because role-goal-backstory definitions and `BaseTool` bindings map directly to SDLC personas, while `TaskPlanner` handles deterministic DAG concurrency cleanly without introducing graph-state framework overhead (`langchain-ollama` is used as a provider dependency; LangGraph is not used).
- **Local Ollama (`deepseek-coder`) vs. Hosted Commercial APIs**: Chosen for zero per-token cost, reproducible Docker Compose deployment, and zero external code egress. Swapping to cloud models requires only changing the LiteLLM model identifier in `base_agent.py`.
- **FAISS `IndexFlatIP` vs. External Vector DBs (Qdrant/Pinecone)**: In-process C++ vector search removes extra container/network hops for per-run scoped memory.
- **Compiler AST + Pytest vs. LLM-as-a-Judge**: Deterministic syntax parsing and real unit assertion execution yield objective Pass@1 and Pass@Final metrics.

---

## Technical Limitations & Future Improvements

1. **Single-Node State**: `api/routes.py` stores active runs in an in-memory `_runs` dictionary; scaling to multiple FastAPI replicas requires Redis/PostgreSQL state persistence and a distributed worker queue (Celery/ARQ).
2. **Subprocess Execution Isolation**: Generated code currently executes inside backend subprocesses under path-sanitized directories; multi-tenant production hosting would require ephemeral Docker/gVisor micro-sandboxes.
3. **Lexical-Biased Embeddings**: Feature-hashed token/trigram vectors run offline with zero cold start, but dense code-embedding models (e.g., `nomic-embed-text`) would improve paraphrase recall on abstract architectural queries.
4. **Hard Algorithmic Edge Cases**: 10 / 105 tasks (including hard problems like *Median of Two Sorted Arrays*, *Wildcard Glob Matcher*, and *SQL Query Parameterizer*) still failed after 3 debug retries, highlighting limits of local smaller-parameter coding models on multi-invariant algorithms.
