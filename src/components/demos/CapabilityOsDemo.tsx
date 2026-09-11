'use client';

import { useState, useMemo, useEffect } from 'react';
import { ProvenanceBanner } from '@/components/ui/ProvenanceBanner';

// 22 capability dimensions grouped (fixture values for demonstration)
const CAPABILITY_GROUPS = [
  {
    group: 'Physical',
    dimensions: [
      { name: 'Strength', score: 62 },
      { name: 'Endurance', score: 71 },
      { name: 'Mobility', score: 55 },
      { name: 'Power', score: 48 },
      { name: 'Recovery', score: 68 },
      { name: 'Coordination', score: 60 },
    ],
  },
  {
    group: 'Combat',
    dimensions: [
      { name: 'Striking', score: 42 },
      { name: 'Grappling', score: 38 },
      { name: 'Footwork', score: 50 },
      { name: 'Defense', score: 45 },
      { name: 'Sparring', score: 35 },
    ],
  },
  {
    group: 'Cognitive',
    dimensions: [
      { name: 'Focus', score: 74 },
      { name: 'Memory', score: 69 },
      { name: 'Problem Solving', score: 78 },
      { name: 'Learning Speed', score: 72 },
      { name: 'Pattern Recognition', score: 65 },
    ],
  },
  {
    group: 'Mental',
    dimensions: [
      { name: 'Discipline', score: 58 },
      { name: 'Resilience', score: 63 },
      { name: 'Confidence', score: 52 },
      { name: 'Stress Mgmt', score: 47 },
      { name: 'Motivation', score: 56 },
      { name: 'Self-Awareness', score: 61 },
    ],
  },
];

const ALL_DIMENSIONS = CAPABILITY_GROUPS.flatMap((g) =>
  g.dimensions.map((d) => ({ ...d, group: g.group })),
);

const MISSIONS = [
  { id: 'm1', title: 'Boxing footwork drills', dimension: 'Footwork', equipment: ['none'], readiness: 0.7 },
  { id: 'm2', title: 'Heavy bag intervals', dimension: 'Striking', equipment: ['bag'], readiness: 0.8 },
  { id: 'm3', title: 'Mobility flow sequence', dimension: 'Mobility', equipment: ['mat'], readiness: 0.6 },
  { id: 'm4', title: 'Sparring shadow rounds', dimension: 'Sparring', equipment: ['none'], readiness: 0.5 },
  { id: 'm5', title: 'Focus meditation + breath', dimension: 'Focus', equipment: ['none'], readiness: 0.9 },
  { id: 'm6', title: 'Stress inoculation drill', dimension: 'Stress Mgmt', equipment: ['none'], readiness: 0.65 },
];

const FLOW_STEPS = [
  'Capability Discovery',
  'Task Decomposition',
  'Tool Selection',
  'Execution',
  'State',
  'Result',
] as const;

type FlowStep = (typeof FLOW_STEPS)[number];

function RadarChart({ scores }: { scores: { name: string; score: number }[] }) {
  const cx = 120;
  const cy = 120;
  const maxR = 90;
  const n = scores.length;
  const angleStep = (2 * Math.PI) / n;

  const points = scores.map((d, i) => {
    const angle = i * angleStep - Math.PI / 2;
    const r = (d.score / 100) * maxR;
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
  });

  const polygon = points.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <svg viewBox="0 0 240 240" width="100%" className="max-w-[280px]" role="img" aria-label="22-dimension capability radar chart">
      <title>Capability radar — 22 dimensions</title>
      {[0.25, 0.5, 0.75, 1].map((frac) => (
        <circle key={frac} cx={cx} cy={cy} r={maxR * frac} fill="none" stroke="var(--border)" strokeWidth={0.5} />
      ))}
      {scores.map((_, i) => {
        const angle = i * angleStep - Math.PI / 2;
        return (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={cx + maxR * Math.cos(angle)}
            y2={cy + maxR * Math.sin(angle)}
            stroke="var(--border)"
            strokeWidth={0.5}
          />
        );
      })}
      <polygon points={polygon} fill="var(--accent)" fillOpacity={0.25} stroke="var(--accent)" strokeWidth={1.5} />
    </svg>
  );
}

function selectMission(weakestDimension: string, availableEquipment: string[]): typeof MISSIONS[0] | null {
  const sorted = ALL_DIMENSIONS.slice().sort((a, b) => a.score - b.score);
  const target = sorted.find((d) => d.name === weakestDimension) ?? sorted[0];

  const candidates = MISSIONS.filter(
    (m) =>
      m.dimension === target.name &&
      m.equipment.every((eq) => availableEquipment.includes(eq) || eq === 'none'),
  );

  if (candidates.length === 0) {
    return MISSIONS.filter((m) => m.dimension === target.name).sort((a, b) => b.readiness - a.readiness)[0] ?? null;
  }

  return candidates.sort((a, b) => b.readiness - a.readiness)[0];
}

