# PORTFOLIO AUDIT — GitHub Account `seshasai2`

**Audited:** 3 September 2026
**Account:** [github.com/seshasai2](https://github.com/seshasai2) — display name `seshasai`
**Repositories found:** 24 (9 public, 15 private)
**Method:** All substantial repositories were cloned locally and read in full (source, docs, tests, CI, infra, assets). Every live URL referenced in a repo or in GitHub metadata was probed over HTTP. No repository was modified.

> **Evidence rule applied throughout:** every claim below is traceable to a file in a repository or to an HTTP response recorded during this audit. Where a number is self-reported by a repository's own README or test report, it is labelled as such. Nothing is inferred, extrapolated, or invented.

---

## Table of contents

1. [Executive summary](#1-executive-summary)
2. [Deployment reality check](#2-deployment-reality-check)
3. [Security findings](#3-security-findings-action-required)
4. [Full repository inventory](#4-full-repository-inventory)
5. [Deep assessments — serious projects](#5-deep-assessments--serious-projects)
6. [Assessments — applied ML repositories](#6-assessments--applied-ml-repositories)
7. [Assessments — excluded repositories](#7-assessments--excluded-repositories)
8. [Phase 2 — scoring and tiers](#8-phase-2--scoring-and-tiers)
9. [The story the portfolio should tell](#9-the-story-the-portfolio-should-tell)

---

## 1. Executive summary

The account splits cleanly into two eras.

**Era 1 (Jun 2024 – Feb 2026): applied machine learning.** Fifteen repositories of Kaggle-style notebooks and Streamlit demos — fraud detection, medical imaging, forecasting, recommenders. Competent, conventional, and mostly single-notebook. A handful record real evaluation metrics in their READMEs; several are sub-1KB stubs.

**Era 2 (Mar 2026 – Sep 2026): AI systems infrastructure.** Six large full-stack platforms, each with a FastAPI backend, a Next.js or Expo frontend, Postgres/Mongo persistence, background workers, Docker, CI, and real test suites. This is where the portfolio's value is concentrated.

The single most important finding is that **three of those platforms are not unrelated projects — they are three layers of the same problem.**

| Project | Question it answers about an AI system |
|---|---|
| **RAGInspector** | *Is the answer actually grounded in the retrieved evidence?* |
| **AgentAudit** | *Should this agent be allowed to take this action?* |
| **InferenceForge** | *Which model configuration should we run, at what cost?* |

Observability, governance, and economics — the three things that stand between an LLM demo and a system a business will depend on. Building all three, independently, is a much stronger signal than any one of them alone. That coherence, not the repository count, is what the portfolio should be built around.

Two further projects support the story: **AtlasInsights** (an applied-AI research product with unusually rigorous release engineering) and **Capability OS** (the only project in the account with a *fully live, functional* production stack).

**Headline numbers, all verified from repository contents:**

- 6 full-stack platforms with FastAPI backends, 5 with async task queues (Celery or custom)
- ~750 Python files and ~250 TypeScript/TSX files across the six
- **Approximately 250 test files** and, by the repositories' own recorded test runs, 269 / 266-passing (InferenceForge), 51/51 (Capability OS), and a documented 91.14% line coverage (AtlasInsights)
- 34 Alembic migrations across four projects
- 5 GitHub Actions CI pipelines, all including security scanning (gitleaks, Trivy, Bandit, pip-audit, CodeQL)
- 2 published Python SDKs with adapters for LangChain, LlamaIndex, Haystack, CrewAI, AutoGen, and the OpenAI Agents SDK

**Recommendation:** feature 4 projects prominently, support with 2, present the applied-ML work as a single consolidated section, and exclude 11 repositories outright.

---

## 2. Deployment reality check

Every URL found in repository configs or GitHub homepage metadata was probed. This matters enormously for demo strategy, and the results contradict several repositories' own documentation.

| URL | Status | Reality |
|---|---|---|
| `capability-os-steel.vercel.app` | **200** | Live frontend |
| `capability-os-api.onrender.com/api/health` | **200** — `{"status":"ok","database":"up"}` | **Live, healthy backend** |
| `atlasinsights.vercel.app` | 200 | Frontend live |
| `atlas-frontend-nu.vercel.app` | 200 | Second frontend deployment |
| `atlas-api-63ku.onrender.com/health` | **503** | Backend down (immediate 503, not a cold start) |
| `raginspector.vercel.app` | 200 | Frontend live |
| `frontend-five-omega-15.vercel.app` | 200 | Second frontend deployment |
| `raginspector-api.onrender.com/health` | **503** | Backend down |
| `inferenceforge.vercel.app` | 200 | Frontend live — landing page has a **working live benchmark tool** (real Groq API calls, verified by browser audit); `/leaderboard` returns 503 |
| `health-predictor-seshasai.streamlit.app` | **200** | **Live, functional Streamlit app** |
| `buglytic.vercel.app` | 404 | Deployment deleted |
| `buglytic.onrender.com` | timeout | Backend gone |
| `ai-ml-portfolio-nu.vercel.app` | 404 | Deployment deleted |

**Browser audit findings (verified by direct inspection of rendered pages):**

- **Capability OS landing:** Renders a clean dark-themed login screen branded "CAPABILITY OS / PERSONAL DEVELOPMENT SYSTEM" with lime-green accents. Email/password inputs and a "CREATE ACCOUNT" link. The Expo web export looks polished.
- **RAGInspector:** Full marketing site with a strong H1: *"Your AI Chatbot Is Confidently Making Things Up — Are You Watching?"* Includes an **interactive hallucination cost calculator** (estimates ₹75,000/month), pricing tiers (Free/Starter/Pro/Enterprise), and a code integration snippet.
- **AtlasInsights:** Marketing landing: *"Stop making expensive business decisions without research. AtlasInsights delivers consulting-grade business intelligence..."* Sections for Research/Samples/Trust/Pricing/FAQ, plus a "View Sample Reports" CTA that links to the static sample HTML files.
- **InferenceForge:** Landing page with a **working live benchmark tool** — makes real API calls and shows Groq provider cost/latency data. Sections on methodology and reproducibility. `/leaderboard` page exists but shows a "Failed to load leaderboard" error (backend API down for that endpoint).
- **Health Predictor:** Full Streamlit app: "Multiple Disease Prediction System" — sidebar nav (Diabetes / Heart Disease / Parkinsons), input forms, and a prediction button. Was sleeping; woke successfully and displayed the full interface.
- Both RAGInspector deployments are identical; both AtlasInsights deployments are identical.

**Conclusions that drive Phase 6:**

1. **Capability OS is the only project with a working end-to-end deployment.** It gets a genuine "Live Demo" badge. Note that Render's free tier spins down after 15 minutes of inactivity, so first load may take 30–60 seconds.
2. **InferenceForge's landing page benchmark tool works live** — link the landing with a clear scope note. The dashboard/leaderboard require a running backend.
3. **AtlasInsights and RAGInspector have marketing landing pages** that are real and presentable, but any authenticated or data-driven flow fails. They get "Explore Landing" links plus in-portfolio interactive demos.
4. `health-predictor` is live and working — a working link in the applied-ML section.
5. The AtlasInsights "View Sample Reports" CTA points to the committed HTML sample files — those should be showcased directly in the portfolio as evidence of output quality.
6. Both 503s on the Render backends returned *immediately* rather than after the ~50s cold-start delay, confirming the services are suspended or failed, not merely asleep.

---

## 3. Security findings (action required)

Every repository was scanned for committed credentials. **Five of six major platforms are clean** — they use `.env.example` templates, `.gitignore` rules covering `.env`/`*.pem`/`*.key`, and CI secret scanning (gitleaks in ATLAS and RAGInspector).

One repository is not clean.

### `Buglytic` — committed `.env`, database, and dependency tree

`backend/.env` is tracked in git. I inspected it without printing values:

| Variable | Assessment |
|---|---|
| `GEMINI_API_KEY` | Placeholder — value begins `PASTE` |
| `GROQ_API_KEY` | Placeholder — value begins `PASTE` |
| `RAZORPAY_KEY_SECRET` | Placeholder — value begins `PASTE` |
| `RAZORPAY_KEY_ID` | Razorpay **test-mode** key ID (`rzp_t…`) — publishable, low risk |
| `SECRET_KEY` | **Real** application signing key, 55 chars |
| `DATABASE_URL` | Local SQLite path |

**The good news:** the LLM and payment secrets are unfilled placeholders. There is no live third-party API key leak here.

**The actual problem** is `backend/ghostaudit.db`, a 69KB SQLite database that is also committed. It contains real data:

```
users: 1 row     (columns include email, hashed_password, github_token)
repositories: 2  |  audits: 2  |  findings: 26  |  payments: 1
```

The single user row has a **populated `github_token` field (56 bytes)**. `backend/main.py` encrypts GitHub tokens with a key derived from `SECRET_KEY` — and `SECRET_KEY` is committed in `.env` in the same repository. **The encryption key and the ciphertext are both in the repo, so that GitHub Personal Access Token should be treated as compromised.**

> ### Recommended actions
> 1. **Revoke the GitHub PAT** stored in that database, at [github.com/settings/tokens](https://github.com/settings/tokens). This is the only urgent item.
> 2. Delete `backend/.env`, `backend/ghostaudit.db`, `backend/__pycache__/`, and `frontend/node_modules/` from git history (`git filter-repo` or BFG), then force-push.
> 3. Rotate `SECRET_KEY` if the app is ever redeployed.
>
> The repository is private, which limits exposure — but private repositories get shared, forked, and made public. I have **excluded Buglytic from the portfolio** partly for this reason.

### Repository hygiene, same repo

`frontend/node_modules/` is committed: **18,141 of the repository's 18,165 tracked files**, accounting for essentially all of its 29MB. `.gitignore` lists the correct exclusions but was added after the files were already tracked.

### Lower-severity notes (no action needed for the portfolio)

- **Capability OS:** `POST /api/tts` has no authentication (`frontend/src/voice.ts` calls it with `auth: false`). An abuse vector for the OpenAI TTS quota if a key is configured. The repo's own audit doc flags this too. CORS defaults to `*`.
- **Capability OS:** root `Dockerfile` hardcodes `JWT_SECRET=change-me-in-production-use-long-random`; `render.yaml` generates a real value, so production is fine, but the image default is weak.
- **ATLAS:** its own `ATLAS_FORENSIC_AUDIT.md` documents a legacy `POST /api/v1/platform/auth/login` that can mint a JWT without a password. Since the backend is down this is not live, but it must not be described as production-hardened.
- **revenue-machine:** `allow_origins=["*"]` and session cookies with `secure=False`.
- Dev-default passwords in `docker-compose.yml` files across projects are conventional and clearly marked (`_change_in_prod`).

**No secrets from any repository will be reproduced in the portfolio.**

---

## 4. Full repository inventory

Ordered by most recent push. `LOC` figures are GitHub's reported language byte counts.

| # | Repository | Vis | Pushed | Primary languages | Verdict |
|---|---|---|---|---|---|
| 1 | `workout-app` → **Capability OS** | Private | 2026-09-01 | TS 196KB, Py 162KB | **TIER 1** |
| 2 | `revenue-machine` | Private | 2026-08-28 | Py 175KB, TS 60KB | TIER 3 |
| 3 | `ATLAS` → **AtlasInsights** | Private | 2026-08-17 | Py 2.7MB, TS 425KB | **TIER 2** |
| 4 | `Rag_inspector` → **RAGInspector** | **Public** | 2026-08-12 | Py 934KB, TS 303KB | **TIER 1** |
| 5 | `inference_forge` → **InferenceForge** | Private | 2026-07-22 | Py 939KB, TS 417KB | **TIER 1** |
| 6 | `agentaudit` → **AgentAudit** | Private | 2026-07-21 | Py 356KB, TS 165KB | **TIER 1** |
| 7 | `rag_inspector.v1` | Private | 2026-07-20 | — (empty) | EXCLUDE |
| 8 | `Buglytic` → GhostAudit | Private | 2026-03-31 | TS 70KB, Py 46KB | EXCLUDE |
| 9 | `enhanced-blockchain-fraud-detection` | Private | 2026-03-21 | Py 62KB | EXCLUDE |
| 10 | `AI-Ml-portfolio` | Public | 2026-02-23 | HTML 11KB, Py 3KB | EXCLUDE |
| 11 | `house_prices_full_pipeline-main` | Public | 2026-02-15 | Notebook 301KB | TIER 3 |
| 12 | `heart_disease_full_pipeline-main` | Public | 2026-02-15 | Notebook 37KB | TIER 3 |
| 13 | `Pneumonia-Detection-ResNet18-main` | Public | 2026-02-15 | Notebook 19KB | TIER 3 |
| 14 | `sentiment-analysis-demo-main` | Public | 2026-02-15 | Py 673 **bytes** | EXCLUDE |
| 15 | `fraud-detection-demo-main` | Public | 2026-02-15 | Py 981 **bytes** | EXCLUDE |
| 16 | `pneumonia-detection-demo-main` | Public | 2026-02-15 | Py 973 **bytes** | EXCLUDE |
| 17 | `Instacart-Reorder-Prediction-…` | Public | 2026-02-15 | Notebook 25KB | TIER 3 |
| 18 | `sentiment_optimized_pipeline-main` | Public | 2026-02-15 | Notebook 92KB | TIER 3 |
| 19 | `walmart_sales_full_pipeline-main` | Public | 2026-02-15 | Notebook 22KB | TIER 3 |
| 20 | `fraud_detection_full_pipeline-main` | Public | 2026-02-15 | Notebook 108KB | TIER 3 |
| 21 | `movie-review-sentiment-analysis` | Private | 2025-05-02 | Py 6KB | EXCLUDE |
| 22 | `OIBSIP` | Public | 2024-08-09 | Notebook 17KB | EXCLUDE |
| 23 | `s4_b10_alzheimer-s_prediction` | Public | 2024-06-29 | Notebook 194KB | EXCLUDE |
| 24 | `health_predictor` | Public | 2024-06-19 | Notebook 1.96MB, Py 5KB | TIER 3 |

---

## 5. Deep assessments — serious projects

### 5.1 RAGInspector — `Rag_inspector` (PUBLIC)

**What it is.** A self-hosted RAG pipeline debugger. You instrument a RAG application with a Python SDK; traces (query, retrieved chunks, generated answer, latencies) are ingested, analysed asynchronously, and inspected in a dashboard. The distinguishing feature is **sentence-level grounding attribution** — for each sentence of the generated answer, which retrieved chunk actually supports it.

**Architecture.** Monorepo: `backend/` (FastAPI + async SQLAlchemy + Celery), `frontend/` (Next.js 15 App Router), `sdk/` (Python client with LangChain / LlamaIndex / Haystack adapters), plus `infrastructure/` (Helm chart), `loadtests/`, `nginx/`, and 7 Docker Compose files.

Flow: `RAG app + SDK → FastAPI → Postgres`, with Celery+Redis running the analysis pipeline out of band, and a Next.js dashboard reading the results.

**Backend.** 26 endpoint modules under `/api/v1` — `ingest`, `traces`, `queries`, `chunks`, `grounding`, `knowledge`, `autofix`, `monitoring`, `regression`, `benchmark`, `studio`, `investigator`, `reports`, `billing`, `ops`, plus auth/org/SCIM. Auth is genuinely thorough: JWT access + refresh, refresh-token revocation in Postgres, an access-token `jti` denylist in Redis, TOTP MFA with Fernet-encrypted secrets, `ri-`-prefixed hashed API keys with scopes, and 6-role org RBAC.

**Data.** Postgres 16, 30+ SQLAlchemy models, **20 Alembic migrations** (`001_initial` → `020_trace_observability_fields`). Redis for the Celery broker, JWT denylist, and metrics cache. SQLite (aiosqlite) for tests.

**The ML is real, and it is the interesting part.** The analysis pipeline (`backend/app/services/analysis_pipeline.py`) runs seven stages:

1. **BM25 comparison** (`rank-bm25`) — recomputes lexical ranking over the retrieved set to compare against the vector ranking. Explicitly observability-only; it does not mutate the customer's `k`.
2. **Grounding** (`grounding.py`) — splits the answer into sentences and runs a **cross-encoder NLI model** (`cross-encoder/nli-deberta-v3-small`, via sentence-transformers) for entailment of each sentence against each chunk, with a keyword-overlap fallback.
3. **RAGAS-inspired metrics** (`ragas_service.py`) — faithfulness, answer relevance, context precision, context recall. Notably, this is a **from-scratch implementation**; the `ragas` package is *not* a dependency. Context recall is a documented hybrid: 60% query-term coverage + 40% answer attribution.
4. **Failure classification** — rule-based into `retrieval_miss`, `retrieval_irrelevant`, `hallucination`, `coverage_gap`, `chunking_issue`.
5. **Trust Score** — weighted composite (faithfulness 30%, grounding 30%, context precision 20%, reliability 20%) over a trailing 100 traces.
6. **Hallucination cost** — `queries/month × hallucination_rate × $/wrong_answer`.
7. **Knowledge-gap clustering** via HDBSCAN, plus fix recommendations.

**Tests.** 57 backend unit test files, 3 integration, 1 API, 4 SDK, 8 frontend Vitest, 5 Playwright E2E — **~78 test files**. CI enforces **≥95% coverage on `app.services` and `app.workers`**, and runs black, isort, ruff, mypy, Bandit, Trivy, gitleaks, pip-audit, and npm audit.

**Visual assets.** `docs/screenshots/grounding-attribution.png` (the grounding UI) plus its source HTML, and **13 Mermaid diagrams** in `docs/architecture/`.

**What makes this the strongest project.** It is the only major platform that is **public and therefore independently verifiable**. It has an explicit honesty layer — `docs/EXPERIMENTAL.md`, `backend/app/experimental.py`, and a `/enterprise` page that warns visitors which features are stubs. Volunteering your own scope boundaries is rare and reads as senior. And `demo_seed.py` produces pre-analysed traces, so the dashboard is fully explorable **with no API keys, no GPU, and no Celery worker**.

**Honest weaknesses.** The case studies in `docs/case-studies/` are fictionalised narratives with invented before/after metrics — these must not be presented as real outcomes. SAML/SCIM are stubs (documented as such). Terraform is a stub. Load-test result JSON files are not committed. `pgvector` is enabled in `docker/init.sql` but is not central to the product loop.

**Demo strategy → Interactive Demo + Source Code + Architecture.** Frontend is live but the API is 503. Build a grounding-attribution visualiser into the portfolio using the repo's own seed data, and link the public source.

---

### 5.2 AgentAudit — `agentaudit`

**What it is.** A governance control plane for AI agents. Every action an agent proposes — a tool call, a file write, an API request — is intercepted by a Python SDK and run through a **three-gate pipeline: Permission → Risk → Policy**, with optional routing to human approval before execution. Aimed at regulated environments.

**Architecture.** `backend/` (FastAPI + Celery + Alembic), `frontend/` (Next.js 14), `sdk/` (the `AgentInterceptor`), `report-templates/` (Jinja2 → PDF), `constraint-templates/`, `loadtests/`, `monitoring/`, `deploy/kubernetes/`.

**The three gates, as actually implemented:**

| Gate | Implementation |
|---|---|
| Permission | IAM-style profiles over filesystem, network, database, email, and code-execution scopes (`permission_checker.py`) |
| Injection detection | **29 regex patterns** across direct injection, indirect injection, and jailbreak families (`injection_detector.py`) |
| Secret scanning | **20+ patterns** — AWS, GCP, OpenAI key formats, JWTs, private keys (`secret_scanner.py`) |
| Risk scoring | Local Ollama `phi3:mini` over HTTP with a **400ms timeout** and a rule-based fallback (`risk_scorer.py`) |
| Policy | A **custom YAML DSL with 15+ condition types** (`policy_engine.py`) |

That 400ms-timeout-with-deterministic-fallback pattern is a genuinely good engineering decision and worth calling out: it means the governance path degrades to rules rather than blocking on an LLM.

**Data.** Postgres 16, SQLAlchemy 2.x async for the API and sync psycopg2 in Celery workers, 20+ tables including `AgentAction`, `Approval`, `ApprovalWorkflow`, `ApprovalStageDecision`, `PolicyVersion`, `BehaviorDriftSnapshot`, `InjectionAttempt`, `MCPToolCall`, `WebhookDeadLetter`.

**SDK breadth.** `sdk/agentaudit/integrations/` ships adapters for **LangChain, CrewAI, AutoGen, LlamaIndex, and the OpenAI Agents SDK**, with a circuit breaker and a configurable `fail_mode` (open/closed).

**Compliance output.** Five Jinja2 HTML → PDF templates (WeasyPrint): EU AI Act Article 14, SOC 2 Type II AI addendum, GDPR AI processing, NIST AI RMF, ISO 42001. The docs are careful to frame these as **control mapping, not certification** — correct and important.

**Ops maturity.** 21 route modules, Celery queues (`risk`, `analysis`, `reports`, `simulation`), Celery Beat (weekly drift, 60-second approval expiry), custom Prometheus metrics, HttpOnly cookie auth with CSRF, Redis rate limiting, webhook DLQ, SIEM export, two ADRs, runbooks, and SLO docs.

**Tests.** 13 files (11 backend, 1 SDK, 1 Playwright), CI gate at `--cov-fail-under=55`. Real, but the thinnest suite of the four featured projects.

**Recorded metrics.** `loadtests/reports/cpu_bench.json` — 2,000 in-process iterations of the evaluation hot path: **avg 0.143ms, p95 0.311ms, p99 0.96ms**. `summary.json` honestly notes that a live k6 run was not captured in CI.

**Honest weaknesses.** Zero committed images (Mermaid diagrams and one inline SVG logo only). `recharts` is in `package.json` but never imported. Billing/checkout is schema-only. Alembic `001_initial_schema.py` just calls `create_all()`, which is demo-oriented rather than a real migration chain. No Python linting config.

**Demo strategy → Interactive Demo.** The injection patterns, secret patterns, and policy DSL are all deterministic and self-contained. Porting that real logic to a client-side three-gate evaluator gives visitors a demo that runs the project's *actual* detection rules. This is the highest-value interactive demo in the whole portfolio.

---

### 5.3 InferenceForge — `inference_forge`

**What it is.** A multi-tenant control plane for LLM inference optimisation. Register a HuggingFace model, enqueue benchmark jobs across quantisation levels (FP16, INT8, INT4, GPTQ, GGUF), compute the **Pareto-efficient frontier** of cost against quality under latency SLOs, then deploy the chosen configuration to a GPU provider.

**The load-bearing architectural decision:** the FastAPI control plane **never loads model weights**. All GPU work happens in a separate `inference-agent` HTTP sidecar. That separation is stated as an invariant across the docs and is the kind of boundary that distinguishes someone who has operated ML systems from someone who has only built them.

**Scale.** 37 router modules, ~225 Python files, ~73 TSX files, 45+ SQLAlchemy models, 8 Alembic migrations, and a **15-service Docker Compose stack** (Postgres, Redis, MinIO, backend, Celery worker, Celery Beat, Flower, frontend, nginx, Prometheus, Grafana, Loki, Promtail, Jaeger, inference-agent).

**Inference agent.** `serving/model_loader.py` handles vLLM (FP16), bitsandbytes (INT8/INT4), AutoGPTQ, and llama-cpp (GGUF), with a simulation path. `quantization/benchmarker.py` runs sequential quantisation sweeps, latency percentiles, and batch sweeps. `gpu/diagnostics.py` does CUDA detection and pynvml metrics. It exposes an OpenAI-compatible `/v1/chat/completions` with streaming.

**Decision engine.** `services/pareto.py` computes the non-dominated frontier over cost vs. MMLU-proxy quality. Supporting services: quantisation advisor, capacity planner, LLM judge (Groq `llama-3.3-70b-versatile` when a key is present, keyword heuristic otherwise), embedding benchmark, drift detection, cost/token accounting, hourly GPU price sync across providers, and a circuit breaker around agent HTTP.

**Engineering depth.** Celery Beat runs SLO checks every 30s, a DLQ reprocessor every 60s, and hourly price sync. Auth covers JWT in HttpOnly cookies, `ifg_`-prefixed scoped API keys, TOTP MFA, OAuth (Google/GitHub/Microsoft), WorkOS SAML, Redis JTI revocation, and `X-Org-ID` tenant resolution. There is a Fernet-encrypted secrets vault. Production config **validates that placeholder secrets are not in use and refuses to boot if they are** — a detail worth highlighting.

**Tests.** 62 files, **269 tests collected**. Suites cover unit (47 files), integration, E2E, **load**, **chaos** (circuit-breaker), **recovery** (benchmark resume after crash), and GPU diagnostics. A 16-test RBAC mutation matrix. Release notes record **266 passed, 3 skipped** on 2026-07-19.

**Recorded metrics — the best evidence in the account.** These come from committed files, not prose:

- `docs/performance/api_health_asgi.json` — `/api/health/live` p50 **3.29ms**, p95 4.21ms, p99 4.91ms over n=200; 50 concurrent → **226.4 RPS**, 0 errors. Honestly labelled in-process ASGI only, no Postgres/Redis/nginx.
- `docs/performance/gpu_job_8fcc3ab6/metrics.json` — a **real GPU run on an NVIDIA GTX 1650 4GB**, CUDA 12.4, PyTorch 2.6.0+cu124. FP16: p50 2232ms, p95 2620.3ms, **111.88 tok/s**, 0.44GB memory, SLO met. The model is `hf-internal-testing/tiny-random-gpt2`, explicitly labelled as not production-scale.
- `docs/performance/lighthouse-landing.md` — Performance **91**, Accessibility **95**, Best Practices 93.

**Visual assets — the richest in the account.** 8 PNGs in `docs/assets/` (~6.9MB, which fully explains the repo's 8.7MB size — **no model weights or datasets are committed**): a banner, three Playwright-captured live page screenshots (landing, pricing, login), and four UI illustrations (dashboard, benchmarks, deploy, metrics). Plus `architecture-preview.svg` and Mermaid diagrams in the README, `docs/ARCHITECTURE.md`, and `docs/DATABASE.md`.

**Honest weaknesses.** The MMLU proxy is only 20 questions and is labelled `not_full_mmlu` in the code. Tests run against in-memory SQLite, not Postgres. The k8s manifest is a non-HA reference. `docs/HONEST_LIMITATIONS.md` documents unfinished Phase 3 features. No pre-commit hooks.

**Demo strategy → Live Demo (landing only) + Interactive Demo + Screenshots.** The landing page at `inferenceforge.vercel.app` has a working benchmark tool making real Groq API calls — link this with a clear note that the full dashboard requires a running backend. Add an in-portfolio Pareto frontier explorer running the real algorithm from `services/pareto.py` client-side against the committed GTX 1650 benchmark data. Use the 8 real screenshots (captured and verified during browser audit) for the visual walkthrough.

---

### 5.4 Capability OS — `workout-app`

**Naming note.** The repository name is stale. `README.md`, `design_guidelines.json`, the FastAPI app title, and the login screen all agree the product is **Personal Capability OS** / **Capability OS**, matching the deployment names `capability-os-steel` and `capability-os-api`. The portfolio should use *Capability OS*.

**What it is.** An adaptive training system spanning physical, combat, cognitive, and mental capability. It runs an ASSESS → PLAN → TRAIN → MEASURE → RECOVER → ADAPT loop: onboard, receive a personalised daily mission, train in a full-screen workout player, submit session feedback, and watch capability scores move across **22 tracked dimensions**.

**Why it earns a featured slot: it is the only fully live stack in the account.** Frontend on Vercel (200) and backend on Render (200, `database: up`), verified during this audit.

**Backend.** FastAPI, **47 endpoints** across auth, onboarding, content, missions, progress, mind modules, cognitive drills, pressure engine, monthly assessment, training modes, recovery, meta-learning, challenges, discipline, and TTS. MongoDB via Motor (async) across 11 collections. JWT HS256 with bcrypt hashing.

**Frontend.** **Expo SDK 54 + Expo Router 6** — genuinely cross-platform (iOS, Android, and web from one codebase), which is a different and valuable skill from the Next.js work everywhere else. **25 screens**, a custom dark tactical design system, an **SVG radar chart** over the 22 capability dimensions using `react-native-svg`, and an **offline layer**: missions cached in AsyncStorage, session feedback queued and synced on reconnect.

**AI usage — and an important honesty point.** Gemini `gemini-3-flash-preview` powers five mind modules: Socratic reasoning (generates a claim, then evaluates the user's interrogation of it), inversion (reframes a goal as failure modes), communication scoring (clarity, empathy, escalation risk), coach explanation, and OpenAI TTS for voice playback. **The adaptive engine itself is rule-based, not machine-learned** — `engine.py`'s `build_mission`, `compute_readiness`, and `identify_weaknesses` are deterministic heuristics over day rotation, weakness sorting, readiness, and equipment filtering. The portfolio must describe it as a heuristic adaptation engine. It degrades gracefully: with no `EMERGENT_LLM_KEY`, LLM endpoints return a clear unavailable message rather than crashing.

**Content depth.** 33 curated exercises, 22 capability dimensions, 7 training modes, 8 recovery sessions, 8 meta-learning lessons, 7 pressure levels, 11 milestones, 7 assessment battery items.

**Tests.** 5 pytest files, ~54 test functions. `conftest.py` patches `requests` to hit a FastAPI `TestClient` backed by `mongomock-motor`, so tests run with no network. Recorded results: `test_reports/iteration_3.json` reports **51/51 backend tests passing** (2026-08-19), with XML artefacts for each iteration.

**Honest weaknesses.** `backend/server.py` is a **1,250-line monolith** with no router split (the repo's own PRD backlog notes this). No CI. No migrations. MongoDB runs **inside the same container as the API** via supervisord, on Render's ephemeral free-tier disk — so data does not survive a deploy. Expo `app.json` still says `name: "frontend"`. Commits are authored by `emergent-agent-e1`, indicating an agent-assisted build. There is no guest mode: the live site requires registration and 8-step onboarding before you see the product.

**Demo strategy → Live Demo (registration required) + Interactive Demo.** Link the real deployment with an explicit note about signup and Render cold start, and add an in-portfolio interactive demo of the capability radar so visitors who will not sign up still understand the product in 30 seconds.

---

### 5.5 AtlasInsights — `ATLAS`

**What it is.** A business-intelligence product that turns public discussion and web evidence into evidence-backed opportunity research reports for founders. Pipeline: collect (Reddit, GitHub issues/discussions, web search, URLs) → normalise → LLM extraction → cluster → score/recommend → assemble report (HTML/PDF/JSON/Markdown). A commercial layer adds auth, billing, and customer/owner dashboards.

**Scale.** The largest codebase in the account: 2.7MB of Python across ~271 files and 30+ packages, 425KB of TypeScript, and **48 frontend routes**. 8 routers under `/api/v1`. Five Jinja2 report variants (professional, investor, founder, agency, enterprise).

**LLM layer.** A provider gateway (`backend/utils/llm.py`) over Google Gemini `gemini-2.0-flash` and Groq `llama-3.3-70b-versatile`, plus a `MockLLMProvider` for deterministic testing. Versioned Markdown prompts under `backend/prompts/` with a PromptManager, registry, renderer, and quality validators — a properly engineered prompt layer, not scattered f-strings.

**An interesting and honest technical choice.** Embeddings are **not** neural. `backend/analysis/embeddings.py` implements a deterministic hashing embedding provider with a synonym map, and clustering runs greedy similarity over cosine distance. There is no vector database. This keeps the pipeline reproducible and free, which is a defensible tradeoff — but it must be described accurately, not as semantic vector search.

**Release engineering is the standout.** **89 pytest files** plus 5 Vitest, coverage gate at 70% with `docs/release/COVERAGE_AUDIT.md` recording **91.14% line and 77.17% branch coverage over 16,102 statements**. `backend/config/release.json` encodes quality gates (min coverage 91%, GA target 95%, min research quality 0.8). CI runs ruff, black, mypy, pytest, frontend build, a Docker smoke test that boots the container and probes `/live`, `/ready`, `/health`, plus gitleaks, Trivy, and CodeQL. Pre-commit hooks are configured. `scripts/validate_env.py` enforces a production env contract. There is a keepalive workflow, a Render blueprint, a Fly.io config, and multi-target CD.

**Recorded evidence.** `examples/industry_quality_sweep.json` — a per-industry sweep recording claim counts, unknown claims, competitor counts, failures, and weak-evidence flags across ~10 industries. `tests/test_benchmarks.py` sets soft CI budgets (health <150ms, collect <2s, report <60s).

**Why Tier 2 rather than Tier 1.** Three reasons, all from the repo itself:

1. **Its own forensic audit is damning.** `ATLAS_FORENSIC_AUDIT.md` self-scores production readiness **4/10**, revenue **2/10**, security **3/10**, report quality **3/10**, and documents simulated payments, adapter stubs, and ephemeral storage. Presenting this as production-ready would be contradicted by a file in the repository.
2. **Multiple overlapping product generations coexist** — a V1 `/analyze` pipeline, an RC1 platform layer, a `lite` commercial pipeline, an "epic intelligence" stack, plus sales/auth/lab surfaces. `frontend/README.md` still claims auth and billing are out of scope while the code has both. This reads as accretion rather than design.
3. **The backend is down** (503) and the passwordless legacy login endpoint means it should not be advertised as hardened.

**Demo strategy → Live Demo (frontend, marketing only) + Sample Report + Architecture.** `frontend/public/sample/atlas-investor-report-sample.html` is a genuine artefact of the report generator and is the single best proof of what this system produces. There are 10 more archived industry samples.

---

### 5.6 revenue-machine

**What it is — versus what it says it is.** The GitHub description reads "ARM autonomous revenue engine". The landing page (`apps/web/src/app/page.tsx`) sells a **$99 human-reviewed audit** of a company's inbound lead handling. **There is no LLM anywhere in the codebase.** `DeterministicOutreachDraftProvider` is template strings; `SolutionFactory` is keyword heuristics with a comment saying it "would normally call an LLM"; audit fulfilment is a manual operator upload via `/audits/operator/{id}/complete`.

So the "autonomous engine" framing is aspirational. The real system is a **concierge-model commerce backend plus a lead-discovery pipeline** — and judged as that, it contains legitimate engineering:

- FastAPI + SQLAlchemy 2.x + Pydantic v2, 20+ tables, **6 Alembic migrations**
- Session-cookie auth with `Organization`/`Membership` multi-tenancy and an operator role gate
- **Dodo Payments integration with signature-verified, idempotent webhooks**
- The "Hunter" pipeline: ~600 lines of Google Places + DuckDuckGo discovery with **SSRF guards** on outbound fetches and HTML heuristics for detecting missing booking links
- **7 pytest integration files**, including `test_end_to_end_revenue_path.py` and `test_security.py` (multi-tenant isolation)

**Weaknesses.** No CI. `allow_origins=["*"]`. Session cookies with `secure=False`. The Yelp provider returns `MOCKED_SUCCESS` with zero candidates. Only the five default Next.js SVGs as assets. A large gap between ~15 root-level markdown runbooks describing 12 bounded contexts and autonomous loops, and 91 actual files. `arm_reality_audit.md` is stale — it critiques code that no longer exists.

**Verdict: Tier 3.** Includable only if described precisely as payments and multi-tenancy infrastructure with a lead-discovery pipeline. The "autonomous revenue engine" branding must be dropped.

---

## 6. Assessments — applied ML repositories

Seven repositories with real, self-reported evaluation metrics in their READMEs. All are single-notebook Kaggle-style pipelines: no APIs, no deployment, no tests. Individually none justifies a project page. **Collectively they establish credible ML fundamentals** and belong in one consolidated section.

| Repository | Task | Approach | Metrics **as reported in the repo README** |
|---|---|---|---|
| `fraud_detection_full_pipeline-main` | Credit card fraud (0.17% positive class) | SMOTE + XGBoost, threshold tuning, SHAP | ROC AUC 0.98, PR AUC 0.87, Precision 0.88, Recall 0.91, F1 0.89 at threshold ≈0.37 |
| `heart_disease_full_pipeline-main` | Heart disease (UCI) | LogReg / RF / GBM, recall-optimised | RF: ROC AUC 0.98, F1 0.91, Recall 0.90 |
| `Instacart-Reorder-Prediction-…` | Reorder prediction, 3M+ orders | LightGBM, GroupKFold by user, ranking metrics | Recall@10 0.412, Precision@10 0.305, MAP@10 0.378 |
| `house_prices_full_pipeline-main` | House price regression | Ridge/Lasso/RF/XGBoost + OOF stacking with Ridge meta-model | Kaggle public RMSE ~0.132 |
| `Pneumonia-Detection-ResNet18-main` | Chest X-ray classification | ResNet18 transfer learning, mixed precision, **Grad-CAM** | No numeric results committed |
| `sentiment_optimized_pipeline-main` | Sentiment (IMDB) | TF-IDF + chi² selection, RandomizedSearchCV, calibrated LinearSVC, stacking ensemble | Metrics written to CSV at runtime; not committed |
| `walmart_sales_full_pipeline-main` | Weekly sales forecasting | Lag/rolling/seasonal features, RF/XGBoost, 12-week horizon | Forecast CSV committed; no error metrics |
| `health_predictor` | Diabetes / heart / Parkinson's | Streamlit multi-model app | **Live at `health-predictor-seshasai.streamlit.app` (verified 200)** |

**Important framing constraint:** these numbers are the repositories' own claims. Several notebooks link to published Kaggle versions, which is decent corroboration. In the portfolio they must be attributed as *reported in the repository*, never presented as independently verified. Three of them (pneumonia, sentiment, walmart) have **no committed metrics at all** and must be described qualitatively only.

**Genuine strengths worth noting:** consistent attention to class imbalance and threshold tuning, recall-weighting where false negatives are costly (medical/fraud), explainability via SHAP and Grad-CAM, and proper leakage avoidance (GroupKFold by user in the Instacart work).

---

## 7. Assessments — excluded repositories

Eleven repositories excluded, with reasons.

| Repository | Reason for exclusion |
|---|---|
| `rag_inspector.v1` | **Empty.** Zero files, no default branch. Superseded by `Rag_inspector`. |
| `sentiment-analysis-demo-main` | **673-byte** `app.py`. A Gradio/Streamlit stub, not a project. |
| `fraud-detection-demo-main` | **981-byte** `app.py`. Same. |
| `pneumonia-detection-demo-main` | **973-byte** `app.py`. Same. |
| `movie-review-sentiment-analysis` | Single 6KB `code.py`, no README, superseded by `sentiment_optimized_pipeline`. |
| `OIBSIP` | Internship exercises: BMI calculator, password generator, basic voice assistant. Below the portfolio's floor. |
| `s4_b10_alzheimer-s_prediction` | Two-line README, SVM in a Colab-only notebook, 375MB of committed dataset. Weakest of the ML repos. |
| `AI-Ml-portfolio` | The previous portfolio attempt. 11KB of HTML, deployment 404s. Directly superseded by this project. |
| `enhanced-blockchain-fraud-detection` | **Excluded on integrity grounds.** The committed `enriched_dataset_real.csv` shows all 211 rows with `tx_count_incoming = 0`, all `opcode_freq_CALL = 0`, and a single unique `bytecode_length` (55) — matching `synthesize_features_from_address()`, a deterministic hash of the address bytes. The model was trained on **synthetic hash-derived features, not real on-chain data**. No README, no requirements file, no committed metrics. Presenting this as blockchain fraud detection would not survive technical scrutiny. |
| `Buglytic` / GhostAudit | **Excluded on hygiene and security grounds.** Committed `.env`, committed SQLite DB containing a real (recoverable) GitHub PAT, 18,141 committed `node_modules` files, committed `.pyc`, zero tests, both deployments dead, entire app in two files (~2,400 lines). The underlying idea — AST call-graph clustering feeding an LLM business-logic auditor with Groq→Gemini fallback — is genuinely interesting and thematically fits the AI-reliability story. **Recommendation: clean it up and it becomes a legitimate Tier 2 candidate.** As it stands it signals poor hygiene more loudly than skill. |
| `revenue-machine` | *Not excluded* — Tier 3, but only with corrected framing (see §5.6). |

---

## 8. Phase 2 — scoring and tiers

Scored 1–10 on the six requested axes. `Portfolio Value` is a judgement of contribution to the overall narrative, not an average.

### TIER 1 — FEATURED

| Project | Tech Depth | Product | Originality | Demo | Visual | **Portfolio Value** | Avg |
|---|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| **RAGInspector** | 9 | 8 | 8 | 9 | 7 | **10** | 8.5 |
| **InferenceForge** | 9 | 8 | 7 | 8 | 9 | **9** | 8.3 |
| **AgentAudit** | 8 | 8 | 8 | 8 | 4 | **9** | 7.5 |
| **Capability OS** | 7 | 8 | 7 | 10 | 8 | **8** | 8.0 |

**RAGInspector — overall recommendation: FEATURE FIRST.** The highest portfolio value in the account, and the reasoning is mostly about verifiability. It is the only major platform that is public, so a reviewer can check every claim. It pairs real ML (a cross-encoder NLI grounding model, a from-scratch RAGAS-style evaluator) with real platform engineering (~78 test files, a 95% coverage gate, 20 migrations, a Helm chart, a published SDK with three framework adapters). And `docs/EXPERIMENTAL.md` volunteering its own stubs is the single most credibility-positive artefact across all 24 repositories. Visual score is held to 7 because only one screenshot is committed.

**InferenceForge — overall recommendation: FEATURE.** The deepest systems engineering: 269 tests including chaos and recovery suites, a 15-service Compose stack, four GPU provider adapters, and a control-plane/GPU-sidecar separation that shows real operational judgement. It also has the best hard evidence anywhere in the account — a real recorded GPU benchmark on known hardware, p50/p95/p99 API latencies, and a Lighthouse score — plus the richest visual assets (8 screenshots and an architecture SVG), which is why Visual scores 9.

**AgentAudit — overall recommendation: FEATURE.** Scores highest on originality alongside RAGInspector: AI agent governance is a genuinely current problem, and the three-gate design with a 400ms LLM timeout falling back to deterministic rules is a defensible architecture rather than a wrapper. Five framework SDK integrations and five compliance report templates show product thinking. Visual scores only 4 — zero committed images — which is precisely the gap the portfolio's interactive demo should fill, and the demo is easy to build honestly because the detection logic is deterministic.

**Capability OS — overall recommendation: FEATURE.** Demo potential scores 10 because it is the only project a visitor can actually use end-to-end today, verified live during this audit. It also demonstrates breadth nothing else does: cross-platform Expo, offline-first sync, a 22-dimension scoring model, and 47 endpoints. Technical depth is held to 7 by the 1,250-line monolithic backend, the absence of CI and migrations, and the fact that adaptation is heuristic rather than learned. Feature it for shipping, and be explicit about the heuristic engine.

### TIER 2 — SUPPORTING

| Project | Tech Depth | Product | Originality | Demo | Visual | **Portfolio Value** | Avg |
|---|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| **AtlasInsights** | 8 | 7 | 6 | 6 | 6 | **7** | 6.7 |

**Overall recommendation: SUPPORTING, with a release-engineering angle.** The largest codebase and the most disciplined release process in the account — 89 test files, documented 91.14% coverage, quality gates encoded in config, a Docker smoke test in CI, environment-contract validation. Held out of Tier 1 by its own forensic audit's 4/10 production and 2/10 revenue self-scores, the coexistence of several product generations, and a dead backend. The right framing is *"the project where I learned release discipline"*, led by the sample investor report as concrete output.

### TIER 3 — EXPERIMENTAL

Presented compactly, no dedicated pages except where noted.

| Project | Tech | Product | Orig | Demo | Visual | **Value** | Note |
|---|:--:|:--:|:--:|:--:|:--:|:--:|---|
| Applied ML pipelines (7 repos) | 6 | 4 | 3 | 5 | 4 | **5** | One consolidated section; metrics attributed as self-reported |
| `health_predictor` | 4 | 5 | 2 | 8 | 4 | **5** | **Live Streamlit app** — keep the working link |
| `revenue-machine` | 6 | 5 | 3 | 4 | 2 | **4** | Only with corrected framing; drop "autonomous engine" |

### EXCLUDE

`rag_inspector.v1`, `Buglytic`, `enhanced-blockchain-fraud-detection`, `AI-Ml-portfolio`, `sentiment-analysis-demo-main`, `fraud-detection-demo-main`, `pneumonia-detection-demo-main`, `movie-review-sentiment-analysis`, `OIBSIP`, `s4_b10_alzheimer-s_prediction` — **10 repositories.** Reasons in §7.

**Net result: 24 repositories → 4 featured, 1 supporting, 3 experimental groupings, 10 excluded.**

---

## 9. The story the portfolio should tell

### The through-line

Three independently built projects each answer a different question about making AI systems dependable:

- **RAGInspector** — *can I trust this answer?* (observability)
- **AgentAudit** — *should this action be permitted?* (governance)
- **InferenceForge** — *what does this cost and which config wins?* (economics)

That is the AI reliability stack, built from three directions. Add **Capability OS** — a shipped, live, cross-platform product — and the portfolio demonstrates both infrastructure thinking and the ability to actually ship to users. **AtlasInsights** shows applied AI with real release discipline. The applied-ML section shows the fundamentals underneath all of it.

### Positioning

Derived from the repositories, not from adjectives:

> **I build the control planes that make AI systems observable, governable, and economical — and I ship them.**

Every clause is defensible: observability (RAGInspector), governance (AgentAudit), economics (InferenceForge), shipping (Capability OS, live right now).

### Recurring engineering patterns — extracted, not invented

These appear independently across projects and should form the Engineering Philosophy section, each cited to code:

1. **Deterministic fallbacks for every AI dependency.** AgentAudit's risk scorer times out at 400ms and falls back to rules. RAGInspector falls back from NLI to keyword overlap, and from LLM judging to embedding similarity. InferenceForge's LLM judge falls back to heuristics. Capability OS returns a clear unavailable message with no LLM key. AtlasInsights ships a `MockLLMProvider`. **Five projects, one conviction: the system must work when the model does not.**

2. **Demonstrability designed in.** RAGInspector's `demo_seed.py` produces pre-analysed traces requiring no keys, no GPU, no worker. InferenceForge has a first-class simulation mode with UI banners and production guards that *refuse to boot* if simulation is enabled in production. AgentAudit's core gates work with no external services.

3. **Documented honesty as an artefact.** `docs/EXPERIMENTAL.md` and a `/enterprise` page warning users which features are stubs (RAGInspector). `docs/HONEST_LIMITATIONS.md` and a `not_full_mmlu` label in code (InferenceForge). `ATLAS_FORENSIC_AUDIT.md` self-scoring 4/10. Compliance framed as control mapping, not certification (AgentAudit). Writing down your own gaps is a deliberate, repeated practice here.

4. **Separation of the expensive thing from the control path.** InferenceForge's control plane never loads model weights. RAGInspector pushes ML analysis to Celery so ingestion returns 202 immediately. AgentAudit runs risk and analysis on separate queues.

5. **Security posture as default.** Gitleaks, Trivy, Bandit, pip-audit, and CodeQL in CI. Fernet-encrypted secrets vaults. JWT `jti` denylists in Redis. Hashed, scoped, prefixed API keys (`ri-`, `ifg_`, `aa_`). SSRF guards on outbound fetches. Production validators rejecting placeholder secrets.

### What must never be claimed

Non-negotiable for credibility:

- **No users, revenue, customers, or production traffic.** No repository contains evidence of any.
- **RAGInspector's case studies are fictional.** Never cite their metrics.
- **AtlasInsights is not production-ready** — its own audit says 4/10.
- **Capability OS adaptation is heuristic, not ML.** It is rules in `engine.py`.
- **AtlasInsights embeddings are hash-based, not neural.** No vector database.
- **InferenceForge's MMLU proxy is 20 questions**, and its GPU benchmark used a tiny test model on a GTX 1650.
- **Applied-ML metrics are self-reported** and must be attributed as such.
- Only **Capability OS** and **health_predictor** get an unqualified "Live Demo" badge.

---

## Appendix — audit method

- Repository enumeration via `gh repo list seshasai2 --limit 200` with full metadata (languages, disk usage, timestamps, visibility, homepage).
- The 8 substantial repositories were cloned (`--depth=1`) to `C:\Users\dsai5\Desktop\_audit_repos\` and read directly: source, README/docs, tests, CI workflows, Docker/infra configs, migrations, and assets.
- The remaining 16 were inspected via the GitHub contents and readme APIs.
- Every live URL was probed with `Invoke-WebRequest`, including retries at 150s timeouts to distinguish Render cold starts from genuine outages.
- The Buglytic SQLite database was inspected for table and row counts and for the presence (never the value) of sensitive columns.
- **No repository was modified.** No commits, pushes, or branch changes were made to any audited repository.
