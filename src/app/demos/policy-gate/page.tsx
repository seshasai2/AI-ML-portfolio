import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { PolicyGateDemo } from '@/components/demos/PolicyGateDemo';

export const metadata: Metadata = {
  title: 'Policy Gate Demo — AgentAudit',
  description: 'Three-gate agent governance evaluator: injection detection, secret scanning, and policy engine — ported from AgentAudit Python source to TypeScript.',
};

export default function PolicyGatePage() {
  return (
    <div className="py-12">
      <Container className="max-w-3xl">
        <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-2">Policy Gate Evaluator</h1>
        <p className="text-[var(--text-secondary)] mb-6 text-sm">From <strong className="text-[var(--text-primary)]">AgentAudit</strong>. Three deterministic gates evaluate every proposed agent action before execution.</p>
        <PolicyGateDemo />
      </Container>
    </div>
  );
}
