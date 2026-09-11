import type { Metadata } from 'next';
import { DemoPageChrome } from '@/components/demos/DemoPageChrome';
import { GroundingDemo } from '@/components/demos/GroundingDemo';
import { getProject } from '@/data/projects';

const project = getProject('raginspector')!;

export const metadata: Metadata = {
  title: 'Grounding Attribution Demo — RAGInspector',
  description:
    'Sentence-level grounding attribution showing which retrieved chunks support each answer sentence and which are hallucinated.',
};

export default function RagInspectorDemoPage() {
  return (
    <DemoPageChrome
      projectTitle={project.title}
      demoTitle="Grounding Attribution"
      demoType={project.demoType}
      provenance={project.demoProvenance}
      workSlug={project.slug}
    >
      <GroundingDemo />
    </DemoPageChrome>
  );
}
