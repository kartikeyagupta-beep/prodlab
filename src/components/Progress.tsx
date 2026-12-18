'use client';
import { Check, Circle } from 'lucide-react';
import { useSynced } from '@/lib/account';
import { cn } from '@/lib/utils';

export interface ProgressData { lessons: string[]; concepts: string[]; teardowns: string[] }
export const EMPTY_PROGRESS: ProgressData = { lessons: [], concepts: [], teardowns: [] };

export function useProgress() {
  const [p, setP, ready, status] = useSynced<ProgressData>('progress', EMPTY_PROGRESS);
  const safe = { ...EMPTY_PROGRESS, ...p };
  const has = (kind: keyof ProgressData, id: string) => safe[kind].includes(id);
  const toggle = (kind: keyof ProgressData, id: string) =>
    setP((prev) => {
      const cur = { ...EMPTY_PROGRESS, ...prev };
      return { ...cur, [kind]: cur[kind].includes(id) ? cur[kind].filter((x) => x !== id) : [...cur[kind], id] };
    });
  return { progress: safe, has, toggle, ready, status };
}

export function DoneToggle({ kind, id, label = 'Mark as done' }: { kind: keyof ProgressData; id: string; label?: string }) {
  const { has, toggle, ready } = useProgress();
  const done = ready && has(kind, id);
  return (
    <button onClick={() => toggle(kind, id)} aria-pressed={done} className={cn('inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13px] font-medium transition', done ? 'border-lab bg-lab-wash text-lab' : 'border-graphite-line text-graphite-soft hover:border-graphite')}>
      {done ? <Check className="h-3.5 w-3.5" /> : <Circle className="h-3.5 w-3.5" />}{done ? 'Done' : label}
    </button>
  );
}

export function PathProgress({ ids }: { ids: string[] }) {
  const { progress, ready } = useProgress();
  if (!ready) return null;
  const n = ids.filter((i) => progress.lessons.includes(i)).length;
  return (
    <div className="mt-4 max-w-xs">
      <div className="h-1.5 rounded-full bg-paper-sunk"><div className="h-full rounded-full bg-lab-bright transition-all" style={{ width: `${(n / ids.length) * 100}%` }} /></div>
      <p className="mt-1.5 text-[13px] text-graphite-mute">{n} of {ids.length} done</p>
    </div>
  );
}
