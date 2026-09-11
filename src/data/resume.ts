/**
 * ATS resume — shared source of truth with profile.ts / stack.ts evidence.
 * PDF: scripts/generate_resume_pdf.py · TeX: resume/resume.tex
 * Do not invent employment, GPA, rankings, or unverified metrics.
 */

import { profile } from './profile';

export const resumeMeta = {
  name: profile.name,
  /** Primary ATS title line */
  titleLine: 'AI / ML Engineer',
  /** Optional subtitle for human scan (skills focus) */
  titleFocus: 'Machine Learning | LLMs | AI Systems',
  location: profile.location,
  email: profile.email,
  phone: profile.phone,
  github: 'github.com/seshasai2',
  githubUrl: profile.links.github,
  linkedin: 'linkedin.com/in/seshasai-dara',
  linkedinUrl: profile.links.linkedin,
} as const;

export const resumeSummary =
  'AI / ML engineer building machine learning systems and LLM infrastructure in Python and PyTorch. Designs FastAPI backends for RAG evaluation, AI agent governance, and inference benchmarking, and runs reproducible deep learning experiments with committed evaluation artifacts.';

export type ResumeVariant = 'ai-ml' | 'research';

export const resumeEducation = {
  degree: 'Bachelor of Technology (B.Tech.) - Artificial Intelligence & Machine Learning',
  institution: profile.education.institution,
  location: profile.education.location,
  dates: profile.education.dates,
} as const;

/** Prioritize technologies that recur across strongest projects. */
export const resumeSkills: { label: string; items: string }[] = [
  { label: 'Languages', items: 'Python, SQL, TypeScript' },
  {
    label: 'Machine Learning',
    items: 'PyTorch, Hugging Face, Sentence Transformers, scikit-learn, XGBoost',
  },
  {
    label: 'AI / LLM Systems',
    items: 'RAG, LLM evaluation, AI agents, prompt security, inference benchmarking, model evaluation',
  },
  {
    label: 'Backend / Systems',
    items: 'FastAPI, REST APIs, Celery, PostgreSQL, Redis, Docker, Linux',
  },
  {
    label: 'Frontend',
    items: 'React, Next.js, TypeScript, Expo',
  },
  {
    label: 'Tools / Engineering',
    items: 'Git, GitHub Actions, Pytest, Prometheus, Grafana, OpenTelemetry',
  },
];

export type ResumeProject = {
  name: string;
  stack: string;
  bullets: string[];
  kind: 'systems' | 'research';
  statusNote?: string;
};

export const resumeProjects: ResumeProject[] = [
  {
    name: 'RAGInspector',
    kind: 'systems',
    stack: 'Python, FastAPI, Celery, PostgreSQL, Redis, Sentence Transformers, Next.js',
    bullets: [
      'Built a RAG evaluation platform that scores sentence-level grounding with a local NLI cross-encoder (cross-encoder/nli-deberta-v3-small), targeting unsupported claims in generated answers.',
      'Implemented Celery/Redis async pipelines for retrieval analysis, faithfulness/recall metrics, and grounding failure classification with REST job submission APIs.',
      'Structured backend services and a Next.js dashboard so evaluation results are inspectable; repository includes a ≥95% coverage gate on core services/workers.',
    ],
  },
  {
    name: 'AgentAudit',
    kind: 'systems',
    stack: 'Python, FastAPI, PostgreSQL, Redis, Docker',
    bullets: [
      'Engineered an AI governance backend that evaluates proposed agent actions through permission, prompt-injection/secret detection, and policy gates before execution.',
      'Implemented deterministic detection and policy paths so governance does not depend on model availability; repository load tests report ~0.143 ms average hot-path evaluation (p95 ~0.311 ms).',
      'Exposed REST APIs for assessments, audit execution, and readiness reporting for pre-deployment review of agent behavior.',
    ],
  },
  {
    name: 'InferenceForge',
    kind: 'systems',
    stack: 'Python, FastAPI, Celery, PostgreSQL, Redis, Docker, Prometheus, Grafana',
    bullets: [
      'Built an LLM inference optimization platform with FastAPI and Celery so long-running benchmark jobs do not block API requests.',
      'Implemented model registration, benchmark orchestration, MinIO artifact storage, and Prometheus/Grafana/OpenTelemetry observability.',
      'Recorded reproducible performance artifacts, including API health latency (~3.29 ms p50) and GTX 1650 FP16 throughput (111.88 tok/s on a controlled test model).',
    ],
  },
  {
    name: 'Capability OS',
    kind: 'systems',
    stack: 'TypeScript, Expo, FastAPI, MongoDB',
    bullets: [
      'Designed and shipped a live cross-platform capability system tracking 22 dimensions with rule-based adaptive mission selection across 47 API endpoints.',
      'Implemented offline-first mission caching and optional LLM coaching with graceful degradation when model credentials are unavailable; backend tests recorded 51/51 passing.',
    ],
  },
];

export const resumeResearch: ResumeProject[] = [
  {
    name: 'TinyLM Lab',
    kind: 'research',
    statusNote: 'Research Project',
    stack: 'Python, PyTorch',
    bullets: [
      'Designed equal-token scaling experiments for small decoder-only language models under CPU-scale constraints using PyTorch.',
      'Trained and evaluated models S/M/XL across multiple seeds with sealed holdout splits; committed aggregates for a 499,712-token budget (e.g., model S mean val loss 5.0117, n=4 seeds).',
      'Documented limitations explicitly: literary corpus, short context, WordLevel UNK; no equal-compute or scaling-law fits claimed.',
    ],
  },
  {
    name: 'ResearchBench',
    kind: 'research',
    statusNote: 'Research Project — In Progress',
    stack: 'Evaluation architecture',
    bullets: [
      'Designing an architecture to evaluate whether AI agents can conduct reproducible machine-learning research with integrity checks and evidence ledgers.',
      'No completed experiment ledger or published findings claimed at this time.',
    ],
  },
];

export const resumeCertifications = profile.certifications.map((c) => ({
  name: c.name,
  issuer: c.issuer,
}));

export const resumeNotes = {
  omitKaggleFromAts:
    'Kaggle profile exists on source resume but no rankings/medals are stated; omitted from ATS resume.',
  omitAtlasFromAts:
    'AtlasInsights remains on the portfolio; omitted from one-page AI/ML resume to prioritize control-plane + research signal.',
  noEmployment: true,
  pageTarget: 'one-page',
} as const;

export function getResumeProjectSet(variant: ResumeVariant = 'ai-ml') {
  if (variant === 'research') {
    return {
      projects: resumeProjects.filter((p) =>
        ['RAGInspector', 'AgentAudit', 'InferenceForge'].includes(p.name)
      ),
      research: resumeResearch,
      emphasize: 'research' as const,
    };
  }
  return {
    projects: resumeProjects,
    research: resumeResearch,
    emphasize: 'systems' as const,
  };
}
