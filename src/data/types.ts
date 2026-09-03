export type DemoType = 'live' | 'interactive' | 'architecture' | 'screenshots' | 'source';
export type Provenance = 'recorded-in-repo' | 'self-reported-readme' | 'verified-in-audit';
export type ProjectTier = 1 | 2 | 3;
export type ProjectCategory = 'observability' | 'governance' | 'economics' | 'product' | 'applied-ai' | 'research';
export type ProjectStatus = 'live' | 'complete' | 'prototype' | 'archived';
export type ProjectVisibility = 'public' | 'private';

export interface Evidence {
  claim: string;
  value: string;
  provenance: Provenance;
  file?: string;
}

export interface Decision {
  decision: string;
  rationale: string;
  tradeoff: string;
}

export interface StackItem {
  name: string;
  role: string;
}

export interface Screenshot {
  src: string;
  alt: string;
  caption: string;
  real: true;
}

export interface DiagramNode {
  id: string;
  label: string;
  sublabel?: string;
  type: 'client' | 'api' | 'worker' | 'db' | 'cache' | 'infra' | 'sdk' | 'external';
}

export interface DiagramEdge {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
}

export interface Capability {
  title: string;
  description: string;
}

export interface Project {
  slug: string;
  title: string;
  repoName: string;
  repoUrl: string;
  tagline: string;
  category: ProjectCategory;
  tier: ProjectTier;
  featured: boolean;
  status: ProjectStatus;
  visibility: ProjectVisibility;

  description: string;
  problem: string;
  solution: string;
  keyCapability: string;

  capabilities: Capability[];
  stack: Record<string, string[]>;

  architectureNodes: DiagramNode[];
  architectureEdges: DiagramEdge[];

  decisions: Decision[];
  challenges?: string[];
  evidence?: Evidence[];
  limitations?: string[];

  demoType: DemoType;
  demoComponent?: string;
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
}
