import type { Metadata } from 'next';
import { DemoPageChrome } from '@/components/demos/DemoPageChrome';
import { PolicyGateDemo } from '@/components/demos/PolicyGateDemo';
import { getProject } from '@/data/projects';

const project = getProject('agentaudit')!;

export const metadata: Metadata = {
  title: 'Policy Gate Demo — AgentAudit',
  description:
    'Three-gate agent governance evaluator: injection detection, secret scanning, and policy engine.',
};

export default function AgentAuditDemoPage() {
  return (
    <DemoPageChrome
      projectTitle={project.title}
      demoTitle="Policy Gate Evaluator"
      demoType={project.demoType}
      provenance={project.demoProvenance}
      workSlug={project.slug}
      maxWidth="max-w-3xl"
    >
      <PolicyGateDemo />
    </DemoPageChrome>
  );
}
