import { MetadataRoute } from 'next';
import { allProjects } from '@/data/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://ai-ml-portfolio-silk.vercel.app';
  const now = new Date();

  const workRoutes = allProjects.map((p) => ({
    url: `${base}/work/${p.slug}`,
    lastModified: now,
  }));

  const demoRoutes = allProjects.map((p) => ({
    url: `${base}/demos/${p.demoSlug}`,
    lastModified: now,
  }));

  const staticRoutes = [
    '',
    '/work',
    '/demos',
    '/research',
    '/how-i-think',
    '/kaggle',
    '/resume',
    '/about',
    '/contact',
    // Legacy redirects — kept for crawlers that may still reference old paths
    '/projects',
    '/engineering',
    '/demos/grounding',
    '/demos/policy-gate',
    '/demos/pareto',
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
  }));

  return [...staticRoutes, ...workRoutes, ...demoRoutes];
}
