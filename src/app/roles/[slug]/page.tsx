import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, FileText } from 'lucide-react';
import { ROLES, roleBySlug } from '@/content/roles';
import { pageMeta } from '@/lib/seo';

export function generateStaticParams() {
  return ROLES.map((r) => ({ slug: r.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const r = roleBySlug((await params).slug);
  return r ? pageMeta({ title: `${r.title}: interview prep, CV and portfolio guide`, description: r.oneLine, path: `/roles/${r.slug}` }) : {};
}

function Block({ title, items, mono }: { title: string; items: string[]; mono?: boolean }) {
  return (
    <div className="card reveal p-6">
      <p className="eyebrow">{title}</p>
      <ul className="mt-4 space-y-2.5">{items.map((x) => <li key={x} className={`flex gap-3 text-[15px] leading-relaxed ${mono ? 'rounded-xl bg-paper-sunk p-3' : ''}`}>{!mono && <span className="mt-[9px] h-1.5 w-1.5 flex-none rounded-full bg-lab-bright" />}{x}</li>)}</ul>
    </div>
  );
}

export default async function RolePage({ params }: { params: Promise<{ slug: string }> }) {
  const r = roleBySlug((await params).slug);
  if (!r) notFound();
  return (
    <>
      <div className="wrap pt-8"><Link href="/roles" className="inline-flex items-center gap-1.5 text-[14px] text-graphite-mute hover:text-graphite"><ArrowLeft className="h-4 w-4" />All roles</Link></div>
      <section className="wrap pb-8 pt-10">
        <p className="eyebrow reveal">Role guide</p>
        <h1 className="display reveal reveal-d1 mt-4 max-w-[18ch] text-[clamp(2.4rem,6vw,4.6rem)]">{r.title}</h1>
        <p className="reveal reveal-d2 mt-5 max-w-2xl text-[18px] leading-relaxed text-graphite-soft">{r.oneLine}</p>
        <p className="reveal reveal-d3 mt-3 text-[14px] text-graphite-mute">{r.examples}</p>
      </section>
      <section className="wrap grid gap-5 pb-8 md:grid-cols-2">
        <Block title="What the day looks like" items={r.day} />
        <Block title="Rounds to expect" items={r.rounds} />
        <Block title="What to show off" items={r.showOff} />
        <Block title="CV bullets that work (examples)" items={r.cvBullets} mono />
      </section>
      <section className="wrap grid gap-5 pb-24 md:grid-cols-[1.2fr_1fr]">
        <div className="card reveal p-6">
          <p className="eyebrow">Your prep plan</p>
          <ol className="mt-4 space-y-2">{r.prep.map((p, i) => <li key={p.href}><Link href={p.href} className="group flex items-center gap-3 rounded-xl border border-graphite-line px-4 py-3 hover:border-graphite"><span className="font-mono text-[12px] text-graphite-mute">{i + 1}</span><span className="flex-1 font-medium">{p.label}</span><ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></Link></li>)}</ol>
          <p className="mt-5 text-[14px] leading-relaxed text-graphite-soft"><span className="font-semibold text-graphite">Portfolio project: </span>{r.portfolio}</p>
        </div>
        <div className="reveal flex flex-col rounded-[22px] bg-graphite p-6 text-paper">
          <p className="eyebrow !text-paper/60">CV keywords for this role</p>
          <div className="mt-4 flex flex-wrap gap-2">{r.keywords.map((k) => <span key={k} className="rounded-full border border-paper/20 px-3 py-1 text-[13px]">{k}</span>)}</div>
          <p className="mt-4 text-[14px] text-paper/70">Use the ones that are true for you, in context, inside bullets that show a result.</p>
          <Link href={`/cv?role=${r.slug}`} className="btn-lab mt-auto self-start"><FileText className="h-4 w-4" />Build a CV for this role</Link>
        </div>
      </section>
    </>
  );
}
