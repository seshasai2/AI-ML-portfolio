import { Project } from '../types';

export const atlasInsights: Project = {
  slug: 'atlasinsights',
  title: 'AtlasInsights',
  repoName: 'ATLAS',
  repoUrl: 'https://github.com/seshasai2/ATLAS',
  tagline: 'AI-powered business intelligence research platform with exceptional release engineering rigour.',
  category: 'research',
  tier: 1,
  featured: true,
  status: 'archived',
  visibility: 'private',
  trajectoryTheme: 'applied AI / product engineering',
  accent: '#F472B6',

  description: 'AtlasInsights is an applied-AI research product delivering consulting-grade business intelligence reports. It is notable within this portfolio less for its product completeness and more for its release engineering: 91.14% line coverage, 89 pytest files, encoded quality gates in backend/config/release.json, and a self-commissioned forensic audit.',
  problem: 'Business intelligence reports require expensive human analysts. AI-assisted research could democratise access to consulting-grade output at a fraction of the cost.',
  solution: 'A FastAPI backend orchestrates LLM calls (Gemini + Groq) to structure research into formatted reports. A Next.js 15 frontend with 48 routes handles presentation. CI quality gates enforce coverage and lint standards.',
  keyCapability: 'Release engineering: 91.14% line coverage enforced via quality gates in backend/config/release.json — unusually rigorous for a solo prototype.',

  capabilities: [
    { title: 'AI Research Orchestration', description: 'FastAPI orchestrates multi-step research tasks across Gemini and Groq, assembling structured business intelligence reports.' },
    { title: 'Quality Gate Enforcement', description: 'Quality gates encoded in backend/config/release.json enforce coverage and lint thresholds in CI.' },
    { title: 'Static Sample Outputs', description: 'Committed HTML sample reports demonstrate output quality without requiring a live backend.' },
    { title: 'Forensic Self-Audit', description: 'Repository includes ATLAS_FORENSIC_AUDIT.md — a candid self-assessment of production readiness (4/10) and revenue readiness (2/10).' },
  ],

  stack: {
    'Backend': ['Python', 'FastAPI', 'SQLAlchemy', 'Pydantic v2'],
    'AI': ['Gemini', 'Groq'],
    'Frontend': ['Next.js 15', 'TypeScript', 'Tailwind CSS'],
    'Infrastructure': ['PostgreSQL', 'Docker', 'GitHub Actions'],
  },

  architectureNodes: [
    { id: 'frontend', label: 'Next.js 15', sublabel: '48 routes', type: 'client' },
    { id: 'api', label: 'FastAPI', sublabel: 'Research orchestration', type: 'api' },
    { id: 'postgres', label: 'PostgreSQL', type: 'db' },
    { id: 'gemini', label: 'Gemini', type: 'external' },
    { id: 'groq', label: 'Groq', type: 'external' },
  ],

  architectureEdges: [
    { from: 'frontend', to: 'api' },
    { from: 'api', to: 'postgres' },
    { from: 'api', to: 'gemini' },
    { from: 'api', to: 'groq' },
  ],

  decisions: [
    {
      decision: 'Self-commissioned forensic audit',
      rationale: 'Honest assessment of production readiness prevents misleading claims in the portfolio.',
      tradeoff: 'The audit surfaces uncomfortable findings (4/10 production readiness) that are publicly documented.',
    },
    {
      decision: 'Quality gates in release.json',
      rationale: 'Encoding thresholds in config rather than documentation makes them enforceable in CI and reviewable as code.',
      tradeoff: 'Multiple overlapping product generations coexist in the repo — quality gates exist but the product architecture is inconsistent.',
    },
  ],

  evidence: [
    { claim: 'Line coverage', value: '91.14%', provenance: 'recorded-in-repo', file: 'docs/release/COVERAGE_AUDIT.md' },
    { claim: 'Pytest files', value: '89', provenance: 'verified-in-audit' },
    { claim: 'Next.js routes', value: '48', provenance: 'verified-in-audit' },
    { claim: 'Quality gates', value: 'Encoded in backend/config/release.json', provenance: 'verified-in-audit' },
  ],

  limitations: [
    'Production readiness self-scored 4/10 at time of audit (ATLAS_FORENSIC_AUDIT.md).',
    'Revenue readiness self-scored 2/10.',
    'Multiple overlapping product generations coexist in the repository.',
    'Backend API is currently suspended (immediate 503, not a cold start).',
    'The self-audit is candid about these issues and is committed to the repository.',
  ],

  demoType: 'architecture',
  demoSlug: 'atlasinsights',
  demoProvenance: 'Backend suspended. Architecture diagram and static sample reports are the available demonstrations.',

  links: {
    live: 'https://atlasinsights.vercel.app',
    liveNote: 'Marketing landing page live; backend API suspended.',
  },

  technologies: ['Python', 'FastAPI', 'Next.js 15', 'PostgreSQL', 'Gemini', 'Groq'],
  related: [],
};
