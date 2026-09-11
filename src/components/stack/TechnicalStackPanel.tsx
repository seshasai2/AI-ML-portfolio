'use client';

import Link from 'next/link';
import { useId, useState } from 'react';
import {
  stackCategories,
  visibleStackItems,
  projectTitles,
  flagshipProjectCount,
  type StackItem,
} from '@/data/stack';
import { cn } from '@/lib/utils';

export function TechnicalStackPanel({ className }: { className?: string }) {
  const items = visibleStackItems();
  const [activeId, setActiveId] = useState<string | null>(null);
  const panelId = useId();
  const active = activeId ? items.find((i) => i.id === activeId) : null;

  return (
    <section
      aria-labelledby={`${panelId}-heading`}
      className={cn('border border-[var(--border)] bg-[var(--surface)]', className)}
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] px-5 py-4 sm:px-6">
        <div>
          <p className="meta mb-2">Instrumentation</p>
          <h2 id={`${panelId}-heading`} className="display text-3xl sm:text-4xl">
            Technical stack
          </h2>
        </div>
        <p className="max-w-sm text-sm text-[var(--text-tertiary)]">
          Select a technology to see where it is used. Counts come from flagship project metadata —
          not self-rated proficiency.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-8 divide-y divide-[var(--border)]">
          {stackCategories.map((cat) => {
            const catItems = items.filter((i) => i.category === cat.id);
            if (!catItems.length) return null;
            return (
              <div key={cat.id} className="px-5 py-5 sm:px-6">
                <p className="meta mb-4">{cat.label}</p>
                <ul className="space-y-3" role="list">
                  {catItems.map((item) => {
                    const n = flagshipProjectCount(item);
                    const countLabel =
                      n === 0
                        ? 'Resume evidence'
                        : n === 1
                          ? '1 project'
                          : `${n} projects`;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveId((prev) => (prev === item.id ? null : item.id))
                          }
                          onMouseEnter={() => setActiveId(item.id)}
                          onFocus={() => setActiveId(item.id)}
                          aria-pressed={activeId === item.id}
                          className={cn(
                            'group flex w-full flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-left focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]',
                            activeId === item.id ? 'text-[var(--accent)]' : 'text-[var(--text-primary)]'
                          )}
                        >
                          <span className="font-mono text-sm tracking-wide group-hover:text-[var(--accent)]">
                            {item.name}
                          </span>
                          <span className="font-mono text-[11px] text-[var(--text-tertiary)]">
                            {countLabel}
                            <span className="mx-1.5 text-[var(--border-strong)]">·</span>
                            {item.role}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>

        <aside
          className="border-t border-[var(--border)] lg:col-span-4 lg:border-l lg:border-t-0"
          aria-live="polite"
        >
          <div className="instrument-header">
            <span>Evidence link</span>
            <span>{active ? 'Selected' : 'Idle'}</span>
          </div>
          <div className="min-h-[240px] p-5 sm:p-6">
            {active ? <ActiveEvidence item={active} /> : (
              <p className="text-sm leading-relaxed text-[var(--text-tertiary)]">
                Hover or focus a technology to map it to flagship projects with usage context.
              </p>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}

function ActiveEvidence({ item }: { item: StackItem }) {
  const projects = item.projects.filter((p) => p !== 'portfolio');
  const includesPortfolio = item.projects.includes('portfolio');
  const n = flagshipProjectCount(item);

  return (
    <div>
      <p className="meta mb-1 text-[var(--accent)]">{item.name}</p>
      <p className="mb-1 font-mono text-[11px] text-[var(--text-secondary)]">
        {n === 0 ? 'Resume evidence' : `${n} project${n === 1 ? '' : 's'}`} · {item.role}
      </p>
      <p className="mb-5 font-mono text-[11px] text-[var(--text-tertiary)]">{item.evidence}</p>
      <p className="meta mb-3">Used in</p>
      {projects.length === 0 && !includesPortfolio ? (
        <p className="text-sm text-[var(--text-secondary)]">
          Listed on the resume for applied ML coursework pipelines — not a flagship case study.
        </p>
      ) : (
        <ul className="space-y-3">
          {projects.map((slug) => (
            <li key={slug}>
              <Link
                href={`/work/${slug}`}
                className="text-sm text-[var(--text-primary)] hover:text-[var(--accent)]"
              >
                {projectTitles[slug] ?? slug}
              </Link>
              {item.projectRoles?.[slug] && (
                <p className="mt-0.5 text-xs text-[var(--text-tertiary)]">{item.projectRoles[slug]}</p>
              )}
            </li>
          ))}
          {includesPortfolio && (
            <li>
              <p className="text-sm text-[var(--text-secondary)]">This portfolio</p>
              {item.projectRoles?.portfolio && (
                <p className="mt-0.5 text-xs text-[var(--text-tertiary)]">{item.projectRoles.portfolio}</p>
              )}
            </li>
          )}
        </ul>
      )}
    </div>
  );
}
