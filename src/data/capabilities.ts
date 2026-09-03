export interface CapabilityGroup {
  name: string;
  items: string[];
  projects: string[];
}

export const capabilityGroups: CapabilityGroup[] = [
  {
    name: 'AI Systems & Evaluation',
    items: ['Cross-encoder NLI grounding', 'RAGAS-style faithfulness/recall metrics', 'BM25 vs dense retrieval comparison', 'Prompt-injection detection (29 patterns)', 'LLM-as-judge evaluation', 'HDBSCAN gap clustering', 'Quantisation benchmarking (FP16/INT8/INT4/GPTQ/GGUF)', 'Pareto optimisation over cost/quality'],
    projects: ['RAGInspector', 'AgentAudit', 'InferenceForge'],
  },
  {
    name: 'Backend Systems',
    items: ['FastAPI', 'Async SQLAlchemy 2.x', 'Pydantic v2', 'Celery', 'Redis', 'SSE streaming', 'WebSockets', 'Circuit breakers', 'Dead-letter queues', 'Idempotent webhooks', 'Rate limiting'],
    projects: ['RAGInspector', 'AgentAudit', 'InferenceForge', 'Capability OS', 'AtlasInsights'],
  },
  {
    name: 'Frontend',
    items: ['Next.js 15 App Router', 'React 19', 'Expo / React Native', 'TypeScript', 'Tailwind CSS', 'TanStack Query', 'SWR', 'Zustand', 'Recharts', 'Playwright'],
    projects: ['RAGInspector', 'AgentAudit', 'InferenceForge', 'Capability OS', 'AtlasInsights'],
  },
  {
    name: 'Data & Persistence',
    items: ['PostgreSQL', 'MongoDB', 'Redis', 'SQLite', 'Alembic (34 migrations)', 'MinIO / S3 / Cloudflare R2', 'Motor (async MongoDB)'],
    projects: ['RAGInspector', 'AgentAudit', 'InferenceForge', 'Capability OS', 'AtlasInsights'],
  },
  {
    name: 'Infrastructure',
    items: ['Docker & Compose (up to 15 services)', 'Helm', 'Kubernetes', 'nginx', 'GitHub Actions', 'Render', 'Vercel', 'Fly.io', 'Railway'],
    projects: ['RAGInspector', 'AgentAudit', 'InferenceForge', 'Capability OS', 'AtlasInsights'],
  },
  {
    name: 'Observability',
    items: ['Prometheus', 'Grafana', 'Loki', 'Jaeger', 'OpenTelemetry', 'structlog', 'Custom SLO tracking'],
    projects: ['InferenceForge', 'AgentAudit'],
  },
  {
    name: 'Security',
    items: ['JWT with refresh rotation and jti denylists', 'TOTP MFA', 'Scoped hashed API keys', 'RBAC', 'Fernet secret vaults', 'SSRF guards', 'gitleaks / Trivy / Bandit / CodeQL in CI'],
    projects: ['AgentAudit', 'InferenceForge', 'RAGInspector', 'AtlasInsights'],
  },
  {
    name: 'Applied ML',
    items: ['sentence-transformers', 'Hugging Face Transformers', 'scikit-learn', 'HDBSCAN', 'Gemini API', 'Groq API', 'Ollama (local LLM)'],
    projects: ['RAGInspector', 'AgentAudit', 'Capability OS', 'AtlasInsights'],
  },
];
