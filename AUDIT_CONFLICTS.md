# Audit Conflicts & Gaps

Updated during the Sep 2026 portfolio rebuild. Prefer repository evidence for technical claims; prefer the resume for personal/academic facts.

## Conflicts

| Topic | Resume | GitHub / repo evidence | Resolution |
|---|---|---|---|
| Positioning title | “AI & Machine Learning Engineer” | Portfolio previously titled “AI Infrastructure Engineer” | Site uses **AI / ML Engineer & Systems Builder** — aligned with resume + systems work, not a fabricated job title |
| Capability OS naming | Not on resume | Repo `workout-app`, product branded Capability OS | Featured as Capability OS; resume omission noted — project is repo-verified |
| AtlasInsights | Not on resume | Repo `ATLAS` | Featured from repo evidence; not claimed as resume employment |
| TinyLM Lab | Not on resume | Public repo `TinyLM_lab` with committed experiment JSON | Featured as research with measured equal-token results from `experiments/reports/phase11/` |
| ResearchBench | Not on resume | **No repository found** under `seshasai2` | Page exists as **Research in Progress** architecture only — no results, no fake repo link |
| Education dates | Degree + institution only | N/A | Dates omitted (not stated on resume) |
| Employment | None listed | None claimed | **No Work Experience section** on site |
| Sentiment Analysis approach | Resume: “TF-IDF and LSTM” | Repo `sentiment_optimized_pipeline-main`: TF-IDF + chi² + calibrated LinearSVC stacking | Other-projects table uses **repository approach**; flag kept here — do not silently merge |

## Security (pre-existing, not introduced by portfolio)

- `Buglytic` (excluded): committed `.env` + SQLite with encrypted GitHub PAT under committed key. **Revoke PAT** at github.com/settings/tokens if not already done.
- Portfolio source: no live secrets. Demo uses AWS example key `AKIAIOSFODNN7EXAMPLE` (documented public example).

## Resume vs portfolio selection (intentional)

| Item | Portfolio | ATS resume (`public/resume.pdf`) |
|---|---|---|
| AtlasInsights | Featured case study | **Omitted** from one-page resume to prioritize AI systems + research signal |
| Kaggle | `/kaggle` page + contact links | **Omitted** from ATS body — no rankings/medals on source resume |
| ResearchBench / TinyLM Lab | Featured research | Included under RESEARCH with in-progress / measured wording |

## Gaps

- ResearchBench: no GitHub repo yet — demo is a labeled pipeline placeholder.
- TinyLM Lab: equal-token experiments measured; equal-compute / scaling-law fits explicitly **not** run (per README).
- InferenceForge Pareto demo: only **fp16** GPU point is from committed metrics; other quantisation points are labelled fixture/illustrative where not verified.
- Several Render backends (RAGInspector, AtlasInsights) previously returned 503 — live links noted with scope.
- Contact email in prior Footer was placeholder `seshasai@example.com` — replaced with resume email `dsai57414@gmail.com`.
