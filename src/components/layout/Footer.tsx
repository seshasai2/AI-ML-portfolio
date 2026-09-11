import Link from 'next/link';
import { profile } from '@/data/profile';

export function Footer() {
  return (
    <footer className="mt-28 border-t border-[var(--border)] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="display text-lg text-[var(--text-primary)] mb-2">{profile.name}</p>
            <p className="caption max-w-sm">{profile.headline}</p>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <Link
              href="/contact"
              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              Contact
            </Link>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
            >
              GitHub
            </a>
            <Link
              href="/resume"
              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              Resume
            </Link>
            <a
              href={`mailto:${profile.email}`}
              className="text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors"
            >
              {profile.email}
            </a>
          </div>
        </div>
        <p className="mt-10 caption border-t border-[var(--border)] pt-6 max-w-2xl">
          Every important claim is traceable to a repository, benchmark file, or resume entry.
          Demo provenance is labelled explicitly.
        </p>
      </div>
    </footer>
  );
}
