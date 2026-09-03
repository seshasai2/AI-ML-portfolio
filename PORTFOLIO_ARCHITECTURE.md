# PORTFOLIO ARCHITECTURE

**Project:** Personal technology portfolio for `seshasai2`
**Derived from:** [`PORTFOLIO_AUDIT.md`](./PORTFOLIO_AUDIT.md)
**Status:** Design specification — written before implementation

---

## 0. Design thesis

The audit found something specific: three separately-built platforms that each answer a different question about making AI systems dependable — *is this answer grounded?* (RAGInspector), *should this action be allowed?* (AgentAudit), *what does this cost?* (InferenceForge) — plus a live shipped product (Capability OS).

**The portfolio's job is to make that pattern visible within the first screen, then prove it.** A grid of project cards would bury it. So the homepage is organised around the three layers of the reliability stack, not around a repository list.

Three constraints follow from the audit and shape everything below:

1. **Three of four featured projects have dead backends.** Linking them as "Live Demo" would be dishonest. The portfolio must therefore *contain* its own demos rather than delegate to deployments. This is the single biggest architectural driver.
2. **Two projects have almost no visual assets** (AgentAudit has zero committed images; RAGInspector has one). The portfolio must generate its own visuals — architecture diagrams as real components, not screenshots of things that were never captured.
3. **Verifiability is the differentiator.** One project is public and independently checkable; the featured claims are backed by committed test counts, coverage reports, and recorded benchmarks. The design should surface evidence, and label its provenance, rather than assert quality.

**Rejected approaches, and why:** a timeline layout (the work is not a career progression, it is a thesis); a case-study-per-page long-read (visitors will not read 2,000 words before seeing something work); heavy scroll animation (contradicts the credibility goal and hurts mobile performance); a generic dark-glassmorphism template (indistinguishable from thousands of others).

---

## 1. Information architecture

```
/                          Homepage — the argument, end to end
│
├── /projects              Full index (featured + supporting + experimental)
│
├── /projects/[slug]       Project detail pages (5)
│     ├── rag-inspector
│     ├── agent-audit
│     ├── inference-forge
│     ├── capability-os
│     └── atlas-insights
│
├── /demos                 Demo index — what is live, what is interactive, what is not
│     ├── /demos/policy-gate           AgentAudit three-gate evaluator
│     ├── /demos/grounding             RAGInspector grounding attribution
│     └── /demos/pareto                InferenceForge cost/quality frontier
│
├── /engineering           Engineering philosophy, expanded, with code citations
│
├── /about                 Background, capabilities, contact
│
├── /sitemap.xml           Generated
├── /robots.txt            Generated
└── /og/*                  Open Graph images
```

**Depth is capped at two clicks from the homepage to any content.** Interactive demos are embedded directly in project pages *and* addressable at their own `/demos/*` URLs — the standalone routes exist so a demo can be linked in an application or a message without the surrounding page.

**Deliberately excluded:** a blog (nothing to put in it), a services/hire-me page (not the goal), a testimonials section (no real testimonials exist), and per-notebook pages for the applied-ML repositories (they are one consolidated section on `/projects`).

---

## 2. Navigation

**Header** — persistent, 56px, translucent on scroll:

```
SESHASAI          Work   Demos   Engineering   About        GitHub ↗
```

- Text logotype, not an icon; `SESHASAI` in tracking-wide mono.
- Four links maximum. "Work" anchors to featured work on the homepage and links to `/projects` from elsewhere.
- GitHub is visually separated on the right, with an external-link affordance.
- **Mobile:** logotype plus a hamburger opening a full-screen sheet. No nested menus. The sheet includes the four links plus the GitHub link and closes on route change and on Escape.
- Active route is indicated by a 1px underline in the accent colour, and by `aria-current="page"`.

**In-page navigation on project pages** — a sticky sub-nav appears once the hero scrolls out, listing the page's own sections (Overview, Architecture, Demo, Engineering, Stack). Scroll-spy driven, hidden below `md`, where an anchor jump-list sits under the hero instead.

**Footer** — three columns: navigation, selected projects, links (GitHub, email, this repo). Plus a one-line honesty note: *"Every claim on this site is traceable to a repository. Demo types are labelled explicitly."*

---

## 3. Homepage structure

Nine sections, ordered so the argument builds. Target: a visitor understands the positioning in 10 seconds and has interacted with something real within 30.

