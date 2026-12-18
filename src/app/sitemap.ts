import type { MetadataRoute } from 'next';
import { abs } from '@/lib/seo';
import { PATHS } from '@/content/library';
import { CASES } from '@/content/cases';
import { CONCEPTS } from '@/content/concepts';
import { TEARDOWNS } from '@/content/teardowns';
import { ROLES } from '@/content/roles';

export default function sitemap(): MetadataRoute.Sitemap {
  const top = ['/privacy', '/', '/learn', '/concepts', '/teardowns', '/cases', '/questions', '/interview', '/studio', '/ai-lab', '/roles', '/cv', '/portfolio'];
  return [
    ...top.map((p) => ({ url: abs(p), priority: p === '/' ? 1 : 0.9 })),
    ...PATHS.map((p) => ({ url: abs(`/learn/${p.slug}`), priority: 0.8 })),
    ...CONCEPTS.map((c) => ({ url: abs(`/concepts/${c.slug}`), priority: 0.8 })),
    ...TEARDOWNS.map((t) => ({ url: abs(`/teardowns/${t.slug}`), priority: 0.8 })),
    ...ROLES.map((r) => ({ url: abs(`/roles/${r.slug}`), priority: 0.8 })),
    ...CASES.map((c) => ({ url: abs(`/cases/${c.slug}`), priority: 0.7 }))
  ];
}
