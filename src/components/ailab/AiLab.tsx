'use client';
import { useState } from 'react';
import { ArrowLeft, Briefcase, Check, Download, Play, Plus, Trash2, X } from 'lucide-react';
import { useSynced } from '@/lib/account';
import { SaveStatus } from '@/components/SaveStatus';
import { uid } from '@/lib/studio';
import { AI_PROJECTS, gradeOutput, monthlyCost, type TestCase } from '@/content/ai-projects';
import { cn } from '@/lib/utils';

export interface LabProject {
  id: string;
  slug: string;
  title: string;
  prompt: string;
  tests: TestCase[];
  outputs: Record<string, string>;
  verdicts: Record<string, 'pass' | 'fail' | undefined>;
  risks: Record<string, string>;
  cost: { callsPerDay: number; inTokens: number; outTokens: number; inPrice: number; outPrice: number; usdInr: number };
  decision: string;
  updated: number;
  inPortfolio?: boolean;
}

const DEFAULT_COST = { callsPerDay: 5000, inTokens: 600, outTokens: 200, inPrice: 0.25, outPrice: 1.25, usdInr: 93 };

export function AiLab({ aiOn }: { aiOn: boolean }) {
  const [items, setItems, ready, status] = useSynced<LabProject[]>('aiLab', []);
  const [openId, setOpenId] = useState<string | null>(null);
  const open = items.find((x) => x.id === openId);
  const save = (p: LabProject) => setItems((xs) => xs.map((x) => (x.id === p.id ? { ...p, updated: Date.now() } : x)));

  const start = (slug: string) => {
    const b = AI_PROJECTS.find((x) => x.slug === slug)!;
    const p: LabProject = { id: uid('a'), slug, title: b.title, prompt: b.prompt, tests: b.tests.map((t) => ({ ...t, id: uid('t') })), outputs: {}, verdicts: {}, risks: Object.fromEntries(b.risks.map((r) => [r, ''])), cost: DEFAULT_COST, decision: '', updated: Date.now() };
    setItems((xs) => [p, ...xs]);
    setOpenId(p.id);
  };

  if (open) return <><div className="mb-3"><SaveStatus status={status} /></div><Workspace p={open} onChange={save} onClose={() => setOpenId(null)} aiOn={aiOn} /></>;

  return (
    <div>
      <div className="mb-5"><SaveStatus status={status} /></div>
      <h2 className="text-xl font-semibold">Pick a project</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {AI_PROJECTS.map((b) => (
          <button key={b.slug} onClick={() => start(b.slug)} className="card flex flex-col p-6 text-left transition hover:-translate-y-0.5 hover:border-graphite">
            <span className="font-semibold">{b.title}</span>
            <span className="mt-2 text-[14px] leading-relaxed text-graphite-mute">{b.setting}</span>
            <span className="mt-4 text-[13px] text-graphite-soft"><span className="font-semibold">Launch bar: </span>{b.bar}</span>
          </button>
        ))}
      </div>
      {ready && items.length > 0 && (
        <>
          <h2 className="mt-12 text-xl font-semibold">Your projects</h2>
          <ul className="mt-4 grid gap-3">
            {items.map((x) => {
              const passed = x.tests.filter((t) => verdictOf(x, t) === 'pass').length;
              return (
                <li key={x.id} className="card flex flex-wrap items-center gap-3 p-4">
                  <button onClick={() => setOpenId(x.id)} className="min-w-0 flex-1 text-left"><p className="font-semibold">{x.title}</p><p className="text-[13px] text-graphite-mute">{passed} of {x.tests.length} tests passing</p></button>
                  <button onClick={() => setItems((xs) => xs.map((y) => (y.id === x.id ? { ...y, inPortfolio: !y.inPortfolio } : y)))} className={cn('btn-ghost py-2 text-[14px]', x.inPortfolio && '!border-lab !text-lab')} title="Show in portfolio"><Briefcase className="h-4 w-4" /></button>
                  <button onClick={() => confirm('Delete this project?') && setItems((xs) => xs.filter((y) => y.id !== x.id))} className="btn-ghost py-2" aria-label="Delete"><Trash2 className="h-4 w-4" /></button>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}

export function verdictOf(p: LabProject, t: TestCase): 'pass' | 'fail' | undefined {
  if (p.verdicts[t.id]) return p.verdicts[t.id];
  const out = p.outputs[t.id];
  if (!out) return undefined;
  return gradeOutput(out, t.mustInclude, t.mustAvoid).pass ? 'pass' : 'fail';
}

function Workspace({ p, onChange, onClose, aiOn }: { p: LabProject; onChange: (p: LabProject) => void; onClose: () => void; aiOn: boolean }) {
  const b = AI_PROJECTS.find((x) => x.slug === p.slug)!;
  const [running, setRunning] = useState(false);
  const [err, setErr] = useState('');
  const passed = p.tests.filter((t) => verdictOf(p, t) === 'pass').length;
  const graded = p.tests.filter((t) => verdictOf(p, t)).length;
  const cost = monthlyCost(p.cost);
  const setTest = (t: TestCase) => onChange({ ...p, tests: p.tests.map((x) => (x.id === t.id ? t : x)) });

  const runAll = async () => {
    setRunning(true);
    setErr('');
    try {
      const res = await fetch('/api/ai-lab/run', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ prompt: p.prompt, inputs: p.tests.map((t) => ({ id: t.id, input: t.input })) }) });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || 'Run failed');
      onChange({ ...p, outputs: { ...p.outputs, ...body.outputs }, verdicts: {} });
    } catch (e) {
      setErr((e as Error).message);
    }
    setRunning(false);
  };

  const spec = () => [
    `# ${p.title}`,
    '',
    `## Problem`, b.setting, '', `## User`, b.user, '', `## Job`, b.job, '',
    `## Launch bar`, b.bar, '',
    `## Prompt`, '```', p.prompt, '```', '',
    `## Test results: ${passed} of ${p.tests.length} passing`,
    ...p.tests.map((t, i) => `${i + 1}. ${verdictOf(p, t) === 'pass' ? 'PASS' : verdictOf(p, t) === 'fail' ? 'FAIL' : 'NOT RUN'}: ${t.input}${t.note ? ` (${t.note})` : ''}`),
    '', `## Risks and safeguards`, ...Object.entries(p.risks).map(([r, s]) => `- ${r}: ${s || 'safeguard not written yet'}`),
    '', `## Cost`, `About \u20B9${Math.round(cost.monthInr).toLocaleString('en-IN')} a month at ${p.cost.callsPerDay.toLocaleString('en-IN')} calls a day (\u20B9${cost.perCallInr.toFixed(3)} per call). Estimate based on the token counts and prices entered.`,
    '', `## Decision`, p.decision || 'Not written yet.'
  ].join('\n');

  const download = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([spec()], { type: 'text/markdown' })); a.download = `${p.title.replace(/[^a-z0-9 _-]/gi, '').trim()}.md`; a.click(); URL.revokeObjectURL(a.href); };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <button onClick={onClose} className="btn-ghost py-2 text-[14px]"><ArrowLeft className="h-4 w-4" />Projects</button>
        <h2 className="flex-1 text-xl font-semibold">{p.title}</h2>
        <button onClick={download} className="btn-ghost py-2 text-[14px]"><Download className="h-4 w-4" />Spec (.md)</button>
        <button onClick={() => onChange({ ...p, inPortfolio: !p.inPortfolio })} className={cn('btn-ghost py-2 text-[14px]', p.inPortfolio && '!border-lab !text-lab')}><Briefcase className="h-4 w-4" />{p.inPortfolio ? 'In portfolio' : 'Add to portfolio'}</button>
      </div>

      <ol className="space-y-6">
        <Step n={1} title="Understand the brief">
          <dl className="grid gap-4 sm:grid-cols-2">
            <div><dt className="text-[13px] text-graphite-mute">Setting</dt><dd className="mt-1">{b.setting}</dd></div>
            <div><dt className="text-[13px] text-graphite-mute">User</dt><dd className="mt-1">{b.user}</dd></div>
            <div><dt className="text-[13px] text-graphite-mute">Job</dt><dd className="mt-1">{b.job}</dd></div>
            <div><dt className="text-[13px] text-graphite-mute">Good enough to launch</dt><dd className="mt-1 font-medium text-lab">{b.bar}</dd></div>
          </dl>
        </Step>

        <Step n={2} title="Write the instructions (system prompt)">
          <textarea value={p.prompt} onChange={(e) => onChange({ ...p, prompt: e.target.value })} rows={9} className="w-full rounded-2xl border border-graphite-line bg-paper p-4 font-mono text-[13px] leading-relaxed" aria-label="System prompt" />
          <p className="mt-2 text-[13px] text-graphite-mute">Say who it is for, what to do, what never to do, length and language. Then test it.</p>
        </Step>

        <Step n={3} title={`Test cases (${passed} of ${p.tests.length} passing${graded < p.tests.length ? `, ${p.tests.length - graded} not run` : ''})`}>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <button onClick={runAll} disabled={running || !aiOn} className="btn-primary disabled:opacity-40"><Play className="h-4 w-4" />{running ? 'Running...' : 'Run all tests'}</button>
            {!aiOn && <span className="text-[13px] text-graphite-mute">Running needs the site&rsquo;s AI key. Until then, paste outputs from any AI tool into each test and grade them here.</span>}
            {err && <span className="text-[13px] text-caution">{err}</span>}
          </div>
          <ul className="space-y-4">
            {p.tests.map((t, i) => {
              const out = p.outputs[t.id] ?? '';
              const auto = out ? gradeOutput(out, t.mustInclude, t.mustAvoid) : null;
              const v = verdictOf(p, t);
              return (
                <li key={t.id} className={cn('rounded-2xl border p-4', v === 'pass' ? 'border-lab/40' : v === 'fail' ? 'border-caution/50' : 'border-graphite-line')}>
                  <div className="flex items-start gap-2">
                    <span className="mt-2 font-mono text-[12px] text-graphite-mute">{i + 1}</span>
                    <div className="grid flex-1 gap-2">
                      <textarea value={t.input} onChange={(e) => setTest({ ...t, input: e.target.value })} rows={2} className="w-full rounded-lg border border-graphite-line bg-paper p-2 text-[14px]" aria-label="User input" />
                      <div className="grid gap-2 sm:grid-cols-3">
                        <input value={t.mustInclude} onChange={(e) => setTest({ ...t, mustInclude: e.target.value })} placeholder="Must include (comma separated)" className="rounded-lg border border-graphite-line bg-paper px-2 py-1.5 text-[13px]" aria-label="Must include" />
                        <input value={t.mustAvoid} onChange={(e) => setTest({ ...t, mustAvoid: e.target.value })} placeholder="Must never say" className="rounded-lg border border-graphite-line bg-paper px-2 py-1.5 text-[13px]" aria-label="Must avoid" />
                        <input value={t.note} onChange={(e) => setTest({ ...t, note: e.target.value })} placeholder="What good looks like" className="rounded-lg border border-graphite-line bg-paper px-2 py-1.5 text-[13px]" aria-label="Note" />
                      </div>
                      <textarea value={out} onChange={(e) => onChange({ ...p, outputs: { ...p.outputs, [t.id]: e.target.value }, verdicts: { ...p.verdicts, [t.id]: undefined } })} rows={3} placeholder="Output appears here after a run, or paste one" className="w-full rounded-lg border border-dashed border-graphite-line bg-paper-raised p-2 text-[14px]" aria-label="Output" />
                      <div className="flex flex-wrap items-center gap-2 text-[13px]">
                        {auto && <span className={auto.pass ? 'text-lab' : 'text-caution'}>{auto.pass ? 'Automatic checks pass' : [auto.missing.length && `missing: ${auto.missing.join(', ')}`, auto.found.length && `said: ${auto.found.join(', ')}`].filter(Boolean).join('; ')}</span>}
                        <span className="ml-auto flex gap-1">
                          <button onClick={() => onChange({ ...p, verdicts: { ...p.verdicts, [t.id]: 'pass' } })} className={cn('rounded-lg border px-2.5 py-1', p.verdicts[t.id] === 'pass' ? 'border-lab bg-lab-wash text-lab' : 'border-graphite-line')}><Check className="inline h-3.5 w-3.5" /> Pass</button>
                          <button onClick={() => onChange({ ...p, verdicts: { ...p.verdicts, [t.id]: 'fail' } })} className={cn('rounded-lg border px-2.5 py-1', p.verdicts[t.id] === 'fail' ? 'border-caution bg-caution-wash text-caution' : 'border-graphite-line')}><X className="inline h-3.5 w-3.5" /> Fail</button>
                          <button onClick={() => onChange({ ...p, tests: p.tests.filter((x) => x.id !== t.id) })} className="rounded-lg border border-graphite-line px-2 py-1" aria-label="Remove test"><Trash2 className="h-3.5 w-3.5" /></button>
                        </span>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <button onClick={() => onChange({ ...p, tests: [...p.tests, { id: uid('t'), input: '', mustInclude: '', mustAvoid: '', note: '' }] })} className="btn-ghost mt-4 py-2 text-[14px]"><Plus className="h-4 w-4" />Add a test case</button>
          <p className="mt-3 text-[13px] text-graphite-mute">Your own Pass or Fail overrides the automatic check. Add a case for every way you fear it could go wrong.</p>
        </Step>

        <Step n={4} title="Risks and safeguards">
          <ul className="space-y-3">
            {Object.entries(p.risks).map(([r, s]) => (
              <li key={r}><label className="block"><span className="text-[14px] font-medium">{r}</span><input value={s} onChange={(e) => onChange({ ...p, risks: { ...p.risks, [r]: e.target.value } })} placeholder="How the design prevents or catches this" className="mt-1 w-full rounded-lg border border-graphite-line bg-paper px-3 py-2 text-[14px]" /></label></li>
            ))}
          </ul>
        </Step>

        <Step n={5} title="What it costs">
          <div className="grid gap-3 sm:grid-cols-3">
            {([['callsPerDay', 'Calls per day'], ['inTokens', 'Input tokens per call'], ['outTokens', 'Output tokens per call'], ['inPrice', 'Input price ($ per million)'], ['outPrice', 'Output price ($ per million)'], ['usdInr', 'Rupees per dollar']] as const).map(([k, l]) => (
              <label key={k} className="block"><span className="text-[13px] text-graphite-mute">{l}</span><input type="number" step="any" value={p.cost[k]} onChange={(e) => onChange({ ...p, cost: { ...p.cost, [k]: parseFloat(e.target.value) || 0 } })} className="mt-1 w-full rounded-lg border border-graphite-line bg-paper px-3 py-2 font-mono text-[14px]" /></label>
            ))}
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-signal-wash p-4 text-signal"><p className="text-[12px]">Per call</p><p className="font-mono text-2xl font-semibold">{'\u20B9'}{cost.perCallInr.toFixed(3)}</p></div>
            <div className="rounded-2xl bg-signal-wash p-4 text-signal"><p className="text-[12px]">Per month</p><p className="font-mono text-2xl font-semibold">{'\u20B9'}{Math.round(cost.monthInr).toLocaleString('en-IN')}</p></div>
          </div>
          <p className="mt-2 text-[13px] text-graphite-mute">Prices differ by model and change often. Enter the current price for the model you would use.</p>
        </Step>

        <Step n={6} title="Your launch decision">
          <textarea value={p.decision} onChange={(e) => onChange({ ...p, decision: e.target.value })} rows={4} placeholder={`Ship, ship to a small group, or not yet? Tie it to the bar: ${b.bar}`} className="w-full rounded-2xl border border-graphite-line bg-paper p-4 text-[15px]" />
        </Step>
      </ol>
    </div>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <li className="card p-5 sm:p-6">
      <p className="mb-4 flex items-center gap-3 font-semibold"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-graphite font-mono text-[12px] text-paper">{n}</span>{title}</p>
      {children}
    </li>
  );
}
