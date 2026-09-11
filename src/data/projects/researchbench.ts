import { Project } from '../types';

export const researchBench: Project = {
  slug: 'researchbench',
  title: 'ResearchBench',
  repoName: null,
  repoUrl: null,
  tagline:
    'Experimental platform concept for evaluating whether AI agents can conduct reproducible machine-learning research.',
  category: 'research',
  tier: 1,
  featured: true,
  status: 'research',
  visibility: 'none',
  trajectoryTheme: 'autonomous scientific experimentation',
  accent: '#FB923C',

  description:
    'ResearchBench is an in-progress platform concept for evaluating whether AI agents can conduct reproducible machine-learning research with integrity — not a finished product with published results.',
  problem:
    'ML research is hard to evaluate for integrity, reproducibility, and scientific quality when agents run experiments autonomously.',
  solution:
    'Intended pipeline from research question through hypothesis, experiment design, implementation, execution, evaluation, analysis, reproduction, and scientific report — with evidence slots for each stage.',
  keyCapability:
    'Architecture prepared for future experiment ledger and reproducibility evaluation — no results claimed yet.',

  capabilities: [
    {
      title: 'Research Question → Hypothesis',
      description: 'Structured intake for agent-proposed research questions and falsifiable hypotheses.',
    },
    {
      title: 'Experiment Design & Implementation',
      description: 'Planned stages for protocol specification and code generation under reproducibility constraints.',
    },
    {
      title: 'Experiment & Evaluation',
      description: 'Slots for run records, metrics, and integrity checks when experiments are executed.',
    },
    {
      title: 'Analysis → Reproduction → Report',
      description: 'Intended path from statistical analysis through independent reproduction to a scientific report artefact.',
    },
  ],

  stack: {
    'Status': ['Research in Progress', 'No public repository'],
    'Planned': ['Experiment ledger', 'Reproducibility evaluation', 'Agent orchestration'],
  },

  architectureNodes: [
    { id: 'question', label: 'Research Question', type: 'client' },
    { id: 'hypothesis', label: 'Hypothesis', type: 'worker' },
    { id: 'design', label: 'Experiment Design', type: 'worker' },
    { id: 'impl', label: 'Implementation', type: 'worker' },
    { id: 'experiment', label: 'Experiment', type: 'worker' },
    { id: 'evaluation', label: 'Evaluation', type: 'eval' },
    { id: 'analysis', label: 'Analysis', type: 'worker' },
    { id: 'reproduction', label: 'Reproduction', type: 'worker' },
    { id: 'report', label: 'Scientific Report', type: 'db' },
  ],

  architectureEdges: [
    { from: 'question', to: 'hypothesis' },
    { from: 'hypothesis', to: 'design' },
    { from: 'design', to: 'impl' },
    { from: 'impl', to: 'experiment' },
    { from: 'experiment', to: 'evaluation' },
    { from: 'evaluation', to: 'analysis' },
    { from: 'analysis', to: 'reproduction' },
    { from: 'reproduction', to: 'report' },
  ],

  decisions: [
    {
      decision: 'No public repository or results yet',
      rationale:
        'Publishing a placeholder repo or invented metrics would undermine the integrity goal of the platform itself.',
      tradeoff: 'Portfolio page shows architecture only until a real experiment ledger exists.',
    },
    {
      decision: 'Interface-first demo labelled coming-soon',
      rationale:
        'Visitors can understand the intended evaluation pipeline without mistaking it for completed research.',
      tradeoff: 'No interactive proof of agent research quality until experiments are run and recorded.',
    },
  ],

  limitations: [
    'No public repository yet',
    'No completed experiment ledger published',
    'Page architecture prepared for future evidence',
  ],

  demoType: 'architecture',
  demoSlug: 'researchbench',
  demoProvenance:
    'Architecture only / In Progress. Interface sketch — no experimental results claimed.',

  links: {},

  technologies: ['Research in Progress'],
  related: ['tinylm-lab'],
};
