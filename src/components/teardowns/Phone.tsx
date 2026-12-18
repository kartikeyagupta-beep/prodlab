import { Check, Search, AlertTriangle } from 'lucide-react';
import type { Block } from '@/content/teardowns';
import { cn } from '@/lib/utils';

/** A drawn phone screen for teardowns. Our own drawing of a pattern, not a screenshot. */
export function Phone({ blocks, className = '' }: { blocks: Block[]; className?: string }) {
  return (
    <div className={cn('mx-auto w-[260px] rounded-[34px] border-[3px] border-graphite bg-paper-raised p-3 shadow-[0_30px_60px_-30px_rgba(20,22,26,.35)]', className)}>
      <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-graphite/80" />
      <div className="flex min-h-[420px] flex-col gap-2.5">{blocks.map((b, i) => <B key={i} b={b} />)}</div>
    </div>
  );
}

function B({ b }: { b: Block }) {
  switch (b.t) {
    case 'header': return <p className="border-b border-graphite-line pb-2 text-[15px] font-semibold">{b.text}</p>;
    case 'eta': return <div className="rounded-2xl bg-lab-wash p-3"><p className="text-[22px] font-semibold leading-tight tracking-tight text-lab">{b.text}</p>{b.sub && <p className="text-[11px] text-graphite-mute">{b.sub}</p>}</div>;
    case 'search': return <div className="flex items-center gap-2 rounded-xl border border-graphite-line px-3 py-2 text-[12px] text-graphite-mute"><Search className="h-3.5 w-3.5" />{b.text}</div>;
    case 'chips': return <div className="flex flex-wrap gap-1.5">{b.items.map((c) => <span key={c} className="rounded-full border border-graphite-line px-2.5 py-1 text-[11px]">{c}</span>)}</div>;
    case 'card': return <div className="rounded-xl border border-graphite-line p-3"><div className="flex items-start justify-between gap-2"><p className="text-[13px] font-semibold leading-snug">{b.title}</p>{b.badge && <span className="rounded bg-caution-wash px-1.5 py-0.5 text-[10px] font-semibold text-caution">{b.badge}</span>}</div>{b.sub && <p className="mt-0.5 text-[11px] text-graphite-mute">{b.sub}</p>}</div>;
    case 'price': return <div><p className="text-[18px] font-semibold">{b.now}{b.was && <span className="ml-2 text-[12px] font-normal text-graphite-mute line-through">{b.was}</span>}</p>{b.note && <p className="text-[11px] text-graphite-mute">{b.note}</p>}</div>;
    case 'progress': return <div><p className="text-[11px] text-graphite-soft">{b.label}</p><div className="mt-1 h-2 rounded-full bg-paper-sunk"><div className="h-full rounded-full bg-lab-bright" style={{ width: `${b.pct}%` }} /></div></div>;
    case 'button': return <div className={cn('rounded-xl py-2.5 text-center text-[13px] font-semibold', b.ghost ? 'border-2 border-graphite' : 'bg-graphite text-paper')}>{b.text}</div>;
    case 'toast': return <div className={cn('flex gap-2 rounded-xl p-2.5 text-[11px] leading-snug', b.tone === 'warn' ? 'bg-caution-wash text-caution' : 'bg-lab-wash text-lab')}>{b.tone === 'warn' ? <AlertTriangle className="h-3.5 w-3.5 flex-none" /> : <Check className="h-3.5 w-3.5 flex-none" />}{b.text}</div>;
    case 'big': return <div className="py-3 text-center">{b.tone && <span className={cn('mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-full', b.tone === 'ok' ? 'bg-lab text-paper' : 'bg-caution text-paper')}>{b.tone === 'ok' ? <Check className="h-6 w-6" /> : <AlertTriangle className="h-5 w-5" />}</span>}<p className="text-[22px] font-semibold leading-tight tracking-tight">{b.text}</p>{b.sub && <p className="mt-1 text-[11px] text-graphite-mute">{b.sub}</p>}</div>;
    case 'list': return <ul className="divide-y divide-graphite-line rounded-xl border border-graphite-line">{b.items.map((x) => <li key={x} className="px-3 py-2 text-[12px]">{x}</li>)}</ul>;
    case 'avatar': return <div className="flex items-center gap-2.5 rounded-xl bg-paper-sunk p-2.5"><span className="h-9 w-9 flex-none rounded-full bg-signal/30" /><span><span className="block text-[13px] font-semibold">{b.name}</span><span className="block text-[11px] text-graphite-mute">{b.sub}</span></span></div>;
  }
}

/** The persona: a simple drawn face, not a photo of anyone. */
export function Face({ hue = 210 }: { hue?: number }) {
  return (
    <svg viewBox="0 0 48 48" className="h-12 w-12 flex-none" aria-hidden="true">
      <circle cx="24" cy="24" r="23" fill={`hsl(${hue} 60% 88%)`} />
      <circle cx="24" cy="21" r="9" fill="#14161A" opacity=".85" />
      <path d="M10 42c3-8 9-11 14-11s11 3 14 11" fill="#14161A" opacity=".85" />
    </svg>
  );
}