### 3.1 Hero

```
Building the control planes that make AI systems
observable, governable, and economical.

Three platforms answering three questions about production AI —
is the answer grounded, should the agent act, what does inference cost.
Plus a live cross-platform product.

[ Explore the work ]   [ Try a live demo ]

6 full-stack platforms · ~250 test files · 34 migrations · 1 live deployment
```

- Single H1, three lines maximum at desktop width, no typewriter or fade-in effects. Static text, instantly readable, LCP-optimal.
- The stat strip carries only counts verified in the audit. No invented metrics. "1 live deployment" is deliberately modest and therefore believable.
- No portrait photograph in the hero — the work is the subject. A photo lives on `/about`.

### 3.2 The reliability stack

The section that makes the through-line explicit. Three columns, each a question, an answer, and a project:

| *Can I trust this answer?* | *Should this agent act?* | *What does this cost?* |
|---|---|---|
| **Observability** | **Governance** | **Economics** |
| RAGInspector — sentence-level grounding attribution for RAG pipelines | AgentAudit — permission, risk, and policy gates on every agent action | InferenceForge — Pareto-optimal quantisation and GPU selection |

A thin connective diagram sits above the columns showing an AI request passing through all three layers. Rendered as inline SVG, no library, respects `prefers-reduced-motion` (static when set).

### 3.3 Featured work

Four projects, one card each, full-width alternating layout rather than a grid — a grid implies interchangeability, and these are not interchangeable.

Each card carries:

- **Visual** — a real screenshot where one exists (InferenceForge, RAGInspector, Capability OS), otherwise a generated architecture diagram component (AgentAudit)
- **Name and one-line tagline**
- **Two-sentence description** — what it is, why it matters
- **Key capability** — the single most technically interesting thing, stated concretely (e.g. *"Cross-encoder NLI entailment scoring per answer sentence against each retrieved chunk"*)
- **Technology chips** — five maximum, the load-bearing ones
- **Evidence line** — e.g. *"269 tests · recorded GPU benchmark · 8 Alembic migrations"*
- **Demo badge** — explicitly typed (see §7)
- **Two actions** — the demo, and either GitHub or "Read the breakdown"

Order: RAGInspector, AgentAudit, InferenceForge, Capability OS. Highest verifiability first; the live one last so the section ends on something the visitor can immediately use.

### 3.4 Try it now

A single interactive demo embedded directly on the homepage — the **AgentAudit three-gate evaluator**, because it is self-contained, deterministic, instantly comprehensible, and runs the project's real detection logic.

The visitor types or selects a proposed agent action; the gates evaluate live and show which fired and why. No signup, no backend, no latency. A caption states plainly that the logic is ported from `injection_detector.py`, `secret_scanner.py`, and `policy_engine.py`, and links to the full demo.

Rationale: the fastest possible route from "reading claims" to "watching real code work".

### 3.5 Technical capabilities

Derived strictly from the audit — every technology listed appears in a repository. Grouped by function, not by language:

| Group | Contents |
|---|---|
| **AI Systems & Evaluation** | Cross-encoder NLI grounding, RAGAS-style faithfulness/recall metrics, BM25 vs. dense retrieval comparison, prompt-injection detection, LLM-as-judge, HDBSCAN gap clustering, quantisation benchmarking (FP16/INT8/INT4/GPTQ/GGUF), Pareto optimisation |
| **Backend Systems** | FastAPI, async SQLAlchemy 2.x, Pydantic v2, Celery, Redis, SSE streaming, WebSockets, circuit breakers, dead-letter queues, idempotent webhooks, rate limiting |
| **Frontend** | Next.js 15 App Router, React 19, Expo / React Native, TypeScript, Tailwind, TanStack Query, SWR, Zustand, Recharts, Playwright |
| **Data & Persistence** | PostgreSQL, MongoDB, Redis, SQLite, Alembic (34 migrations), MinIO / S3 / Cloudflare R2 |
| **Infrastructure** | Docker & Compose (up to 15 services), Helm, Kubernetes, nginx, GitHub Actions, Render, Vercel, Fly.io, Railway |
| **Observability** | Prometheus, Grafana, Loki, Jaeger, OpenTelemetry, structlog, custom SLO tracking |
| **Security** | JWT with refresh rotation and `jti` denylists, TOTP MFA, scoped hashed API keys, RBAC, Fernet secret vaults, SSRF guards, gitleaks / Trivy / Bandit / CodeQL in CI |
| **Applied ML** | scikit-learn, XGBoost, LightGBM, PyTorch, sentence-transformers, SHAP, Grad-CAM, SMOTE, imbalanced classification, OOF stacking |

