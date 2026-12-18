import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ROLES } from '@/content/roles';
import { PageHead } from '@/components/PageHead';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Product manager role guides: APM, growth, fintech, AI, marketplace, B2B SaaS',
  description: 'What each kind of PM does, what their interviews test, CV bullets that work, a portfolio project and a prep plan for each.',
  path: '/roles'
});

export default function Roles() {
  return (
    <>
      <PageHead eyebrow="Role guides" title="prepare for the role you want" body="Product roles differ a lot. Pick yours to see the day to day, the rounds, what to show off, CV bullets, a portfolio project and a prep plan." />
      <section className="wrap grid gap-5 pb-24 sm:grid-cols-2 lg:grid-cols-3">
        {ROLES.map((r, i) => (
          <Link key={r.slug} href={`/roles/${r.slug}`} className={`card reveal reveal-d${(i % 3) + 1} group flex flex-col p-6 transition hover:-translate-y-1 hover:shadow-[0_24px_40px_-24px_rgba(20,22,26,.3)]`}>
            <h2 className="text-[22px] font-semibold leading-tight tracking-tight">{r.title}</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-graphite-mute">{r.oneLine}</p>
            <p className="mt-4 text-[13px] text-graphite-soft">{r.rounds.join(' \u00b7 ')}</p>
            <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[14px] font-semibold">Open the guide<ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
          </Link>
        ))}
      </section>
    </>
  );
}
