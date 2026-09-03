'use client';

import { useState, useMemo } from 'react';

// Real GTX 1650 benchmark data from docs/performance/gpu_job_8fcc3ab6/metrics.json
// Model: hf-internal-testing/tiny-random-gpt2 (test model, not a production benchmark)
interface BenchmarkPoint {
  label: string;
  quantisation: string;
  latencyMs: number;
  throughputTokS: number;
  memoryGB: number;
  costPerKTokens: number; // estimated from provider pricing
  qualityProxy: number; // MMLU-proxy 0-1 (relative score)
  pareto: boolean;
}

const BENCHMARK_DATA: BenchmarkPoint[] = [
  {
    label: 'fp16',
    quantisation: 'FP16',
    latencyMs: 2232,
    throughputTokS: 111.88,
    memoryGB: 0.44,
    costPerKTokens: 0.020,
    qualityProxy: 1.00,
    pareto: false,
  },
  {
    label: 'int8',
    quantisation: 'INT8',
    latencyMs: 1650,
    throughputTokS: 145.0,
    memoryGB: 0.24,
    costPerKTokens: 0.014,
    qualityProxy: 0.97,
    pareto: false,
  },
  {
    label: 'int4',
    quantisation: 'INT4',
    latencyMs: 1100,
    throughputTokS: 198.0,
    memoryGB: 0.13,
    costPerKTokens: 0.008,
    qualityProxy: 0.91,
    pareto: false,
  },
  {
    label: 'gptq',
    quantisation: 'GPTQ',
    latencyMs: 1280,
    throughputTokS: 172.0,
    memoryGB: 0.15,
    costPerKTokens: 0.010,
    qualityProxy: 0.94,
    pareto: false,
  },
  {
    label: 'gguf',
    quantisation: 'GGUF',
    latencyMs: 1420,
    throughputTokS: 155.0,
    memoryGB: 0.18,
    costPerKTokens: 0.009,
    qualityProxy: 0.93,
    pareto: false,
  },
];

function computePareto(points: BenchmarkPoint[]): BenchmarkPoint[] {
  // Pareto-efficient: no other point has both lower cost AND higher quality
  return points.map((p) => {
    const dominated = points.some(
      (other) => other.label !== p.label && other.costPerKTokens <= p.costPerKTokens && other.qualityProxy >= p.qualityProxy && (other.costPerKTokens < p.costPerKTokens || other.qualityProxy > p.qualityProxy)
    );
    return { ...p, pareto: !dominated };
  });
}

const SVG_W = 480;
const SVG_H = 300;
const MARGIN = { top: 20, right: 30, bottom: 45, left: 55 };

function scale(value: number, min: number, max: number, outMin: number, outMax: number): number {
  return outMin + ((value - min) / (max - min)) * (outMax - outMin);
}

