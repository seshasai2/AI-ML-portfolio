import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { PrintButton } from '@/components/ui/PrintButton';
import {
  resumeMeta,
  resumeSummary,
  resumeEducation,
  resumeSkills,
  resumeProjects,
  resumeResearch,
  resumeCertifications,
  resumeNotes,
} from '@/data/resume';

export const metadata: Metadata = {
  title: 'Resume',
  description: 'One-page ATS resume — education, skills, systems projects, and research.',
};

function PaperHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-800 border-b border-neutral-800 pb-1 mb-3 mt-5 font-sans">
      {children}
    </h2>
  );
}

export default function ResumePage() {
  return (
    <div className="py-12 md:py-16">
      <Container className="max-w-3xl">
        <div className="no-print flex flex-wrap items-center gap-3 mb-8">
          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center px-4 py-2 text-sm font-medium border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
          >
            Download PDF
          </a>
          <PrintButton className="inline-flex items-center px-4 py-2 text-sm font-medium border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer" />
          <p className="text-xs text-[var(--text-tertiary)] w-full sm:w-auto sm:ml-2">
            Document preview — print or download the PDF for ATS submission.
          </p>
        </div>

        <article className="resume-paper bg-[#faf9f6] text-neutral-900 shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_24px_48px_-12px_rgba(0,0,0,0.45)] px-8 sm:px-12 py-10 sm:py-12 print:shadow-none print:px-0 print:py-0 font-sans">
          <header className="text-center mb-6 pb-1">
            <h1 className="text-2xl sm:text-[1.65rem] font-semibold tracking-tight text-neutral-950 mb-1.5 font-display">
              {resumeMeta.name}
            </h1>
            <p className="text-[13px] font-medium text-neutral-800 mb-0.5">{resumeMeta.titleLine}</p>
            <p className="text-[12px] text-neutral-600 mb-2">{resumeMeta.titleFocus}</p>
            <p className="text-[12px] text-neutral-600 leading-relaxed">
              {resumeMeta.location}
              <span className="mx-1.5 text-neutral-400">·</span>
              <a
                href={`mailto:${resumeMeta.email}`}
                className="text-neutral-700 underline-offset-2 hover:underline"
              >
                {resumeMeta.email}
              </a>
              <span className="mx-1.5 text-neutral-400">·</span>
              <a href={`tel:${resumeMeta.phone.replace(/\s/g, '')}`} className="text-neutral-700">
                {resumeMeta.phone}
              </a>
            </p>
            <p className="text-[12px] text-neutral-600 mt-1">
              <a
                href={resumeMeta.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline underline-offset-2"
              >
                {resumeMeta.github}
              </a>
              <span className="mx-1.5 text-neutral-400">·</span>
              <a
                href={resumeMeta.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline underline-offset-2"
              >
                {resumeMeta.linkedin}
              </a>
            </p>
          </header>

          <section>
            <PaperHeading>Summary</PaperHeading>
            <p className="text-[13px] leading-relaxed text-neutral-800">{resumeSummary}</p>
          </section>

          <section>
            <PaperHeading>Education</PaperHeading>
            <div className="flex flex-wrap justify-between gap-x-4 gap-y-1">
              <div>
                <p className="text-[13px] font-semibold text-neutral-900">{resumeEducation.degree}</p>
                <p className="text-[12px] text-neutral-700">
                  {resumeEducation.institution}, {resumeEducation.location}
                </p>
              </div>
              {resumeEducation.dates && (
                <p className="text-[12px] text-neutral-600 shrink-0">{resumeEducation.dates}</p>
              )}
            </div>
          </section>

          <section>
            <PaperHeading>Technical Skills</PaperHeading>
            <dl className="space-y-2 text-[12.5px]">
              {resumeSkills.map((row) => (
                <div key={row.label}>
                  <dt className="font-semibold text-neutral-900 inline">{row.label}: </dt>
                  <dd className="text-neutral-700 leading-snug inline">{row.items}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section>
            <PaperHeading>Projects</PaperHeading>
            <div className="space-y-4">
              {resumeProjects.map((p) => (
                <div key={p.name}>
                  <h3 className="text-[13px] font-semibold text-neutral-900">{p.name}</h3>
                  <p className="text-[11px] text-neutral-500 italic mb-1">{p.stack}</p>
                  <ul className="list-disc pl-4 space-y-1">
                    {p.bullets.map((b) => (
                      <li key={b} className="text-[12.5px] text-neutral-800 leading-snug">
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section>
            <PaperHeading>Research</PaperHeading>
            <div className="space-y-4">
              {resumeResearch.map((p) => (
                <div key={p.name}>
                  <h3 className="text-[13px] font-semibold text-neutral-900">
                    {p.name}
                    {p.statusNote && (
                      <span className="font-normal text-neutral-500"> — {p.statusNote}</span>
                    )}
                  </h3>
                  <p className="text-[11px] text-neutral-500 italic mb-1">{p.stack}</p>
                  <ul className="list-disc pl-4 space-y-1">
                    {p.bullets.map((b) => (
                      <li key={b} className="text-[12.5px] text-neutral-800 leading-snug">
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {resumeCertifications.length > 0 && (
            <section>
              <PaperHeading>Certifications</PaperHeading>
              <ul className="space-y-1">
                {resumeCertifications.map((c) => (
                  <li key={c.name} className="text-[12.5px] text-neutral-800">
                    <span className="font-semibold">{c.name}</span>
                    <span className="text-neutral-600"> — {c.issuer}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>

        <p className="no-print mt-6 text-xs text-[var(--text-tertiary)] leading-relaxed max-w-xl">
          Note: {resumeNotes.omitAtlasFromAts}
        </p>
      </Container>
    </div>
  );
}
