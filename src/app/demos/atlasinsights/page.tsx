import type { Metadata } from 'next';
import { DemoPageChrome } from '@/components/demos/DemoPageChrome';
import { AtlasInsightsDemo } from '@/components/demos/AtlasInsightsDemo';
import { getProject } from '@/data/projects';

const project = getProject('atlasinsights')!;

export const metadata: Metadata = {
  title: 'Architecture Demo — AtlasInsights',
  description: 'Architecture and product-scope demonstration for the AtlasInsights platform.',
};

export default function AtlasInsightsDemoPage() {
  return (
    <DemoPageChrome
      projectTitle={project.title}
      demoTitle="Architecture & Scope"
      demoType={project.demoType}
      provenance={project.demoProvenance}
      workSlug={project.slug}
    >
      <AtlasInsightsDemo />
    </DemoPageChrome>
  );
}
