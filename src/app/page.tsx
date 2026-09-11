import Link from 'next/link';
import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { SystemMap } from '@/components/diagram/SystemMap';
import { ProjectMotif } from '@/components/motifs/ProjectMotif';
import { TechnicalStackPanel } from '@/components/stack/TechnicalStackPanel';
import { StatusBadge } from '@/components/ui/Badge';
import { getProject } from '@/data/projects';
import { principles } from '@/data/philosophy';
import { profile } from '@/data/profile';
import type { Project } from '@/data/types';

export const metadata: Metadata = {
  title: `${profile.shortName} — ${profile.headline}`,
  description:
    'Laboratory documentation of AI/ML systems: reliability, security, inference, applied systems, and research.',
};

function must(slug: string): Project {
  const p = getProject(slug);
  if (!p) throw new Error(`Missing project ${slug}`);
  return p;
}

const core = ['raginspector', 'agentaudit', 'inferenceforge'].map(must);
const systems = ['capability-os', 'atlasinsights'].map(must);
const research = ['researchbench', 'tinylm-lab'].map(must);

function evidenceBits(p: Project, n = 3): string[] {
  return (p.evidence ?? []).slice(0, n).map((e) => e.value);
}

function Chapter({
  project,
  variant,
}: {
  project: Project;
  variant: 'diagram-right' | 'diagram-left' | 'metrics-rail' | 'research-sheet';
}) {
  const bits = evidenceBits(project);
  const isResearch = project.status === 'research' || project.status === 'in-progress';

  if (variant === 'research-sheet') {
    return (
      <article className="border border-[var(--border)] bg-[var(--surface)]">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-b border-[var(--border)]">
          <p className="meta">{project.trajectoryTheme}</p>
          <StatusBadge status={project.status} />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          <div className="lg:col-span-7 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-[var(--border)]">
            <h3 className="display text-3xl sm:text-4xl mb-4">
              <Link href={`/work/${project.slug}`} className="hover:text-[var(--accent)]">
                {project.title}
              </Link>
            </h3>
            <p className="text-[var(--text-secondary)] leading-relaxed max-w-xl mb-6">{project.problem}</p>
            <p className="text-sm text-[var(--text-primary)] leading-relaxed max-w-xl">{project.keyCapability}</p>
          </div>
          <div className="lg:col-span-5 p-6 sm:p-8 lab-grid-bg flex flex-col justify-between gap-6">
            <ProjectMotif slug={project.slug} className="max-w-none w-full opacity-90" />
            <div className="space-y-2 font-mono text-xs text-[var(--text-secondary)]">
              {bits.length
                ? bits.map((b) => (
                    <p key={b} className="border-t border-[var(--border)] pt-2">
                      {b}
                    </p>
                  ))
                : (
                    <p className="border-t border-[var(--border)] pt-2 text-[var(--warn)]">
                      Research in progress — no fabricated results
                    </p>
                  )}
            </div>
            <div className="flex flex-wrap gap-4 text-sm pt-2">
              <Link href={`/work/${project.slug}`} className="text-[var(--accent)]">
                Open research note →
              </Link>
              <Link href={`/demos/${project.demoSlug}`} className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
                Instrument
              </Link>
            </div>
          </div>
        </div>
        {isResearch && (
          <p className="px-5 py-2 border-t border-[var(--border)] font-mono text-[10px] tracking-wider text-[var(--warn)] uppercase">
            Status: research / incomplete experiments not claimed as finished
          </p>
        )}
      </article>
    );
  }

  if (variant === 'metrics-rail') {
    return (
      <article className="py-16 border-t border-[var(--border)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="meta mb-3">{project.trajectoryTheme}</p>
            <h3 className="display text-4xl mb-6">
              <Link href={`/work/${project.slug}`} className="hover:text-[var(--accent)]">
                {project.title}
              </Link>
            </h3>
            <ul className="space-y-3 font-mono text-xs text-[var(--accent)]">
              {bits.map((b) => (
                <li key={b} className="border-l border-[var(--border-strong)] pl-3">
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-8">
            <p className="text-lg text-[var(--text-secondary)] leading-relaxed mb-8 max-w-2xl">
              {project.problem}
            </p>
            <div className="instrument">
              <div className="instrument-header">
                <span>Technical readout</span>
                <span>{project.demoType}</span>
              </div>
              <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-8 items-center">
                <ProjectMotif slug={project.slug} className="max-w-none w-full" />
                <div>
                  <p className="meta mb-2">Insight</p>
                  <p className="text-[var(--text-primary)] leading-relaxed mb-6">{project.keyCapability}</p>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <Link href={`/demos/${project.demoSlug}`} className="text-[var(--accent)]">
                      Explore system →
                    </Link>
                    <Link href={`/work/${project.slug}`} className="text-[var(--text-secondary)]">
                      Case study
                    </Link>
                    {project.links.github && (
                      <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="text-[var(--text-tertiary)]">
                        Repository
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    );
  }

  const diagramLeft = variant === 'diagram-left';

  return (
    <article className="py-20 border-t border-[var(--border)]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className={`lg:col-span-5 ${diagramLeft ? 'lg:order-1' : 'lg:order-2'}`}>
          <div className="instrument lab-grid-bg p-6 sm:p-8 min-h-[240px] flex items-center justify-center">
            <ProjectMotif slug={project.slug} className="max-w-none w-full max-w-[320px]" />
          </div>
        </div>
        <div className={`lg:col-span-7 ${diagramLeft ? 'lg:order-2' : 'lg:order-1'}`}>
          <p className="meta mb-4">{project.trajectoryTheme}</p>
          <h3 className="display text-4xl sm:text-5xl mb-6 tracking-tight">
            <Link href={`/work/${project.slug}`} className="hover:text-[var(--accent)]">
              {project.title}
            </Link>
          </h3>
          <p className="text-lg text-[var(--text-secondary)] leading-relaxed max-w-xl mb-8">
            {project.tagline}
          </p>
          <p className="text-[var(--text-secondary)] leading-relaxed max-w-xl mb-8">{project.problem}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 font-mono text-xs text-[var(--text-secondary)]">
            {bits.map((b) => (
              <p key={b} className="border-t border-[var(--border)] pt-3">
                {b}
              </p>
            ))}
          </div>
          <div className="flex flex-wrap gap-5 text-sm">
            <Link href={`/demos/${project.demoSlug}`} className="text-[var(--accent)]">
              Explore system →
            </Link>
            <Link href={`/work/${project.slug}`} className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
              Case study
            </Link>
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
              >
                Repository
              </a>
            )}
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--text-tertiary)] hover:text-[var(--accent)]"
              >
                Live
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

const memorablePrinciples = [
  {
    title: 'Evidence over claims',
    body: 'If a number appears, it points to a file, benchmark, or experiment record.',
    from: principles.find((p) => p.category === 'Evidence over claims'),
  },
  {
    title: 'Build → measure → learn',
    body: 'Train or implement first; interpret only after committed measurements exist.',
    from: principles.find((p) => p.category === 'Build → measure → learn'),
  },
  {
    title: 'Reproducibility',
    body: 'If it cannot be reproduced, the result is incomplete.',
    from: principles.find((p) => p.category === 'Reproducibility' || p.category === 'Build → measure → learn'),
  },
  {
    title: 'Systems over features',
    body: 'Understand interactions between components — gates, queues, models, and fallbacks.',
    from: principles.find((p) => p.category === 'Systems over demos'),
  },
  {
    title: 'Failures are data',
    body: 'A failed experiment or honest 4/10 readiness score is more useful than a polished demo.',
    from: principles.find((p) => p.category === 'Failure is evidence'),
  },
];

export default function HomePage() {
  return (
    <div className="pb-28">
      {/* INTRO — not a marketing hero */}
      <Container className="pt-16 sm:pt-24">
        <section aria-labelledby="intro-heading" className="max-w-4xl">
          <p className="meta mb-8">{profile.name}</p>
          <h1 id="intro-heading" className="display text-[clamp(2.4rem,7vw,4.75rem)] mb-3">
            AI / ML Engineer
          </h1>
          <p className="display text-[clamp(2rem,5.5vw,3.5rem)] text-[var(--text-secondary)] mb-10">
            Systems Builder
          </p>
          <p className="text-lg sm:text-xl text-[var(--text-secondary)] leading-relaxed max-w-2xl mb-8">
            I build intelligent software systems, machine-learning systems, and experimental AI
            infrastructure — then show the evidence.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[var(--text-tertiary)] font-mono tracking-wide">
            <Link href="/work" className="hover:text-[var(--accent)]">
              Work
            </Link>
            <Link href="/research" className="hover:text-[var(--accent)]">
              Research
            </Link>
            <Link href="/resume" className="hover:text-[var(--accent)]">
              Resume
            </Link>
            <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)]">
              GitHub
            </a>
          </div>
        </section>
      </Container>

      {/* TECHNICAL STACK — credibility before narrative */}
      <Container className="mt-20 sm:mt-28">
        <TechnicalStackPanel />
      </Container>

      {/* SYSTEM MAP */}
      <Container className="mt-20 sm:mt-28">
        <section aria-labelledby="map-heading">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <p className="meta mb-2">Laboratory overview</p>
              <h2 id="map-heading" className="display text-3xl sm:text-4xl">
                System map
              </h2>
            </div>
            <p className="text-sm text-[var(--text-tertiary)] max-w-sm">
              Seven flagships as one trajectory — control planes, applied systems, research.
            </p>
          </div>
          <SystemMap />
        </section>
      </Container>

      {/* SELECTED SYSTEMS — core three as chapters */}
      <Container className="mt-24">
        <p className="meta mb-2">Selected systems</p>
        <h2 className="display text-3xl sm:text-4xl mb-2">Control planes</h2>
        <p className="text-[var(--text-secondary)] mb-4 max-w-xl">
          Reliability, security, and inference economics — three questions production AI must answer.
        </p>
        <Chapter project={core[0]} variant="diagram-right" />
        <Chapter project={core[1]} variant="diagram-left" />
        <Chapter project={core[2]} variant="metrics-rail" />
      </Container>

      {/* SYSTEMS */}
      <Container className="mt-8">
        <div className="border-t border-[var(--border)] pt-16">
          <p className="meta mb-2">Systems</p>
          <h2 className="display text-3xl sm:text-4xl mb-10">Applied AI platforms</h2>
          <div className="space-y-10">
            <Chapter project={systems[0]} variant="diagram-left" />
            <Chapter project={systems[1]} variant="metrics-rail" />
          </div>
        </div>
      </Container>

      {/* RESEARCH */}
      <Container className="mt-8">
        <div className="border-t border-[var(--border)] pt-16">
          <p className="meta mb-2">Research</p>
          <h2 className="display text-3xl sm:text-4xl mb-4">Laboratories</h2>
          <p className="text-[var(--text-secondary)] mb-10 max-w-xl">
            Presented as research sheets — not product cards. Incomplete work stays labelled.
          </p>
          <div className="space-y-8">
            {research.map((p) => (
              <Chapter key={p.slug} project={p} variant="research-sheet" />
            ))}
          </div>
        </div>
      </Container>

      {/* HOW I THINK */}
      <Container className="mt-24">
        <section aria-labelledby="think-heading" className="border-t border-[var(--border)] pt-16">
          <p className="meta mb-2">How I think</p>
          <h2 id="think-heading" className="display text-3xl sm:text-4xl mb-12">
            Principles from the work
          </h2>
          <ol className="space-y-0">
            {memorablePrinciples.map((item, i) => (
              <li
                key={item.title}
                className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8 py-8 border-t border-[var(--border)]"
              >
                <span className="sm:col-span-2 section-index text-[2rem] sm:text-[2.75rem]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="sm:col-span-4">
                  <h3 className="display text-2xl text-[var(--text-primary)]">{item.title}</h3>
                </div>
                <div className="sm:col-span-6">
                  <p className="text-[var(--text-secondary)] leading-relaxed mb-3">{item.body}</p>
                  {item.from && (
                    <p className="font-mono text-[11px] text-[var(--text-tertiary)] leading-relaxed">
                      {item.from.evidence}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
          <Link href="/how-i-think" className="inline-block mt-8 text-sm text-[var(--accent)]">
            Full notes →
          </Link>
        </section>
      </Container>

      {/* ABOUT / CONTACT */}
      <Container className="mt-24">
        <section className="border-t border-[var(--border)] pt-16 max-w-2xl">
          <p className="meta mb-2">About</p>
          <h2 className="display text-3xl mb-4">{profile.name}</h2>
          <p className="text-[var(--text-secondary)] mb-2">{profile.education.degree}</p>
          <p className="text-[var(--text-tertiary)] mb-8">{profile.education.institution}</p>
          <div className="flex flex-wrap gap-5 text-sm font-mono">
            <Link href="/about" className="text-[var(--accent)]">
              Profile
            </Link>
            <Link href="/contact" className="text-[var(--text-secondary)]">
              Contact
            </Link>
            <Link href="/resume" className="text-[var(--text-secondary)]">
              Resume
            </Link>
            <a href={`mailto:${profile.email}`} className="text-[var(--text-tertiary)]">
              {profile.email}
            </a>
          </div>
        </section>
      </Container>
    </div>
  );
}
