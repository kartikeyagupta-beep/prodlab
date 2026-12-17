import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CASES, CASE_TYPES, typeLabel, type CaseType } from '@/content/cases';
import { PageHead } from '@/components/PageHead';
import { pageMeta } from '@/lib/seo';
import { cn } from '@/lib/utils';

export const metadata = pageMeta({
  title: 'Product management cases at Indian startups',
  description: 'Free PM interview cases set at Swiggy, CRED, Meesho, Zerodha, Blinkit and more: product sense, root cause, metrics, estimation, prioritisation, strategy and AI products.',
  path: '/cases'
});

const LEVEL_TONE = { Starter: 'bg-lab-wash text-lab', Core: 'bg-signal-wash text-signal', Stretch: 'bg-caution-wash text-caution' } as const;

export default async function Cases({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  const active = CASE_TYPES.find((t) => t.id === type)?.id as CaseType | undefined;
  const list = active ? CASES.filter((c) => c.type === active) : CASES;
  const blurb = active ? CASE_TYPES.find((t) => t.id === active)!.blurb : `${CASES.length} practice cases set at Indian startups. Public facts only; any number we invented is labelled illustrative.`;
  return (
    <>
      <PageHead eyebrow="Case library" title={active ? typeLabel(active) : 'real startups, real questions'} body={blurb} />
      <div className="wrap sticky top-[68px] z-30 -mt-2 bg-paper/90 py-3 backdrop-blur">
        <nav aria-label="Filter by round" className="flex gap-2 overflow-x-auto [scrollbar-width:none]">
          <Link href="/cases" className={cn('chip whitespace-nowrap !px-4 !py-2', !active && '!border-graphite !bg-graphite !text-paper')}>All ({CASES.length})</Link>
          {CASE_TYPES.map((t) => (
            <Link key={t.id} href={`/cases?type=${t.id}`} className={cn('chip whitespace-nowrap !px-4 !py-2', active === t.id && '!border-graphite !bg-graphite !text-paper')}>
              {t.label} ({CASES.filter((c) => c.type === t.id).length})
            </Link>
          ))}
        </nav>
      </div>
      <section className="wrap grid gap-5 pb-24 pt-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((c, i) => (
          <Link key={c.slug} href={`/cases/${c.slug}`} className={`card reveal reveal-d${(i % 3) + 1} group flex flex-col p-6 transition hover:-translate-y-1 hover:shadow-[0_24px_40px_-24px_rgba(20,22,26,.3)]`}>
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip">{c.company}</span>
              <span className={cn('rounded-full px-2.5 py-1 text-[12px] font-semibold', LEVEL_TONE[c.level])}>{c.level}</span>
            </div>
            <h2 className="mt-4 text-[19px] font-semibold leading-snug tracking-tight">{c.title}</h2>
            <p className="mt-2 line-clamp-3 text-[14px] leading-relaxed text-graphite-mute">{c.prompt}</p>
            <div className="mt-auto flex items-center justify-between pt-5 text-[13px]">
              <span className="text-graphite-mute">{typeLabel(c.type)} {'\u00b7'} {c.minutes} min</span>
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </section>
    </>
  );
}
