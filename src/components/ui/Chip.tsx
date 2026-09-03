import { cn } from '@/lib/utils';

export function Chip({ label, className }: { label: string; className?: string }) {
  return (
    <span className={cn('inline-block font-mono text-xs px-2 py-0.5 rounded border border-[var(--border)] text-[var(--text-secondary)] bg-[var(--surface)]', className)}>
      {label}
    </span>
  );
}