Rendered as labelled groups of chips with a count per group. Each group is expandable to reveal *which project* each technology came from — this is the verifiability mechanism, and it prevents the section from reading as an undifferentiated keyword dump.

### 3.6 Engineering philosophy

Five principles, each extracted from repeated behaviour across repositories and each backed by citations. Not aspirational statements — observed patterns.

1. **Every AI dependency has a deterministic fallback.** *Five projects, independently.*
2. **Demonstrability is a design requirement, not an afterthought.** Seed data, simulation modes, production guards.
3. **Write down your own limitations.** `EXPERIMENTAL.md`, `HONEST_LIMITATIONS.md`, a self-critical forensic audit.
4. **Keep the expensive thing off the control path.** Control plane never loads weights; ingestion returns 202 and defers ML to workers.
5. **Security posture belongs in CI, not in a checklist.** Secret scanning, SAST, dependency audit, container scanning.

Each principle shows the concrete evidence on expand — file paths and what they do. Restrained typographic treatment; this section is prose, and it is where a senior reader will linger.

### 3.7 Supporting & experimental work

Compact. AtlasInsights gets a single wide card. The applied-ML pipelines appear as one dense table with self-reported metrics clearly attributed. `revenue-machine` gets one honest line.

### 3.8 GitHub

Profile link plus the selected repositories, marked public or private. Public ones are flagged as such — *verifiable* is a feature. Private ones are listed without implying access.

### 3.9 Contact

Email, GitHub, and a note on availability. No contact form (no backend, and forms invite spam).

---

## 4. Project detail page structure

One template, driven entirely by the data layer (§8). Sections render only when the data exists — no empty headings, no "N/A", no invented content. This is how the "omit unavailable information" rule is enforced structurally rather than by discipline.

| # | Section | Source | Renders when |
|---|---|---|---|
| 1 | **Hero** — name, tagline, status, demo badge, primary actions | `title`, `tagline`, `status`, `demoType` | Always |
| 2 | **Overview** — what it is, in plain language | `description` | Always |
| 3 | **Problem** — what was broken or missing | `problem` | Always |
| 4 | **Solution** — the approach taken | `solution` | Always |
| 5 | **Core capabilities** — 4–6 concrete capabilities | `capabilities[]` | Always |
| 6 | **Architecture** — interactive diagram + component walkthrough | `architecture` | Always |
| 7 | **Technology stack** — grouped, with the role of each choice | `stack{}` | Always |
| 8 | **Screenshots** — real captures only | `screenshots[]` | Only if non-empty |
| 9 | **Interactive demo** — embedded | `demo` | Only if a demo exists |
| 10 | **Engineering decisions** — 3–5 decisions with the tradeoff stated | `decisions[]` | Always |
| 11 | **Challenges** — genuine difficulties | `challenges[]` | Only if non-empty |
| 12 | **Evidence** — test counts, coverage, recorded benchmarks, **each labelled with provenance** | `evidence[]` | Only if non-empty |
| 13 | **Known limitations** — from the repo's own docs | `limitations[]` | Only if non-empty |
| 14 | **Links** — GitHub, live deployment, docs | `links{}` | Always |
| 15 | **Related projects** — 2, by shared theme | `related[]` | Always |

Two sections deserve comment.

**§12 Evidence replaces the conventional "Results / Metrics".** The audit found no users, revenue, or production traffic anywhere, so a metrics section would either be empty or invite fabrication. Instead, every quantitative claim renders with its provenance attached — `Recorded in repo`, `Self-reported in README`, or `Verified during audit`. A reader can see exactly how much weight each number carries. This turns the absence of vanity metrics into a credibility signal.

**§13 Known limitations is unusual and intentional.** Three of the four featured repositories already ship their own limitations documents; surfacing them is consistent with the project's own practice and pre-empts the reviewer's scepticism. It is presented factually, not apologetically.

---

## 5. Demo strategy

