import Link from 'next/link';
import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { DemoBadge } from '@/components/ui/DemoBadge';
import { Chip } from '@/components/ui/Chip';
import { allProjects } from '@/data/projects';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'All projects by Seshasai — featured platforms, supporting work, and applied ML.',
};

const featured = allProjects.filter((p) => p.tier === 1);
const supporting = allProjects.filter((p) => p.tier === 2);

export default function ProjectsPage() {
  return (
    <div className="py-12">
      <Container>
        <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-2">Projects</h1>
        <p className="text-[var(--text-secondary)] mb-12">Full index of platforms, products, and experiments.</p>

        <section className="mb-12">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-tertiary)] mb-6">Featured — Tier 1</h2>
          <div className="space-y-4">
            {featured.map((p) => (
              <Link key={p.slug} href={`/projects/${p.slug}`} className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 hover:border-[var(--border-strong)] transition-colors">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <DemoBadge type={p.demoType} />
                    <span className="text-xs text-[var(--text-tertiary)]">{p.category}</span>
                  </div>
                  <h3 className="text-base font-semibold text-[var(--text-primary)] mb-0.5">{p.title}</h3>
                  <p className="text-sm text-[var(--text-secondary)]">{p.tagline}</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {p.technologies.slice(0, 4).map((t) => <Chip key={t} label={t} />)}
                </div>
              </Link>
            ))}
          </div>
        </section>

        {supporting.length > 0 && (
          <section>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-tertiary)] mb-6">Supporting — Tier 2</h2>
            <div className="space-y-4">
              {supporting.map((p) => (
                <Link key={p.slug} href={`/projects/${p.slug}`} className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 hover:border-[var(--border-strong)] transition-colors">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <DemoBadge type={p.demoType} />
                      <span className="text-xs text-[var(--text-tertiary)]">{p.category}</span>
                    </div>
                    <h3 className="text-base font-semibold text-[var(--text-primary)] mb-0.5">{p.title}</h3>
                    <p className="text-sm text-[var(--text-secondary)]">{p.tagline}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {p.technologies.slice(0, 4).map((t) => <Chip key={t} label={t} />)}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </Container>
    </div>
  );
}
