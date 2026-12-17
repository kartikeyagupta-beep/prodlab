import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Info } from 'lucide-react';
import { CASES, caseBySlug, typeLabel, ILLUSTRATIVE_NOTE } from '@/content/cases';
import { CaseWorkspace } from '@/components/cases/CaseWorkspace';
import { JsonLd } from '@/components/JsonLd';
import { pageMeta, breadcrumbLd } from '@/lib/seo';

export function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const c = caseBySlug((await params).slug);
  if (!c) return {};
  return pageMeta({ title: `${c.title} (${c.company} PM case)`, description: `${typeLabel(c.type)} practice case: ${c.prompt}`, path: `/cases/${c.slug}` });
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const c = caseBySlug((await params).slug);
  if (!c) notFound();
  const related = CASES.filter((x) => x.type === c.type && x.slug !== c.slug).slice(0, 3);
  return (
    <>
      <div className="wrap pt-8"><Link href={`/cases?type=${c.type}`} className="inline-flex items-center gap-1.5 text-[14px] text-graphite-mute hover:text-graphite"><ArrowLeft className="h-4 w-4" />{typeLabel(c.type)} cases</Link></div>
      <article className="wrap grid gap-10 pb-24 pt-8 lg:grid-cols-[1fr_340px]">
        <div>
          <div className="reveal flex flex-wrap gap-2"><span className="chip">{c.company}</span><span className="chip">{typeLabel(c.type)}</span><span className="chip">{c.level}</span><span className="chip">{c.minutes} min</span></div>
          <h1 className="reveal reveal-d1 mt-5 text-[clamp(2rem,4.4vw,3.2rem)] font-semibold leading-[1.05] tracking-[-0.035em]">{c.title}</h1>
          <p className="reveal reveal-d2 mt-6 rounded-[22px] border-l-4 border-lab-bright bg-paper-raised p-6 text-[18px] leading-relaxed">{c.prompt}</p>
          <div className="reveal reveal-d2 mt-6">
            <p className="eyebrow">Context</p>
            <ul className="mt-3 space-y-2">{c.context.map((x) => <li key={x} className="text-[15px] leading-relaxed text-graphite-soft">{x}</li>)}</ul>
          </div>
          {c.numbers && (
            <div className="reveal mt-6 rounded-2xl bg-caution-wash p-5">
              <p className="flex items-center gap-2 text-[14px] font-semibold text-caution"><Info className="h-4 w-4" />{ILLUSTRATIVE_NOTE}</p>
              <dl className="mt-3 grid gap-2 sm:grid-cols-2">{c.numbers.map((n) => <div key={n.label}><dt className="text-[13px] text-graphite-mute">{n.label}</dt><dd className="font-mono text-[15px]">{n.value}</dd></div>)}</dl>
            </div>
          )}
          <div className="mt-10"><CaseWorkspace c={c} /></div>
        </div>
        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="card p-5">
            <p className="eyebrow">Likely follow-ups</p>
            <ul className="mt-3 space-y-3">{c.followUps.map((f) => <li key={f} className="text-[15px] leading-snug">{f}</li>)}</ul>
          </div>
          {related.length > 0 && (
            <div className="card p-5">
              <p className="eyebrow">More {typeLabel(c.type).toLowerCase()} cases</p>
              <ul className="mt-3 space-y-3">{related.map((r) => <li key={r.slug}><Link href={`/cases/${r.slug}`} className="text-[15px] font-medium leading-snug hover:text-lab">{r.title}</Link><p className="text-[13px] text-graphite-mute">{r.company}</p></li>)}</ul>
            </div>
          )}
          <p className="px-1 text-[12px] leading-relaxed text-graphite-mute">Practice question only. It does not say {c.company} has this problem or plan, and {c.company} has not reviewed or endorsed it.</p>
        </aside>
      </article>
      <JsonLd data={breadcrumbLd([['Cases', '/cases'], [c.title, `/cases/${c.slug}`]])} />
    </>
  );
}
