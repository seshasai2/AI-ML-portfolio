'use client';

import { useState } from 'react';
import { ProvenanceBanner } from '@/components/ui/ProvenanceBanner';

// Verified from TinyLM_lab experiments/reports/phase11/aggregate_500k.json
const EQUAL_TOKEN_499712 = [
  { size: 'S', params: 1428992, meanValLoss: 5.0117, stdev: 0.0029, meanPpl: 150.16 },
  { size: 'M', params: 1825536, meanValLoss: 5.0256, stdev: 0.0041, meanPpl: 152.26 },
  { size: 'XL', params: 6803456, meanValLoss: 4.9716, stdev: 0.0157, meanPpl: 144.28 },
] as const;

const PART_C_999936_SEED42 = [
  { size: 'S', meanValLoss: 4.858 },
  { size: 'M', meanValLoss: 4.875 },
  { size: 'XL', meanValLoss: 4.806 },
] as const;

const TABS = [
  { id: 'model-scaling', label: 'Model Scaling', populated: true },
  { id: 'data-scaling', label: 'Data Scaling', populated: false },
  { id: 'compute-scaling', label: 'Compute Scaling', populated: false },
  { id: 'scaling-laws', label: 'Scaling Laws', populated: false },
] as const;

type TabId = (typeof TABS)[number]['id'];

const CHART_W = 420;
const CHART_H = 200;
const MARGIN = { top: 20, right: 20, bottom: 40, left: 50 };

function BarChart({
  data,
  valueKey,
  label,
  maxValue,
}: {
  data: readonly { size: string; meanValLoss: number }[];
  valueKey: 'meanValLoss';
  label: string;
  maxValue: number;
}) {
  const plotW = CHART_W - MARGIN.left - MARGIN.right;
  const plotH = CHART_H - MARGIN.top - MARGIN.bottom;
  const barW = plotW / data.length - 20;

  return (
    <svg viewBox={`0 0 ${CHART_W} ${CHART_H}`} width="100%" role="img" aria-label={`${label} bar chart`}>
      <title>{label}</title>
      <g transform={`translate(${MARGIN.left},${MARGIN.top})`}>
        <line x1={0} y1={plotH} x2={plotW} y2={plotH} stroke="var(--border)" />
        <line x1={0} y1={0} x2={0} y2={plotH} stroke="var(--border)" />
        {data.map((d, i) => {
          const barH = (d[valueKey] / maxValue) * plotH;
          const x = i * (plotW / data.length) + 10;
          return (
            <g key={d.size}>
              <rect
                x={x}
                y={plotH - barH}
                width={barW}
                height={barH}
                fill="var(--accent)"
                rx={3}
              />
              <text x={x + barW / 2} y={plotH + 16} textAnchor="middle" fontSize={11} fill="var(--text-secondary)">
                {d.size}
              </text>
              <text
                x={x + barW / 2}
                y={plotH - barH - 6}
                textAnchor="middle"
                fontSize={10}
                fill="var(--text-primary)"
                fontFamily="monospace"
              >
                {d.meanValLoss.toFixed(4)}
              </text>
            </g>
          );
        })}
        <text
          transform={`rotate(-90) translate(${-plotH / 2},${-35})`}
          textAnchor="middle"
          fontSize={10}
          fill="var(--text-tertiary)"
        >
          val_loss
        </text>
      </g>
    </svg>
  );
}

function PplChart() {
  const plotW = CHART_W - MARGIN.left - MARGIN.right;
  const plotH = CHART_H - MARGIN.top - MARGIN.bottom;
  const maxPpl = 160;
  const barW = plotW / EQUAL_TOKEN_499712.length - 20;

  return (
    <svg viewBox={`0 0 ${CHART_W} ${CHART_H}`} width="100%" role="img" aria-label="Perplexity by model size">
      <title>Mean perplexity — equal-token 499,712</title>
      <g transform={`translate(${MARGIN.left},${MARGIN.top})`}>
        <line x1={0} y1={plotH} x2={plotW} y2={plotH} stroke="var(--border)" />
        {EQUAL_TOKEN_499712.map((d, i) => {
          const barH = (d.meanPpl / maxPpl) * plotH;
          const x = i * (plotW / EQUAL_TOKEN_499712.length) + 10;
          return (
            <g key={d.size}>
              <rect x={x} y={plotH - barH} width={barW} height={barH} fill="var(--live)" rx={3} opacity={0.8} />
              <text x={x + barW / 2} y={plotH + 16} textAnchor="middle" fontSize={11} fill="var(--text-secondary)">
                {d.size}
              </text>
              <text x={x + barW / 2} y={plotH - barH - 6} textAnchor="middle" fontSize={10} fill="var(--text-primary)" fontFamily="monospace">
                {d.meanPpl}
              </text>
            </g>
          );
        })}
        <text
          transform={`rotate(-90) translate(${-plotH / 2},${-35})`}
          textAnchor="middle"
          fontSize={10}
          fill="var(--text-tertiary)"
        >
          mean ppl
        </text>
      </g>
    </svg>
  );
}