The most important section. Driven by the audit's finding that **three of four featured projects have live frontends but dead backends (503)**, so per Phase 6's priority order, option A is unavailable for them and option C applies.

### Per-project decisions

| Project | Deployment reality | Chosen demo | Justification |
|---|---|---|---|
| **Capability OS** | Frontend **200**, API **200 healthy** | **Live Demo** + Interactive Demo | Option A. The real thing works. Interactive capability-radar demo added because the live site requires registration and 8-step onboarding, which most visitors will not complete. |
| **AgentAudit** | No deployment | **Interactive Demo** | Option C. The three gates are pure deterministic logic — 29 injection patterns, 20+ secret patterns, a YAML policy DSL — all portable to the client with **no behavioural change**. The demo runs the project's real rules. |
| **RAGInspector** | Frontend 200, API **503** | **Interactive Demo** + Source Code | Option C. Grounding attribution is rebuilt using the repo's own `demo_seed.py` trace data. Also the only public repository, so source is a first-class demo artefact. |
| **InferenceForge** | Frontend 200, API **503** | **Live Demo (landing) + Interactive Demo** + Screenshots | Option A+C. The public landing page has a **working live benchmark tool** making real Groq API calls (verified by browser audit — shows provider cost/latency data). The leaderboard returns 503 (API down) so that page is excluded from the link. An in-portfolio Pareto demo additionally runs the algorithm from `services/pareto.py` client-side over the recorded GTX 1650 benchmark data. Plus 8 genuine screenshots. |
| **AtlasInsights** | Frontend 200, API 503 | **Architecture Demo** + Sample Output | Option D. The pipeline cannot be simulated honestly. Instead: the committed `atlas-investor-report-sample.html` — a real artefact of the report generator — plus an animated pipeline diagram. |
| **health_predictor** | Streamlit **200** | **Live Demo** | Option A. Verified working. |

### Why option B (deploying the dead backends) was rejected

Tempting, but wrong here. RAGInspector and InferenceForge both need Postgres plus Redis plus a Celery worker; RAGInspector's grounding stage additionally downloads a cross-encoder NLI model at runtime. On free tiers that yields cold starts measured in minutes and services that suspend again within days — exactly the state they are in now. A demo that is broken when a recruiter opens it is worse than an honest interactive demo that always works. **The interactive demos are the more reliable proof.** Re-deployment is recorded as recommended future work in the final audit.

### Honesty rules, enforced in the type system

`demoType` is a closed union, and every badge derives from it:

```ts
type DemoType =
  | 'live'          // Real deployment, verified responding. Green.
  | 'interactive'   // In-portfolio demo running logic ported from the repo. Blue.
  | 'architecture'  // Diagrams and real output artefacts. Slate.
  | 'screenshots'   // Genuine captures only. Slate.
  | 'source';       // Public code. Slate.
```

Because badges are generated from data rather than written by hand, a project cannot be mislabelled in one place and correctly labelled in another.

**Every interactive demo carries a provenance caption** naming the source files its logic came from, and stating what is real versus what is fixture data. Example:

> *Runs the injection and secret-detection patterns from `backend/app/services/injection_detector.py` and `secret_scanner.py`, and the policy evaluator from `policy_engine.py`, ported to TypeScript. Rules are unchanged. The LLM risk-scoring stage is not included — it requires a local Ollama instance — so this demo exercises the deterministic fallback path, which is what the real system uses when the model is unavailable.*

That last sentence matters: the demo is not a reduced imitation, it is the system's documented degraded mode, which makes it an honest representation.

**Prohibited outright:** fake loading spinners implying server work; invented latency numbers; simulated "users online"; any UI suggesting a capability the repository lacks; describing the AtlasInsights pipeline as running when it is not.

---

## 6. The 30-second test

Each featured project's page and card must answer five questions without the visitor opening GitHub. Content is written against this checklist.

