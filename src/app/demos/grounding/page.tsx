import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { GroundingDemo } from '@/components/demos/GroundingDemo';

export const metadata: Metadata = {
  title: 'Grounding Attribution Demo — RAGInspector',
  description: 'Sentence-level grounding attribution showing which retrieved chunks support each answer sentence and which are hallucinated.',
};

export default function GroundingPage() {
  return (
    <div className="py-12">
      <Container className="max-w-4xl">
        <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-2">Grounding Attribution</h1>
        <p className="text-[var(--text-secondary)] mb-6 text-sm">From <strong className="text-[var(--text-primary)]">RAGInspector</strong>. Sentence-level NLI attribution — showing what is grounded and what is a hallucination.</p>
        <GroundingDemo />
      </Container>
    </div>
  );
}
