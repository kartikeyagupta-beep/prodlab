import { ArrowUpRight, BookOpen, GraduationCap, PlayCircle } from 'lucide-react';
import type { Resource } from '@/content/library';
import { DoneToggle } from '@/components/Progress';

export function ResourceCard({ r, n }: { r: Resource; n?: number }) {
  const Icon = r.kind === 'video' ? PlayCircle : r.kind === 'lecture' ? GraduationCap : BookOpen;
  return (
    <article className="card reveal grid gap-5 p-5 sm:grid-cols-[220px_1fr] sm:p-6">
      <a href={r.url} target="_blank" rel="noopener noreferrer" className="group relative block aspect-video overflow-hidden rounded-2xl bg-paper-sunk" aria-label={`Open ${r.title}`}>
        {r.youtubeId ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={`https://i.ytimg.com/vi/${r.youtubeId}/mqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover transition group-hover:scale-[1.03]" />
        ) : (
          <span className="flex h-full items-center justify-center bg-lab-wash"><Icon className="h-9 w-9 text-lab" /></span>
        )}
        {r.youtubeId && <PlayCircle className="absolute bottom-2.5 left-2.5 h-7 w-7 text-white drop-shadow" />}
      </a>
      <div className="min-w-0">
        <p className="eyebrow">{n ? `${String(n).padStart(2, '0')} \u00b7 ` : ''}{r.kind}{r.minutes ? ` \u00b7 ${r.minutes} min` : ''}</p>
        <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight">
          <a href={r.url} target="_blank" rel="noopener noreferrer" className="hover:text-lab">{r.title}</a>
        </h3>
        <p className="text-[14px] text-graphite-mute">{r.source}</p>
        <p className="mt-3 text-[15px] leading-relaxed text-graphite-soft">{r.why}</p>
        <p className="mt-3 rounded-xl bg-lab-wash px-3.5 py-2.5 text-[14px] text-graphite"><span className="font-semibold text-lab">Try this: </span>{r.tryThis}</p>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <a href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[14px] font-semibold">
            {r.youtubeId ? 'Watch on YouTube' : 'Read on the author\u2019s site'}<ArrowUpRight className="h-4 w-4" />
          </a>
          <DoneToggle kind="lessons" id={r.id} />
        </div>
      </div>
    </article>
  );
}
