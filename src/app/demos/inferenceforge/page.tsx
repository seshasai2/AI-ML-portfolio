import type { Metadata } from 'next';
import { DemoPageChrome } from '@/components/demos/DemoPageChrome';
import { ParetoDemo } from '@/components/demos/ParetoDemo';
import { getProject } from '@/data/projects';

const project = getProject('inferenceforge')!;

export const metadata: Metadata = {
  title: 'Pareto Frontier Demo — InferenceForge',
  description: 'Cost vs quality scatter across quantisation levels using committed benchmark data.',
};

export default function InferenceForgeDemoPage() {
  return (
    <DemoPageChrome
      projectTitle={project.title}
      demoTitle="Pareto Frontier"
      demoType={project.demoType}
      provenance={project.demoProvenance}
      workSlug={project.slug}
    >
      <ParetoDemo />
    </DemoPageChrome>
  );
}
