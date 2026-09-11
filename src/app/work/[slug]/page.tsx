import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { DemoBadge } from '@/components/ui/DemoBadge';
import { StatusBadge } from '@/components/ui/Badge';
import { EvidenceTable } from '@/components/ui/EvidenceTable';
import { SystemDiagram } from '@/components/diagram/SystemDiagram';
import { ProjectDemoEmbed } from '@/components/demos/ProjectDemoEmbed';
import { getProject, allProjects } from '@/data/projects';
import { ProjectCategory } from '@/data/types';

const categoryLabels: Record<ProjectCategory, string> = {
  observability: 'Observability',
  governance: 'Governance',
  economics: 'Economics',
  systems: 'Systems',
  product: 'Product',
  'applied-ai': 'Applied AI',
  research: 'Research',
};

export function generateStaticParams() {
  return allProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.title, description: project.tagline };
}

function SectionIndex({ n, label }: { n: string; label: string }) {
  return (
    <div className="mb-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
      <span className="section-index" aria-hidden>
        {n}
      </span>
      <h2 className="meta text-[var(--accent)]">{label}</h2>
    </div>
  );
}

function Prose({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[15px] leading-[1.75] text-[var(--text-secondary)]">{children}</p>
  );
}

export default async function WorkCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const isResearch = project.status === 'research' || project.status === 'in-progress';
  const repoUrl = project.links.github ?? project.repoUrl;
  const evidenceChips = (project.evidence ?? []).slice(0, 4);
  const failures = project.challenges ?? [];
  const limitations = project.limitations ?? [];

  let section = 1;
  const next = () => String(section++).padStart(2, '0');

  const nProblem = next();
  const nQuestion = project.motivation ? next() : null;
  const nSystem = next();
  const nArchitecture = next();
  const nImplementation = project.capabilities.length > 0 ? next() : null;
  const nExperiments =
    project.evidence && project.evidence.length > 0 ? next() : null;
  const nResults =
    project.evidence && project.evidence.length > 0 ? next() : null;
  const nFailures = failures.length > 0 ? next() : null;
  const nLimitations = limitations.length > 0 ? next() : null;
  const nDemo = next();
  const nRepo = repoUrl ? next() : null;

  return (
    <div className="py-14 md:py-20">
      <Container>
        <nav className="meta mb-12">
          <Link href="/work" className="hover:text-[var(--accent)]">
            Work
          </Link>
          <span className="mx-2 text-[var(--border-strong)]">/</span>
          <span className="text-[var(--text-secondary)] normal-case tracking-normal">
            {project.title}
          </span>
        </nav>

        {/* Hero — WHAT / WHY / PROOF */}
        <header className="mb-20 border-b border-[var(--border)] pb-14 md:mb-28">
          <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="meta">{categoryLabels[project.category]}</span>
            <span className="text-[var(--border-strong)]" aria-hidden>
              ·
            </span>
            <StatusBadge status={project.status} />
            <DemoBadge type={project.demoType} />
            <span className="meta">{project.visibility}</span>
          </div>

          {isResearch && (
            <p className="mb-5 font-mono text-xs leading-relaxed text-[var(--warn)]">
              Research / in-progress — results and claims are scoped to committed
              evidence only.
            </p>
          )}

          <h1 className="display mb-3 text-4xl sm:text-5xl md:text-[3.25rem]">
            {project.title}
          </h1>
          <p className="mb-6 max-w-2xl text-lg leading-relaxed text-[var(--text-secondary)]">
            {project.tagline}
          </p>

          {project.technologies.length > 0 &&
            !(project.technologies.length === 1 && project.technologies[0] === 'Research in Progress') && (
              <div className="mb-10 max-w-3xl">
                <p className="meta mb-2">Stack</p>
                <p className="font-mono text-xs sm:text-sm tracking-wide text-[var(--text-secondary)]">
                  {project.technologies.join(' · ')}
                </p>
              </div>
            )}

          <div className="grid max-w-3xl gap-8 sm:grid-cols-3">
            <div>
              <p className="meta mb-2 text-[var(--accent)]">What</p>
              <p className="text-sm leading-relaxed text-[var(--text-primary)]">
                {project.keyCapability}
              </p>
            </div>
            <div>
              <p className="meta mb-2 text-[var(--accent)]">Why</p>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.motivation ?? project.problem}
              </p>
            </div>
            <div>
              <p className="meta mb-2 text-[var(--accent)]">Proof</p>
              {evidenceChips.length > 0 ? (
                <ul className="space-y-1.5">
                  {evidenceChips.map((e) => (
                    <li
                      key={e.claim}
                      className="font-mono text-xs text-[var(--text-secondary)]"
                    >
                      <span className="text-[var(--text-primary)]">{e.value}</span>
                      <span className="text-[var(--text-tertiary)]"> — {e.claim}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="font-mono text-xs text-[var(--warn)]">
                  No fabricated metrics — architecture / demo only
                </p>
              )}
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <Link
              href={`/demos/${project.demoSlug}`}
              className="text-[var(--accent)] hover:opacity-80"
            >
              Explore Demo →
            </Link>
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--text-secondary)] hover:text-[var(--accent)]"
              >
                View Live ↗
              </a>
            )}
            {repoUrl && (
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--text-secondary)] hover:text-[var(--accent)]"
              >
                View GitHub ↗
              </a>
            )}
          </div>
          {project.links.liveNote && (
            <p className="mt-4 text-xs leading-relaxed text-[var(--text-tertiary)]">
              Note: {project.links.liveNote}
            </p>
          )}
        </header>

        <div className="space-y-24 md:space-y-32">
          <section className="max-w-3xl">
            <SectionIndex n={nProblem} label="Problem" />
            <Prose>{project.problem}</Prose>
          </section>

          {nQuestion && project.motivation && (
            <section className="max-w-3xl">
              <SectionIndex n={nQuestion} label="Question" />
              <Prose>{project.motivation}</Prose>
            </section>
          )}

          <section className="max-w-3xl">
            <SectionIndex n={nSystem} label="System" />
            {project.approach && (
              <p className="mb-4 text-[15px] leading-[1.75] text-[var(--text-secondary)]">
                {project.approach}
              </p>
            )}
            <Prose>{project.solution}</Prose>
          </section>

          <section>
            <div className="max-w-3xl">
              <SectionIndex n={nArchitecture} label="Architecture" />
            </div>
            <div className="instrument lab-grid-bg mt-2">
              <div className="instrument-header">
                <span>System diagram</span>
                <span>{project.title}</span>
              </div>
              <div className="p-4 sm:p-8">
                <SystemDiagram
                  nodes={project.architectureNodes}
                  edges={project.architectureEdges}
                />
              </div>
            </div>
          </section>

          {nImplementation && (
            <section className="max-w-3xl">
              <SectionIndex n={nImplementation} label="Implementation" />
              <ol className="space-y-8">
                {project.capabilities.map((cap, i) => (
                  <li
                    key={cap.title}
                    className="grid grid-cols-[3rem_1fr] gap-4 border-t border-[var(--border)] pt-6 first:border-0 first:pt-0"
                  >
                    <span className="font-mono text-sm text-[var(--text-tertiary)]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="mb-2 text-base text-[var(--text-primary)]">
                        {cap.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                        {cap.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {nExperiments && project.evidence && (
            <section className="max-w-3xl">
              <SectionIndex n={nExperiments} label="Experiments" />
              <p className="mb-8 text-[15px] leading-[1.75] text-[var(--text-secondary)]">
                Claims below are drawn from committed repository artefacts. Provenance
                is listed per row.
              </p>
              {nResults && (
                <>
                  <SectionIndex n={nResults} label="Results" />
                  <EvidenceTable items={project.evidence} />
                </>
              )}
            </section>
          )}

          {nFailures && failures.length > 0 && (
            <section className="max-w-3xl">
              <SectionIndex n={nFailures} label="Failures" />
              <ul className="space-y-4 border-l border-[var(--warn)]/40 pl-5">
                {failures.map((f, i) => (
                  <li
                    key={i}
                    className="text-sm leading-relaxed text-[var(--warn)]/90"
                  >
                    {f}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {nLimitations && limitations.length > 0 && (
            <section className="max-w-3xl">
              <SectionIndex n={nLimitations} label="Limitations" />
              <ul className="space-y-4 border-l border-[var(--border-strong)] pl-5">
                {limitations.map((l, i) => (
                  <li
                    key={i}
                    className="text-sm leading-relaxed text-[var(--text-secondary)]"
                  >
                    {l}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section>
            <div className="max-w-3xl">
              <SectionIndex n={nDemo} label="Demo" />
              {project.demoProvenance && (
                <p className="mb-8 border-l border-[var(--border)] pl-4 text-sm leading-relaxed text-[var(--text-tertiary)]">
                  {project.demoProvenance}
                </p>
              )}
            </div>
            <div className="instrument">
              <div className="instrument-header">
                <span>Instrument</span>
                <span>{project.demoType}</span>
              </div>
              <div className="p-4 sm:p-6">
                <ProjectDemoEmbed demoSlug={project.demoSlug} />
              </div>
            </div>
            <p className="mt-5 text-sm">
              <Link
                href={`/demos/${project.demoSlug}`}
                className="text-[var(--accent)] hover:opacity-80"
              >
                Full-screen demo →
              </Link>
            </p>
          </section>

          {nRepo && repoUrl && (
            <section className="max-w-3xl border-t border-[var(--border)] pt-16">
              <SectionIndex n={nRepo} label="Repository" />
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--accent)] hover:opacity-80"
              >
                {project.repoName ?? project.title} on GitHub ↗
              </a>
              {project.reproduction && project.reproduction.length > 0 && (
                <ol className="mt-8 list-inside list-decimal space-y-2">
                  {project.reproduction.map((step, i) => (
                    <li
                      key={i}
                      className="font-mono text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      {step}
                    </li>
                  ))}
                </ol>
              )}
            </section>
          )}

          {(Object.keys(project.stack).length > 0 || project.related.length > 0) && (
            <footer className="max-w-3xl space-y-10 border-t border-[var(--border)] pt-12">
              {Object.keys(project.stack).length > 0 && (
                <div>
                  <p className="meta mb-5">Stack</p>
                  <dl className="space-y-3">
                    {Object.entries(project.stack).map(([group, items]) => (
                      <div
                        key={group}
                        className="gap-2 text-sm sm:grid sm:grid-cols-[8rem_1fr]"
                      >
                        <dt className="text-[var(--text-tertiary)]">{group}</dt>
                        <dd className="text-[var(--text-secondary)]">
                          {items.join(', ')}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
              {project.related.length > 0 && (
                <div>
                  <p className="meta mb-5">Related</p>
                  <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                    {project.related.map((rel) => {
                      const relProject = getProject(rel);
                      return relProject ? (
                        <li key={rel}>
                          <Link
                            href={`/work/${rel}`}
                            className="text-[var(--accent)] hover:opacity-80"
                          >
                            {relProject.title}
                          </Link>
                        </li>
                      ) : null;
                    })}
                  </ul>
                </div>
              )}
            </footer>
          )}
        </div>
      </Container>
    </div>
  );
}
