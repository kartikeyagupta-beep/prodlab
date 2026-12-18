import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CONCEPTS, conceptBySlug } from '@/content/concepts';
import { ConceptTool, Quiz } from '@/components/concepts/ConceptTools';
import { JsonLd } from '@/components/JsonLd';
import { DoneToggle } from '@/components/Progress';
import { pageMeta, breadcrumbLd } from '@/lib/seo';

export function generateStaticParams() {
  return CONCEPTS.map((c) => ({ slug: c.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const c = conceptBySlug((await params).slug);
  return c ? pageMeta({ title: `${c.title}: explained with a tool`, description: c.oneLine, path: `/concepts/${c.slug}` }) : {};
}

export default async function ConceptPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = conceptBySlug((await params).slug);
  if (!c) notFound();
  const i = CONCEPTS.indexOf(c);
  const next = CONCEPTS[i + 1];
  return (
    <>
      <div className="wrap pt-8"><Link href="/concepts" className="inline-flex items-center gap-1.5 text-[14px] text-graphite-mute hover:text-graphite"><ArrowLeft className="h-4 w-4" />All concepts</Link></div>
      <article className="wrap grid gap-10 pb-24 pt-8 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <p className="eyebrow reveal">Concept {i + 1} of {CONCEPTS.length}</p>
          <h1 className="reveal reveal-d1 mt-3 text-[clamp(2.2rem,5vw,3.6rem)] font-semibold lowercase leading-[1] tracking-[-0.04em]">{c.title}</h1>
          <p className="reveal reveal-d2 mt-5 text-[19px] leading-relaxed">{c.oneLine}</p>
          <div className="reveal reveal-d2 mt-6 space-y-4 text-[16px] leading-relaxed text-graphite-soft">{c.body.map((p) => <p key={p}>{p}</p>)}</div>
          <div className="reveal mt-6 rounded-2xl bg-signal-wash p-5"><p className="text-[13px] font-semibold text-signal">In interviews</p><p className="mt-1.5 text-[15px] leading-relaxed">{c.inInterviews}</p></div>
          <div className="mt-6"><DoneToggle kind="concepts" id={c.slug} label="Mark as learned" /></div>
          <div className="mt-6 flex flex-wrap gap-2">{c.related.map((r) => <Link key={r.href + r.label} href={r.href} className="chip !px-4 !py-2 hover:border-graphite">{r.label}</Link>)}</div>
        </div>
        <div className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="card p-5 sm:p-6"><p className="eyebrow mb-4">Try it</p><ConceptTool id={c.tool} /></div>
          <div className="card p-5 sm:p-6"><p className="eyebrow mb-4">Quick check</p><Quiz checks={c.checks} /></div>
          {next && <Link href={`/concepts/${next.slug}`} className="btn-primary w-full">Next: {next.title}<ArrowRight className="h-4 w-4" /></Link>}
        </div>
      </article>
      <JsonLd data={breadcrumbLd([['Concepts', '/concepts'], [c.title, `/concepts/${c.slug}`]])} />
    </>
  );
}
