/**
 * Technical stack — evidence-backed only.
 * strength: CORE | APPLIED | LIMITED
 * LIMITED items are not shown on the public portfolio panel.
 */

export type StackCategoryId =
  | 'languages'
  | 'machine-learning'
  | 'ai-llm'
  | 'backend'
  | 'frontend'
  | 'engineering';

export type StackStrength = 'core' | 'applied' | 'limited';

export type StackItem = {
  id: string;
  name: string;
  category: StackCategoryId;
  strength: StackStrength;
  /** Short role descriptor shown next to counts */
  role: string;
  /** Flagship project slugs (+ optional "portfolio") */
  projects: string[];
  /** Per-project role when selected */
  projectRoles?: Record<string, string>;
  evidence: string;
};

export const stackCategories: { id: StackCategoryId; label: string }[] = [
  { id: 'languages', label: 'Languages' },
  { id: 'machine-learning', label: 'Machine Learning' },
  { id: 'ai-llm', label: 'AI / LLM Systems' },
  { id: 'backend', label: 'Backend / Systems' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'engineering', label: 'MLOps / Engineering' },
];

export const projectTitles: Record<string, string> = {
  raginspector: 'RAGInspector',
  agentaudit: 'AgentAudit',
  inferenceforge: 'InferenceForge',
  'capability-os': 'Capability OS',
  atlasinsights: 'AtlasInsights',
  researchbench: 'ResearchBench',
  'tinylm-lab': 'TinyLM Lab',
  portfolio: 'This portfolio',
};

/**
 * EXCLUDED / LIMITED (not emphasized publicly):
 * - C++, Go, standalone JavaScript, NumPy, pandas, K8s/Helm — insufficient evidence
 * - scikit-learn, XGBoost — resume applied-ML only → LIMITED (hidden on portfolio panel)
 */
