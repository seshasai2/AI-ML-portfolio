import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://ai-ml-portfolio-silk.vercel.app/sitemap.xml',
  };
}
