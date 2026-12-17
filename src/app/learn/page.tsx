import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PATHS, RESOURCES, resourceById } from '@/content/library';
import { PageHead } from '@/components/PageHead';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Free product management learning paths',
  description: 'Hand-picked free lectures and essays on product management from Y Combinator, Stanford and leading product writers, in four short paths with an exercise after each.',
  path: '/learn'
});

export default function Learn() {
  return (
    <>
      <PageHead eyebrow="Learn" title="four paths, all free" body={`${RESOURCES.length} lectures and essays chosen from what product people actually recommend. Each comes with our own note on why it matters and one small task.`} />
      <section className="wrap grid gap-5 pb-24 md:grid-cols-2">
        {PATHS.map((p, i) => (
          <Link key={p.slug} href={`/learn/${p.slug}`} className={`card reveal reveal-d${(i % 3) + 1} group flex flex-col p-7 transition hover:-translate-y-1 hover:shadow-[0_24px_40px_-24px_rgba(20,22,26,.3)]`}>
            <p className="eyebrow">Path {i + 1} {"\u00b7"} {p.items.length} lessons</p>
            <h2 className="mt-3 text-[28px] font-semibold lowercase leading-tight tracking-[-0.03em]">{p.title}</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-graphite-soft">{p.blurb}</p>
            <ul className="mt-5 space-y-1.5">
              {p.items.slice(0, 3).map((id) => (
                <li key={id} className="truncate text-[14px] text-graphite-mute">{resourceById(id)!.title}</li>
              ))}
              {p.items.length > 3 && <li className="text-[14px] text-graphite-mute">and {p.items.length - 3} more</li>}
            </ul>
            <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[15px] font-semibold">Start the path<ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
          </Link>
        ))}
      </section>
    </>
  );
}
