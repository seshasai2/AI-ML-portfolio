import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { profile } from '@/data/profile';

export const metadata: Metadata = {
  title: 'Kaggle',
  description: 'Kaggle profile link — no competition rankings or medals claimed.',
};

export default function KagglePage() {
  return (
    <div className="py-12 md:py-16">
      <Container className="max-w-xl">
        <header className="mb-8 pb-8 border-b border-[var(--border)]">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--text-tertiary)] mb-3">
            Profile
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] mb-3">
            Kaggle
          </h1>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{profile.kaggle.note}</p>
        </header>
        <p className="text-sm mb-6">
          <a
            href={profile.kaggle.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--accent)] hover:opacity-80"
          >
            @{profile.kaggle.username} → {profile.kaggle.profileUrl.replace('https://', '')}
          </a>
        </p>
        <p className="text-xs text-[var(--text-tertiary)] leading-relaxed">
          No rankings, medals, or placements are claimed here.
        </p>
      </Container>
    </div>
  );
}
