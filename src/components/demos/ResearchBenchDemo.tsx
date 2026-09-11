'use client';

import { ProvenanceBanner } from '@/components/ui/ProvenanceBanner';

const PIPELINE_STAGES = [
  'Research Question',
  'Hypothesis',
  'Experiment Design',
  'Implementation',
  'Experiment',
  'Evaluation',
  'Analysis',
  'Reproduction',
  'Scientific Report',
] as const;

const DASHBOARD_PANELS = [
  { id: 'task', label: 'Task' },
  { id: 'agent', label: 'Agent' },
  { id: 'experiment', label: 'Experiment' },
  { id: 'run', label: 'Run' },
  { id: 'metric', label: 'Metric' },
  { id: 'integrity', label: 'Integrity Checks' },
  { id: 'reproduction', label: 'Reproduction' },
  { id: 'evidence', label: 'Evidence Chain' },
] as const;

function EmptyState({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded border border-dashed border-[var(--border-strong)] bg-[var(--surface-raised)] p-6 text-center">
      <p className="text-sm font-medium text-[var(--text-tertiary)]">{label}</p>
      <p className="mt-1 text-xs text-[var(--text-tertiary)]">No data yet</p>
    </div>
  );
}

export function ResearchBenchDemo() {
  return (
    <div className="space-y-6 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
      <ProvenanceBanner>
        Research in Progress — pipeline architecture shell only. No repository, metrics, or results committed yet.
      </ProvenanceBanner>

      <div>
        <h3 className="mb-1 text-base font-semibold text-[var(--text-primary)]">ResearchBench</h3>
        <p className="text-xs text-[var(--text-secondary)]">
          End-to-end scientific research pipeline UI. All stages and dashboards show empty states until experiments are committed.
        </p>
      </div>

      {/* Pipeline stages */}
      <nav aria-label="Research pipeline stages">
        <ol className="flex flex-wrap gap-2">
          {PIPELINE_STAGES.map((stage, i) => (
            <li key={stage}>
              <span
                className="inline-block rounded border border-[var(--border)] px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-tertiary)] sm:text-xs"
                aria-label={`Stage ${i + 1}: ${stage}`}
              >
                {i + 1}. {stage}
              </span>
            </li>
          ))}
        </ol>
      </nav>

      {/* Pipeline flow visual */}
      <div className="overflow-x-auto">
        <div className="flex min-w-max items-center gap-1 py-2">
          {PIPELINE_STAGES.map((stage, i) => (
            <div key={stage} className="flex items-center gap-1">
              <div className="flex h-16 w-24 flex-col items-center justify-center rounded border border-dashed border-[var(--border-strong)] bg-[var(--surface-raised)] px-1">
                <span className="text-[9px] font-semibold uppercase text-[var(--text-tertiary)]">{stage}</span>
                <span className="mt-1 text-[8px] text-[var(--warn)]">Research in Progress</span>
              </div>
              {i < PIPELINE_STAGES.length - 1 && (
                <span className="text-[var(--text-tertiary)]" aria-hidden="true">
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Dashboard panels */}
      <section aria-labelledby="research-dashboard-title">
        <h4 id="research-dashboard-title" className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
          Dashboard
        </h4>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {DASHBOARD_PANELS.map((panel) => (
            <div key={panel.id}>
              <p className="mb-1 text-xs font-medium text-[var(--text-secondary)]">{panel.label}</p>
              <EmptyState label="Research in Progress" />
            </div>
          ))}
        </div>
      </section>

      <p className="text-xs text-[var(--text-tertiary)]">
        No GitHub repository found under seshasai2 for ResearchBench. This component documents intended architecture only.
      </p>
    </div>
  );
}