export function CapabilityOsDemo() {
  const [selectedWeakness, setSelectedWeakness] = useState('Footwork');
  const [equipment, setEquipment] = useState<string[]>(['none', 'mat']);
  const [activeFlowStep, setActiveFlowStep] = useState<FlowStep>('Capability Discovery');
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const weakestSorted = useMemo(
    () => ALL_DIMENSIONS.slice().sort((a, b) => a.score - b.score).slice(0, 5),
    [],
  );

  const selectedMission = useMemo(
    () => selectMission(selectedWeakness, equipment),
    [selectedWeakness, equipment],
  );

  const flowDetails: Record<FlowStep, string> = {
    'Capability Discovery': `Radar scan across 22 dimensions. Weakest: ${weakestSorted.map((d) => `${d.name} (${d.score})`).join(', ')}.`,
    'Task Decomposition': `Target weakness "${selectedWeakness}" → daily mission slot → filter by day rotation and readiness threshold.`,
    'Tool Selection': `Equipment filter: [${equipment.join(', ')}]. ${selectedMission ? `Candidate: "${selectedMission.title}"` : 'No matching mission.'}`,
    Execution: selectedMission
      ? `Execute "${selectedMission.title}" — rule-based engine (engine.py), no ML inference required.`
      : 'Awaiting mission selection.',
    State: 'Mission cached in AsyncStorage. Feedback queued for sync on reconnect.',
    Result: selectedMission
      ? `Assigned mission: "${selectedMission.title}" for ${selectedMission.dimension} (readiness ${(selectedMission.readiness * 100).toFixed(0)}%).`
      : 'No mission assigned.',
  };

  useEffect(() => {
    if (reducedMotion) return;
    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % FLOW_STEPS.length;
      setActiveFlowStep(FLOW_STEPS[i]);
    }, 2500);
    return () => clearInterval(interval);
  }, [reducedMotion]);

  const toggleEquipment = (eq: string) => {
    setEquipment((prev) => (prev.includes(eq) ? prev.filter((e) => e !== eq) : [...prev, eq]));
  };

  return (
    <div className="space-y-6 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
      <ProvenanceBanner>
        Controlled demonstration of Capability OS architecture. Live app:{' '}
        <a
          href="https://capability-os-steel.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[var(--accent)] underline hover:no-underline"
        >
          capability-os-steel.vercel.app
        </a>{' '}
        (registration required; Render cold starts possible). Deterministic rule-based simulation — not live API.
      </ProvenanceBanner>

      {/* Flow pipeline */}
      <nav aria-label="Capability OS system flow" className="overflow-x-auto">
        <ol className="flex min-w-max items-center gap-1">
          {FLOW_STEPS.map((step, i) => (
            <li key={step} className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setActiveFlowStep(step)}
                className={`whitespace-nowrap rounded px-2 py-1 text-[10px] font-semibold uppercase tracking-wider transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent)] sm:text-xs ${
                  activeFlowStep === step
                    ? 'bg-[var(--accent-muted)] text-[var(--accent)]'
                    : 'text-[var(--text-tertiary)] hover:text-[var(--text-secondary)]'
                }`}
                aria-current={activeFlowStep === step ? 'step' : undefined}
              >
                {step}
              </button>
              {i < FLOW_STEPS.length - 1 && (
                <span className="text-[var(--text-tertiary)]" aria-hidden="true">
                  →
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>

      <p
        className="rounded border border-[var(--border)] bg-[var(--surface-raised)] p-3 text-sm text-[var(--text-secondary)]"
        role="status"
        aria-live="polite"
      >
        <span className="font-semibold text-[var(--accent)]">{activeFlowStep}: </span>
        {flowDetails[activeFlowStep]}
      </p>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Radar */}
        <section aria-labelledby="cap-radar-title">
          <h3 id="cap-radar-title" className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
            22-Dimension Capability Radar
          </h3>
          <RadarChart scores={ALL_DIMENSIONS} />
          <div className="mt-2 grid grid-cols-2 gap-1 text-[10px] text-[var(--text-tertiary)]">
            {CAPABILITY_GROUPS.map((g) => (
              <span key={g.group}>
                {g.group}: {g.dimensions.length} dims
              </span>
            ))}
          </div>
        </section>

        {/* Mission engine controls */}
        <section aria-labelledby="cap-mission-title">
          <h3 id="cap-mission-title" className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
            Adaptive Mission Engine (Rule-Based)
          </h3>

          <label htmlFor="weakness-select" className="mb-1 block text-xs text-[var(--text-secondary)]">
            Target weakness dimension:
          </label>
          <select
            id="weakness-select"
            value={selectedWeakness}
            onChange={(e) => setSelectedWeakness(e.target.value)}
            className="mb-4 w-full rounded border border-[var(--border)] bg-[var(--surface-raised)] p-2 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
          >
            {weakestSorted.map((d) => (
              <option key={d.name} value={d.name}>
                {d.name} (score: {d.score})
              </option>
            ))}
          </select>

          <fieldset>
            <legend className="mb-2 text-xs text-[var(--text-secondary)]">Available equipment:</legend>
            <div className="flex flex-wrap gap-2">
              {['none', 'mat', 'bag'].map((eq) => (
                <label key={eq} className="flex cursor-pointer items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                  <input
                    type="checkbox"
                    checked={equipment.includes(eq)}
                    onChange={() => toggleEquipment(eq)}
                    className="accent-[var(--accent)]"
                  />
                  {eq}
                </label>
              ))}
            </div>
          </fieldset>

          {selectedMission && (
            <div className="mt-4 rounded border border-[var(--live)]/30 bg-[var(--live)]/5 p-3">
              <p className="text-sm font-medium text-[var(--text-primary)]">{selectedMission.title}</p>
              <p className="mt-1 text-xs text-[var(--text-tertiary)]">
                Dimension: {selectedMission.dimension} · Readiness: {(selectedMission.readiness * 100).toFixed(0)}%
              </p>
            </div>
          )}

          <p className="mt-3 text-xs text-[var(--text-tertiary)]">
            Optional Gemini coaching available in production when <code className="font-mono">EMERGENT_LLM_KEY</code> is set.
            This demo uses deterministic heuristics from <code className="font-mono">engine.py</code>.
          </p>
        </section>
      </div>

      <p className="text-xs text-[var(--text-tertiary)]">
        <a
          href="https://capability-os-steel.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[var(--accent)] underline hover:no-underline"
        >
          Open live Capability OS →
        </a>
      </p>
    </div>
  );
}
