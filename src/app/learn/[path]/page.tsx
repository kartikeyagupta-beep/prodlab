import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PATHS, pathBySlug, resourceById } from '@/content/library';
import { ResourceCard } from '@/components/learn/ResourceCard';
import { PageHead } from '@/components/PageHead';
import { PathProgress } from '@/components/Progress';
import { JsonLd } from '@/components/JsonLd';
import { pageMeta, breadcrumbLd } from '@/lib/seo';

export function generateStaticParams() {
  return PATHS.map((p) => ({ path: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ path: string }> }) {
  const p = pathBySlug((await params).path);
  if (!p) return {};
  return pageMeta({ title: `${p.title}: free PM learning path`, description: `${p.blurb} ${p.outcome}`, path: `/learn/${p.slug}` });
}

export default async function PathPage({ params }: { params: Promise<{ path: string }> }) {
  const p = pathBySlug((await params).path);
  if (!p) notFound();
  const idx = PATHS.indexOf(p);
  const next = PATHS[idx + 1];
  return (
    <>
      <div className="wrap pt-8"><Link href="/learn" className="inline-flex items-center gap-1.5 text-[14px] text-graphite-mute hover:text-graphite"><ArrowLeft className="h-4 w-4" />All paths</Link></div>
      <PageHead eyebrow={`Path ${idx + 1} of ${PATHS.length}`} title={p.title} body={p.blurb}>
        <p className="reveal reveal-d3 mt-5 inline-flex rounded-full bg-lab-wash px-4 py-2 text-[14px] text-lab">By the end: {p.outcome}</p>
        <PathProgress ids={p.items} />
      </PageHead>
      <section className="wrap space-y-5 pb-12">
        {p.items.map((id, i) => <ResourceCard key={id} r={resourceById(id)!} n={i + 1} />)}
      </section>
      <section className="wrap pb-24">
        <div className="card reveal flex flex-wrap items-center justify-between gap-5 p-7">
          <div>
            <p className="eyebrow">Now use it</p>
            <p className="mt-2 text-xl font-semibold">{p.practice.label}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href={p.practice.href} className="btn-primary">Practise<ArrowRight className="h-4 w-4" /></Link>
            {next && <Link href={`/learn/${next.slug}`} className="btn-ghost">Next path: {next.title}</Link>}
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbLd([['Learn', '/learn'], [p.title, `/learn/${p.slug}`]])} />
    </>
  );
}
