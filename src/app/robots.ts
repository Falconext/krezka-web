import type { MetadataRoute } from 'next';
import { BRAND } from '@/lib/branding';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/checkout'] },
    sitemap: `${BRAND.website}/sitemap.xml`,
  };
}