| | RAGInspector | AgentAudit | InferenceForge | Capability OS |
|---|---|---|---|---|
| **What is this?** | A debugger for RAG pipelines | A governance gate for AI agents | A control plane for inference cost/quality | An adaptive training system |
| **Why does it matter?** | RAG failures are silent — a confident answer may be ungrounded | Autonomous agents take real actions with real consequences | Quantisation and GPU choice swing cost and quality enormously | Generic plans ignore readiness and weakness |
| **What did I build?** | SDK + ingestion API + Celery analysis + NLI grounding + dashboard | SDK interceptor + three-gate pipeline + approvals + compliance reports | FastAPI control plane + GPU sidecar + Pareto engine + 4 provider adapters | FastAPI + Mongo backend + Expo app, 47 endpoints, 25 screens, offline sync |
| **How does it work?** | Interactive architecture diagram + 7-stage pipeline walkthrough | Diagram + live gate evaluator | Diagram + Pareto explorer over real benchmark data | Diagram + live deployment |
| **Can I try it?** | Interactive demo + public source | Interactive demo | Interactive demo | **Live** |

Enforcement: the hero of every project page contains the what/why in two sentences, and the demo badge answers "can I try it" before any scrolling.

---

## 7. Visual system

Designed to read as an engineering document rather than a marketing site — precise, dense, high-contrast, calm.

### Colour

Dark-first, single accent. No gradients on text, no glassmorphism, no neon.

```
Background       #08090B   near-black, slight blue cast
Surface          #101216   cards
Surface raised   #16191F   nested / hover
Border           #22262E   1px hairlines
Border strong    #2E333D

Text primary     #E8EAED
Text secondary   #9BA1AC
Text tertiary    #6B7280

Accent           #4F9CF9   links, active states, focus rings
Accent muted     #1E3A5F   accent backgrounds

Live             #34D399   verified deployments only
Interactive      #60A5FA   in-portfolio demos
Static           #8B92A0   architecture / screenshots / source
Warn             #FBBF24   limitations, caveats
```

Semantic colour is reserved for meaning. Green appears **only** for a verified live deployment — so it carries information rather than decoration.

### Typography

```
Display / UI   Inter var       — tight tracking at large sizes
Code / data    JetBrains Mono  — file paths, metrics, chips, stat numbers
```

Setting every number and file path in mono is a deliberate signal: data is data. Scale is a modular 1.25 ramp, `clamp()`-fluid between breakpoints. Body copy caps at 68 characters. Headings use `text-wrap: balance`; paragraphs use `text-wrap: pretty`.

### Layout

- 1200px maximum content width; 720px for prose.
- 8px spacing base; section rhythm 96px desktop / 56px mobile.
- 12-column grid desktop, 6 tablet, 4 mobile.
- Hairline 1px borders instead of shadows. Corner radius 6px throughout — small, technical, not pill-shaped.
- Cards are flat with a border; hover raises the border colour and nothing else.

### Diagrams

Architecture diagrams are **React components rendering inline SVG**, not images. This means they are responsive, themeable, accessible (`<title>`/`<desc>`, labelled nodes, keyboard-focusable), searchable as text, and weigh nothing. A shared `<SystemDiagram>` primitive takes nodes, edges, and layers so each project supplies data rather than hand-drawn markup. This directly solves the AgentAudit zero-images problem without fabricating screenshots.

### Motion

Deliberately minimal. Transitions capped at 150ms on colour, border, and opacity only. **No scroll-triggered animation, no parallax, no reveal-on-scroll.** The one exception is the AtlasInsights pipeline diagram, where a sequential stage highlight communicates data flow — and it is static under `prefers-reduced-motion`. Rationale: animation costs credibility in this genre and disproportionately hurts mid-range mobile.

---

## 8. Project data layer

Per Phase 8, all project metadata is centralised and typed. Nothing is duplicated across components.

```
src/data/
├── types.ts             Shared types, incl. the closed DemoType union
├── projects/
│   ├── rag-inspector.ts
│   ├── agent-audit.ts
│   ├── inference-forge.ts
│   ├── capability-os.ts
│   ├── atlas-insights.ts
│   └── index.ts         Registry, ordering, tier + slug lookups
├── ml-pipelines.ts      Applied-ML section (7 repos, one table)
├── capabilities.ts      Technical capabilities, with project attribution
└── philosophy.ts        Engineering principles, with code citations
```

TypeScript modules rather than JSON, for three reasons: compile-time validation of the `DemoType` union and required fields; the ability to co-locate diagram node/edge data as typed structures; and direct imports of demo components without a runtime resolver.

Shape (abridged):

