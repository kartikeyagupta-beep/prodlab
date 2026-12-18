'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ExternalLink, Mic, Search } from 'lucide-react';
import { Q_TYPES, type Question, type QType } from '@/content/questions';
import { cn } from '@/lib/utils';

const ROUND_TYPES = new Set(['product-sense', 'root-cause', 'metrics', 'estimation', 'strategy', 'prioritisation', 'ai', 'behavioural']);

export function QuestionBank({ questions }: { questions: Question[] }) {
  const [type, setType] = useState<QType | 'all'>('all');
  const [kind, setKind] = useState<'all' | 'reported' | 'practice'>('all');
  const [company, setCompany] = useState('all');
  const [q, setQ] = useState('');
  const companies = useMemo(() => Array.from(new Set(questions.filter((x) => x.company).map((x) => x.company!))).sort(), [questions]);
  const list = questions.filter((x) => (type === 'all' || x.type === type) && (kind === 'all' || x.kind === kind) && (company === 'all' || x.company === company) && (!q || x.text.toLowerCase().includes(q.toLowerCase())));
  return (
    <div>
      <div className="card grid gap-3 p-4 sm:grid-cols-[1fr_auto_auto]">
        <label className="flex items-center gap-2 rounded-xl border border-graphite-line bg-paper px-3"><Search className="h-4 w-4 text-graphite-mute" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search questions" className="w-full bg-transparent py-2.5 outline-none" aria-label="Search questions" /></label>
        <select value={company} onChange={(e) => setCompany(e.target.value)} className="rounded-xl border border-graphite-line bg-paper px-3 py-2.5" aria-label="Company"><option value="all">All companies</option>{companies.map((c) => <option key={c}>{c}</option>)}</select>
        <select value={kind} onChange={(e) => setKind(e.target.value as typeof kind)} className="rounded-xl border border-graphite-line bg-paper px-3 py-2.5" aria-label="Source"><option value="all">Reported and practice</option><option value="reported">Reported by candidates</option><option value="practice">Practice questions</option></select>
      </div>
      <div className="mt-4 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
        {[{ id: 'all', label: 'All' }, ...Q_TYPES].map((t) => (
          <button key={t.id} onClick={() => setType(t.id as QType | 'all')} className={cn('chip whitespace-nowrap !px-4 !py-2', type === t.id && '!border-graphite !bg-graphite !text-paper')}>{t.label}</button>
        ))}
      </div>
      <p className="mt-4 text-[14px] text-graphite-mute">{list.length} question{list.length === 1 ? '' : 's'}</p>
      <ul className="mt-3 grid gap-3">
        {list.map((x) => (
          <li key={x.id} className="card flex flex-col gap-3 p-5 sm:flex-row sm:items-center">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                {x.company && <span className="chip !py-0.5">{x.company}</span>}
                <span className="text-[12px] text-graphite-mute">{Q_TYPES.find((t) => t.id === x.type)?.label}</span>
                <span className={cn('rounded-full px-2 py-0.5 text-[11px] font-semibold', x.kind === 'reported' ? 'bg-signal-wash text-signal' : 'bg-paper-sunk text-graphite-mute')}>{x.kind === 'reported' ? 'Reported' : 'Practice'}</span>
              </div>
              <p className="mt-2 text-[16px] leading-snug">{x.text}</p>
              {x.source && <a href={x.source.url} target="_blank" rel="noopener noreferrer" className="mt-1.5 inline-flex items-center gap-1 text-[12px] text-graphite-mute hover:text-graphite">{x.source.label}<ExternalLink className="h-3 w-3" /></a>}
            </div>
            {ROUND_TYPES.has(x.type) && <Link href={`/interview?round=${x.type}&q=${x.id}`} className="btn-ghost shrink-0 py-2 text-[14px]"><Mic className="h-4 w-4" />Practise</Link>}
          </li>
        ))}
      </ul>
    </div>
  );
}
