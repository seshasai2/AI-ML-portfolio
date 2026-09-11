import { Project } from '../types';

export const inferenceForge: Project = {
  slug: 'inferenceforge',
  title: 'InferenceForge',
  repoName: 'inference_forge',
  repoUrl: 'https://github.com/seshasai2/inference_forge',
  tagline: 'Pareto-optimal quantisation selection and GPU cost benchmarking for production LLM inference.',
  category: 'economics',
  tier: 1,
  featured: true,
  status: 'complete',
  visibility: 'private',
  trajectoryTheme: 'inference economics',
  accent: '#FBBF24',

  description: 'InferenceForge is a control-plane platform for LLM inference economics. It benchmarks models across quantisation levels and GPU providers, computes the Pareto frontier over cost vs quality, and recommends the configuration that meets your latency SLO at minimum cost. A production live-landing benchmark tool makes real API calls to Groq.',
  problem: 'Choosing between fp16, int8, int4, GPTQ, and GGUF quantisations across RunPod, Vast.ai, Lambda Labs, and Modal requires dozens of manual benchmarks. Teams pick configurations by intuition and overpay.',
  solution: 'Automated benchmarking via Celery workers, Pareto frontier computation over cost/MMLU-proxy quality, SSE streaming progress, and an OpenAI-compatible inference agent sidecar. Four GPU provider adapters normalise pricing across providers.',
  keyCapability: 'Pareto frontier computation over cost vs MMLU-proxy quality — surfaces the configuration that is simultaneously cost-efficient and quality-sufficient.',

  capabilities: [
    { title: 'Pareto Frontier', description: 'Computes the Pareto-efficient frontier over (cost, quality) across all benchmarked configurations. Filters by active SLO and budget constraints.' },
    { title: 'Multi-Quantisation Benchmarking', description: 'Benchmarks fp16, int8, int4, GPTQ, and GGUF quantisations. Recorded real benchmark: GTX 1650 fp16 111.88 tok/s (hf-internal-testing/tiny-random-gpt2 — test model).' },
    { title: 'GPU Provider Adapters', description: 'Adapters for RunPod, Vast.ai, Lambda Labs, and Modal normalise pricing and provisioning APIs.' },
    { title: 'SSE Streaming Progress', description: 'Benchmark jobs stream real-time progress to the dashboard via Server-Sent Events — no polling required.' },
    { title: 'OpenAI-Compatible Serving', description: 'The inference-agent sidecar exposes an OpenAI-compatible API, allowing drop-in replacement testing.' },
    { title: 'Simulation Mode', description: 'Production boot-time guards reject placeholder secrets. Simulation mode is safely removable without code changes.' },
  ],

  stack: {
    'Backend': ['Python', 'FastAPI', 'Celery', 'SQLAlchemy', 'Alembic', 'Pydantic v2'],
    'Inference': ['vLLM', 'GGUF', 'GPTQ', 'WebSocket'],
    'Frontend': ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Recharts'],
    'Infrastructure': ['PostgreSQL', 'Redis', 'MinIO', 'nginx', 'Docker Compose'],
  },

  architectureNodes: [
    { id: 'frontend', label: 'Next.js 15', sublabel: 'Dashboard + landing', type: 'client' },
    { id: 'nginx', label: 'nginx', type: 'infra' },
    { id: 'api', label: 'FastAPI', sublabel: '37 router modules', type: 'api' },
    { id: 'postgres', label: 'PostgreSQL', sublabel: '8 migrations', type: 'db' },
    { id: 'redis', label: 'Redis', type: 'cache' },
    { id: 'minio', label: 'MinIO', sublabel: 'Benchmark artifacts', type: 'db' },
    { id: 'celery', label: 'Celery', sublabel: 'benchmark · email · notify', type: 'worker' },
    { id: 'agent', label: 'Inference Agent', sublabel: 'GPU sidecar · WebSocket', type: 'worker' },
  ],

  architectureEdges: [
    { from: 'frontend', to: 'nginx' },
    { from: 'nginx', to: 'api' },
    { from: 'api', to: 'postgres' },
    { from: 'api', to: 'redis' },
    { from: 'api', to: 'minio' },
    { from: 'api', to: 'celery', dashed: true },
    { from: 'api', to: 'agent' },
    { from: 'agent', to: 'api', dashed: true, label: 'WebSocket' },
  ],

  decisions: [
    {
      decision: 'Control plane never loads model weights (GPU sidecar separation)',
      rationale: 'Prevents GPU memory pressure from affecting API reliability. The control plane stays lightweight and horizontally scalable.',
      tradeoff: 'Adds network hop between API and inference agent; WebSocket connection management is complex.',
    },
    {
      decision: 'Simulation mode with production boot-time guards',
      rationale: 'Production rejects placeholder secrets at startup. Simulation mode is a first-class state, not a dev hack, and is safely removable.',
      tradeoff: 'More complex startup logic; simulation results must be clearly labelled to avoid confusion with real benchmarks.',
    },
  ],

  evidence: [
    { claim: 'Test count', value: '269 tests', provenance: 'recorded-in-repo', file: 'docs/RELEASE_NOTES_v1.0.0.md' },
    { claim: 'API health p50 / p95', value: '3.29ms / 4.21ms', provenance: 'recorded-in-repo', file: 'docs/performance/api_health_asgi.json' },
    { claim: 'Load test throughput', value: '226.4 RPS at 0 errors', provenance: 'recorded-in-repo' },
    { claim: 'Real GPU benchmark', value: 'GTX 1650 fp16 111.88 tok/s (test model)', provenance: 'recorded-in-repo', file: 'docs/performance/gpu_job_8fcc3ab6/metrics.json' },
    { claim: 'Lighthouse performance / accessibility', value: '91 / 95', provenance: 'recorded-in-repo' },
    { claim: 'Alembic migrations', value: '8', provenance: 'verified-in-audit' },
    { claim: 'Router modules', value: '37', provenance: 'verified-in-audit' },
  ],

  demoType: 'interactive',
  demoSlug: 'inferenceforge',
  demoProvenance: 'Uses the recorded GTX 1650 benchmark data from docs/performance/gpu_job_8fcc3ab6/metrics.json. Additional quantisation points estimated from documented performance characteristics. Pareto computation ported from control-plane/backend/services/pareto.py.',

  links: {
    github: 'https://github.com/seshasai2/inference_forge',
    live: 'https://inferenceforge.vercel.app',
    liveNote: 'Landing benchmark tool makes live API calls; dashboard requires backend deployment.',
  },

  technologies: ['Python', 'FastAPI', 'Celery', 'Next.js 15', 'PostgreSQL', 'Redis'],
  related: ['raginspector', 'agentaudit'],
};
