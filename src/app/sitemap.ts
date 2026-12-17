import type { MetadataRoute } from 'next';
import { abs } from '@/lib/seo';
import { PATHS } from '@/content/library';
import { CASES } from '@/content/cases';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: abs('/'), priority: 1 },
    { url: abs('/learn'), priority: 0.9 },
    { url: abs('/cases'), priority: 0.9 },
    { url: abs('/interview'), priority: 0.9 },
    ...PATHS.map((p) => ({ url: abs(`/learn/${p.slug}`), priority: 0.8 })),
    ...CASES.map((c) => ({ url: abs(`/cases/${c.slug}`), priority: 0.7 }))
  ];
}
