import type { MetadataRoute } from 'next';
import { CANONICAL_SET, abs } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  if (!CANONICAL_SET) return { rules: { userAgent: '*', disallow: '/' } };
  return { rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/signin', '/dashboard', '/account', '/p/'] }, sitemap: abs('/sitemap.xml') };
}
