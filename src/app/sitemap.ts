import { MetadataRoute } from 'next';
import { allProjects } from '@/data/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://seshasai.vercel.app';
  const projectRoutes = allProjects.map((p) => ({
    url: `${base}/projects/${p.slug}`,
    lastModified: new Date(),
  }));
  return [
    { url: base, lastModified: new Date() },
    { url: `${base}/projects`, lastModified: new Date() },
    { url: `${base}/demos`, lastModified: new Date() },
    { url: `${base}/demos/policy-gate`, lastModified: new Date() },
    { url: `${base}/demos/grounding`, lastModified: new Date() },
    { url: `${base}/demos/pareto`, lastModified: new Date() },
    { url: `${base}/engineering`, lastModified: new Date() },
    { url: `${base}/about`, lastModified: new Date() },
    ...projectRoutes,
  ];
}
