import Link from 'next/link';
import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { Badge, demoLabels } from '@/components/ui/Badge';
import { allProjects } from '@/data/projects';
import type { DemoType } from '@/data/types';

export const metadata: Metadata = {
  title: 'Demos',
  description:
    'Interactive and precomputed demos for all seven flagship systems — with provenance labels for each demonstration type.',
};

const legend: { type: DemoType; caption: string }[] = [
  { type: 'live', caption: 'Live deployment' },
  { type: 'interactive', caption: 'Logic runs in your browser' },
  { type: 'deterministic', caption: 'Rule-based / no model required' },
  { type: 'precomputed', caption: 'Committed experiment data' },
  { type: 'simulation', caption: 'Simulated backend path' },
  { type: 'coming-soon', caption: 'Research in progress' },
];

export default function DemosPage() {
  return (
    <div className="py-12 md:py-16">
      <Container>
        <header className="max-w-2xl mb-12 pb-10 border-b border-[var(--border)]">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--text-tertiary)] mb-3">
            Provenance
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] mb-3">
            Demos
          </h1>
          <p className="text-[var(--text-secondary)] leading-relaxed">
            Seven demonstrations aligned with flagship projects. Labels indicate whether logic runs
            in-browser, uses committed fixtures, or reflects live deployment scope.
          </p>
        </header>

        <section className="mb-14 max-w-3xl">
          <h2 className="text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--text-tertiary)] mb-5">
            Legend
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
            {legend.map(({ type, caption }) => (
              <li key={type} className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
                <Badge type={type} />
                <span>
                  <span className="sr-only">{demoLabels[type]} — </span>
                  {caption}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <ul className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {allProjects.map((project) => (
            <li key={project.demoSlug}>
              <Link
                href={`/demos/${project.demoSlug}`}
                className="group grid grid-cols-1 md:grid-cols-[auto_1fr] gap-3 md:gap-8 py-7 hover:bg-[var(--surface)]/40 transition-colors -mx-2 px-2"
              >
                <div className="pt-0.5">
                  <Badge type={project.demoType} />
                </div>
                <div className="min-w-0">
                  <h2 className="text-base font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] mb-1">
                    {project.title}
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)] mb-2">{project.tagline}</p>
                  {project.demoProvenance && (
                    <p className="text-xs text-[var(--text-tertiary)] leading-relaxed max-w-2xl">
                      {project.demoProvenance}
                    </p>
                  )}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}
