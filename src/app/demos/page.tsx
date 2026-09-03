import Link from 'next/link';
import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { Badge } from '@/components/ui/Badge';

export const metadata: Metadata = {
  title: 'Demos',
  description: 'Interactive demos — AgentAudit policy gate, RAGInspector grounding attribution, and InferenceForge Pareto frontier.',
};

const demos = [
  {
    type: 'interactive' as const,
    title: 'AgentAudit — Policy Gate Evaluator',
    description: 'Three-gate evaluation (injection detection, secret scanning, policy engine) running the real Python logic ported to TypeScript. The LLM risk scorer is not included — this exercises the deterministic fallback.',
    href: '/demos/policy-gate',
  },
  {
    type: 'interactive' as const,
    title: 'RAGInspector — Grounding Attribution',
    description: 'Sentence-level grounding attribution showing which retrieved chunks support each answer sentence, and which are ungrounded. Pre-analysed fixture data from the RAGInspector demo seed.',
    href: '/demos/grounding',
  },
  {
    type: 'interactive' as const,
    title: 'InferenceForge — Pareto Frontier',
    description: 'Cost vs quality scatter across quantisation levels (FP16, INT8, INT4, GPTQ, GGUF) using real GTX 1650 benchmark data. Adjust SLO and budget to filter configurations.',
    href: '/demos/pareto',
  },
];

export default function DemosPage() {
  return (
    <div className="py-12">
      <Container>
        <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-2">Demos</h1>
        <p className="text-[var(--text-secondary)] mb-4 max-w-2xl">
          Interactive demos run in-browser — no backend required. The logic is ported from the real Python source files, not simulated.
        </p>

        {/* Legend */}
        <div className="flex flex-wrap gap-4 mb-10 text-xs text-[var(--text-secondary)]">
          <span className="flex items-center gap-2"><Badge type="live" /> Fully live deployment</span>
          <span className="flex items-center gap-2"><Badge type="interactive" /> Logic runs in your browser</span>
          <span className="flex items-center gap-2"><Badge type="architecture" /> Architecture diagram only</span>
        </div>

        <div className="space-y-4">
          {demos.map((demo) => (
            <Link key={demo.href} href={demo.href} className="block rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 hover:border-[var(--border-strong)] transition-colors">
              <div className="flex items-center gap-2 mb-2">
                <Badge type={demo.type} />
              </div>
              <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-2">{demo.title}</h2>
              <p className="text-sm text-[var(--text-secondary)]">{demo.description}</p>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}
