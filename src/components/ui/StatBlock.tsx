import { cn } from '@/lib/utils';

export function StatBlock({ value, label, className }: { value: string; label: string; className?: string }) {
  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <span className="font-mono text-2xl font-semibold text-[var(--accent)]">{value}</span>
      <span className="text-xs text-[var(--text-secondary)]">{label}</span>
    </div>
  );
}
