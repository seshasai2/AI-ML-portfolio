import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { StatBlock } from '@/components/ui/StatBlock';
import { DemoBadge } from '@/components/ui/DemoBadge';
import { Chip } from '@/components/ui/Chip';
import { SystemDiagram } from '@/components/diagram/SystemDiagram';
import { PolicyGateDemo } from '@/components/demos/PolicyGateDemo';
import { allProjects } from '@/data/projects';
import { capabilityGroups } from '@/data/capabilities';
import { principles } from '@/data/philosophy';

export const metadata: Metadata = {
  title: 'Seshasai — AI Infrastructure Engineer',
  description: 'Building the control planes that make AI systems observable, governable, and economical.',
};

const featuredProjects = allProjects.filter((p) => p.featured);

export default function HomePage() {
  return (
    <div className="py-16 space-y-24">
      <Container>
        {/* Section 1: Hero */}
        <section aria-labelledby="hero-heading" className="max-w-3xl">
          <h1 id="hero-heading" className="text-4xl sm:text-5xl font-bold leading-tight text-[var(--text-primary)] mb-6">
            Building the control planes that make AI systems{' '}
            <span className="text-[var(--accent)]">observable</span>,{' '}
            <span style={{ color: '#34D399' }}>governable</span>, and{' '}
            <span style={{ color: '#FBBF24' }}>economical</span>.
          </h1>
          <p className="text-lg text-[var(--text-secondary)] mb-8 leading-relaxed">
            Three platforms answering three questions about production AI — is the answer grounded, should the agent act, what does inference cost. Plus a live cross-platform product.
          </p>
          <div className="flex flex-wrap gap-3 mb-12">
            <Link href="#work" className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[var(--accent)] text-black font-semibold text-sm hover:opacity-90 transition-opacity">
              Explore the work
            </Link>
            <Link href="/demos/policy-gate" className="inline-flex items-center gap-2 px-5 py-2.5 rounded border border-[var(--border)] text-[var(--text-primary)] text-sm hover:border-[var(--accent)] transition-colors">
              Try a live demo →
            </Link>
          </div>
          <div className="flex flex-wrap gap-8 border-t border-[var(--border)] pt-8">
            <StatBlock value="6" label="full-stack platforms" />
            <StatBlock value="~250" label="test files" />
            <StatBlock value="34" label="Alembic migrations" />
            <StatBlock value="1" label="live deployment" />
          </div>
        </section>
      </Container>

      <Container>
        {/* Section 2: Reliability stack */}
        <section aria-labelledby="stack-heading">
          <h2 id="stack-heading" className="text-xs font-semibold uppercase tracking-widest text-[var(--text-tertiary)] mb-8">The Reliability Stack</h2>

          {/* Inline SVG connector */}
          <div className="mb-10 overflow-x-auto">
            <svg viewBox="0 0 600 60" width="100%" style={{ maxWidth: 600 }} aria-label="Request flow through observability, governance, and economics layers" role="img">
              <title>AI Reliability Stack</title>
              {[
                { x: 10, label: 'Agent Request', color: '#4F9CF9' },
                { x: 145, label: 'Observability', color: '#4F9CF9' },
                { x: 290, label: 'Governance', color: '#34D399' },
                { x: 420, label: 'Economics', color: '#FBBF24' },
                { x: 530, label: 'Output', color: '#9BA1AC' },
              ].map((item, i, arr) => (
                <g key={item.label}>
                  <rect x={item.x} y={15} width={100} height={28} rx={4} fill="#16191F" stroke={item.color} strokeWidth={1} />
                  <text x={item.x + 50} y={33} textAnchor="middle" fontSize={10} fill={item.color} fontWeight="600">{item.label}</text>
                  {i < arr.length - 1 && (
                    <line x1={item.x + 100} y1={29} x2={arr[i + 1].x} y2={29} stroke="#2E333D" strokeWidth={1.5} markerEnd="url(#arr)" />
                  )}
                </g>
              ))}
              <defs>
                <marker id="arr" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M0,0 L6,3 L0,6 Z" fill="#2E333D" />
                </marker>
              </defs>
            </svg>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { q: 'Can I trust this answer?', category: 'Observability', project: 'RAGInspector', desc: 'Sentence-level grounding attribution for RAG pipelines', slug: 'rag-inspector', color: 'var(--accent)' },
              { q: 'Should this agent act?', category: 'Governance', project: 'AgentAudit', desc: 'Permission, risk, and policy gates on every agent action', slug: 'agent-audit', color: '#34D399' },
              { q: 'What does this cost?', category: 'Economics', project: 'InferenceForge', desc: 'Pareto-optimal quantisation and GPU selection', slug: 'inference-forge', color: '#FBBF24' },
            ].map((col) => (
              <div key={col.slug} className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
                <p className="text-sm text-[var(--text-secondary)] italic mb-2">&ldquo;{col.q}&rdquo;</p>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)] mb-1">{col.category}</p>
                <Link href={`/projects/${col.slug}`} style={{ color: col.color }} className="text-base font-bold hover:opacity-80 transition-opacity">{col.project}</Link>
                <p className="text-sm text-[var(--text-secondary)] mt-1">{col.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </Container>

      <Container>
        {/* Section 3: Featured work */}
        <section id="work" aria-labelledby="work-heading">
          <h2 id="work-heading" className="text-xs font-semibold uppercase tracking-widest text-[var(--text-tertiary)] mb-10">Featured Work</h2>
          <div className="space-y-16">
            {featuredProjects.map((project, i) => (
              <div key={project.slug} className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? 'lg:[direction:rtl]' : ''}`}>
                {/* Visual */}
                <div className={`rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 overflow-hidden ${i % 2 === 1 ? 'lg:[direction:ltr]' : ''}`}>
                  {project.demoType === 'live' ? (
                    <div className="h-48 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 rounded-full border-2 border-[#34D399] flex items-center justify-center mx-auto mb-3">
                          <span className="text-[#34D399] text-2xl font-bold">⬡</span>
                        </div>
                        <p className="text-sm text-[#34D399] font-mono font-semibold">LIVE</p>
                        <p className="text-xs text-[var(--text-tertiary)] mt-1">22-dimension capability radar</p>
                      </div>
                    </div>
                  ) : (
                    <SystemDiagram nodes={project.architectureNodes} edges={project.architectureEdges} />
                  )}
                </div>

                {/* Text */}
                <div className={i % 2 === 1 ? 'lg:[direction:ltr]' : ''}>
                  <div className="flex items-center gap-2 mb-2">
                    <DemoBadge type={project.demoType} />
                    <span className="text-xs text-[var(--text-tertiary)] uppercase tracking-wider">{project.category}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-1">
                    <Link href={`/projects/${project.slug}`} className="hover:text-[var(--accent)] transition-colors">{project.title}</Link>
                  </h3>
                  <p className="text-[var(--text-secondary)] text-sm mb-4">{project.tagline}</p>

                  <div className="rounded border border-[var(--accent)]/20 bg-[var(--accent)]/5 p-3 mb-4">
                    <p className="text-xs font-semibold text-[var(--accent)] uppercase tracking-wider mb-1">Key Capability</p>
                    <p className="text-sm text-[var(--text-primary)]">{project.keyCapability}</p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.technologies.slice(0, 6).map((t) => <Chip key={t} label={t} />)}
                  </div>

                  {project.evidence && project.evidence.length > 0 && (
                    <p className="text-xs text-[var(--text-tertiary)] mb-4">
                      {project.evidence.slice(0, 3).map((e) => e.value).join(' · ')}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {project.demoComponent && (
                      <Link
                        href={`/demos/${project.demoComponent === 'PolicyGateDemo' ? 'policy-gate' : project.demoComponent === 'GroundingDemo' ? 'grounding' : 'pareto'}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[var(--accent)] text-black text-sm font-semibold hover:opacity-90 transition-opacity"
                      >
                        Try the demo
                      </Link>
                    )}
                    {project.links.live && (
                      <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#34D399] text-black text-sm font-semibold hover:opacity-90 transition-opacity">
                        <ExternalLink size={14} /> Live
                      </a>
                    )}
                    <Link href={`/projects/${project.slug}`} className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-[var(--border)] text-[var(--text-secondary)] text-sm hover:border-[var(--accent)] hover:text-[var(--text-primary)] transition-colors">
                      Read the breakdown
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </Container>

      <Container>
        {/* Section 4: Try it now */}
        <section aria-labelledby="demo-heading">
          <h2 id="demo-heading" className="text-2xl font-bold text-[var(--text-primary)] mb-2">See the governance gate in action</h2>
          <p className="text-[var(--text-secondary)] text-sm mb-6 max-w-2xl">
            The AgentAudit three-gate evaluator runs the project&apos;s real detection logic — ported from Python to TypeScript. Type a proposed agent action and see which gate fires and why.
          </p>
          <PolicyGateDemo />
        </section>
      </Container>

      <Container>
        {/* Section 5: Technical capabilities */}
        <section aria-labelledby="caps-heading">
          <h2 id="caps-heading" className="text-xs font-semibold uppercase tracking-widest text-[var(--text-tertiary)] mb-8">Technical Capabilities</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {capabilityGroups.map((group) => (
              <div key={group.name} className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
                <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-3">{group.name}</h3>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {group.items.slice(0, 6).map((item) => (
                    <Chip key={item} label={item} />
                  ))}
                  {group.items.length > 6 && (
                    <span className="text-xs text-[var(--text-tertiary)] self-center">+{group.items.length - 6} more</span>
                  )}
                </div>
                <p className="text-xs text-[var(--text-tertiary)]">{group.projects.join(', ')}</p>
              </div>
            ))}
          </div>
        </section>
      </Container>

      <Container>
        {/* Section 6: Engineering philosophy */}
        <section aria-labelledby="phil-heading">
          <h2 id="phil-heading" className="text-xs font-semibold uppercase tracking-widest text-[var(--text-tertiary)] mb-8">Engineering Philosophy</h2>
          <div className="space-y-8">
            {principles.map((p, i) => (
              <div key={i} className="grid grid-cols-1 lg:grid-cols-3 gap-6 border-b border-[var(--border)] pb-8 last:border-0">
                <div>
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">{p.title}</h3>
                </div>
                <div className="lg:col-span-2">
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-2">{p.explanation}</p>
                  <p className="text-xs text-[var(--text-tertiary)] font-mono">{p.evidence}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </Container>

      <Container>
        {/* Section 7: Supporting & experimental */}
        <section aria-labelledby="supporting-heading">
          <h2 id="supporting-heading" className="text-xs font-semibold uppercase tracking-widest text-[var(--text-tertiary)] mb-8">Supporting & Experimental</h2>

          {/* AtlasInsights card */}
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 mb-8">
            <div className="flex items-center gap-2 mb-2">
              <DemoBadge type="architecture" />
              <span className="text-xs text-[var(--text-tertiary)]">Release Engineering</span>
            </div>
            <h3 className="text-xl font-bold text-[var(--text-primary)] mb-1">
              <Link href="/projects/atlas-insights" className="hover:text-[var(--accent)] transition-colors">AtlasInsights</Link>
            </h3>
            <p className="text-sm text-[var(--text-secondary)] mb-4">AI-powered business intelligence with 91.14% line coverage, 89 pytest files, and a self-commissioned forensic audit scoring production readiness honestly.</p>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {['Python', 'FastAPI', 'Next.js 15', 'PostgreSQL', 'Gemini', 'Groq'].map((t) => <Chip key={t} label={t} />)}
            </div>
            <Link href="/projects/atlas-insights" className="text-sm text-[var(--accent)] hover:opacity-80">Read the breakdown →</Link>
          </div>

          {/* Applied ML table */}
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--surface-raised)]">
                  <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wide">Applied ML</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wide">Task</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wide">Approach</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wide">Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {[
                  { name: 'Health Predictor', task: 'Multi-disease classification', approach: 'sklearn classifiers + Streamlit', note: 'Live', link: 'https://health-predictor-seshasai.streamlit.app' },
                  { name: 'Fraud Detection', task: 'Transaction fraud', approach: 'XGBoost + SMOTE', note: 'Notebook' },
                  { name: 'Medical Imaging', task: 'Image classification', approach: 'CNN + transfer learning', note: 'Notebook' },
                  { name: 'Recommender System', task: 'Collaborative filtering', approach: 'Matrix factorisation', note: 'Notebook' },
                ].map((row) => (
                  <tr key={row.name}>
                    <td className="px-4 py-3 text-[var(--text-primary)] font-medium">
                      {row.link ? <a href={row.link} target="_blank" rel="noopener noreferrer" className="text-[var(--accent)] hover:opacity-80">{row.name} ↗</a> : row.name}
                    </td>
                    <td className="px-4 py-3 text-[var(--text-secondary)]">{row.task}</td>
                    <td className="px-4 py-3 text-[var(--text-secondary)]">{row.approach}</td>
                    <td className="px-4 py-3 text-xs text-[var(--text-tertiary)]">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </Container>

      <Container>
        {/* Section 8: GitHub */}
        <section aria-labelledby="github-heading">
          <h2 id="github-heading" className="text-xs font-semibold uppercase tracking-widest text-[var(--text-tertiary)] mb-6">GitHub</h2>
          <div className="flex items-center gap-3 mb-6">
            <a href="https://github.com/seshasai2" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[var(--accent)] hover:opacity-80 font-medium">
              github.com/seshasai2 ↗
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
            {[
              { name: 'Rag_inspector', visibility: 'public' },
              { name: 'agentaudit', visibility: 'private' },
              { name: 'inference_forge', visibility: 'private' },
              { name: 'workout-app', visibility: 'private' },
              { name: 'ATLAS', visibility: 'private' },
            ].map((repo) => (
              <div key={repo.name} className="flex items-center justify-between rounded border border-[var(--border)] px-3 py-2">
                <span className="text-sm font-mono text-[var(--text-primary)]">{repo.name}</span>
                <span className={`text-xs px-1.5 py-0.5 rounded ${repo.visibility === 'public' ? 'text-[#34D399] bg-[#34D399]/10' : 'text-[var(--text-tertiary)] bg-[var(--surface-raised)]'}`}>
                  {repo.visibility}
                </span>
              </div>
            ))}
          </div>
          <p className="text-xs text-[var(--text-tertiary)]">Public repositories are independently verifiable.</p>
        </section>
      </Container>

      <Container>
        {/* Section 9: Contact */}
        <section aria-labelledby="contact-heading" className="text-center py-12">
          <h2 id="contact-heading" className="text-2xl font-bold text-[var(--text-primary)] mb-3">Get in touch</h2>
          <p className="text-[var(--text-secondary)] mb-6">Available for senior engineering roles and consulting.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="https://github.com/seshasai2" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)] transition-colors text-sm">
              GitHub ↗
            </a>
          </div>
        </section>
      </Container>
    </div>
  );
}


