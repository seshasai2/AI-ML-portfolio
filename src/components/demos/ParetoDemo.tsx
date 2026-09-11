'use client';

import { useState } from 'react';
import { ProvenanceBanner } from '@/components/ui/ProvenanceBanner';

// Verified GTX 1650 benchmark from docs/performance/gpu_job_8fcc3ab6/metrics.json
// Model: hf-internal-testing/tiny-random-gpt2 (test model, not production)
const VERIFIED_FP16 = {
  label: 'fp16',
  quantisation: 'FP16',
  latencyMs: 2232,
  throughputTokS: 111.88,
  memoryGB: 0.44,
  source: 'docs/performance/gpu_job_8fcc3ab6/metrics.json',
};

export function ParetoDemo() {
  const [sloMs, setSloMs] = useState(2500);

  const meetsSlo = VERIFIED_FP16.latencyMs <= sloMs;

  return (
    <div className="space-y-6 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
      <ProvenanceBanner>
        Verified fp16 metrics from committed GPU job. Multi-precision Pareto comparison awaits additional committed benchmarks — no illustrative points shown.
      </ProvenanceBanner>

      <div>
        <h3 className="mb-1 text-base font-semibold text-[var(--text-primary)]">InferenceForge — Verified Benchmark</h3>
        <p className="text-xs text-[var(--text-secondary)]">
          Single committed measurement on GTX 1650. Test model:{' '}
          <code className="font-mono">hf-internal-testing/tiny-random-gpt2</code>.
        </p>
      </div>

      <div>
        <label htmlFor="slo-slider" className="mb-1 block text-xs text-[var(--text-secondary)]">
          Latency SLO: <span className="font-mono text-[var(--accent)]">{sloMs}ms</span>
        </label>
        <input
          id="slo-slider"
          type="range"
          min={800}
          max={3000}
          step={100}
          value={sloMs}
          onChange={(e) => setSloMs(Number(e.target.value))}
          className="w-full accent-[var(--accent)]"
          aria-valuemin={800}
          aria-valuemax={3000}
          aria-valuenow={sloMs}
        />
      </div>

      {/* Metrics grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded border border-[var(--border)] bg-[var(--surface-raised)] p-4 text-center">
          <p className="font-mono text-xl font-bold text-[var(--accent)]">{VERIFIED_FP16.latencyMs}</p>
          <p className="text-xs text-[var(--text-tertiary)]">Latency (ms)</p>
        </div>
        <div className="rounded border border-[var(--border)] bg-[var(--surface-raised)] p-4 text-center">
          <p className="font-mono text-xl font-bold text-[var(--accent)]">{VERIFIED_FP16.throughputTokS}</p>
          <p className="text-xs text-[var(--text-tertiary)]">Throughput (tok/s)</p>
        </div>
        <div className="rounded border border-[var(--border)] bg-[var(--surface-raised)] p-4 text-center">
          <p className="font-mono text-xl font-bold text-[var(--accent)]">{VERIFIED_FP16.memoryGB}</p>
          <p className="text-xs text-[var(--text-tertiary)]">Memory (GB)</p>
        </div>
        <div
          className={`rounded border p-4 text-center ${
            meetsSlo ? 'border-[#34D399]/30 bg-[#34D399]/5' : 'border-[#F87171]/30 bg-[#F87171]/5'
          }`}
        >
          <p className={`font-mono text-xl font-bold ${meetsSlo ? 'text-[#34D399]' : 'text-[#F87171]'}`}>
            {meetsSlo ? 'PASS' : 'FAIL'}
          </p>
          <p className="text-xs text-[var(--text-tertiary)]">SLO check</p>
        </div>
      </div>

      {/* Simple bar chart for the three metrics (normalized visually, values labeled) */}
      <div aria-labelledby="fp16-chart-title">
        <h4 id="fp16-chart-title" className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
          Committed fp16 measurement
        </h4>
        <svg viewBox="0 0 400 160" width="100%" role="img" aria-label="Bar chart of verified fp16 metrics">
          <title>Verified fp16 benchmark metrics</title>
          <desc>
            Latency 2232ms, throughput 111.88 tokens per second, memory 0.44 GB from committed GPU job metrics.
          </desc>
          {[
            { label: 'Latency (ms)', value: VERIFIED_FP16.latencyMs, max: 3000, x: 40 },
            { label: 'Tok/s', value: VERIFIED_FP16.throughputTokS, max: 200, x: 160 },
            { label: 'Memory (GB)', value: VERIFIED_FP16.memoryGB, max: 1, x: 280 },
          ].map((bar) => {
            const barH = (bar.value / bar.max) * 100;
            return (
              <g key={bar.label}>
                <rect
                  x={bar.x}
                  y={130 - barH}
                  width={60}
                  height={barH}
                  fill="var(--accent)"
                  rx={3}
                />
                <text x={bar.x + 30} y={145} textAnchor="middle" fontSize={9} fill="var(--text-tertiary)">
                  {bar.label}
                </text>
                <text x={bar.x + 30} y={130 - barH - 6} textAnchor="middle" fontSize={10} fill="var(--text-primary)" fontFamily="monospace">
                  {bar.value}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Multi-precision placeholder */}
      <div className="rounded border border-dashed border-[var(--border-strong)] bg-[var(--surface-raised)] p-6 text-center">
        <p className="text-sm font-medium text-[var(--text-secondary)]">Multi-precision Pareto frontier</p>
        <p className="mt-2 text-xs text-[var(--text-tertiary)]">
          INT8, INT4, GPTQ, and GGUF comparison points are not shown — only fp16 is committed in repo metrics.
          Pareto computation logic is ported from <code className="font-mono">control-plane/backend/services/pareto.py</code>{' '}
          and will populate when additional benchmarks are committed.
        </p>
      </div>

      <p className="text-xs text-[var(--text-tertiary)]">
        Source: <code className="font-mono">{VERIFIED_FP16.source}</code>
      </p>
    </div>
  );
}
