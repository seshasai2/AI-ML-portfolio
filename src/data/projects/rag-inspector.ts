import { Project } from '../types';

export const ragInspector: Project = {
  slug: 'raginspector',
  title: 'RAGInspector',
  repoName: 'Rag_inspector',
  repoUrl: 'https://github.com/seshasai2/Rag_inspector',
  tagline: 'Sentence-level grounding attribution and hallucination cost scoring for RAG pipelines.',
  category: 'observability',
  tier: 1,
  featured: true,
  status: 'complete',
  visibility: 'public',
  trajectoryTheme: 'reliability',
  accent: '#4F9CF9',

  description: 'RAGInspector is a full-stack observability platform that analyses every answer produced by a RAG pipeline and reports, at sentence level, which retrieved chunks support it and which do not. It exposes hallucination rate, faithfulness, recall, and a monetised "hallucination cost" so engineering teams can track answer quality as a business metric.',
  problem: 'RAG pipelines produce confident-sounding answers even when the retrieved evidence does not support them. Without sentence-level attribution, teams cannot tell which pipeline changes improve grounding and which make it worse.',
  solution: 'A seven-stage async evaluation pipeline — BM25 comparison, NLI cross-encoder grounding, faithfulness/recall/precision, failure classification, Trust Score, Hallucination Cost, and knowledge-gap clustering — runs on every answer via Celery workers and stores results in Postgres. A Next.js dashboard shows attribution inline.',
  keyCapability: 'Cross-encoder NLI entailment scoring (cross-encoder/nli-deberta-v3-small) per answer sentence against each retrieved chunk — local, fast, no API cost.',

  capabilities: [
    { title: 'BM25 Comparison', description: 'Lexical overlap analysis comparing answer tokens against retrieved chunks using BM25 ranking.' },
    { title: 'NLI Grounding', description: 'Cross-encoder NLI entailment scoring per answer sentence using cross-encoder/nli-deberta-v3-small — local inference, no API dependency.' },
    { title: 'Faithfulness / Recall / Precision', description: 'RAGAS-style metrics computed without importing the RAGAS library — implemented from scratch for full control and no dependency risk.' },
    { title: 'Failure Classification', description: 'Categorises grounding failures into hallucination types (unsupported claim, wrong entity, numeric error) for actionable debugging.' },
    { title: 'Trust Score', description: 'Composite score aggregating grounding, faithfulness, and recall into a single per-answer quality signal.' },
    { title: 'Hallucination Cost', description: 'Monetises hallucination rate against usage volume — estimates $/month impact to make quality a business metric.' },
    { title: 'Knowledge-Gap Clustering', description: 'HDBSCAN clustering of ungrounded sentences to surface systematic gaps in the retrieval corpus.' },
  ],

  stack: {
    'Backend': ['Python', 'FastAPI', 'Celery', 'SQLAlchemy 2.x', 'Alembic', 'Pydantic v2'],
    'ML / Evaluation': ['sentence-transformers', 'cross-encoder/nli-deberta-v3-small', 'BM25', 'HDBSCAN', 'RAGAS (custom impl)'],
    'Frontend': ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'TanStack Query'],
    'Infrastructure': ['PostgreSQL', 'Redis', 'nginx', 'Docker Compose'],
  },

  architectureNodes: [
    { id: 'rag-app', label: 'RAG App / SDK', type: 'client' },
    { id: 'nginx', label: 'nginx', type: 'infra' },
    { id: 'api', label: 'FastAPI', sublabel: 'Control plane', type: 'api' },
    { id: 'postgres', label: 'PostgreSQL', sublabel: '20 migrations', type: 'db' },
    { id: 'redis', label: 'Redis', type: 'cache' },
    { id: 'celery', label: 'Celery Workers', type: 'worker' },
    { id: 'ml', label: 'ML Pipeline', sublabel: 'NLI · BM25 · RAGAS · Trust', type: 'worker' },
    { id: 'dashboard', label: 'Next.js Dashboard', type: 'client' },
  ],

  architectureEdges: [
    { from: 'rag-app', to: 'nginx' },
    { from: 'nginx', to: 'api' },
    { from: 'api', to: 'postgres' },
    { from: 'api', to: 'redis' },
    { from: 'redis', to: 'celery' },
    { from: 'celery', to: 'ml' },
    { from: 'dashboard', to: 'api', dashed: true },
  ],

  decisions: [
    {
      decision: 'Custom RAGAS implementation — not importing the library',
      rationale: 'Full control over metric computation, no dependency on an external library that could change behaviour across versions.',
      tradeoff: 'More code to maintain; metrics may diverge from RAGAS upstream if the library evolves.',
    },
    {
      decision: 'NLI cross-encoder for grounding, not an LLM judge',
      rationale: 'Local inference (cross-encoder/nli-deberta-v3-small), deterministic, fast, zero API cost. LLM judges add latency, cost, and non-determinism to every evaluation.',
      tradeoff: 'The cross-encoder can miss nuanced semantic equivalences that a large LLM would catch.',
    },
    {
      decision: '95% coverage gate on core services and workers',
      rationale: 'The evaluation pipeline is the product. If grounding logic is wrong, every score in the system is wrong. The gate enforces this.',
      tradeoff: 'Slows feature velocity; some edge-case branches are hard to exercise.',
    },
  ],

  evidence: [
    { claim: 'Test files', value: '78 test files', provenance: 'recorded-in-repo' },
    { claim: 'Coverage gate', value: '≥95% on services/workers', provenance: 'recorded-in-repo' },
    { claim: 'Alembic migrations', value: '20', provenance: 'verified-in-audit' },
    { claim: 'NLI model', value: 'cross-encoder/nli-deberta-v3-small', provenance: 'verified-in-audit' },
  ],

  demoType: 'interactive',
  demoSlug: 'raginspector',
  demoProvenance: 'Displays pre-analysed fixture data from the RAGInspector demo seed. In production, this analysis runs asynchronously via Celery using cross-encoder/nli-deberta-v3-small.',

  links: {
    github: 'https://github.com/seshasai2/Rag_inspector',
    live: 'https://raginspector.vercel.app',
    liveNote: 'Marketing landing page live; dashboard requires backend deployment.',
  },

  technologies: ['Python', 'FastAPI', 'Celery', 'Next.js 15', 'sentence-transformers', 'PostgreSQL'],
  related: ['agentaudit', 'inferenceforge'],
};
