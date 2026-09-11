'use client';

import { useState } from 'react';
import { ProvenanceBanner } from '@/components/ui/ProvenanceBanner';

const PIPELINE_STEPS = ['Data', 'Analysis', 'Insight', 'Decision'] as const;
type PipelineStep = (typeof PIPELINE_STEPS)[number];

// Deterministic sample narrative — no invented ROI or revenue figures
const SAMPLE_WALKTHROUGH: Record<
  PipelineStep,
  { title: string; content: string; artefacts: string[] }
> = {
  Data: {
    title: 'Research inputs ingested',
    content:
      'Structured business context: industry sector, competitor set, and user-defined research questions. In production, FastAPI orchestrates multi-step ingestion across Gemini and Groq providers. Backend API currently suspended (503).',
    artefacts: ['User research brief', 'Competitor list (structured JSON)', 'Sector taxonomy'],
  },
  Analysis: {
    title: 'Multi-step research orchestration',
    content:
      'The backend decomposes the brief into research tasks: market landscape, competitive positioning, and risk factors. Quality gates in backend/config/release.json enforce coverage thresholds in CI (91.14% line coverage recorded in docs/release/COVERAGE_AUDIT.md).',
    artefacts: ['Task queue (orchestrator)', 'Provider routing (Gemini + Groq)', 'Quality gate config'],
  },
  Insight: {
    title: 'Structured findings assembled',
    content:
      'Research outputs are synthesised into consulting-grade report sections. Committed sample HTML reports in the repository demonstrate output formatting — these are static artefacts, not live-generated during this walkthrough.',
    artefacts: ['atlas-investor-report-sample.html (committed)', 'Section templates', 'Citation blocks'],
  },
  Decision: {
    title: 'Actionable recommendations framed',
    content:
      'Reports present strategic options with supporting evidence chains. Production readiness self-scored 4/10 in ATLAS_FORENSIC_AUDIT.md (committed). No ROI projections are shown here — those would require live inference and validated business data.',
    artefacts: ['Recommendation matrix', 'Risk register', 'Forensic audit (4/10 production readiness)'],
  },
};

export function AtlasInsightsDemo() {
  const [activeStep, setActiveStep] = useState<PipelineStep>('Data');
  const step = SAMPLE_WALKTHROUGH[activeStep];

  return (
    <div className="space-y-6 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
      <ProvenanceBanner>
        Architecture / controlled walkthrough. Not live inference against AtlasInsights API. Backend previously returned 503.
      </ProvenanceBanner>

      <div>
        <h3 className="mb-1 text-base font-semibold text-[var(--text-primary)]">AtlasInsights — Research Pipeline</h3>
        <p className="text-xs text-[var(--text-secondary)]">
          AI business intelligence product. Sample reports exist in repo; this demo walks through the architecture without claiming live output.
        </p>
      </div>

      {/* Pipeline navigation */}
      <nav aria-label="AtlasInsights analysis pipeline">
        <ol className="flex flex-wrap items-center gap-2">
          {PIPELINE_STEPS.map((s, i) => (
            <li key={s} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveStep(s)}
                className={`rounded px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent)] ${
                  activeStep === s
                    ? 'bg-[var(--accent-muted)] text-[var(--accent)]'
                    : 'border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)]'
                }`}
                aria-current={activeStep === s ? 'step' : undefined}
              >
                {i + 1}. {s}
              </button>
              {i < PIPELINE_STEPS.length - 1 && (
                <span className="hidden text-[var(--text-tertiary)] sm:inline" aria-hidden="true">
                  →
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>

      {/* Active step content */}
      <section aria-labelledby="atlas-step-title">
        <h4 id="atlas-step-title" className="mb-2 text-sm font-semibold text-[var(--text-primary)]">
          {step.title}
        </h4>
        <p className="mb-4 text-sm leading-relaxed text-[var(--text-secondary)]">{step.content}</p>

        <div className="rounded border border-[var(--border)] bg-[var(--surface-raised)] p-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
            Artefacts at this stage
          </p>
          <ul className="space-y-1" role="list">
            {step.artefacts.map((a) => (
              <li key={a} className="flex items-start gap-2 text-xs text-[var(--text-secondary)]">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                {a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Architecture summary */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: 'Frontend routes', value: '48' },
          { label: 'Pytest files', value: '89' },
          { label: 'Line coverage', value: '91.14%' },
          { label: 'Prod readiness', value: '4/10 (self-audit)' },
        ].map((stat) => (
          <div key={stat.label} className="rounded border border-[var(--border)] bg-[var(--surface-raised)] p-3 text-center">
            <p className="font-mono text-sm font-bold text-[var(--accent)]">{stat.value}</p>
            <p className="text-[10px] text-[var(--text-tertiary)]">{stat.label}</p>
          </div>
        ))}
      </div>

      <p className="text-xs text-[var(--text-tertiary)]">
        Evidence sources: docs/release/COVERAGE_AUDIT.md, ATLAS_FORENSIC_AUDIT.md, committed sample HTML reports.
        Marketing landing at atlasinsights.vercel.app; API suspended.
      </p>
    </div>
  );
}