```ts
export interface Project {
  slug: string;
  title: string;              // Product name, not repo name
  repoName: string;           // Actual GitHub repo, for honesty
  tagline: string;
  category: 'observability' | 'governance' | 'economics' | 'product' | 'applied-ai';
  tier: 1 | 2 | 3;
  featured: boolean;
  status: 'live' | 'complete' | 'archived' | 'prototype';
  visibility: 'public' | 'private';

  description: string;
  problem: string;
  solution: string;
  keyCapability: string;      // The single most interesting thing

  capabilities: Capability[];
  stack: Record<string, string[]>;
  architecture: DiagramSpec;  // nodes + edges + layers
  decisions: Decision[];      // { decision, rationale, tradeoff }
  challenges?: Challenge[];
  evidence?: Evidence[];      // { claim, value, provenance }
  limitations?: string[];

  demoType: DemoType;
  demo?: { component: string; provenance: string };
  screenshots?: Screenshot[]; // { src, alt, caption, real: true }
  links: { github?: string; live?: string; liveNote?: string; docs?: string };
  related: string[];
}

type Provenance =
  | 'recorded-in-repo'      // A committed results file
  | 'self-reported-readme'  // The repo's own README claims it
  | 'verified-in-audit';    // Measured during this audit
```

`Evidence.provenance` is required, not optional. A metric cannot be added without declaring where it came from — the fabrication guard is structural.

`screenshots[].real` is likewise required and must be `true`; there is no code path that renders a synthetic screenshot.

---

## 9. Responsive behaviour

Mobile-first. Breakpoints: `sm 640`, `md 768`, `lg 1024`, `xl 1280`.

| Region | Mobile | Desktop |
|---|---|---|
| Header | Logotype + hamburger sheet | Full inline nav |
| Hero | H1 at `clamp(1.75rem, 7vw, 3.5rem)`, stacked buttons full-width, stats wrap to 2×2 | Three-line H1, inline buttons, single stat row |
| Reliability stack | Vertical cards, connector diagram becomes a vertical flow | Three columns with horizontal connector |
| Featured work | Single column, image above text | Alternating two-column |
| Project sub-nav | Anchor jump-list under hero | Sticky scroll-spy sidebar |
| Diagrams | Vertical node stack, or horizontal scroll with a visible affordance | Full layout |
| Demos | Stacked panels, ≥44px touch targets, native inputs | Side-by-side input/output |
| Tables | Card-per-row transform (no horizontal scroll for the ML metrics table) | Real tables |

Specific mobile commitments: no horizontal page scroll at 320px; touch targets ≥44×44px; the policy-gate demo uses preset chips rather than requiring typing on mobile; `env(safe-area-inset-*)` respected; diagrams that cannot reflow scroll within their own container with a visible edge fade, never overflow the page.

---

## 10. SEO strategy

**Target queries:** the name, plus role-intent searches like *AI infrastructure engineer portfolio*, *RAG observability*, *AI agent governance*, *LLM inference optimisation*.

- **Metadata:** Next.js Metadata API. Root template `%s · Seshasai`, per-route `title`/`description` generated from the project data layer so metadata cannot drift from content.
- **Structured data:** JSON-LD `Person` on the homepage with `knowsAbout` derived from the capabilities data; `SoftwareSourceCode` on each project page with `codeRepository` and `programmingLanguage`; `BreadcrumbList` on nested routes.
- **Open Graph:** per-project OG images generated at build time via `next/og` — project name, tagline, and technology chips on the site's own visual system. Deterministic, no manual asset work, always in sync with the data.
- **Semantics:** one `<h1>` per page, ordered heading hierarchy, `<main>`/`<nav>`/`<article>`/`<footer>` landmarks, descriptive link text (never "click here"), real `<a>` elements for navigation.
- **Crawling:** `app/sitemap.ts` enumerating routes from the project registry; `app/robots.ts` allowing all and pointing at the sitemap. Canonical URLs on every route.
- **Content:** descriptions are written for humans and happen to contain the terminology; no keyword stuffing, no hidden text.

Server-rendered static HTML means all of this is in the initial payload.

---

## 11. Analytics strategy

**Analytics-ready, not analytics-laden.** No third-party script ships in the initial implementation — it would cost performance and privacy for data with no current use.

Provision instead:

