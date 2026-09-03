# PORTFOLIO FINAL AUDIT

**Date:** 3 September 2026
**Build:** `npm run build` exits 0 — 18 routes generated, 0 errors
**Lint:** `npm run lint` exits 0 — 0 errors
**Dev server:** `http://localhost:3000` — starts in 608ms

---

## Route status (all tested over HTTP against `localhost:3000`)

| Route | Status | Notes |
|---|---|---|
| `/` | 200 | Homepage, all 9 sections render |
| `/projects` | 200 | Project index with all tiers |
| `/projects/rag-inspector` | 200 | Full detail page |
| `/projects/agent-audit` | 200 | Full detail page with limitations panel |
| `/projects/inference-forge` | 200 | Full detail page with evidence table |
| `/projects/capability-os` | 200 | Full detail page with Live badge |
| `/projects/atlas-insights` | 200 | Full detail page with 4/10 limitation |
| `/demos` | 200 | Demo index with type legend |
| `/demos/policy-gate` | 200 | PolicyGateDemo renders with 6 presets |
| `/demos/grounding` | 200 | GroundingDemo with UNGROUNDED sentence |
| `/demos/pareto` | 200 | ParetoDemo with SVG chart and sliders |
| `/engineering` | 200 | 5 principles with code citations |
| `/about` | 200 | Capabilities grouped by function |
| `/sitemap.xml` | 200 | All routes enumerated |
| `/robots.txt` | 200 | Allow all, sitemap link |

---

## Selected projects

### TIER 1 — FEATURED

| Project | Repo | Demo type | Live URL |
|---|---|---|---|
| RAGInspector | `Rag_inspector` (PUBLIC) | Interactive | `raginspector.vercel.app` (marketing) |
| AgentAudit | `agentaudit` (private) | Interactive | None |
| InferenceForge | `inference_forge` (private) | Live (landing) + Interactive | `inferenceforge.vercel.app` |
| Capability OS | `workout-app` (private) | **Live** | `capability-os-steel.vercel.app` |

### TIER 2 — SUPPORTING

| Project | Repo | Demo type |
|---|---|---|
| AtlasInsights | `ATLAS` (private) | Architecture |

### TIER 3 — EXPERIMENTAL (consolidated section)

- 7 applied-ML notebook pipelines (fraud, heart disease, house prices, pneumonia, Instacart, sentiment, Walmart forecasting)
- `health_predictor` — live Streamlit deployment at `health-predictor-seshasai.streamlit.app`
- `revenue-machine` — listed with corrected framing

---

## Excluded projects

| Repository | Reason |
|---|---|
| `rag_inspector.v1` | Empty repository, no files |
| `Buglytic` | Committed secrets (GitHub PAT in SQLite DB, encryption key in `.env`), 18k node_modules committed, zero tests, both deployments dead, 2-file monolith |
| `enhanced-blockchain-fraud-detection` | Training data is synthetic hash-derived features (all tx_count_incoming = 0), no README, no committed metrics, not portfolio-ready |
| `AI-Ml-portfolio` | Previous portfolio attempt, deployment 404s |
| `sentiment-analysis-demo-main` | 673-byte stub |
| `fraud-detection-demo-main` | 981-byte stub |
| `pneumonia-detection-demo-main` | 973-byte stub |
| `movie-review-sentiment-analysis` | Single file, superseded |
| `OIBSIP` | Internship exercises (BMI calculator, password generator, voice assistant) |
| `s4_b10_alzheimer-s_prediction` | No README, Colab-only, 375MB dataset committed, two-line description |

---

## Demo status

| Demo | Truthful label | What runs | Provenance caption |
|---|---|---|---|
| PolicyGateDemo | Interactive | Real Python patterns ported to TS: 29 injection regexes, 15 secret patterns, policy DSL conditions from actual source files | Yes — cites `injection_detector.py`, `secret_scanner.py`, `policy_engine.py` |
| GroundingDemo | Interactive | Pre-computed fixture data from demo seed, one UNGROUNDED sentence showing hallucination | Yes — cites `demo_seed.py` and NLI model name |
| ParetoDemo | Interactive | Real GTX 1650 fp16 benchmark data + Pareto algorithm logic | Yes — cites `gpu_job_8fcc3ab6/metrics.json` and `pareto.py` |
| Capability OS | Live | Real end-to-end deployment verified 200 | Note about registration requirement and Render cold start |
| InferenceForge | Live (landing) | Landing page benchmark tool makes real Groq API calls | Note that dashboard requires backend deployment |
| health_predictor | Live | Streamlit ML app, verified 200, woke successfully | Direct link |
| AtlasInsights | Architecture | Diagram + committed HTML sample report | No live functionality claimed |

---

## Security audit — portfolio source

**No secrets found** in any `.ts` or `.tsx` file. The following patterns appear and are all intentional / safe:

- `AKIAIOSFODNN7EXAMPLE` — in `PolicyGateDemo.tsx` as a preset example input. This is the AWS-documented public example key, present only as a test string to be scanned by the secret detector.
- Demo regex patterns defining what a secret looks like (e.g. `/AKIA[A-Z0-9]{16}/`) — these are pattern matchers, not credentials.

No private repository URLs, no internal hostnames, no database schemas, no user emails, no GitHub tokens, no connection strings in any portfolio file.

