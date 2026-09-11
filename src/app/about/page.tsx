import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { profile } from '@/data/profile';

export const metadata: Metadata = {
  title: 'About',
  description: `${profile.name} — ${profile.headline}. Education, skills, and background.`,
};

function Section({
  index,
  label,
  children,
}: {
  index: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section className="max-w-3xl">
      <div className="mb-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <span className="section-index" aria-hidden>
          {index}
        </span>
        <h2 className="meta text-[var(--accent)]">{label}</h2>
      </div>
      {children}
    </section>
  );
}

export default function AboutPage() {
  return (
    <div className="py-14 md:py-20">
      <Container className="max-w-3xl">
        <header className="mb-16 border-b border-[var(--border)] pb-12 md:mb-24">
          <p className="meta mb-4">{profile.name}</p>
          <h1 className="display mb-4 text-4xl sm:text-5xl">{profile.headline}</h1>
          <p className="text-sm text-[var(--text-tertiary)]">{profile.location}</p>
        </header>

        <div className="space-y-20 md:space-y-28">
          <Section index="01" label="Who I am">
            <div className="space-y-4">
              {profile.summary.map((para, i) => (
                <p
                  key={i}
                  className="text-[15px] leading-[1.75] text-[var(--text-secondary)]"
                >
                  {para}
                </p>
              ))}
            </div>
          </Section>

          <Section index="02" label="What I build">
            <p className="mb-4 text-[15px] leading-[1.75] text-[var(--text-secondary)]">
              Machine-learning systems, LLM evaluation infrastructure, and backend
              platforms — retrieval grounding, agent policy gates, inference
              measurement, and reproducible small-model experiments.
            </p>
            <p className="text-sm">
              <Link href="/work" className="text-[var(--accent)] hover:opacity-80">
                See work →
              </Link>
            </p>
          </Section>

          <Section index="03" label="What I study">
            <p className="mb-1 text-sm text-[var(--text-primary)]">
              {profile.education.degree}
            </p>
            <p className="text-sm text-[var(--text-secondary)]">
              {profile.education.institution}, {profile.education.location}
            </p>
            {profile.education.dates && (
              <p className="mt-1 text-xs text-[var(--text-tertiary)]">
                {profile.education.dates}
              </p>
            )}
            {profile.certifications.length > 0 && (
              <ul className="mt-6 space-y-2 border-t border-[var(--border)] pt-6">
                {profile.certifications.map((cert) => (
                  <li key={cert.name} className="text-sm text-[var(--text-secondary)]">
                    <span className="text-[var(--text-primary)]">{cert.name}</span>
                    <span className="text-[var(--text-tertiary)]"> — {cert.issuer}</span>
                  </li>
                ))}
              </ul>
            )}
          </Section>

          <Section index="04" label="How I work">
            <p className="mb-4 text-[15px] leading-[1.75] text-[var(--text-secondary)]">
              Evidence over claims. Build → measure → learn. Prefer systems with
              deterministic fallbacks and committed experiment records over feature
              demos. Constraints (timeouts, token budgets, cheap gates) are design
              inputs.
            </p>
            <p className="text-sm">
              <Link
                href="/how-i-think"
                className="text-[var(--accent)] hover:opacity-80"
              >
                How I think →
              </Link>
            </p>
          </Section>

          <Section index="05" label="What I'm interested in">
            <dl className="space-y-5">
              {(
                [
                  'Machine Learning & AI',
                  'Backend Development',
                  'Infrastructure & DevOps',
                  'Testing & Observability',
                ] as const
              ).map((key) => (
                <div key={key} className="border-t border-[var(--border)] pt-4 first:border-0 first:pt-0">
                  <dt className="meta mb-2">{key}</dt>
                  <dd className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {profile.skills[key].join(' · ')}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-sm leading-relaxed text-[var(--text-tertiary)]">
              {profile.kaggle.note}
            </p>
          </Section>

          <section className="border-t border-[var(--border)] pt-12">
            <p className="meta mb-4">Contact</p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-[var(--accent)] hover:opacity-80"
                >
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${profile.phone.replace(/\s/g, '')}`}
                  className="text-[var(--text-secondary)] hover:text-[var(--accent)]"
                >
                  {profile.phone}
                </a>
              </li>
              <li>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-secondary)] hover:text-[var(--accent)]"
                >
                  GitHub ↗
                </a>
              </li>
              <li>
                <Link href="/resume" className="text-[var(--accent)] hover:opacity-80">
                  Resume →
                </Link>
              </li>
            </ul>
            <p className="mt-8 text-xs leading-relaxed text-[var(--text-tertiary)]">
              No formal employment is listed. This page presents project work,
              research, and applied ML — not invented job history.
            </p>
          </section>
        </div>
      </Container>
    </div>
  );
}
