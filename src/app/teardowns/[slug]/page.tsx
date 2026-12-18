import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, BarChart3 } from 'lucide-react';
import { TEARDOWNS, teardownBySlug } from '@/content/teardowns';
import { Phone, Face } from '@/components/teardowns/Phone';
import { JsonLd } from '@/components/JsonLd';
import { DoneToggle } from '@/components/Progress';
import { pageMeta, breadcrumbLd } from '@/lib/seo';

export function generateStaticParams() {
  return TEARDOWNS.map((t) => ({ slug: t.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const t = teardownBySlug((await params).slug);
  return t ? pageMeta({ title: `${t.title}: product teardown`, description: `${t.pattern}. ${t.intro}`, path: `/teardowns/${t.slug}` }) : {};
}

export default async function TeardownPage({ params }: { params: Promise<{ slug: string }> }) {
  const t = teardownBySlug((await params).slug);
  if (!t) notFound();
  const next = TEARDOWNS[(TEARDOWNS.indexOf(t) + 1) % TEARDOWNS.length];
  return (
    <>
      <div className="wrap pt-8"><Link href="/teardowns" className="inline-flex items-center gap-1.5 text-[14px] text-graphite-mute hover:text-graphite"><ArrowLeft className="h-4 w-4" />All teardowns</Link></div>
      <header className="wrap pb-6 pt-10 text-center">
        <p className="eyebrow reveal">{t.pattern}</p>
        <h1 className="display reveal reveal-d1 mx-auto mt-4 max-w-[18ch] text-[clamp(2.4rem,6vw,4.6rem)]">{t.title}</h1>
        <div className="reveal reveal-d2 mx-auto mt-8 flex max-w-xl items-center gap-4 rounded-[22px] bg-paper-raised p-5 text-left shadow-sm">
          <Face hue={(t.slug.length * 37) % 360} />
          <p className="text-[15px] leading-relaxed"><span className="font-semibold">Meet {t.persona.name}.</span> {t.persona.about}</p>
        </div>
        <p className="reveal reveal-d3 mx-auto mt-6 max-w-2xl text-[17px] leading-relaxed text-graphite-soft">{t.intro}</p>
      </header>

      <ol className="wrap relative space-y-20 py-16 md:space-y-28">
        <span className="absolute bottom-0 left-1/2 top-0 hidden w-px -translate-x-1/2 bg-graphite-line md:block" aria-hidden="true" />
        {t.panels.map((p, i) => (
          <li key={i} className="relative grid items-center gap-8 md:grid-cols-2 md:gap-16">
            <div className={`reveal ${i % 2 ? 'md:order-2' : ''}`}><Phone blocks={p.screen} /></div>
            <div className={`space-y-5 ${i % 2 ? 'md:order-1' : ''}`}>
              <p className="eyebrow reveal">Screen {i + 1} of {t.panels.length}</p>
              <div className="reveal reveal-d1 flex items-start gap-3">
                <Face hue={(t.slug.length * 37) % 360} />
                <p className="relative rounded-[20px] rounded-tl-md bg-paper-raised px-5 py-4 text-[17px] italic leading-relaxed shadow-sm">&ldquo;{p.thought}&rdquo;</p>
              </div>
              <div className="reveal reveal-d2 rounded-[22px] border-l-4 border-signal bg-signal-wash p-5">
                <p className="text-[13px] font-semibold uppercase tracking-wide text-signal">{p.principle}</p>
                <p className="mt-2 text-[15px] leading-relaxed">{p.explain}</p>
              </div>
              <p className="reveal reveal-d3 flex gap-2.5 text-[14px] leading-relaxed text-graphite-soft"><BarChart3 className="mt-0.5 h-4 w-4 flex-none text-lab" /><span><span className="font-semibold text-graphite">What a PM watches: </span>{p.pm}</span></p>
            </div>
          </li>
        ))}
      </ol>

      <section className="wrap pb-24">
        <div className="reveal rounded-[28px] bg-graphite p-8 text-paper sm:p-12">
          <h2 className="h2">what to take away</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">{t.takeaways.map((x, i) => <li key={x} className="flex gap-3 text-[16px] leading-relaxed"><span className="font-mono text-lab-bright">{String(i + 1).padStart(2, '0')}</span>{x}</li>)}</ul>
          <div className="mt-8 [&_button]:border-paper/30 [&_button]:text-paper"><DoneToggle kind="teardowns" id={t.slug} label="Mark as read" /></div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={t.practice.href} className="btn-lab">{t.practice.label}<ArrowRight className="h-4 w-4" /></Link>
            <Link href="/studio" className="btn border border-paper/30 text-paper hover:bg-paper/10">Redesign it in the studio</Link>
            <Link href={`/teardowns/${next.slug}`} className="btn border border-paper/30 text-paper hover:bg-paper/10">Next teardown</Link>
          </div>
          <p className="mt-8 text-[13px] text-paper/60">{t.seenIn} Screens are our own drawings of the pattern, not screenshots, and may differ from any app today.</p>
        </div>
      </section>
      <JsonLd data={breadcrumbLd([['Teardowns', '/teardowns'], [t.title, `/teardowns/${t.slug}`]])} />
    </>
  );
}
