'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { DemoBadge } from '@/components/ui/DemoBadge';
import { StatusBadge } from '@/components/ui/Badge';
import { OtherProject, Project, ProjectCategory } from '@/data/types';

const categoryLabels: Record<ProjectCategory, string> = {
  observability: 'Observability',
  governance: 'Governance',
  economics: 'Economics',
  systems: 'Systems',
  product: 'Product',
  'applied-ai': 'Applied AI',
  research: 'Research',
};

interface WorkIndexProps {
  projects: Project[];
  otherProjects: OtherProject[];
}

export function WorkIndex({ projects, otherProjects }: WorkIndexProps) {
  const categories = useMemo(
    () => [...new Set(projects.map((p) => p.category))].sort(),
    [projects],
  );
  const [filter, setFilter] = useState<ProjectCategory | 'all'>('all');

  const filtered = filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <section className="mb-20">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2 mb-10 text-xs">
          <span className="uppercase tracking-[0.18em] text-[var(--text-tertiary)]">Filter</span>
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`transition-colors ${
              filter === 'all'
                ? 'text-[var(--text-primary)]'
                : 'text-[var(--text-tertiary)] hover:text-[var(--text-secondary)]'
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`transition-colors ${
                filter === cat
                  ? 'text-[var(--text-primary)]'
                  : 'text-[var(--text-tertiary)] hover:text-[var(--text-secondary)]'
              }`}
            >
              {categoryLabels[cat]}
            </button>
          ))}
        </div>

        <ul className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {filtered.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/work/${p.slug}`}
                className="group grid grid-cols-1 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)_auto] gap-3 md:gap-8 py-7 md:py-8 hover:bg-[var(--surface)]/40 transition-colors -mx-2 px-2"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <DemoBadge type={p.demoType} />
                    <StatusBadge status={p.status} />
                  </div>
                  <h2 className="text-lg font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                    {p.title}
                  </h2>
                </div>
                <div className="min-w-0">
                  <p
                    className="text-[10px] uppercase tracking-[0.16em] mb-1.5"
                    style={{ color: p.accent ?? 'var(--text-tertiary)' }}
                  >
                    {p.trajectoryTheme}
                  </p>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{p.tagline}</p>
                </div>
                <div className="hidden md:flex items-center text-xs text-[var(--text-tertiary)] group-hover:text-[var(--accent)]">
                  →
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="other" className="scroll-mt-20">
        <h2 className="text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--text-tertiary)] mb-2">
          Other projects
        </h2>
        <p className="text-sm text-[var(--text-tertiary)] mb-8 max-w-xl">
          Applied ML work and earlier pipelines — breadth without crowding the flagship systems.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[640px]">
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th className="text-left py-3 pr-4 text-[10px] font-medium text-[var(--text-tertiary)] uppercase tracking-[0.16em]">
                  Project
                </th>
                <th className="text-left py-3 pr-4 text-[10px] font-medium text-[var(--text-tertiary)] uppercase tracking-[0.16em]">
                  Task
                </th>
                <th className="text-left py-3 pr-4 text-[10px] font-medium text-[var(--text-tertiary)] uppercase tracking-[0.16em]">
                  Approach
                </th>
                <th className="text-left py-3 text-[10px] font-medium text-[var(--text-tertiary)] uppercase tracking-[0.16em]">
                  Note
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {otherProjects.map((row) => (
                <tr key={row.name} className="text-[var(--text-tertiary)]">
                  <td className="py-3 pr-4 text-[var(--text-secondary)] font-medium">
                    {row.live ? (
                      <a
                        href={row.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[var(--accent)]"
                      >
                        {row.name} ↗
                      </a>
                    ) : row.github ? (
                      <a
                        href={row.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[var(--accent)]"
                      >
                        {row.name}
                      </a>
                    ) : (
                      row.name
                    )}
                  </td>
                  <td className="py-3 pr-4">{row.task}</td>
                  <td className="py-3 pr-4">{row.approach}</td>
                  <td className="py-3 text-xs">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
