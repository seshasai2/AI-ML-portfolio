export type DemoType =
  | 'live'
  | 'interactive'
  | 'precomputed'
  | 'deterministic'
  | 'architecture'
  | 'simulation'
  | 'coming-soon'
  | 'screenshots'
  | 'source';

export type Provenance =
  | 'recorded-in-repo'
  | 'self-reported-readme'
  | 'verified-in-audit'
  | 'resume'
  | 'demonstration';

export type ProjectTier = 1 | 2 | 3;
export type ProjectCategory =
  | 'observability'
  | 'governance'
  | 'economics'
  | 'systems'
  | 'product'
  | 'applied-ai'
  | 'research';
export type ProjectStatus =
  | 'live'
  | 'complete'
  | 'research'
  | 'in-progress'
  | 'prototype'
  | 'archived';
export type ProjectVisibility = 'public' | 'private' | 'none';

export interface Evidence {
  claim: string;
  value: string;
  provenance: Provenance;
  file?: string;
  label?: 'Verified' | 'Benchmark' | 'Experiment' | 'Repository Evidence' | 'Research in Progress' | 'Demonstration' | 'Resume';
}

export interface Decision {
  decision: string;
  rationale: string;
  tradeoff: string;
}

export interface Capability {
  title: string;
  description: string;
}

export interface DiagramNode {
  id: string;
  label: string;
  sublabel?: string;
  type: 'client' | 'api' | 'worker' | 'db' | 'cache' | 'infra' | 'sdk' | 'external' | 'model' | 'eval';
}

export interface DiagramEdge {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
}

export interface Screenshot {
  src: string;
  alt: string;
  caption: string;
  real: true;
}

export interface TrajectoryStep {
  id: string;
  label: string;
  theme: string;
}

export interface Project {
  slug: string;
  title: string;
  repoName: string | null;
  repoUrl: string | null;
  tagline: string;
  category: ProjectCategory;
  tier: ProjectTier;
  featured: boolean;
  status: ProjectStatus;
  visibility: ProjectVisibility;

  /** Short narrative role in the 7-project trajectory */
  trajectoryTheme: string;

  description: string;
  problem: string;
  motivation?: string;
  solution: string;
  approach?: string;
  keyCapability: string;

  capabilities: Capability[];
  stack: Record<string, string[]>;

  architectureNodes: DiagramNode[];
  architectureEdges: DiagramEdge[];

  decisions: Decision[];
  challenges?: string[];
  evidence?: Evidence[];
  limitations?: string[];
  reproduction?: string[];

  demoType: DemoType;
  /** Route segment under /demos/ */
  demoSlug: string;
  demoProvenance?: string;

  screenshots?: Screenshot[];

  links: {
    github?: string;
    live?: string;
    liveNote?: string;
    docs?: string;
  };

  technologies: string[];
  related: string[];

  /** Visual accent for featured cards */
  accent?: string;
}

export interface OtherProject {
  name: string;
  task: string;
  approach: string;
  note: string;
  github?: string;
  live?: string;
  onResume?: boolean;
}
