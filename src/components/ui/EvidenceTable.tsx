import { Evidence, Provenance } from '@/data/types';

const provenanceLabel: Record<Provenance, string> = {
  'recorded-in-repo': 'In repo',
  'self-reported-readme': 'README',
  'verified-in-audit': 'Verified',
  resume: 'Resume',
  demonstration: 'Demo',
};

const provenanceColor: Record<Provenance, string> = {
  'recorded-in-repo': 'text-[var(--accent)] border-[var(--accent)]/30 bg-[var(--accent)]/10',
  'self-reported-readme': 'text-[var(--warn)] border-[var(--warn)]/30 bg-[var(--warn)]/10',
  'verified-in-audit': 'text-[#34D399] border-[#34D399]/30 bg-[#34D399]/10',
  resume: 'text-[var(--text-tertiary)] border-[var(--border)] bg-[var(--surface-raised)]',
  demonstration: 'text-[#60A5FA] border-[#60A5FA]/30 bg-[#60A5FA]/10',
};

export function EvidenceTable({ items }: { items: Evidence[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="border-b border-[var(--border)]">
            <th className="text-left py-2 pr-4 text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wide">Claim</th>
            <th className="text-left py-2 pr-4 text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wide">Value</th>
            <th className="text-left py-2 pr-4 text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wide">Provenance</th>
            <th className="text-left py-2 text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wide">File</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => (
            <tr key={i} className="border-b border-[var(--border)] last:border-0">
              <td className="py-2 pr-4 text-[var(--text-primary)]">{item.claim}</td>
              <td className="py-2 pr-4 font-mono text-[var(--text-primary)]">{item.value}</td>
              <td className="py-2 pr-4">
                <span className={`inline-block rounded border px-1.5 py-0.5 text-xs font-medium ${provenanceColor[item.provenance]}`}>
                  {provenanceLabel[item.provenance]}
                </span>
              </td>
              <td className="py-2 text-xs text-[var(--text-tertiary)] font-mono">{item.file || ''}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
