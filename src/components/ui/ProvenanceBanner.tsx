import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ProvenanceBannerProps {
  children: ReactNode;
  className?: string;
}

export function ProvenanceBanner({ children, className }: ProvenanceBannerProps) {
  return (
    <div
      role="note"
      aria-label="Demonstration provenance"
      className={cn(
        'rounded border border-[var(--warn)]/30 bg-[var(--warn)]/10 px-4 py-3 text-xs leading-relaxed text-[var(--text-secondary)]',
        className,
      )}
    >
      <span className="mr-1.5 font-semibold uppercase tracking-wider text-[var(--warn)]">Provenance</span>
      {children}
    </div>
  );
}
