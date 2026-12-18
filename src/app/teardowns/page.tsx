import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { TEARDOWNS } from '@/content/teardowns';
import { Phone } from '@/components/teardowns/Phone';
import { PageHead } from '@/components/PageHead';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Product teardowns: the psychology behind Indian app patterns',
  description: 'Follow a user screen by screen through quick commerce, UPI payments, home services and card rewards, with the principle behind each design choice and what a PM would measure.',
  path: '/teardowns'
});

export default function Teardowns() {
  return (
    <>
      <PageHead eyebrow="Teardowns" title="why products work, screen by screen" body="Follow one user through a flow you use every week. See what they think at each step, the principle behind the design, and the number a PM would watch." />
      <section className="wrap grid gap-6 pb-24 md:grid-cols-2">
        {TEARDOWNS.map((t, i) => (
          <Link key={t.slug} href={`/teardowns/${t.slug}`} className={`card reveal reveal-d${(i % 2) + 1} group grid overflow-hidden transition hover:-translate-y-1 hover:shadow-[0_24px_40px_-24px_rgba(20,22,26,.3)] sm:grid-cols-[1fr_200px]`}>
            <div className="flex flex-col p-6">
              <p className="eyebrow">{t.panels.length} screens {'\u00b7'} {t.pattern}</p>
              <h2 className="mt-3 text-[22px] font-semibold leading-tight tracking-tight">{t.title}</h2>
              <p className="mt-2 text-[14px] leading-relaxed text-graphite-mute">{t.seenIn}</p>
              <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[14px] font-semibold">Read the teardown<ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
            </div>
            <div className="hidden h-[260px] overflow-hidden bg-paper-sunk pt-6 sm:block"><div className="origin-top scale-[.62]"><Phone blocks={t.panels[0].screen} /></div></div>
          </Link>
        ))}
      </section>
    </>
  );
}
