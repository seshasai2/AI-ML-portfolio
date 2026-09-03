import type { Metadata } from 'next';

import { Container } from '@/components/layout/Container';
import { Chip } from '@/components/ui/Chip';
import { capabilityGroups } from '@/data/capabilities';

export const metadata: Metadata = {
  title: 'About',
  description: 'Seshasai — AI infrastructure engineer building control planes for AI systems.',
};

export default function AboutPage() {
  return (
    <div className="py-12">
      <Container>
        <div className="max-w-2xl mb-16">
          <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-4">Seshasai</h1>
          <p className="text-lg text-[var(--text-secondary)] mb-4">Building AI infrastructure.</p>
          <p className="text-[var(--text-secondary)] leading-relaxed mb-4">
            I build the systems that make AI applications dependable in production: observability platforms that surface when RAG pipelines hallucinate, governance layers that gate agent actions before they cause harm, and economics tools that find the optimal cost-quality configuration for LLM inference.
          </p>
          <p className="text-[var(--text-secondary)] leading-relaxed">
            The four featured platforms here are independently motivated but thematically unified. They are three layers of the same problem — is the answer grounded, should the agent act, what does inference cost — plus a live shipped product that proves the full-stack skills work end-to-end.
          </p>
        </div>

        <section aria-labelledby="caps-heading" className="mb-12">
          <h2 id="caps-heading" className="text-xs font-semibold uppercase tracking-widest text-[var(--text-tertiary)] mb-8">Technical Capabilities</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {capabilityGroups.map((group) => (
              <div key={group.name} className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
                <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-3">{group.name}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.slice(0, 6).map((item) => (
                    <Chip key={item} label={item} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="contact-heading">
          <h2 id="contact-heading" className="text-xs font-semibold uppercase tracking-widest text-[var(--text-tertiary)] mb-4">Contact</h2>
          <p className="text-[var(--text-secondary)] mb-4">Available for senior engineering roles and consulting.</p>
          <a href="https://github.com/seshasai2" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[var(--accent)] hover:opacity-80 transition-opacity">
            github.com/seshasai2 ↗
          </a>
        </section>
      </Container>
    </div>
  );
}