export const stackItems: StackItem[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'languages',
    strength: 'core',
    role: 'Systems & ML',
    projects: ['raginspector', 'agentaudit', 'inferenceforge', 'capability-os', 'atlasinsights', 'tinylm-lab'],
    projectRoles: {
      raginspector: 'Evaluation backend & workers',
      agentaudit: 'Governance API & detectors',
      inferenceforge: 'Benchmark control plane',
      'capability-os': 'API services',
      atlasinsights: 'Backend services',
      'tinylm-lab': 'Training & experiment runners',
    },
    evidence: 'Resume · flagship Python backends',
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'languages',
    strength: 'core',
    role: 'Data access',
    projects: ['raginspector', 'agentaudit', 'inferenceforge', 'atlasinsights'],
    projectRoles: {
      raginspector: 'PostgreSQL schemas / migrations',
      agentaudit: 'Persistence layer',
      inferenceforge: 'Benchmark & job records',
      atlasinsights: 'Application data',
    },
    evidence: 'Resume · PostgreSQL-backed platforms',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'languages',
    strength: 'core',
    role: 'Web / clients',
    projects: ['raginspector', 'agentaudit', 'inferenceforge', 'capability-os', 'atlasinsights', 'portfolio'],
    projectRoles: {
      raginspector: 'Next.js dashboard',
      agentaudit: 'Next.js UI',
      inferenceforge: 'Next.js UI',
      'capability-os': 'Expo client',
      atlasinsights: 'Next.js frontend',
      portfolio: 'Portfolio site',
    },
    evidence: 'Resume · Next.js / Expo codebases',
  },

  {
    id: 'pytorch',
    name: 'PyTorch',
    category: 'machine-learning',
    strength: 'applied',
    role: 'Model training',
    projects: ['tinylm-lab'],
    projectRoles: {
      'tinylm-lab': 'Model training and equal-token experiments',
    },
    evidence: 'Resume · TinyLM_lab training stack',
  },
  {
    id: 'sklearn',
    name: 'scikit-learn',
    category: 'machine-learning',
    strength: 'limited',
    role: 'Classical ML',
    projects: [],
    evidence: 'Resume · applied ML pipelines (non-flagship)',
  },
  {
    id: 'xgboost',
    name: 'XGBoost',
    category: 'machine-learning',
    strength: 'limited',
    role: 'Tabular ML',
    projects: [],
    evidence: 'Resume · fraud detection notebook',
  },
  {
    id: 'sentence-transformers',
    name: 'Sentence Transformers',
    category: 'machine-learning',
    strength: 'applied',
    role: 'Embeddings / NLI',
    projects: ['raginspector'],
    projectRoles: {
      raginspector: 'Local NLI grounding (cross-encoder)',
    },
    evidence: 'Resume · RAGInspector evaluation models',
  },
  {
    id: 'huggingface',
    name: 'Hugging Face',
    category: 'machine-learning',
    strength: 'applied',
    role: 'Models / tooling',
    projects: ['raginspector', 'inferenceforge'],
    projectRoles: {
      raginspector: 'NLI / embedding models',
      inferenceforge: 'Model registration & test models',
    },
    evidence: 'Resume · HF ecosystem usage',
  },

  {
    id: 'rag',
    name: 'RAG',
    category: 'ai-llm',
    strength: 'applied',
    role: 'Retrieval / grounding',
    projects: ['raginspector'],
    projectRoles: {
      raginspector: 'Sentence-level grounding evaluation',
    },
    evidence: 'Resume · RAGInspector',
  },
  {
    id: 'llm-evaluation',
    name: 'LLM Evaluation',
    category: 'ai-llm',
    strength: 'applied',
    role: 'Quality metrics',
    projects: ['raginspector', 'inferenceforge'],
    projectRoles: {
      raginspector: 'Faithfulness / recall / grounding',
      inferenceforge: 'Inference quality vs cost tradeoffs',
    },
    evidence: 'Resume · evaluation platforms',
  },
  {
    id: 'ai-agents',
    name: 'AI Agents',
    category: 'ai-llm',
    strength: 'applied',
    role: 'Governance',
    projects: ['agentaudit'],
    projectRoles: {
      agentaudit: 'Pre-execution policy & risk gates',
    },
    evidence: 'Resume · AgentAudit',
  },
  {
    id: 'prompt-security',
    name: 'Prompt Security',
    category: 'ai-llm',
    strength: 'applied',
    role: 'Injection / secrets',
    projects: ['agentaudit'],
    projectRoles: {
      agentaudit: 'Injection & secret detection gates',
    },
    evidence: 'Resume · AgentAudit detectors',
  },
  {
    id: 'inference',
    name: 'Inference',
    category: 'ai-llm',
    strength: 'applied',
    role: 'Serving economics',
    projects: ['inferenceforge'],
    projectRoles: {
      inferenceforge: 'Latency / throughput / cost benchmarking',
    },
    evidence: 'Resume · InferenceForge',
  },
  {
    id: 'model-evaluation',
    name: 'Model Evaluation',
    category: 'ai-llm',
    strength: 'core',
    role: 'Measurement',
    projects: ['raginspector', 'tinylm-lab', 'inferenceforge'],
    projectRoles: {
      raginspector: 'Grounding & faithfulness metrics',
      'tinylm-lab': 'Val loss / perplexity aggregates',
      inferenceforge: 'GPU & API performance artifacts',
    },
    evidence: 'Committed evaluation artifacts across labs',
  },

  {
    id: 'fastapi',
    name: 'FastAPI',
    category: 'backend',
    strength: 'core',
    role: 'Backend APIs',
    projects: ['raginspector', 'agentaudit', 'inferenceforge', 'capability-os', 'atlasinsights'],
    projectRoles: {
      raginspector: 'Control-plane API',
      agentaudit: 'Governance API',
      inferenceforge: 'Benchmark API',
      'capability-os': '47-endpoint API',
      atlasinsights: 'Application API',
    },
    evidence: 'Resume · flagship FastAPI services',
  },
  {
    id: 'rest-apis',
    name: 'REST APIs',
    category: 'backend',
    strength: 'core',
    role: 'Service interfaces',
    projects: ['raginspector', 'agentaudit', 'inferenceforge', 'capability-os', 'atlasinsights'],
    evidence: 'Resume · documented API surfaces',
  },
  {
    id: 'celery',
    name: 'Celery',
    category: 'backend',
    strength: 'core',
    role: 'Async workers',
    projects: ['raginspector', 'agentaudit', 'inferenceforge'],
    projectRoles: {
      raginspector: 'Evaluation jobs',
      agentaudit: 'Audit / assessment jobs',
      inferenceforge: 'Long-running benchmarks',
    },
    evidence: 'Resume · async workers',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'backend',
    strength: 'core',
    role: 'Primary database',
    projects: ['raginspector', 'agentaudit', 'inferenceforge', 'atlasinsights'],
    evidence: 'Resume · Alembic-backed platforms',
  },
  {
    id: 'redis',
    name: 'Redis',
    category: 'backend',
    strength: 'core',
    role: 'Queues / cache',
    projects: ['raginspector', 'agentaudit', 'inferenceforge'],
    evidence: 'Resume · broker / cache',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'backend',
    strength: 'applied',
    role: 'Document store',
    projects: ['capability-os'],
    projectRoles: {
      'capability-os': 'Motor async collections',
    },
    evidence: 'Capability OS',
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'backend',
    strength: 'core',
    role: 'Containers',
    projects: ['raginspector', 'agentaudit', 'inferenceforge', 'capability-os'],
    evidence: 'Resume · Compose deployments',
  },
  {
    id: 'linux',
    name: 'Linux',
    category: 'backend',
    strength: 'core',
    role: 'Hosts',
    projects: ['raginspector', 'agentaudit', 'inferenceforge', 'tinylm-lab'],
    evidence: 'Resume · server / experiment hosts',
  },

  {
    id: 'react',
    name: 'React',
    category: 'frontend',
    strength: 'core',
    role: 'UI runtime',
    projects: ['raginspector', 'agentaudit', 'inferenceforge', 'capability-os', 'atlasinsights', 'portfolio'],
    evidence: 'Next.js / Expo clients',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'frontend',
    strength: 'core',
    role: 'Web applications',
    projects: ['raginspector', 'agentaudit', 'inferenceforge', 'atlasinsights', 'portfolio'],
    projectRoles: {
      raginspector: 'Evaluation dashboard',
      agentaudit: 'Governance UI',
      inferenceforge: 'Benchmark UI',
      atlasinsights: 'Product frontend',
      portfolio: 'This portfolio',
    },
    evidence: 'Project frontends · portfolio',
  },
  {
    id: 'expo',
    name: 'Expo / React Native',
    category: 'frontend',
    strength: 'applied',
    role: 'Cross-platform client',
    projects: ['capability-os'],
    projectRoles: {
      'capability-os': 'Web / iOS / Android client',
    },
    evidence: 'Capability OS',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'frontend',
    strength: 'applied',
    role: 'Styling',
    projects: ['raginspector', 'portfolio'],
    evidence: 'RAGInspector frontend · portfolio',
  },

  {
    id: 'git',
    name: 'Git',
    category: 'engineering',
    strength: 'core',
    role: 'Version control',
    projects: ['raginspector', 'agentaudit', 'inferenceforge', 'capability-os', 'atlasinsights', 'tinylm-lab', 'portfolio'],
    evidence: 'All repositories',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'engineering',
    strength: 'core',
    role: 'Hosting',
    projects: ['raginspector', 'agentaudit', 'inferenceforge', 'capability-os', 'atlasinsights', 'tinylm-lab', 'portfolio'],
    evidence: 'github.com/seshasai2',
  },
  {
    id: 'github-actions',
    name: 'CI/CD (GitHub Actions)',
    category: 'engineering',
    strength: 'applied',
    role: 'Automation',
    projects: ['raginspector', 'agentaudit', 'inferenceforge', 'atlasinsights'],
    evidence: 'Resume · CI in flagship repos',
  },
  {
    id: 'pytest',
    name: 'Testing (Pytest)',
    category: 'engineering',
    strength: 'core',
    role: 'Automated tests',
    projects: ['raginspector', 'agentaudit', 'inferenceforge', 'capability-os', 'atlasinsights', 'tinylm-lab'],
    evidence: 'Committed test suites',
  },
  {
    id: 'benchmarking',
    name: 'Benchmarking',
    category: 'engineering',
    strength: 'applied',
    role: 'Performance measurement',
    projects: ['inferenceforge', 'agentaudit'],
    projectRoles: {
      inferenceforge: 'GPU / API benchmark artifacts',
      agentaudit: 'Hot-path load tests',
    },
    evidence: 'Committed metrics JSON',
  },
  {
    id: 'experimentation',
    name: 'Experimentation',
    category: 'engineering',
    strength: 'applied',
    role: 'Reproducible runs',
    projects: ['tinylm-lab', 'raginspector'],
    projectRoles: {
      'tinylm-lab': 'Equal-token multi-seed runs',
      raginspector: 'Evaluation pipelines',
    },
    evidence: 'TinyLM reports · RAG evaluation jobs',
  },
  {
    id: 'observability',
    name: 'Prometheus / Grafana / OTel',
    category: 'engineering',
    strength: 'applied',
    role: 'Observability',
    projects: ['inferenceforge'],
    projectRoles: {
      inferenceforge: 'Metrics & tracing stack',
    },
    evidence: 'Resume · InferenceForge',
  },
];

/** Public portfolio display — CORE + APPLIED only */
export function visibleStackItems(): StackItem[] {
  return stackItems.filter((i) => i.strength !== 'limited');
}

export function flagshipProjectCount(item: StackItem): number {
  return item.projects.filter((p) => p !== 'portfolio').length;
}

export function itemsByCategory(category: StackCategoryId): StackItem[] {
  return visibleStackItems().filter((i) => i.category === category);
}

export function getStackItem(id: string): StackItem | undefined {
  return stackItems.find((i) => i.id === id);
}
