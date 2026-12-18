import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CONCEPTS } from '@/content/concepts';
import { PageHead } from '@/components/PageHead';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Product management concepts, learned with interactive tools',
  description: 'North star metrics, funnels, retention, RICE, A/B tests, unit economics, estimation, jobs to be done, product-market fit and AI evaluation, each with a tool you can play with.',
  path: '/concepts'
});

export default function Concepts() {
  return (
    <>
      <PageHead eyebrow="Concepts" title="learn it by changing the numbers" body={`${CONCEPTS.length} core product ideas. Each is a short read, a tool you can play with, and a quick check.`} />
      <section className="wrap grid gap-5 pb-24 sm:grid-cols-2 lg:grid-cols-3">
        {CONCEPTS.map((c, i) => (
          <Link key={c.slug} href={`/concepts/${c.slug}`} className={`card reveal reveal-d${(i % 3) + 1} group flex flex-col p-6 transition hover:-translate-y-1 hover:shadow-[0_24px_40px_-24px_rgba(20,22,26,.3)]`}>
            <p className="eyebrow">{String(i + 1).padStart(2, '0')} {'\u00b7'} {c.minutes} min</p>
            <h2 className="mt-3 text-[22px] font-semibold leading-tight tracking-tight">{c.title}</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-graphite-mute">{c.oneLine}</p>
            <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[14px] font-semibold">Open<ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
          </Link>
        ))}
      </section>
    </>
  );
}
