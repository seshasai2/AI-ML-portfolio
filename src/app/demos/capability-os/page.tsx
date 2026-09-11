import type { Metadata } from 'next';
import { DemoPageChrome } from '@/components/demos/DemoPageChrome';
import { CapabilityOsDemo } from '@/components/demos/CapabilityOsDemo';
import { getProject } from '@/data/projects';

const project = getProject('capability-os')!;

export const metadata: Metadata = {
  title: 'Capability Radar Demo — Capability OS',
  description: 'Interactive demonstration of the 22-dimension capability radar and adaptive mission engine.',
};

export default function CapabilityOsDemoPage() {
  return (
    <DemoPageChrome
      projectTitle={project.title}
      demoTitle="Capability Radar"
      demoType={project.demoType}
      provenance={project.demoProvenance}
      workSlug={project.slug}
    >
      <CapabilityOsDemo />
    </DemoPageChrome>
  );
}