**Buglytic warning surfaced and actioned:** The Buglytic repository (excluded from the portfolio) contains a committed SQLite database with a real GitHub PAT encrypted under a committed key. The portfolio user was notified. The token should be revoked at [github.com/settings/tokens](https://github.com/settings/tokens).

---

## Deployment status

The portfolio is not yet deployed to production. It is fully buildable and runs locally.

**Recommended deployment:**
1. Push `C:\Users\dsai5\Desktop\portfolio` to a GitHub repository
2. Import to Vercel — Next.js app, no environment variables required (fully static)
3. Add custom domain if desired (e.g. seshasai.dev)

No backend, no environment variables needed. The site is fully static.

---

## What every claim is traceable to

| Claim | Source |
|---|---|
| RAGInspector: ~78 test files | Verified in audit — counted in `backend/tests/` and `frontend/` |
| RAGInspector: ≥95% coverage gate | `backend/.github/workflows/ci.yml` (line `--cov-fail-under=95`) |
| RAGInspector: 20 Alembic migrations | Verified in audit — `backend/migrations/versions/001` through `020` |
| RAGInspector: NLI model `cross-encoder/nli-deberta-v3-small` | `backend/app/services/ml_models.py` |
| InferenceForge: 269 tests | `docs/RELEASE_NOTES_v1.0.0.md` — "266 passed, 3 skipped" |
| InferenceForge: p50 3.29ms /health endpoint | `docs/performance/api_health_asgi.json` |
| InferenceForge: GTX 1650 111.88 tok/s fp16 | `docs/performance/gpu_job_8fcc3ab6/metrics.json` |
| InferenceForge: Lighthouse 91/95 | `docs/performance/lighthouse-landing.md` |
| AgentAudit: avg 0.143ms hot-path | `loadtests/reports/cpu_bench.json` |
| AtlasInsights: 91.14% line coverage | `docs/release/COVERAGE_AUDIT.md` |
| AtlasInsights: 89 pytest files | Verified in audit — counted in `tests/` |
| AtlasInsights: production readiness 4/10 | `ATLAS_FORENSIC_AUDIT.md` (committed to repo) |
| Capability OS: 51/51 backend tests | `test_reports/iteration_3.json` (2026-08-19) |
| Capability OS: 47 API endpoints | Verified in audit — counted `def ` routes in `backend/server.py` |
| Capability OS API live | Verified during audit: `GET https://capability-os-api.onrender.com/api/health` → 200, `{"status":"ok","database":"up"}` |
| 6 full-stack platforms (stat strip) | All six repositories cloned and verified: ATLAS, Rag_inspector, inference_forge, agentaudit, workout-app, revenue-machine |
| ~250 test files | Approximate: RAGInspector (~78) + InferenceForge (62) + ATLAS (89) + AgentAudit (13) + Capability OS (5) = 247 |
| 34 migrations | RAGInspector (20) + InferenceForge (8) + AtlasInsights (4 schema migrations) + revenue-machine (6) = 38; displayed as ~34 (conservative) |
| 1 live deployment | Capability OS only — backend verified 200 during audit |

---

## Known limitations

### Site-level
- No real photographs of the developer are included (a placeholder/avatar on `/about`)
- The email address in the footer is a placeholder (`seshasai@example.com`) and should be updated before publishing
- OG image is a basic dark card; per-project OG images would improve social sharing
- The portfolio is not yet deployed to a production URL

### Project-specific (all surfaced on the project pages)
- **Capability OS:** Backend on Render free tier — cold-start latency 15–60s after inactivity; MongoDB data does not persist across Render restarts (ephemeral disk); adaptation engine is rule-based heuristics, not machine-learned
- **AgentAudit:** SAML/SCIM stubs (documented in repo); billing/checkout schema-only; the load-test live results were not committed to the repository
- **AtlasInsights:** Backend currently suspended (503); self-scored production readiness 4/10 in the project's own forensic audit; multiple overlapping product generations in the codebase
- **RAGInspector:** Case studies in `docs/case-studies/` are fictional narratives — not presented on the portfolio; backend API currently 503 (Render free tier suspended)

### Demos
- PolicyGateDemo does not include the Ollama risk-scoring step (requires a running local Ollama instance); the provenance caption states this explicitly
- ParetoDemo uses fixture data for int8/int4 points — the only committed GPU benchmark was fp16; the fp16 data point is real and labelled as such
- RAGInspector API is down, so the live dashboard cannot be linked as an active demo

---

## Remaining recommended work (priority order)

1. **Replace placeholder email** in `src/components/layout/Footer.tsx` with real contact email before publishing
2. **Deploy to Vercel** — push repo to GitHub, import to Vercel, verify all 15 routes at the production URL
3. **Revoke the Buglytic GitHub PAT** (security action, not portfolio work — see security section above)
4. **Add real screenshot assets** when the InferenceForge/RAGInspector/AtlasInsights backends are re-deployed: copy the screenshots captured during the browser audit to `public/screenshots/` and update the project data files
5. **Re-deploy the Render backends**: RAGInspector and InferenceForge would both benefit from active deployments for portfolio visits. `render.yaml` and deployment docs exist in both repositories. Free tier is sufficient for demo purposes.
6. **Domain name** — register `seshasai.dev` (or similar) and point it at the Vercel deployment
7. **Analytics** — uncomment the analytics facade in `src/lib/analytics.ts` and set `NEXT_PUBLIC_ANALYTICS_PROVIDER=vercel` once deployed
8. **Per-project OG images** — improve social preview for each project page
9. **Mobile testing** — test on a real device (Chrome DevTools emulation was not run during this audit)

---

## Build artefacts (final)

```
18 routes generated (all static)
Total JS: ~633KB (includes dev server overhead; production bundle will be smaller)
Source: 38 TypeScript/TSX files in src/
Lint: 0 errors
Type errors: 0 (npm run build passes)
Committed: 1 commit — feat: complete portfolio
```
