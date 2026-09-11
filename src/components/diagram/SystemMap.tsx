'use client';

import Link from 'next/link';
import { useId, useState } from 'react';
import { cn } from '@/lib/utils';

type Node = {
  id: string;
  label: string;
  href: string;
  sub: string;
  x: number;
  y: number;
};

const NODES: Node[] = [
  { id: 'raginspector', label: 'RAGInspector', sub: 'Reliability', href: '/work/raginspector', x: 110, y: 130 },
  { id: 'agentaudit', label: 'AgentAudit', sub: 'Security', href: '/work/agentaudit', x: 320, y: 130 },
  { id: 'inferenceforge', label: 'InferenceForge', sub: 'Inference', href: '/work/inferenceforge', x: 530, y: 130 },
  { id: 'capability-os', label: 'Capability OS', sub: 'Systems', href: '/work/capability-os', x: 215, y: 270 },
  { id: 'atlasinsights', label: 'AtlasInsights', sub: 'Applied AI', href: '/work/atlasinsights', x: 425, y: 270 },
  { id: 'researchbench', label: 'ResearchBench', sub: 'Research', href: '/work/researchbench', x: 215, y: 410 },
  { id: 'tinylm-lab', label: 'TinyLM Lab', sub: 'Research', href: '/work/tinylm-lab', x: 425, y: 410 },
];

const EDGES: [string, string][] = [
  ['raginspector', 'capability-os'],
  ['agentaudit', 'capability-os'],
  ['inferenceforge', 'atlasinsights'],
  ['raginspector', 'agentaudit'],
  ['agentaudit', 'inferenceforge'],
  ['capability-os', 'atlasinsights'],
  ['capability-os', 'researchbench'],
  ['atlasinsights', 'tinylm-lab'],
  ['researchbench', 'tinylm-lab'],
];

export function SystemMap({ className }: { className?: string }) {
  const [focus, setFocus] = useState<string | null>(null);
  const uid = useId().replace(/:/g, '');

  const related = new Set<string>();
  if (focus) {
    related.add(focus);
    for (const [a, b] of EDGES) {
      if (a === focus || b === focus) {
        related.add(a);
        related.add(b);
      }
    }
  }

  return (
    <figure className={cn('w-full border border-[var(--border)] bg-[var(--surface)]', className)}>
      <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3 border-b border-[var(--border)]">
        <p className="font-mono text-[10px] tracking-[0.22em] text-[var(--text-tertiary)] uppercase">
          System map · seven flagships
        </p>
        <p className="font-mono text-[10px] text-[var(--text-tertiary)] hidden sm:block">
          Focus a node to trace related systems
        </p>
      </div>
      <div className="overflow-x-auto p-4 sm:p-6">
        <svg
          viewBox="0 0 640 470"
          className="w-full min-w-[560px] h-auto"
          role="img"
          aria-labelledby={`${uid}-title ${uid}-desc`}
        >
          <title id={`${uid}-title`}>Map of AI and ML systems across three layers</title>
          <desc id={`${uid}-desc`}>
            Top layer: RAGInspector, AgentAudit, InferenceForge. Middle: Capability OS and AtlasInsights.
            Bottom: ResearchBench and TinyLM Lab. Edges show technical trajectory relationships.
          </desc>

          <defs>
            <pattern id={`${uid}-grid`} width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.12" />
            </pattern>
          </defs>
          <rect width="640" height="470" className="text-[var(--text-tertiary)]" fill={`url(#${uid}-grid)`} />

          <text x="40" y="48" fill="var(--text-tertiary)" style={{ fontSize: 9, letterSpacing: '0.2em', fontFamily: 'var(--font-mono)' }}>
            LAYER 01 — CONTROL PLANES
          </text>
          <text x="40" y="188" fill="var(--text-tertiary)" style={{ fontSize: 9, letterSpacing: '0.2em', fontFamily: 'var(--font-mono)' }}>
            LAYER 02 — AI SYSTEMS
          </text>
          <text x="40" y="328" fill="var(--text-tertiary)" style={{ fontSize: 9, letterSpacing: '0.2em', fontFamily: 'var(--font-mono)' }}>
            LAYER 03 — RESEARCH
          </text>

          <line x1="40" y1="168" x2="600" y2="168" stroke="var(--border)" />
          <line x1="40" y1="308" x2="600" y2="308" stroke="var(--border)" />

          {EDGES.map(([a, b]) => {
            const na = NODES.find((n) => n.id === a)!;
            const nb = NODES.find((n) => n.id === b)!;
            const active = !focus || (related.has(a) && related.has(b));
            return (
              <line
                key={`${a}-${b}`}
                x1={na.x}
                y1={na.y}
                x2={nb.x}
                y2={nb.y}
                stroke={active ? 'var(--accent)' : 'var(--border-strong)'}
                strokeWidth={focus && active ? 1.75 : 1}
                opacity={active ? 0.9 : 0.25}
              />
            );
          })}

          {NODES.map((n) => {
            const active = !focus || related.has(n.id);
            const isFocus = focus === n.id;
            return (
              <g key={n.id}>
                <a
                  href={n.href}
                  onMouseEnter={() => setFocus(n.id)}
                  onMouseLeave={() => setFocus(null)}
                  onFocus={() => setFocus(n.id)}
                  onBlur={() => setFocus(null)}
                >
                  <rect
                    x={n.x - 72}
                    y={n.y - 22}
                    width="144"
                    height="44"
                    rx="0"
                    fill={isFocus ? 'var(--accent-muted)' : 'var(--bg)'}
                    stroke={active ? 'var(--accent)' : 'var(--border-strong)'}
                    strokeWidth={isFocus ? 1.5 : 1}
                    opacity={active ? 1 : 0.4}
                  />
                  <text
                    x={n.x}
                    y={n.y - 2}
                    textAnchor="middle"
                    fill={active ? 'var(--text-primary)' : 'var(--text-tertiary)'}
                    style={{ fontSize: 12, fontFamily: 'var(--font-sans)', fontWeight: 600 }}
                  >
                    {n.label}
                  </text>
                  <text
                    x={n.x}
                    y={n.y + 14}
                    textAnchor="middle"
                    fill="var(--text-tertiary)"
                    style={{ fontSize: 9, letterSpacing: '0.12em', fontFamily: 'var(--font-mono)' }}
                  >
                    {n.sub.toUpperCase()}
                  </text>
                </a>
              </g>
            );
          })}
        </svg>
      </div>
      <ul className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[var(--border)] border-t border-[var(--border)]">
        {[
          ['Reliability', 'RAGInspector'],
          ['Security', 'AgentAudit'],
          ['Inference', 'InferenceForge'],
          ['Research', 'TinyLM + Bench'],
        ].map(([k, v]) => (
          <li key={k} className="bg-[var(--surface)] px-3 py-2.5">
            <p className="font-mono text-[9px] tracking-[0.16em] text-[var(--text-tertiary)] uppercase">{k}</p>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5">{v}</p>
          </li>
        ))}
      </ul>
      <div className="sr-only">
        {NODES.map((n) => (
          <Link key={n.id} href={n.href}>
            {n.label}
          </Link>
        ))}
      </div>
    </figure>
  );
}
