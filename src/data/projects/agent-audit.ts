import { Project } from '../types';

export const agentAudit: Project = {
  slug: 'agentaudit',
  title: 'AgentAudit',
  repoName: 'agentaudit',
  repoUrl: 'https://github.com/seshasai2/agentaudit',
  tagline: 'Permission, risk, and policy gates on every agent action — with a compliance dashboard.',
  category: 'governance',
  tier: 1,
  featured: true,
  status: 'complete',
  visibility: 'private',
  trajectoryTheme: 'security / governance',
  accent: '#34D399',

  description: 'AgentAudit is a governance middleware layer that evaluates every proposed agent action through three sequential gates: permission checking, injection/secret detection, and policy engine evaluation. Actions that pass all three gates are auto-approved; those that fail are blocked or escalated to a human approval queue.',
  problem: 'AI agents executing tool calls — file writes, API calls, database queries — have no standard governance layer. A single mis-scoped action can exfiltrate data, corrupt state, or be manipulated by prompt injection in tool outputs.',
  solution: 'A three-gate evaluation pipeline (permission → injection detector → risk scorer → policy engine) runs synchronously on every action before execution. The LLM risk scorer (Ollama phi3:mini, 400ms timeout) degrades gracefully to deterministic rules if the model is unavailable. Five compliance templates (EU AI Act, SOC 2, GDPR, NIST AI RMF, ISO 42001) generate audit trails.',
  keyCapability: 'Deterministic three-gate pipeline with 0.143ms hot-path evaluation (p95 0.311ms) — governance that cannot be blocked by model unavailability.',

  capabilities: [
    { title: 'Permission Gate', description: 'First gate: checks agent role, tool scope, and resource permissions before any risk assessment. Cheap gate runs first.' },
    { title: 'Injection Detection', description: 'Second gate: 29 regex patterns across direct injection, indirect injection, and jailbreak categories — ported from injection_detector.py.' },
    { title: 'Secret Scanner', description: 'Scans action payloads for 20+ secret types (AWS keys, GitHub tokens, JWTs, private keys, database URLs) before any action executes.' },
    { title: 'Risk Scorer', description: 'Ollama phi3:mini with 400ms timeout and deterministic rule fallback. Governance path never depends on model availability.' },
    { title: 'Policy Engine', description: 'DSL-driven policy rules: action_type, path_matches, risk_score_above, time_outside_hours, and more. Five compliance templates included.' },
    { title: 'Compliance Templates', description: 'EU AI Act Article 14, SOC 2 Type II AI addendum, GDPR, NIST AI RMF, ISO 42001 — generate structured audit trails.' },
    { title: 'SDK Integrations', description: 'Adapters for LangChain, LlamaIndex, Haystack, CrewAI, AutoGen, and the OpenAI Agents SDK.' },
  ],

  stack: {
    'Backend': ['Python', 'FastAPI', 'Celery', 'SQLAlchemy', 'Alembic', 'Pydantic v2'],
    'Inference': ['Ollama', 'phi3:mini', 'Regex NLP'],
    'Frontend': ['Next.js 14', 'TypeScript', 'Tailwind CSS'],
    'Infrastructure': ['PostgreSQL', 'Redis', 'Docker Compose'],
  },

  architectureNodes: [
    { id: 'sdk', label: 'Agent SDK', sublabel: '5 framework adapters', type: 'sdk' },
    { id: 'api', label: 'FastAPI', sublabel: 'Control plane', type: 'api' },
    { id: 'perm', label: 'Permission Gate', type: 'worker' },
    { id: 'inject', label: 'Injection Detector', sublabel: '29 patterns', type: 'worker' },
    { id: 'secret', label: 'Secret Scanner', sublabel: '20+ types', type: 'worker' },
    { id: 'risk', label: 'Risk Scorer', sublabel: 'Ollama phi3:mini · 400ms', type: 'worker' },
    { id: 'policy', label: 'Policy Engine', sublabel: 'DSL rules', type: 'worker' },
    { id: 'queue', label: 'Approval Queue', type: 'worker' },
    { id: 'celery', label: 'Celery Workers', sublabel: 'risk · analysis · reports', type: 'worker' },
    { id: 'postgres', label: 'PostgreSQL', type: 'db' },
    { id: 'dashboard', label: 'Dashboard', type: 'client' },
  ],

  architectureEdges: [
    { from: 'sdk', to: 'api' },
    { from: 'api', to: 'perm' },
    { from: 'perm', to: 'inject' },
    { from: 'inject', to: 'secret' },
    { from: 'secret', to: 'risk' },
    { from: 'risk', to: 'policy' },
    { from: 'policy', to: 'queue' },
    { from: 'api', to: 'celery', dashed: true },
    { from: 'api', to: 'postgres' },
    { from: 'dashboard', to: 'api', dashed: true },
  ],

  decisions: [
    {
      decision: '400ms LLM timeout with deterministic fallback',
      rationale: 'Governance path must not block on model availability. If Ollama is slow or unavailable, rule-based scoring activates instantly.',
      tradeoff: 'Deterministic rules are less nuanced than the LLM scorer for ambiguous actions.',
    },
    {
      decision: 'Three-gate separation (permission before risk)',
      rationale: 'Cheap gate first. 90%+ of requests are auto-approved without reaching the LLM scorer, keeping hot-path latency sub-millisecond.',
      tradeoff: 'More code surface; gates must be kept in sync as policy evolves.',
    },
    {
      decision: 'Local Ollama only — no vendor API dependency',
      rationale: 'Risk assessment must not depend on an external API that could be rate-limited, unavailable, or add cost per-action.',
      tradeoff: 'Requires GPU/CPU resources to run Ollama; adds deployment complexity.',
    },
  ],

  evidence: [
    { claim: 'Test files', value: '13', provenance: 'verified-in-audit' },
    { claim: 'Hot-path evaluation avg', value: '0.143ms (p95 0.311ms)', provenance: 'recorded-in-repo', file: 'loadtests/reports/cpu_bench.json' },
    { claim: 'Gate pipeline stages', value: '3 gates', provenance: 'verified-in-audit' },
    { claim: 'Framework SDK integrations', value: '5 (LangChain, LlamaIndex, Haystack, CrewAI, AutoGen)', provenance: 'verified-in-audit' },
  ],

  limitations: [
    'SAML/SCIM integrations are stubs (documented in the repository).',
    'Billing/checkout schema is present but checkout flow is not implemented.',
    'Load-test live results are not committed to the repository.',
    'Alembic uses create_all — schema is demo-oriented, not production-migration-hardened.',
  ],

  demoType: 'interactive',
  demoSlug: 'agentaudit',
  demoProvenance: 'Runs injection patterns from injection_detector.py, secret patterns from secret_scanner.py, and policy conditions from policy_engine.py, ported to TypeScript. The LLM risk scorer (Ollama phi3:mini) is not included — this demo exercises the deterministic fallback.',

  links: {
    github: 'https://github.com/seshasai2/agentaudit',
  },

  technologies: ['Python', 'FastAPI', 'Celery', 'Next.js 14', 'PostgreSQL', 'SQLAlchemy'],
  related: ['raginspector', 'inferenceforge'],
};
