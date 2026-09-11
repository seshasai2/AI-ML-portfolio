import Link from 'next/link';
import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { StatusBadge } from '@/components/ui/Badge';
import { getProject } from '@/data/projects';
import {
  tinylmEqualToken500k,
  tinylmSeedComparisons,
  TINYL_M_EQUAL_TOKEN_BUDGET,
  TINYL_M_PART_C_BUDGET,
  tinylmEqualTokenSeeds,
  tinylmPartC999936Seed42,
} from '@/data/demos/tinylm-results';

export const metadata: Metadata = {
  title: 'Research',
  description:
    'ResearchBench and TinyLM Lab — scoped claims, committed experiments, no invented metrics.',
};

const researchBench = getProject('researchbench')!;
const tinyLmLab = getProject('tinylm-lab')!;

function SheetField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-[var(--border)] py-5 first:border-t-0 first:pt-0">
      <dt className="meta mb-2 text-[var(--accent)]">{label}</dt>
      <dd className="text-sm leading-relaxed text-[var(--text-secondary)]">{children}</dd>
    </div>
  );
}

export default function ResearchPage() {
  return (
    <div className="py-14 md:py-20">
      <Container>
        <header className="mb-16 max-w-2xl border-b border-[var(--border)] pb-12 md:mb-24">
          <p className="meta mb-4">Lab notes</p>
          <h1 className="display mb-4 text-4xl sm:text-5xl">Research</h1>
          <p className="leading-relaxed text-[var(--text-secondary)]">
            Two research sheets. Architecture where results do not exist yet;
            committed aggregates where they do. No invented metrics.
          </p>
        </header>

        <div className="space-y-16 md:space-y-24">
          {/* ResearchBench sheet */}
          <article className="instrument">
            <div className="instrument-header">
              <span>Research sheet 01</span>
              <StatusBadge status={researchBench.status} />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="border-b border-[var(--border)] p-6 sm:p-8 lg:col-span-4 lg:border-b-0 lg:border-r lab-grid-bg">
                <p className="meta mb-3">{researchBench.trajectoryTheme}</p>
                <h2 className="display mb-4 text-3xl sm:text-4xl">
                  <Link
                    href={`/work/${researchBench.slug}`}
                    className="hover:text-[var(--accent)]"
                  >
                    {researchBench.title}
                  </Link>
                </h2>
                <p className="mb-6 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {researchBench.tagline}
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  <Link
                    href={`/work/${researchBench.slug}`}
                    className="text-[var(--accent)] hover:opacity-80"
                  >
                    Case study →
                  </Link>
                  <Link
                    href={`/demos/${researchBench.demoSlug}`}
                    className="text-[var(--text-secondary)] hover:text-[var(--accent)]"
                  >
                    Instrument →
                  </Link>
                </div>
              </div>
              <dl className="p-6 sm:p-8 lg:col-span-8">
                <SheetField label="Research question">
                  {researchBench.problem}
                </SheetField>
                <SheetField label="Methodology">
                  {researchBench.solution}
                </SheetField>
                <SheetField label="Evaluation framework">
                  Intended stages: research question → hypothesis → experiment
                  design → implementation → experiment → evaluation → analysis →
                  reproduction → scientific report, with evidence slots at each
                  stage.
                </SheetField>
                <SheetField label="Integrity">
                  No public repository or published results yet. Placeholder repos
                  and invented metrics are deliberately withheld so the integrity
                  goal is not undermined.
                </SheetField>
                <SheetField label="Reproducibility">
                  Architecture prepared for an experiment ledger and reproducibility
                  evaluation. No ledger published — nothing to reproduce yet.
                </SheetField>
                <SheetField label="Current status">
                  <span className="text-[var(--warn)]">
                    Research in progress. Interface-only demo. No experimental
                    results claimed.
                  </span>
                </SheetField>
              </dl>
            </div>
          </article>

          {/* TinyLM Lab sheet */}
          <article className="instrument">
            <div className="instrument-header">
              <span>Research sheet 02</span>
              <StatusBadge status={tinyLmLab.status} />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="border-b border-[var(--border)] p-6 sm:p-8 lg:col-span-4 lg:border-b-0 lg:border-r lab-grid-bg">
                <p className="meta mb-3">{tinyLmLab.trajectoryTheme}</p>
                <h2 className="display mb-4 text-3xl sm:text-4xl">
                  <Link
                    href={`/work/${tinyLmLab.slug}`}
                    className="hover:text-[var(--accent)]"
                  >
                    {tinyLmLab.title}
                  </Link>
                </h2>
                <p className="mb-6 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {tinyLmLab.tagline}
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  <Link
                    href={`/work/${tinyLmLab.slug}`}
                    className="text-[var(--accent)] hover:opacity-80"
                  >
                    Case study →
                  </Link>
                  <Link
                    href={`/demos/${tinyLmLab.demoSlug}`}
                    className="text-[var(--text-secondary)] hover:text-[var(--accent)]"
                  >
                    Instrument →
                  </Link>
                  {tinyLmLab.repoUrl && (
                    <a
                      href={tinyLmLab.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--text-secondary)] hover:text-[var(--accent)]"
                    >
                      GitHub ↗
                    </a>
                  )}
                </div>
              </div>
              <dl className="p-6 sm:p-8 lg:col-span-8">
                <SheetField label="Model">
                  Tied-embedding Transformer decoder — vocab 8000, context 64.
                  S {tinylmEqualToken500k.S.params.toLocaleString()} · M{' '}
                  {tinylmEqualToken500k.M.params.toLocaleString()} · XL{' '}
                  {tinylmEqualToken500k.XL.params.toLocaleString()} params
                  (from aggregate_500k.json).
                </SheetField>
                <SheetField label="Data">
                  Corpus tinylm_english_sample_v2 (Gutenberg). WordLevel 8k
                  tokenizer (train-only). Sealed TRAIN / VALIDATION / HOLDOUT
                  split; reported metrics use validation only.
                </SheetField>
                <SheetField label="Compute">
                  CPU-scale development machine. FLOPs estimated only —
                  equal-compute comparisons not run.
                </SheetField>
                <SheetField label="Training">
                  Equal-token primary suite: {TINYL_M_EQUAL_TOKEN_BUDGET.toLocaleString()}{' '}
                  tokens across seeds {'{' + tinylmEqualTokenSeeds.join(', ') + '}'}.
                  Part C single-seed budget: {TINYL_M_PART_C_BUDGET.toLocaleString()}{' '}
                  (seed {tinylmPartC999936Seed42.seed}).
                </SheetField>
                <SheetField label="Scaling">
                  Capacity under fixed token budget. No scaling-law fits.
                  Descriptive seed comparisons only —{' '}
                  {tinylmSeedComparisons.note.toLowerCase()}.
                </SheetField>
                <SheetField label="Evaluation">
                  <div className="overflow-x-auto">
                    <table className="mt-1 w-full text-sm">
                      <thead>
                        <tr className="border-b border-[var(--border)]">
                          <th className="meta py-2 pr-4 text-left font-normal">
                            Model
                          </th>
                          <th className="meta py-2 pr-4 text-left font-normal">
                            Mean val loss
                          </th>
                          <th className="meta py-2 text-left font-normal">
                            Mean val PPL
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {(['S', 'M', 'XL'] as const).map((size) => {
                          const row = tinylmEqualToken500k[size];
                          return (
                            <tr
                              key={size}
                              className="border-b border-[var(--border)] last:border-0"
                            >
                              <td className="py-2 pr-4 font-mono text-[var(--text-primary)]">
                                {size}
                              </td>
                              <td className="py-2 pr-4 font-mono text-[var(--text-secondary)]">
                                {row.meanValLoss}
                              </td>
                              <td className="py-2 font-mono text-[var(--text-secondary)]">
                                {row.meanValPpl}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                    <p className="mt-3 font-mono text-xs text-[var(--text-tertiary)]">
                      XL vs S: {tinylmSeedComparisons.xlBetterThanS} · M vs S:{' '}
                      {tinylmSeedComparisons.mWorseThanS}. Source:{' '}
                      experiments/reports/phase11/aggregate_500k.json
                    </p>
                  </div>
                </SheetField>
                <SheetField label="Current status">
                  Public repository with committed aggregates. Research continues —
                  holdout sealed; equal-compute / scaling-law fits not claimed.
                </SheetField>
              </dl>
            </div>
          </article>
        </div>

        <section className="mt-20 max-w-2xl border-t border-[var(--border)] pt-10">
          <p className="meta mb-4">Articles &amp; technical reports</p>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            None published. Repository documentation and self-assessment audits
            (e.g. AtlasInsights{' '}
            <code className="font-mono text-xs text-[var(--text-tertiary)]">
              ATLAS_FORENSIC_AUDIT.md
            </code>
            ) serve as in-repo technical writing.
          </p>
        </section>
      </Container>
    </div>
  );
}
