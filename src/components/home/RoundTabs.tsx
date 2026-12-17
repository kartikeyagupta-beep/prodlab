'use client';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface TabRound { id: string; label: string; intro: string; sample: string; listens: string[]; minutes: number }

/** The round picker on the home page: one card, a tab per interview round. */
export function RoundTabs({ rounds }: { rounds: TabRound[] }) {
  const [active, setActive] = useState(rounds[0].id);
  const r = rounds.find((x) => x.id === active)!;
  return (
    <div className="card overflow-hidden">
      <div role="tablist" aria-label="Interview rounds" className="flex gap-1 overflow-x-auto border-b border-graphite-line p-2 [scrollbar-width:none]">
        {rounds.map((x) => (
          <button
            key={x.id}
            role="tab"
            id={`tab-${x.id}`}
            aria-selected={x.id === active}
            aria-controls="round-panel"
            onClick={() => setActive(x.id)}
            className={cn('whitespace-nowrap rounded-full px-4 py-2 text-[14px] font-medium transition', x.id === active ? 'bg-graphite text-paper' : 'text-graphite-soft hover:bg-paper-sunk')}
          >
            {x.label}
          </button>
        ))}
      </div>
      <div id="round-panel" role="tabpanel" aria-labelledby={`tab-${r.id}`} className="grid gap-8 p-6 sm:p-8 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="eyebrow">Sample question</p>
          <p className="mt-3 text-[clamp(1.25rem,2.4vw,1.7rem)] font-medium leading-snug tracking-tight">&ldquo;{r.sample}&rdquo;</p>
          <p className="mt-4 text-[15px] leading-relaxed text-graphite-mute">{r.intro}</p>
          <Link href={`/interview?round=${r.id}`} className="btn-primary mt-6">Practise this round <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="rounded-2xl bg-paper-sunk p-5">
          <p className="text-[13px] font-semibold text-graphite-soft">What the interviewer listens for</p>
          <ol className="mt-3 space-y-3">
            {r.listens.map((l, i) => (
              <li key={l} className="flex gap-3 text-[14px] leading-snug">
                <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-paper-raised font-mono text-[11px]">{i + 1}</span>
                <span>{l}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 font-mono text-[12px] text-graphite-mute">About {r.minutes} minutes</p>
        </div>
      </div>
    </div>
  );
}