- A thin `src/lib/analytics.ts` façade exposing `track(event, props?)` and `pageview(path)`, no-op by default, activated by `NEXT_PUBLIC_ANALYTICS_PROVIDER`.
- A typed event union covering the things actually worth knowing: `demo_started`, `demo_interaction`, `project_viewed`, `github_clicked`, `live_demo_clicked`, `resume_downloaded`.
- Call sites wired at those boundaries now, so enabling a provider is a one-variable change.
- Recommended provider when needed: **Vercel Web Analytics** — cookieless, no consent banner required, no bundle cost on non-Vercel builds.
- No analytics fires under Do Not Track. No personal data, no session recording, no third-party pixels.

Because there is no cookie-based tracking, no consent banner is needed — which is itself a performance and UX win.

---

## 12. Deployment architecture

```
GitHub (portfolio repo)
        │  push to main
        ▼
   Vercel build
   Next.js 15 · App Router · TypeScript · Tailwind
   Fully static where possible; no runtime backend
        │
        ▼
   Vercel Edge CDN  ──►  seshasai.dev (or *.vercel.app)
```

**Stack and rationale**

| Choice | Why |
|---|---|
| **Next.js 15 App Router** | Static generation for every route, first-class metadata and OG generation, React Server Components to keep client JS to only what the demos need. Also the framework used across the audited projects, so it is honest to the skill set. |
| **TypeScript, strict** | The data layer's fabrication guards depend on the type system. |
| **Tailwind CSS v4** | Design tokens map directly to the visual system; no runtime CSS-in-JS cost. |
| **No backend, no database** | The portfolio has no server-side needs. Interactive demos run entirely client-side by design, which is what makes them reliable. |
| **Vercel** | Free tier is genuinely sufficient for a static site, gives global CDN and instant rollbacks, and no cold starts — the failure mode that killed the other deployments. |
| **No CMS** | Content lives in typed modules in the repo, reviewed via git. A CMS would add a failure point and a monthly cost for five projects. |

**Zero third-party runtime dependencies** — no analytics script, no font CDN (fonts self-hosted and subset via `next/font`), no icon CDN, no chart library on the critical path. Nothing outside the deployment can break the page.

**Performance targets:** Lighthouse ≥95 on performance and accessibility; LCP <1.5s on 4G; CLS <0.05 (explicit dimensions on every image, no layout-shifting fonts); zero render-blocking third-party requests. Interactive demo bundles are code-split via `next/dynamic` so a visitor who never opens a demo never downloads it.

**Images:** `next/image` with AVIF/WebP, explicit width and height, `sizes` set per layout, lazy below the fold, and a blur placeholder. The 8 InferenceForge screenshots are ~1.5MB each and will be resized and recompressed during asset import rather than shipped as-is.

**CI:** a GitHub Actions workflow running typecheck, lint, and build on pull requests. Vercel preview deployments per branch; production promotes from `main`.

---

## 13. Security and privacy posture

Per Phase 11, applied to the portfolio itself and to what it discloses about the audited repositories.

- **No secrets are reproduced.** No API keys, tokens, connection strings, or `.env` contents from any repository appear in the portfolio, its source, or its git history. The Buglytic findings are described by *type* only — never by value — and that repository is excluded from display entirely.
- **Private repositories are named and described but not exposed.** No source excerpts beyond short illustrative snippets that contain no secrets, no internal hostnames, no infrastructure identifiers, no database schemas that would aid an attacker. Private repos are labelled as private and are not linked to inaccessible URLs.
- **Demo fixture data is synthetic or drawn from the repositories' own public demo seeds.** No real user data — verified relevant because the only real user record found in the audit lives in an excluded repository and will not be touched.
- **The portfolio collects nothing.** No forms, no cookies, no localStorage of personal data, no third-party requests. Demos run entirely in the browser; nothing a visitor types is transmitted anywhere.
- **Headers:** a Content Security Policy permitting only self and the site's own assets, plus `X-Content-Type-Options`, `Referrer-Policy: strict-origin-when-cross-origin`, and `X-Frame-Options`. All external links carry `rel="noopener noreferrer"`.
- **A pre-publication secret scan** over the portfolio repository, recorded in the final audit.

---

## 14. Accessibility

Targeting WCAG 2.1 AA as a build requirement, not a retrofit.

