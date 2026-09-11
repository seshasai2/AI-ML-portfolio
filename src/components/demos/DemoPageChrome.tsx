import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { DemoBadge } from '@/components/ui/DemoBadge';
import type { DemoType } from '@/data/types';

interface DemoPageChromeProps {
  projectTitle: string;
  demoTitle: string;
  demoType: DemoType;
  provenance?: string;
  workSlug: string;
  children: React.ReactNode;
  maxWidth?: string;
}

const pipeline = ['Input', 'Process', 'Result', 'Evidence'] as const;

export function DemoPageChrome({
  projectTitle,
  demoTitle,
  demoType,
  provenance,
  workSlug,
  children,
  maxWidth = 'max-w-4xl',
}: DemoPageChromeProps) {
  return (
    <div className="py-12 md:py-16">
      <Container className={maxWidth}>
        <nav className="meta mb-8">
          <Link href="/demos" className="hover:text-[var(--accent)]">
            Demos
          </Link>
          <span className="mx-2 text-[var(--border-strong)]">/</span>
          <Link href={`/work/${workSlug}`} className="hover:text-[var(--accent)]">
            {projectTitle}
          </Link>
        </nav>

        <div className="instrument">
          <div className="instrument-header">
            <div className="flex flex-wrap items-center gap-3">
              <span>Instrument</span>
              <DemoBadge type={demoType} />
            </div>
            <span>{projectTitle}</span>
          </div>

          <div className="border-b border-[var(--border)] px-4 py-5 sm:px-6">
            <h1 className="display mb-3 text-2xl sm:text-3xl">{demoTitle}</h1>
            {provenance && (
              <p className="max-w-2xl border-l border-[var(--accent)]/40 pl-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                <span className="meta mb-1.5 block text-[var(--accent)]">
                  Provenance
                </span>
                {provenance}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 sm:px-6">
            {pipeline.map((step, i) => (
              <span key={step} className="flex items-center gap-2">
                <span className="meta text-[var(--text-tertiary)]">{step}</span>
                {i < pipeline.length - 1 && (
                  <span className="font-mono text-[10px] text-[var(--border-strong)]" aria-hidden>
                    →
                  </span>
                )}
              </span>
            ))}
          </div>

          <div className="lab-grid-bg p-4 sm:p-6">{children}</div>
        </div>

        <p className="mt-8 text-sm text-[var(--text-tertiary)]">
          Case study:{' '}
          <Link href={`/work/${workSlug}`} className="text-[var(--accent)] hover:opacity-80">
            {projectTitle} →
          </Link>
        </p>
      </Container>
    </div>
  );
}
