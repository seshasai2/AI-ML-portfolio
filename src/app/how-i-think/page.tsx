import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { principles, type Principle, type PrincipleCategory } from '@/data/philosophy';

export const metadata: Metadata = {
  title: 'How I Think',
  description:
    'Engineering principles derived from actual code and architecture decisions — each backed by specific files, not assertion.',
};

type BigPrinciple = {
  index: string;
  title: string;
  body: string;
  category: PrincipleCategory | null;
  /** Fallback evidence when category has no dedicated principle entry */
  evidenceFallback?: string;
};

const bigPrinciples: BigPrinciple[] = [
  {
    index: '01',
    title: 'Evidence over claims',
    body: 'A metric without a file is marketing. Numbers on this site point to committed artefacts — CI reports, coverage audits, experiment JSON — not estimates.',
    category: 'Evidence over claims',
  },
  {
    index: '02',
    title: 'Build → measure → learn',
    body: 'Ship the smallest measurable system, record the outcome, then decide what to change. Extrapolation without measurement is deferred speculation.',
    category: 'Build → measure → learn',
  },
  {
    index: '03',
    title: 'Reproducibility',
    body: 'An experiment that cannot be re-run is a story. Seeds, budgets, sealed splits, and machine-readable records are part of the product — not footnotes.',
    category: 'Reproducibility',
    evidenceFallback:
      'TinyLM_lab: experiments/reports/phase11/aggregate_500k.json (4 seeds × S/M/XL). README states no scaling-law fits. AgentAudit: loadtests/reports/cpu_bench.json for deterministic hot-path timing.',
  },
  {
    index: '04',
    title: 'Systems over features',
    body: 'A feature that only works when the model is up is not a system. Prefer deterministic fallbacks, ordered gates, and modes that are configuration — not scattered conditionals.',
    category: 'Systems over demos',
  },
  {
    index: '05',
    title: 'Failures are data',
    body: 'Honest limitation lists and self-audits are engineering outputs. Softening a 4/10 readiness score does not improve the system.',
    category: 'Failure is evidence',
  },
  {
    index: '06',
    title: 'Constraints are useful',
    body: 'Cheap gates first. Fixed token budgets. Timeouts that force fallback. Constraints force architecture that survives when resources disappear.',
    category: 'Constraints are useful',
  },
];

function evidenceFor(category: PrincipleCategory | null, fallback?: string): string {
  if (category) {
    const hits = principles.filter((p: Principle) => p.category === category);
    if (hits.length > 0) {
      return hits.map((p) => p.evidence).join(' · ');
    }
  }
  return fallback ?? '';
}

export default function HowIThinkPage() {
  return (
    <div className="py-14 md:py-24">
      <Container className="max-w-3xl">
        <header className="mb-20 border-b border-[var(--border)] pb-12 md:mb-28">
          <p className="meta mb-4">Principles</p>
          <h1 className="display mb-5 text-4xl sm:text-5xl">How I Think</h1>
          <p className="max-w-xl text-[var(--text-secondary)] leading-relaxed">
            Sparse rules derived from repositories on this site. Each cites files —
            not slogans.
          </p>
        </header>

        <div className="space-y-20 md:space-y-28">
          {bigPrinciples.map((bp) => {
            const evidence = evidenceFor(bp.category, bp.evidenceFallback);
            return (
              <article key={bp.index}>
                <div className="mb-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="section-index" aria-hidden>
                    {bp.index}
                  </span>
                  <h2 className="display text-2xl sm:text-3xl uppercase tracking-tight text-[var(--text-primary)]">
                    {bp.title}
                  </h2>
                </div>
                <p className="mb-6 max-w-xl text-[15px] leading-[1.75] text-[var(--text-secondary)]">
                  {bp.body}
                </p>
                {evidence && (
                  <p className="border-l border-[var(--border)] pl-4 font-mono text-xs leading-relaxed text-[var(--text-tertiary)]">
                    <span className="meta mb-1.5 block text-[var(--accent)]">
                      Evidence
                    </span>
                    {evidence}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </Container>
    </div>
  );
}
