export type PrincipleCategory =
  | 'Evidence over claims'
  | 'Build → measure → learn'
  | 'Reproducibility'
  | 'Systems over demos'
  | 'Constraints are useful'
  | 'Failure is evidence';

export interface Principle {
  title: string;
  explanation: string;
  evidence: string;
  category: PrincipleCategory;
}

export const principleCategories: PrincipleCategory[] = [
  'Evidence over claims',
  'Build → measure → learn',
  'Reproducibility',
  'Systems over demos',
  'Constraints are useful',
  'Failure is evidence',
];

export const principles: Principle[] = [
  {
    title: 'Governance paths must not depend on model availability',
    explanation:
      'Any path that makes a security or access decision must have a deterministic fallback. In AgentAudit, the LLM risk scorer (Ollama phi3:mini) has a 400ms timeout after which rule-based scoring activates. The three-gate pipeline evaluates in sub-millisecond time when the model is unavailable.',
    evidence:
      'AgentAudit: loadtests/reports/cpu_bench.json (avg 0.143ms, p95 0.311ms). Hot-path measured without model involvement.',
    category: 'Systems over demos',
  },
  {
    title: 'Cheap gate first',
    explanation:
      'In multi-stage evaluation pipelines, order gates by cost. Permission checking runs before injection detection, which runs before risk scoring. 90%+ of requests resolve at the first or second gate without reaching the LLM scorer. This pattern appears in RAGInspector (BM25 before NLI) and AgentAudit (permission before risk).',
    evidence:
      'AgentAudit: backend/app/services/policy_engine.py (priority_rules evaluated first). RAGInspector: pipeline stage ordering in worker task definitions.',
    category: 'Constraints are useful',
  },
  {
    title: 'Every number must be traceable to a file',
    explanation:
      'All metrics reported in documentation, READMEs, and this portfolio have a provenance field pointing to the file that records them. Test counts come from CI reports, not estimates. Coverage percentages come from committed coverage files, not from running coverage locally.',
    evidence:
      'RAGInspector: 78 test files counted in repository. InferenceForge: 269 tests from docs/RELEASE_NOTES_v1.0.0.md. Capability OS: 51/51 from test_reports/iteration_3.json. AtlasInsights: 91.14% from docs/release/COVERAGE_AUDIT.md.',
    category: 'Evidence over claims',
  },
  {
    title: 'Simulation mode is a first-class state, not a dev hack',
    explanation:
      'In InferenceForge, simulation mode is production-safe by design. Boot-time guards reject placeholder secrets in production. Simulation results are clearly labelled. The mode is removable without code changes — it is a configuration state, not a conditional block scattered through the codebase.',
    evidence:
      'InferenceForge: control-plane startup validation rejects ENV placeholder values at boot. Simulation flag documented in docs/RELEASE_NOTES_v1.0.0.md.',
    category: 'Systems over demos',
  },
  {
    title: 'Honest self-assessment is an engineering output',
    explanation:
      'AtlasInsights includes ATLAS_FORENSIC_AUDIT.md — a self-commissioned audit scoring production readiness at 4/10 and revenue readiness at 2/10. The audit identifies overlapping product generations and suspends the backend rather than presenting it as production-ready. This document is committed to the repository, not kept private.',
    evidence:
      'AtlasInsights: ATLAS_FORENSIC_AUDIT.md (committed to repository). Limitations section in this portfolio repeats the self-assessed scores without softening them.',
    category: 'Failure is evidence',
  },
  {
    title: 'Measure before you extrapolate',
    explanation:
      'TinyLM Lab runs equal-token experiments with multiple seeds and committed JSON aggregates before drawing capacity conclusions. Scaling-law fits and equal-compute comparisons are explicitly marked as not run — descriptive seed comparisons only.',
    evidence:
      'TinyLM_lab: experiments/reports/phase11/aggregate_500k.json (4 seeds × S/M/XL). README states no scaling-law fits.',
    category: 'Build → measure → learn',
  },
];
