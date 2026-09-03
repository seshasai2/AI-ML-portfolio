import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ExternalLink } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { DemoBadge } from '@/components/ui/DemoBadge';
import { Chip } from '@/components/ui/Chip';
import { EvidenceTable } from '@/components/ui/EvidenceTable';
import { SystemDiagram } from '@/components/diagram/SystemDiagram';
import { getProject, allProjects } from '@/data/projects';
import { PolicyGateDemo } from '@/components/demos/PolicyGateDemo';
import { GroundingDemo } from '@/components/demos/GroundingDemo';
import { ParetoDemo } from '@/components/demos/ParetoDemo';

export function generateStaticParams() {
  return allProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.title, description: project.tagline };
}

function visibilityClass(v: string) {
  return v === 'public'
    ? 'text-xs px-2 py-0.5 rounded border font-mono text-[#34D399] border-[#34D399]/30 bg-[#34D399]/10'
    : 'text-xs px-2 py-0.5 rounded border font-mono text-[var(--text-tertiary)] border-[var(--border)] bg-[var(--surface-raised)]';
}

function demoRoute(component: string) {
  if (component === 'PolicyGateDemo') return 'policy-gate';
  if (component === 'GroundingDemo') return 'grounding';
  return 'pareto';
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <div className="py-12">
      <Container>
        <nav className="text-xs text-[var(--text-tertiary)] mb-8">
          <Link href="/projects" className="hover:text-[var(--accent)]">Projects</Link>
          <span className="mx-2">/</span>
          <span className="text-[var(--text-primary)]">{project.title}</span>
        </nav>

        <section className="mb-16">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <DemoBadge type={project.demoType} />
            <span className="text-xs text-[var(--text-tertiary)] uppercase tracking-wider">{project.category}</span>
            <span className={visibilityClass(project.visibility)}>{project.visibility}</span>
          </div>
          <h1 className="text-4xl font-bold text-[var(--text-primary)] mb-2">{project.title}</h1>
          <p className="text-lg text-[var(--text-secondary)] mb-6">{project.tagline}</p>
          <div className="flex flex-wrap gap-3">
            {project.demoComponent && (
              <Link href={`/demos/${demoRoute(project.demoComponent)}`} className="inline-flex items-center gap-2 px-4 py-2 rounded bg-[var(--accent)] text-black font-semibold text-sm">
                Try the demo
              </Link>
            )}
            {project.links.live && (
              <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded border border-[var(--border)] text-sm text-[var(--text-secondary)] hover:border-[var(--accent)] transition-colors">
                <ExternalLink size={14} /> Live site
              </a>
            )}
            {project.links.github && (
              <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded border border-[var(--border)] text-sm text-[var(--text-secondary)] hover:border-[var(--accent)] transition-colors">
                GitHub
              </a>
            )}
          </div>
          {project.links.liveNote && (
            <p className="mt-3 text-xs text-[var(--text-tertiary)]">Note: {project.links.liveNote}</p>
          )}
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-tertiary)] mb-4">Overview</h2>
              <p className="text-[var(--text-secondary)] leading-relaxed mb-4">{project.description}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded border border-[var(--border)] bg-[var(--surface)] p-4">
                  <p className="text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-wide mb-2">Problem</p>
                  <p className="text-sm text-[var(--text-secondary)]">{project.problem}</p>
                </div>
                <div className="rounded border border-[var(--border)] bg-[var(--surface)] p-4">
                  <p className="text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-wide mb-2">Solution</p>
                  <p className="text-sm text-[var(--text-secondary)]">{project.solution}</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-tertiary)] mb-4">Architecture</h2>
              <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
                <SystemDiagram nodes={project.architectureNodes} edges={project.architectureEdges} />
              </div>
            </section>

            {project.capabilities.length > 0 && (
              <section>
                <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-tertiary)] mb-4">Key Capabilities</h2>
                <div className="space-y-3">
                  {project.capabilities.map((cap) => (
                    <div key={cap.title} className="rounded border border-[var(--border)] bg-[var(--surface)] p-4">
                      <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-1">{cap.title}</h3>
                      <p className="text-xs text-[var(--text-secondary)]">{cap.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {project.demoComponent && (
              <section>
                <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-tertiary)] mb-4">Interactive Demo</h2>
                {project.demoComponent === 'PolicyGateDemo' && <PolicyGateDemo />}
                {project.demoComponent === 'GroundingDemo' && <GroundingDemo />}
                {project.demoComponent === 'ParetoDemo' && <ParetoDemo />}
              </section>
            )}

            {project.decisions.length > 0 && (
              <section>
                <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-tertiary)] mb-4">Engineering Decisions</h2>
                <div className="space-y-4">
                  {project.decisions.map((d) => (
                    <div key={d.decision} className="rounded border border-[var(--border)] bg-[var(--surface)] p-4">
                      <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-1">{d.decision}</h3>
                      <p className="text-xs text-[var(--text-secondary)] mb-1"><span className="font-medium">Rationale:</span> {d.rationale}</p>
                      <p className="text-xs text-[var(--text-tertiary)]"><span className="font-medium">Trade-off:</span> {d.tradeoff}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {project.evidence && project.evidence.length > 0 && (
              <section>
                <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-tertiary)] mb-4">Evidence</h2>
                <EvidenceTable items={project.evidence} />
              </section>
            )}

            {project.limitations && project.limitations.length > 0 && (
              <section>
                <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-tertiary)] mb-4">Known Limitations</h2>
                <div className="rounded border border-[var(--warn)]/30 bg-[var(--warn)]/5 p-4">
                  <ul className="space-y-2">
                    {project.limitations.map((l, i) => (
                      <li key={i} className="text-sm text-[var(--warn)] flex gap-2">
                        <span>warning</span><span>{l}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}
          </div>

          <div className="space-y-6">
            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 sticky top-20">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-tertiary)] mb-4">Stack</h3>
              {Object.entries(project.stack).map(([group, items]) => (
                <div key={group} className="mb-4">
                  <p className="text-xs text-[var(--text-tertiary)] mb-1.5">{group}</p>
                  <div className="flex flex-wrap gap-1">
                    {items.map((item) => <Chip key={item} label={item} />)}
                  </div>
                </div>
              ))}
              {project.demoProvenance && (
                <div className="mt-4 pt-4 border-t border-[var(--border)]">
                  <p className="text-xs text-[var(--text-tertiary)]">{project.demoProvenance}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