- Contrast: body text meets 4.5:1 and large text 3:1 against its actual background. `#9BA1AC` on `#08090B` measures ≈7.2:1; the tertiary `#6B7280` is reserved for large or non-essential text only.
- Full keyboard operability, including every interactive demo. Visible 2px accent focus rings via `:focus-visible`. Logical tab order. A skip-to-content link.
- Semantic landmarks and correct heading order on every page.
- Diagrams: inline SVG with `role="img"`, `<title>` and `<desc>`, and a textual equivalent of the flow adjacent to or within the component — a visitor using a screen reader gets the architecture as prose.
- Demos announce state changes through polite live regions, so gate results are conveyed non-visually.
- Every image has meaningful alt text; decorative elements are `aria-hidden`.
- `prefers-reduced-motion` honoured globally; the one animated diagram becomes static.
- Colour is never the sole carrier of meaning — demo badges pair colour with a text label, and gate results pair colour with an icon and wording.

---

## 15. Component architecture

```
src/
├── app/
│   ├── layout.tsx                Root: fonts, metadata, header, footer, skip link
│   ├── page.tsx                  Homepage — composes sections
│   ├── projects/page.tsx         Index
│   ├── projects/[slug]/page.tsx  Detail template + generateStaticParams
│   ├── demos/page.tsx            Demo index with type legend
│   ├── demos/[demo]/page.tsx     Standalone demo routes
│   ├── engineering/page.tsx
│   ├── about/page.tsx
│   ├── sitemap.ts / robots.ts
│   └── og/[...]/route.tsx        Generated OG images
│
├── components/
│   ├── layout/      Header, Footer, Container, Section, SkipLink
│   ├── ui/           Badge, Chip, Card, Button, Table, Disclosure, StatBlock
│   ├── home/         Hero, ReliabilityStack, FeaturedWork, Capabilities,
│   │                 Philosophy, SupportingWork, GitHubSection
│   ├── project/      ProjectHero, SectionRenderer, DecisionList,
│   │                 EvidenceTable, LimitationsPanel, RelatedProjects
│   ├── diagram/      SystemDiagram, DiagramNode, DiagramEdge, PipelineDiagram
│   └── demos/        PolicyGateDemo, GroundingDemo, ParetoDemo,
│                     CapabilityRadarDemo, DemoFrame (shared chrome + provenance)
│
├── data/            (see §8)
└── lib/             analytics, seo, cn, format
```

**Conventions.** Server Components by default; `'use client'` only inside `components/demos/` and the two interactive diagram primitives. Demos are lazy-loaded via `next/dynamic`. Every demo is wrapped in `DemoFrame`, which renders the type badge, the provenance caption, and a source link — making it impossible to ship a demo without its provenance. No component reads project data directly from a file; everything goes through the `data/projects` registry.

**Deliberately avoided:** a component library (the design system is small and specific), a state manager (no cross-page state exists), an animation library (motion is minimal by design), and a chart library on the critical path (the radar and Pareto plots are hand-rolled SVG, a few hundred bytes each, versus ~100KB for Recharts).

---

## 16. Implementation sequence

1. Scaffold — Next.js 15, TypeScript strict, Tailwind v4, fonts, design tokens, layout primitives
2. Data layer — types with the fabrication guards, then the five project files populated from the audit
3. Diagram system — `SystemDiagram` primitive, then per-project specs
4. Asset import — copy and optimise the real screenshots (8 InferenceForge, 1 RAGInspector, plus captured live-site screenshots); no synthetic assets
5. Homepage — all nine sections
6. Project template — all fifteen conditional sections
7. Interactive demos — policy gate, grounding, Pareto, capability radar, each with provenance
8. SEO and metadata — sitemap, robots, JSON-LD, generated OG images
9. Accessibility and responsive pass
10. Final audit — run it, test every route, link, and demo; verify no secrets; verify every claim against the repositories → `PORTFOLIO_FINAL_AUDIT.md`

---

## 17. Success criteria

The portfolio is finished when:

- A visitor understands the positioning within 10 seconds and has used a working demo within 30
- The observability / governance / economics through-line is unmissable, not inferred
- Every quantitative claim on the site carries visible provenance
- Every demo is honestly typed, and no demo implies a capability its repository lacks
- Nothing about users, revenue, or production traffic is claimed anywhere
- Lighthouse ≥95 performance and accessibility; no console errors; no broken images or links
- The mobile experience is genuinely good, not merely non-broken
- No secret, credential, or private infrastructure detail from any repository is exposed
- Someone technical who reads it comes away thinking **"this person builds real systems"** — and can verify it
