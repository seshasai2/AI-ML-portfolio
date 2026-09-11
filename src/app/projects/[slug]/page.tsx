import { notFound, redirect } from 'next/navigation';
import { getProject } from '@/data/projects';

const LEGACY_SLUG_MAP: Record<string, string> = {
  'rag-inspector': 'raginspector',
  'agent-audit': 'agentaudit',
  'inference-forge': 'inferenceforge',
  'atlas-insights': 'atlasinsights',
  'capability-os': 'capability-os',
};

export default async function LegacyProjectRedirect({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const mapped = LEGACY_SLUG_MAP[slug] ?? slug;
  if (!getProject(mapped)) notFound();
  redirect(`/work/${mapped}`);
}
