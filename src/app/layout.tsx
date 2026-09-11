import type { Metadata } from 'next';
import { Source_Sans_3, Source_Serif_4, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SkipLink } from '@/components/layout/SkipLink';
import { profile } from '@/data/profile';

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://ai-ml-portfolio-silk.vercel.app'),
  title: {
    template: `%s · ${profile.shortName}`,
    default: `${profile.shortName} — ${profile.headline}`,
  },
  description:
    'AI / ML Engineer & Systems Builder. Intelligent systems, ML infrastructure, RAG evaluation, AI governance, and research-oriented software — with evidence you can inspect.',
  openGraph: {
    siteName: profile.shortName,
    type: 'website',
    title: `${profile.shortName} — ${profile.headline}`,
    description:
      'Portfolio of AI/ML systems: RAG evaluation, agent governance, inference economics, and research labs.',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${profile.shortName} — ${profile.headline}`,
    description:
      'AI / ML Engineer & Systems Builder — projects, demos, and evidence-backed case studies.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${sourceSans.variable} ${sourceSerif.variable} ${ibmPlexMono.variable}`}
    >
      <body className="antialiased">
        <SkipLink />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
