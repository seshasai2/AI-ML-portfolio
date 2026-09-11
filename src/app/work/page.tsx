import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { WorkIndex } from '@/components/work/WorkIndex';
import { allProjects } from '@/data/projects';
import { otherProjects } from '@/data/other-projects';

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Flagship AI/ML systems and applied projects — RAG evaluation, agent governance, inference economics, and research labs.',
};

export default function WorkPage() {
  const featured = allProjects.filter((p) => p.featured);

  return (
    <div className="py-12 md:py-16">
      <Container>
        <header className="max-w-2xl mb-14 md:mb-16 pb-10 border-b border-[var(--border)]">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--text-tertiary)] mb-3">
            Index
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] mb-3">
            Work
          </h1>
          <p className="text-[var(--text-secondary)] leading-relaxed">
            Seven flagship systems and applied ML projects. Case studies link to evidence, demos, and
            reproduction steps where available.
          </p>
        </header>
        <WorkIndex projects={featured} otherProjects={otherProjects} />
      </Container>
    </div>
  );
}