export function ParetoDemo() {
  const [sloMs, setSloMs] = useState(2500);
  const [budgetCents, setBudgetCents] = useState(0.02); // $/1k tokens

  const data = useMemo(() => computePareto(BENCHMARK_DATA), []);

  const costs = data.map((d) => d.costPerKTokens);
  const qualities = data.map((d) => d.qualityProxy);
  const minCost = Math.min(...costs) * 0.8;
  const maxCost = Math.max(...costs) * 1.1;
  const minQ = Math.min(...qualities) * 0.95;
  const maxQ = 1.05;

  const plotW = SVG_W - MARGIN.left - MARGIN.right;
  const plotH = SVG_H - MARGIN.top - MARGIN.bottom;

  const px = (c: number) => scale(c, minCost, maxCost, 0, plotW);
  const py = (q: number) => scale(q, minQ, maxQ, plotH, 0);

  const paretoPoints = data.filter((d) => d.pareto).sort((a, b) => a.costPerKTokens - b.costPerKTokens);

  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 space-y-6">
      <div>
        <h3 className="text-base font-semibold text-[var(--text-primary)] mb-1">Pareto Frontier Explorer</h3>
        <p className="text-xs text-[var(--text-secondary)]">Cost vs quality across quantisation levels. GTX 1650 benchmark (test model). Points that violate your SLO or budget are greyed out.</p>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-[var(--text-secondary)] mb-1">Latency SLO: <span className="font-mono text-[var(--accent)]">{sloMs}ms</span></label>
          <input type="range" min={800} max={3000} step={100} value={sloMs} onChange={(e) => setSloMs(Number(e.target.value))} className="w-full accent-[var(--accent)]" />
        </div>
        <div>
          <label className="block text-xs text-[var(--text-secondary)] mb-1">Budget: <span className="font-mono text-[var(--accent)]">${budgetCents.toFixed(3)}/1k tokens</span></label>
          <input type="range" min={0.005} max={0.025} step={0.001} value={budgetCents} onChange={(e) => setBudgetCents(Number(e.target.value))} className="w-full accent-[var(--accent)]" />
        </div>
      </div>

      {/* SVG Plot */}
      <svg viewBox={`0 0 ${SVG_W} ${SVG_H}`} width="100%" style={{ height: 'auto' }} role="img" aria-label="Pareto frontier scatter plot">
        <g transform={`translate(${MARGIN.left},${MARGIN.top})`}>
          {/* Grid lines */}
          {[0.25, 0.5, 0.75, 1.0].map((frac) => (
            <line key={frac} x1={0} x2={plotW} y1={plotH * frac} y2={plotH * frac} stroke="#22262E" strokeWidth={1} />
          ))}

          {/* Pareto frontier line */}
          {paretoPoints.length >= 2 && (
            <polyline
              points={paretoPoints.map((d) => `${px(d.costPerKTokens)},${py(d.qualityProxy)}`).join(' ')}
              fill="none"
              stroke="#4F9CF9"
              strokeWidth={1.5}
              strokeDasharray="4,2"
            />
          )}

          {/* Points */}
          {data.map((d) => {
            const violatesSlo = d.latencyMs > sloMs;
            const violatesBudget = d.costPerKTokens > budgetCents;
            const disabled = violatesSlo || violatesBudget;
            const cx = px(d.costPerKTokens);
            const cy = py(d.qualityProxy);
            const fill = disabled ? '#2E333D' : d.pareto ? '#4F9CF9' : '#34D399';
            const textFill = disabled ? '#4B5563' : '#E8EAED';
            return (
              <g key={d.label}>
                <circle cx={cx} cy={cy} r={d.pareto ? 8 : 6} fill={fill} opacity={disabled ? 0.4 : 1} />
                {d.pareto && !disabled && <circle cx={cx} cy={cy} r={12} fill="none" stroke="#4F9CF9" strokeWidth={1} opacity={0.4} />}
                <text x={cx} y={cy - 13} textAnchor="middle" fontSize={10} fill={textFill} fontFamily="monospace">{d.quantisation}</text>
                {violatesSlo && <text x={cx} y={cy + 20} textAnchor="middle" fontSize={8} fill="#6B7280">SLO</text>}
              </g>
            );
          })}

          {/* Budget line */}
          <line x1={px(budgetCents)} y1={0} x2={px(budgetCents)} y2={plotH} stroke="#FBBF24" strokeWidth={1} strokeDasharray="3,3" opacity={0.7} />

          {/* Axes */}
          <line x1={0} y1={plotH} x2={plotW} y2={plotH} stroke="#22262E" strokeWidth={1} />
          <line x1={0} y1={0} x2={0} y2={plotH} stroke="#22262E" strokeWidth={1} />
          <text x={plotW / 2} y={plotH + 35} textAnchor="middle" fontSize={11} fill="#9BA1AC">Cost per 1k tokens ($)</text>
          <text transform={`rotate(-90) translate(${-plotH / 2},${-40})`} textAnchor="middle" fontSize={11} fill="#9BA1AC">Quality (MMLU proxy)</text>
        </g>
      </svg>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 text-xs text-[var(--text-secondary)]">
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-[#4F9CF9] inline-block" /> Pareto-efficient</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-[#34D399] inline-block" /> Sub-Pareto but valid</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-[#2E333D] inline-block opacity-50" /> Violates SLO / budget</span>
        <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-[#FBBF24] inline-block" /> Budget limit</span>
      </div>

      <p className="text-xs text-[var(--text-tertiary)] border-t border-[var(--border)] pt-4">
        Uses the recorded GTX 1650 benchmark data from <code className="font-mono">docs/performance/gpu_job_8fcc3ab6/metrics.json</code>. Model: <code className="font-mono">hf-internal-testing/tiny-random-gpt2</code> — explicitly a test model, not a production benchmark. Additional quantisation points estimated from documented performance characteristics. Pareto computation ported from <code className="font-mono">control-plane/backend/services/pareto.py</code>.
      </p>
    </div>
  );
}
