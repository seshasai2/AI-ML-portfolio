import Link from 'next/link';

export function Footer() {
  return (
    <footer className="mt-24 border-t border-[var(--border)] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-tertiary)] mb-4">Navigation</h3>
            <ul className="space-y-2">
              {[['/', 'Home'], ['/projects', 'Projects'], ['/demos', 'Demos'], ['/engineering', 'Engineering'], ['/about', 'About']].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-tertiary)] mb-4">Selected Projects</h3>
            <ul className="space-y-2">
              {[['rag-inspector', 'RAGInspector'], ['agent-audit', 'AgentAudit'], ['inference-forge', 'InferenceForge'], ['capability-os', 'Capability OS'], ['atlas-insights', 'AtlasInsights']].map(([slug, name]) => (
                <li key={slug}>
                  <Link href={`/projects/${slug}`} className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">{name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-tertiary)] mb-4">Links</h3>
            <ul className="space-y-2">
              <li><a href="https://github.com/seshasai2" target="_blank" rel="noopener noreferrer" className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">GitHub ↗</a></li>
              <li><a href="mailto:seshasai@example.com" className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">Email</a></li>
            </ul>
          </div>
        </div>
        <p className="mt-8 text-xs text-[var(--text-tertiary)] border-t border-[var(--border)] pt-6">
          Every claim on this site is traceable to a repository. Demo types are labelled explicitly.
        </p>
      </div>
    </footer>
  );
}
