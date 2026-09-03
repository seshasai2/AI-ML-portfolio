import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { principles } from '@/data/philosophy';

export const metadata: Metadata = {
  title: 'Engineering',
  description: 'Engineering philosophy — five principles with concrete file-level evidence from the repositories.',
};

export default function EngineeringPage() {
  return (
    <div className="py-12">
      <Container className="max-w-3xl">
        <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-3">Engineering Philosophy</h1>
        <p className="text-[var(--text-secondary)] mb-12">Five principles derived from the actual code and architecture decisions in these repositories. Each is backed by specific files, not by assertion.</p>

        <div className="space-y-16">
          {principles.map((p, i) => (
            <section key={i} aria-labelledby={`principle-${i}`}>
              <p className="text-xs font-mono text-[var(--accent)] mb-2">Principle {String(i + 1).padStart(2, '0')}</p>
              <h2 id={`principle-${i}`} className="text-xl font-bold text-[var(--text-primary)] mb-4">{p.title}</h2>
              <p className="text-[var(--text-secondary)] leading-relaxed mb-4">{p.explanation}</p>
              <div className="rounded border border-[var(--border)] bg-[var(--surface)] p-4">
                <p className="text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-wide mb-1">Evidence</p>
                <p className="text-xs font-mono text-[var(--text-secondary)]">{p.evidence}</p>
              </div>
            </section>
          ))}
        </div>
      </Container>
    </div>
  );
}
