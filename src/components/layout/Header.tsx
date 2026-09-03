'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/#work', label: 'Work' },
  { href: '/demos', label: 'Demos' },
  { href: '/engineering', label: 'Engineering' },
  { href: '/about', label: 'About' },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-14 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-sm">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="font-mono text-sm font-semibold tracking-[0.2em] text-[var(--text-primary)] uppercase">
          Seshasai
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
          {navLinks.map(({ href, label }) => {
            const active = pathname === href || (href !== '/' && pathname.startsWith(href.replace('/#work', '/projects')));
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'text-sm transition-colors',
                  active
                    ? 'text-[var(--accent)] border-b border-[var(--accent)] pb-0.5'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                )}
              >
                {label}
              </Link>
            );
          })}
          <a
            href="https://github.com/seshasai2"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors ml-2"
          >
            
            <span>GitHub</span>
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>
      </div>

      {/* Mobile sheet */}
      {open && (
        <div className="fixed inset-0 z-50 bg-[var(--bg)] flex flex-col p-6">
          <div className="flex items-center justify-between mb-8">
            <span className="font-mono text-sm font-semibold tracking-[0.2em] uppercase text-[var(--text-primary)]">Seshasai</span>
            <button onClick={() => setOpen(false)} aria-label="Close menu">
              <X size={22} className="text-[var(--text-secondary)]" />
            </button>
          </div>
          <nav className="flex flex-col gap-5">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="text-xl font-medium text-[var(--text-primary)]"
              >
                {label}
              </Link>
            ))}
            <a
              href="https://github.com/seshasai2"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xl font-medium text-[var(--text-primary)]"
            >
              GitHub ↗
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
