'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { profile } from '@/data/profile';

const navLinks = [
  { href: '/work', label: 'Work' },
  { href: '/research', label: 'Research' },
  { href: '/how-i-think', label: 'How I Think' },
  { href: '/about', label: 'About' },
  { href: '/resume', label: 'Resume' },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 h-14 border-b border-[var(--border)] bg-[var(--bg)]/95">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="display text-[0.875rem] tracking-tight text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          {profile.shortName}
        </Link>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          {navLinks.map(({ href, label }) => {
            const active = pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'text-[0.8125rem] tracking-wide transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]',
                  active
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                )}
              >
                {label}
              </Link>
            );
          })}
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[0.8125rem] text-[var(--text-tertiary)] hover:text-[var(--accent)] transition-colors ml-2"
          >
            GitHub
          </a>
        </nav>

        <button
          type="button"
          className="lg:hidden text-[var(--text-secondary)] hover:text-[var(--text-primary)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
        >
          <Menu size={20} />
        </button>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 bg-[var(--bg)] flex flex-col lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex h-14 items-center justify-between border-b border-[var(--border)] px-4 sm:px-6">
            <span className="display text-[0.875rem] text-[var(--text-secondary)]">
              {profile.shortName}
            </span>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu">
              <X size={20} className="text-[var(--text-secondary)]" />
            </button>
          </div>
          <nav className="flex flex-1 flex-col justify-between px-4 sm:px-6 py-10">
            <div className="flex flex-col gap-6">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="display text-2xl text-[var(--text-primary)] tracking-tight"
                >
                  {label}
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-4 border-t border-[var(--border)] pt-8">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)]"
              >
                GitHub ↗
              </a>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="text-sm text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
              >
                Contact
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
