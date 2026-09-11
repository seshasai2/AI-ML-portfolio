import type { Metadata } from 'next';
import { DemoPageChrome } from '@/components/demos/DemoPageChrome';
import { ResearchBenchDemo } from '@/components/demos/ResearchBenchDemo';
import { getProject } from '@/data/projects';

const project = getProject('researchbench')!;

export const metadata: Metadata = {
  title: 'Pipeline Demo — ResearchBench',
  description: 'Research-in-progress pipeline architecture for autonomous ML research evaluation.',
};

export default function ResearchBenchDemoPage() {
  return (
    <DemoPageChrome
      projectTitle={project.title}
      demoTitle="Evaluation Pipeline"
      demoType={project.demoType}
      provenance={project.demoProvenance}
      workSlug={project.slug}
    >
      <ResearchBenchDemo />
    </DemoPageChrome>
  );
}
