export { ragInspector } from './rag-inspector';
export { agentAudit } from './agent-audit';
export { inferenceForge } from './inference-forge';
export { capabilityOs } from './capability-os';
export { atlasInsights } from './atlas-insights';
export { researchBench } from './researchbench';
export { tinyLmLab } from './tinylm-lab';

import { ragInspector } from './rag-inspector';
import { agentAudit } from './agent-audit';
import { inferenceForge } from './inference-forge';
import { capabilityOs } from './capability-os';
import { atlasInsights } from './atlas-insights';
import { researchBench } from './researchbench';
import { tinyLmLab } from './tinylm-lab';
import { Project } from '../types';

export const allProjects: Project[] = [
  ragInspector,
  agentAudit,
  inferenceForge,
  capabilityOs,
  atlasInsights,
  researchBench,
  tinyLmLab,
];

export function getProject(slug: string): Project | undefined {
  return allProjects.find((p) => p.slug === slug);
}
