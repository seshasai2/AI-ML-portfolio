import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { profile } from '@/data/profile';
import { resumeMeta } from '@/data/resume';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Email, phone, GitHub, and LinkedIn.',
};

export default function ContactPage() {
  return (
    <div className="py-12 md:py-16">
      <Container className="max-w-2xl">
        <header className="mb-12 pb-8 border-b border-[var(--border)]">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--text-tertiary)] mb-3">
            Reach
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] mb-3">
            Contact
          </h1>
          <p className="text-[var(--text-secondary)] leading-relaxed">
            Direct contact only — no scheduling widgets.
          </p>
        </header>

        <dl className="space-y-6 text-sm">
          <div className="grid grid-cols-[5.5rem_1fr] gap-3 border-b border-[var(--border)] pb-5">
            <dt className="text-[10px] uppercase tracking-[0.16em] text-[var(--text-tertiary)] pt-0.5">
              Email
            </dt>
            <dd>
              <a href={`mailto:${resumeMeta.email}`} className="text-[var(--accent)] hover:opacity-80">
                {resumeMeta.email}
              </a>
            </dd>
          </div>
          <div className="grid grid-cols-[5.5rem_1fr] gap-3 border-b border-[var(--border)] pb-5">
            <dt className="text-[10px] uppercase tracking-[0.16em] text-[var(--text-tertiary)] pt-0.5">
              Phone
            </dt>
            <dd>
              <a
                href={`tel:${resumeMeta.phone.replace(/\s/g, '')}`}
                className="text-[var(--text-primary)]"
              >
                {resumeMeta.phone}
              </a>
            </dd>
          </div>
          <div className="grid grid-cols-[5.5rem_1fr] gap-3 border-b border-[var(--border)] pb-5">
            <dt className="text-[10px] uppercase tracking-[0.16em] text-[var(--text-tertiary)] pt-0.5">
              GitHub
            </dt>
            <dd>
              <a
                href={resumeMeta.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--text-secondary)] hover:text-[var(--accent)]"
              >
                {resumeMeta.github}
              </a>
            </dd>
          </div>
          <div className="grid grid-cols-[5.5rem_1fr] gap-3 border-b border-[var(--border)] pb-5">
            <dt className="text-[10px] uppercase tracking-[0.16em] text-[var(--text-tertiary)] pt-0.5">
              LinkedIn
            </dt>
            <dd>
              <a
                href={resumeMeta.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--text-secondary)] hover:text-[var(--accent)]"
              >
                {resumeMeta.linkedin}
              </a>
            </dd>
          </div>
          <div className="grid grid-cols-[5.5rem_1fr] gap-3">
            <dt className="text-[10px] uppercase tracking-[0.16em] text-[var(--text-tertiary)] pt-0.5">
              Location
            </dt>
            <dd className="text-[var(--text-secondary)]">{profile.location}</dd>
          </div>
        </dl>
      </Container>
    </div>
  );
}
