import type { Metadata } from 'next';
import { DemoPageChrome } from '@/components/demos/DemoPageChrome';
import { TinyLMDemo } from '@/components/demos/TinyLMDemo';
import { getProject } from '@/data/projects';

const project = getProject('tinylm-lab')!;

export const metadata: Metadata = {
  title: 'Experiment Results — TinyLM Lab',
  description: 'Equal-token scaling experiment results from committed TinyLM_lab aggregates.',
};

export default function TinyLmLabDemoPage() {
  return (
    <DemoPageChrome
      projectTitle={project.title}
      demoTitle="Equal-Token Experiments"
      demoType={project.demoType}
      provenance={project.demoProvenance}
      workSlug={project.slug}
    >
      <TinyLMDemo />
    </DemoPageChrome>
  );
}
