'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Eye, Lock, Mic } from 'lucide-react';
import type { Case } from '@/content/cases';

/**
 * Think first, then reveal. Notes stay in this browser only. Each part of the
 * worked answer opens one at a time so the learner commits to an answer before
 * seeing ours.
 */
export function CaseWorkspace({ c }: { c: Case }) {
  const key = `prodlab:notes:${c.slug}`;
  const [notes, setNotes] = useState('');
  const [shown, setShown] = useState(0);
  const [showClarify, setShowClarify] = useState(false);
  const [showGood, setShowGood] = useState(false);
  useEffect(() => {
    try { setNotes(localStorage.getItem(key) ?? ''); } catch { /* storage blocked */ }
  }, [key]);
  const save = (v: string) => {
    setNotes(v);
    try { localStorage.setItem(key, v); } catch { /* storage blocked */ }
  };
  return (
    <div className="space-y-6">
      <div className="card p-6">
        <label htmlFor="notes" className="font-semibold">Your answer</label>
        <p className="mt-1 text-[14px] text-graphite-mute">Write your structure before opening anything below. Saved in this browser only.</p>
        <textarea id="notes" value={notes} onChange={(e) => save(e.target.value)} rows={8} placeholder="Goal, user, problems, ideas, choice, metric..." className="mt-4 w-full resize-y rounded-2xl border border-graphite-line bg-paper p-4 text-[15px] leading-relaxed outline-none focus:border-graphite" />
        <p className="mt-2 text-right font-mono text-[12px] text-graphite-mute">{notes.trim() ? notes.trim().split(/\s+/).length : 0} words</p>
      </div>

      <Reveal open={showClarify} onOpen={() => setShowClarify(true)} label="Questions worth asking first">
        <ul className="space-y-2">{c.clarify.map((q) => <li key={q} className="flex gap-2.5 text-[15px] text-graphite-soft"><span className="mt-[9px] h-1.5 w-1.5 flex-none rounded-full bg-caution" />{q}</li>)}</ul>
      </Reveal>

      <div className="card p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-semibold">One way to approach it</p>
          <p className="font-mono text-[12px] text-graphite-mute">{shown} of {c.approach.length} steps open</p>
        </div>
        <ol className="mt-4 space-y-3">
          {c.approach.map((s, i) => (
            <li key={s.step} className={`rounded-2xl border p-4 transition ${i < shown ? 'border-graphite-line bg-paper' : 'border-dashed border-graphite-line/80'}`}>
              {i < shown ? (
                <>
                  <p className="font-semibold"><span className="mr-2 font-mono text-[12px] text-graphite-mute">{i + 1}</span>{s.step}</p>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-graphite-soft">{s.detail}</p>
                </>
              ) : (
                <p className="flex items-center gap-2 text-[14px] text-graphite-mute"><Lock className="h-3.5 w-3.5" />Step {i + 1}</p>
              )}
            </li>
          ))}
        </ol>
        {shown < c.approach.length && (
          <button onClick={() => setShown(shown + 1)} className="btn-ghost mt-4"><Eye className="h-4 w-4" />Open step {shown + 1}</button>
        )}
      </div>

      <Reveal open={showGood} onOpen={() => setShowGood(true)} label="What a strong answer does, and the traps">
        <div className="grid gap-5 md:grid-cols-2">
          <div><p className="text-[13px] font-semibold text-lab">Strong answers</p><ul className="mt-2 space-y-2">{c.strong.map((s) => <li key={s} className="text-[15px] text-graphite-soft">{s}</li>)}</ul></div>
          <div><p className="text-[13px] font-semibold text-caution">Traps</p><ul className="mt-2 space-y-2">{c.traps.map((s) => <li key={s} className="text-[15px] text-graphite-soft">{s}</li>)}</ul></div>
        </div>
      </Reveal>

      <div className="rounded-[22px] bg-graphite p-6 text-paper">
        <p className="font-semibold">Now defend it out loud</p>
        <p className="mt-1.5 text-[15px] text-paper/70">The interviewer asks this case and follows up on your weakest point.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href={`/interview?round=${c.type}&q=${c.slug}`} className="btn-lab"><Mic className="h-4 w-4" />Interview me on this case</Link>
          {(c.type === 'product-sense' || c.type === 'ai') && <Link href={`/studio?case=${c.slug}`} className="btn border border-paper/30 text-paper hover:bg-paper/10">Wireframe your solution</Link>}
        </div>
      </div>
    </div>
  );
}

function Reveal({ open, onOpen, label, children }: { open: boolean; onOpen: () => void; label: string; children: React.ReactNode }) {
  return (
    <div className="card p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-semibold">{label}</p>
        {!open && <button onClick={onOpen} className="btn-ghost py-2 text-[14px]"><Eye className="h-4 w-4" />Show</button>}
      </div>
      {open && <div className="mt-4">{children}</div>}
    </div>
  );
}
