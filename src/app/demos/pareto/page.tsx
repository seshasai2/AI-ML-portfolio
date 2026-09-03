import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { ParetoDemo } from '@/components/demos/ParetoDemo';

export const metadata: Metadata = {
  title: 'Pareto Frontier Demo — InferenceForge',
  description: 'Cost vs quality Pareto frontier across quantisation levels using real GTX 1650 benchmark data.',
};

export default function ParetoPage() {
  return (
    <div className="py-12">
      <Container className="max-w-3xl">
        <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-2">Pareto Frontier Explorer</h1>
        <p className="text-[var(--text-secondary)] mb-6 text-sm">From <strong className="text-[var(--text-primary)]">InferenceForge</strong>. Real GTX 1650 benchmark data — adjust SLO and budget to filter configurations.</p>
        <ParetoDemo />
      </Container>
    </div>
  );
}