export function TinyLMDemo() {
  const [activeTab, setActiveTab] = useState<TabId>('model-scaling');
  const tab = TABS.find((t) => t.id === activeTab)!;

  return (
    <div className="space-y-6 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
      <ProvenanceBanner>
        Precomputed — from TinyLM_lab experiments/reports/phase11/aggregate_500k.json. No live training or inference.
      </ProvenanceBanner>

      <div>
        <h3 className="mb-1 text-base font-semibold text-[var(--text-primary)]">TinyLM Lab — Model Scaling</h3>
        <p className="text-xs text-[var(--text-secondary)]">
          Verified equal-token and partC validation loss from committed experiment reports.
        </p>
      </div>

      {/* Tabs */}
      <div role="tablist" aria-label="Experiment views" className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={activeTab === t.id}
            aria-controls={`panel-${t.id}`}
            id={`tab-${t.id}`}
            onClick={() => setActiveTab(t.id)}
            className={`rounded px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent)] ${
              activeTab === t.id
                ? 'bg-[var(--accent-muted)] text-[var(--accent)]'
                : 'border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab panels */}
      {tab.populated ? (
        <div
          role="tabpanel"
          id={`panel-${activeTab}`}
          aria-labelledby={`tab-${activeTab}`}
          className="space-y-6"
        >
          {/* Equal-token dataset */}
          <section aria-labelledby="equal-token-title">
            <h4 id="equal-token-title" className="mb-1 text-sm font-semibold text-[var(--text-primary)]">
              Equal-token 499,712 tokens
            </h4>
            <p className="mb-3 text-xs text-[var(--text-tertiary)]">Validation loss and perplexity by model size (committed metrics).</p>

            <div className="mb-4 overflow-x-auto">
              <table className="w-full min-w-[480px] text-xs">
                <thead>
                  <tr className="border-b border-[var(--border)] text-left text-[var(--text-tertiary)]">
                    <th className="pb-2 pr-4 font-semibold">Size</th>
                    <th className="pb-2 pr-4 font-semibold">Params</th>
                    <th className="pb-2 pr-4 font-semibold">Mean val_loss</th>
                    <th className="pb-2 pr-4 font-semibold">Stdev</th>
                    <th className="pb-2 font-semibold">Mean ppl</th>
                  </tr>
                </thead>
                <tbody>
                  {EQUAL_TOKEN_499712.map((row) => (
                    <tr key={row.size} className="border-b border-[var(--border)] text-[var(--text-secondary)]">
                      <td className="py-2 pr-4 font-mono font-bold text-[var(--accent)]">{row.size}</td>
                      <td className="py-2 pr-4 font-mono">{row.params.toLocaleString()}</td>
                      <td className="py-2 pr-4 font-mono">{row.meanValLoss}</td>
                      <td className="py-2 pr-4 font-mono">{row.stdev}</td>
                      <td className="py-2 font-mono">{row.meanPpl}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">Val loss</p>
                <BarChart data={EQUAL_TOKEN_499712} valueKey="meanValLoss" label="Equal-token val loss" maxValue={5.2} />
              </div>
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">Perplexity</p>
                <PplChart />
              </div>
            </div>
          </section>

          {/* partC dataset */}
          <section aria-labelledby="partc-title">
            <h4 id="partc-title" className="mb-1 text-sm font-semibold text-[var(--text-primary)]">
              partC 999,936 tokens (seed 42)
            </h4>
            <p className="mb-3 text-xs text-[var(--text-tertiary)]">Validation loss only — committed in aggregate report.</p>

            <div className="mb-4 overflow-x-auto">
              <table className="w-full min-w-[320px] text-xs">
                <thead>
                  <tr className="border-b border-[var(--border)] text-left text-[var(--text-tertiary)]">
                    <th className="pb-2 pr-4 font-semibold">Size</th>
                    <th className="pb-2 font-semibold">Mean val_loss</th>
                  </tr>
                </thead>
                <tbody>
                  {PART_C_999936_SEED42.map((row) => (
                    <tr key={row.size} className="border-b border-[var(--border)] text-[var(--text-secondary)]">
                      <td className="py-2 pr-4 font-mono font-bold text-[var(--accent)]">{row.size}</td>
                      <td className="py-2 font-mono">{row.meanValLoss}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <BarChart data={PART_C_999936_SEED42} valueKey="meanValLoss" label="partC val loss" maxValue={5.0} />
          </section>
        </div>
      ) : (
        <div
          role="tabpanel"
          id={`panel-${activeTab}`}
          aria-labelledby={`tab-${activeTab}`}
          className="rounded border border-dashed border-[var(--border-strong)] bg-[var(--surface-raised)] p-8 text-center"
        >
          <p className="text-sm font-medium text-[var(--text-secondary)]">
            Experimentation in Progress — no committed results yet
          </p>
          <p className="mt-2 text-xs text-[var(--text-tertiary)]">
            {tab.label} experiments have not been committed to experiments/reports/. Equal-compute and scaling-law fits explicitly not run per TinyLM_lab README.
          </p>
        </div>
      )}
    </div>
  );
}
