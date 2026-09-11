'use client';

import type { ComponentType } from 'react';
import { GroundingDemo } from '@/components/demos/GroundingDemo';
import { PolicyGateDemo } from '@/components/demos/PolicyGateDemo';
import { ParetoDemo } from '@/components/demos/ParetoDemo';
import { CapabilityOsDemo } from '@/components/demos/CapabilityOsDemo';
import { AtlasInsightsDemo } from '@/components/demos/AtlasInsightsDemo';
import { ResearchBenchDemo } from '@/components/demos/ResearchBenchDemo';
import { TinyLMDemo } from '@/components/demos/TinyLMDemo';

const DEMO_MAP: Record<string, ComponentType> = {
  raginspector: GroundingDemo,
  agentaudit: PolicyGateDemo,
  inferenceforge: ParetoDemo,
  'capability-os': CapabilityOsDemo,
  atlasinsights: AtlasInsightsDemo,
  researchbench: ResearchBenchDemo,
  'tinylm-lab': TinyLMDemo,
};

export function ProjectDemoEmbed({ demoSlug }: { demoSlug: string }) {
  const Demo = DEMO_MAP[demoSlug];
  if (!Demo) return null;
  return <Demo />;
}
