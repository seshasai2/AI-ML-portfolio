export { ragInspector } from './rag-inspector';
export { agentAudit } from './agent-audit';
export { inferenceForge } from './inference-forge';
export { capabilityOs } from './capability-os';
export { atlasInsights } from './atlas-insights';

import { ragInspector } from './rag-inspector';
import { agentAudit } from './agent-audit';
import { inferenceForge } from './inference-forge';
import { capabilityOs } from './capability-os';
import { atlasInsights } from './atlas-insights';
import { Project } from '../types';

export const allProjects: Project[] = [
  ragInspector,
  agentAudit,
  inferenceForge,
  capabilityOs,
  atlasInsights,
];

export function getProject(slug: string): Project | undefined {
  return allProjects.find((p) => p.slug === slug);
}
