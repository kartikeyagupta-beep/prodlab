'use client';
import { useMemo, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { ToolId } from '@/content/concepts';
import { cn } from '@/lib/utils';

const fmt = (n: number, d = 0) => (Number.isFinite(n) ? n.toLocaleString('en-IN', { maximumFractionDigits: d }) : '-');

function Num({ label, value, onChange, step = 1, suffix }: { label: string; value: number; onChange: (n: number) => void; step?: number; suffix?: string }) {
  return (
    <label className="block">
      <span className="text-[13px] text-graphite-mute">{label}</span>
      <span className="mt-1 flex items-center rounded-xl border border-graphite-line bg-paper px-3 focus-within:border-graphite">
        <input type="number" inputMode="decimal" step={step} value={Number.isFinite(value) ? value : ''} onChange={(e) => onChange(parseFloat(e.target.value))} className="w-full bg-transparent py-2.5 font-mono text-[15px] outline-none" />
        {suffix && <span className="text-[13px] text-graphite-mute">{suffix}</span>}
      </span>
    </label>
  );
}

function Out({ label, value, tone = 'lab' }: { label: string; value: string; tone?: 'lab' | 'caution' | 'signal' }) {
  const c = tone === 'lab' ? 'bg-lab-wash text-lab' : tone === 'caution' ? 'bg-caution-wash text-caution' : 'bg-signal-wash text-signal';
  return (
    <div className={cn('rounded-2xl px-4 py-3', c)}>
      <p className="text-[12px] font-medium opacity-80">{label}</p>
      <p className="mt-0.5 font-mono text-2xl font-semibold">{value}</p>
    </div>
  );
}

function Funnel() {
  const [steps, setSteps] = useState([{ n: 'Home', v: 50000 }, { n: 'Product page', v: 30000 }, { n: 'Checkout', v: 25000 }, { n: 'Payment', v: 10000 }]);
  const max = steps[0]?.v || 1;
  const worst = steps.slice(1).reduce((w, s, i) => (steps[i].v - s.v > w.lost ? { i: i + 1, lost: steps[i].v - s.v } : w), { i: 0, lost: -1 });
  return (
    <div>
      <div className="space-y-2.5">
        {steps.map((s, i) => (
          <div key={i} className="grid grid-cols-[1fr_110px_32px] items-center gap-2 sm:grid-cols-[150px_110px_1fr_32px]">
            <input value={s.n} onChange={(e) => setSteps(steps.map((x, j) => (j === i ? { ...x, n: e.target.value } : x)))} className="rounded-lg border border-graphite-line bg-paper px-2.5 py-2 text-[14px]" aria-label={`Step ${i + 1} name`} />
            <input type="number" value={s.v} onChange={(e) => setSteps(steps.map((x, j) => (j === i ? { ...x, v: parseFloat(e.target.value) || 0 } : x)))} className="rounded-lg border border-graphite-line bg-paper px-2.5 py-2 font-mono text-[14px]" aria-label={`Step ${i + 1} users`} />
            <div className="col-span-3 sm:col-span-1">
              <div className="h-7 rounded-lg bg-paper-sunk">
                <div className={cn('flex h-full items-center rounded-lg px-2 font-mono text-[12px] text-paper', i === worst.i ? 'bg-caution' : 'bg-lab')} style={{ width: `${Math.max(6, (s.v / max) * 100)}%` }}>
                  {i > 0 && steps[i - 1].v ? `${fmt((s.v / steps[i - 1].v) * 100, 0)}%` : '100%'}
                </div>
              </div>
            </div>
            <button onClick={() => setSteps(steps.filter((_, j) => j !== i))} disabled={steps.length <= 2} className="row-start-1 rounded-lg p-2 text-graphite-mute hover:bg-paper-sunk disabled:opacity-30 sm:row-auto" aria-label="Remove step"><Trash2 className="h-4 w-4" /></button>
          </div>
        ))}
      </div>
      <button onClick={() => setSteps([...steps, { n: `Step ${steps.length + 1}`, v: Math.round((steps[steps.length - 1]?.v || 100) * 0.6) }])} className="btn-ghost mt-3 py-2 text-[14px]"><Plus className="h-4 w-4" />Add step</button>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <Out label="Overall conversion" value={`${fmt((steps[steps.length - 1].v / max) * 100, 1)}%`} />
        <Out tone="caution" label={`Most people lost at ${steps[worst.i]?.n ?? '-'}`} value={fmt(worst.lost)} />
      </div>
    </div>
  );
}

function Retention() {
  const [early, setEarly] = useState(55);
  const [floor, setFloor] = useState(20);
  const [speed, setSpeed] = useState(35);
  const pts = useMemo(() => Array.from({ length: 13 }, (_, w) => (w === 0 ? 100 : floor + (100 - early - floor) * Math.exp(-(w - 1) * (speed / 100)))), [early, floor, speed]);
  const W = 520, H = 220;
  const path = pts.map((p, i) => `${i ? 'L' : 'M'}${(i / 12) * (W - 40) + 30},${H - 20 - (p / 100) * (H - 40)}`).join(' ');
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-2xl bg-paper" role="img" aria-label="Retention curve">
        {[0, 25, 50, 75, 100].map((y) => <g key={y}><line x1="30" x2={W - 10} y1={H - 20 - (y / 100) * (H - 40)} y2={H - 20 - (y / 100) * (H - 40)} stroke="#E4E4DE" /><text x="4" y={H - 16 - (y / 100) * (H - 40)} fontSize="10" fill="#6B707A">{y}%</text></g>)}
        <path d={path} fill="none" stroke="#127A55" strokeWidth="3" />
        {pts.map((p, i) => <circle key={i} cx={(i / 12) * (W - 40) + 30} cy={H - 20 - (p / 100) * (H - 40)} r="3" fill="#127A55" />)}
        <text x={W - 70} y={H - 4} fontSize="10" fill="#6B707A">week 12</text>
      </svg>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <Slider label="Lost after week 1" value={early} set={setEarly} min={10} max={90} suffix="%" />
        <Slider label="Long-term floor" value={floor} set={setFloor} min={0} max={60} suffix="%" />
        <Slider label="How fast it settles" value={speed} set={setSpeed} min={5} max={100} />
      </div>
      <p className="mt-4 rounded-2xl bg-paper-sunk p-4 text-[14px] leading-relaxed">
        {floor >= 15 ? `The curve flattens near ${floor}%: a core group keeps getting value. Study who they are.` : floor > 0 ? `The tail is thin at ${floor}%. Fix retention before spending on growth.` : 'The curve falls to zero: nobody sticks yet. Growth now fills a leaky bucket.'}
      </p>
    </div>
  );
}

function Slider({ label, value, set, min, max, suffix = '' }: { label: string; value: number; set: (n: number) => void; min: number; max: number; suffix?: string }) {
  return (
    <label className="block">
      <span className="flex justify-between text-[13px] text-graphite-mute"><span>{label}</span><span className="font-mono text-graphite">{value}{suffix}</span></span>
      <input type="range" min={min} max={max} value={value} onChange={(e) => set(parseInt(e.target.value))} className="mt-2 w-full accent-[#127A55]" />
    </label>
  );
}

function Rice() {
  const [rows, setRows] = useState([
    { n: 'Saved addresses at checkout', r: 20000, i: 1, c: 80, e: 2 },
    { n: 'Dark mode', r: 8000, i: 0.5, c: 90, e: 3 },
    { n: 'Group ordering', r: 3000, i: 2, c: 50, e: 6 }
  ]);
  const scored = rows.map((x) => ({ ...x, s: (x.r * x.i * (x.c / 100)) / (x.e || 1) }));
  const best = Math.max(...scored.map((x) => x.s));
  const set = (k: number, f: string, v: string) => setRows(rows.map((x, j) => (j === k ? { ...x, [f]: f === 'n' ? v : parseFloat(v) || 0 } : x)));
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[560px] text-[14px]">
        <thead><tr className="text-left text-[12px] text-graphite-mute"><th className="pb-2 font-medium">Idea</th><th className="pb-2 font-medium">Reach</th><th className="pb-2 font-medium">Impact</th><th className="pb-2 font-medium">Confidence %</th><th className="pb-2 font-medium">Effort (wks)</th><th className="pb-2 text-right font-medium">Score</th><th /></tr></thead>
        <tbody>
          {scored.map((x, k) => (
            <tr key={k} className="border-t border-graphite-line">
              <td className="py-2 pr-2"><input value={x.n} onChange={(e) => set(k, 'n', e.target.value)} className="w-full rounded-lg border border-graphite-line bg-paper px-2 py-1.5" aria-label="Idea" /></td>
              {(['r', 'i', 'c', 'e'] as const).map((f) => <td key={f} className="py-2 pr-2"><input type="number" step={f === 'i' ? 0.25 : 1} value={x[f]} onChange={(e) => set(k, f, e.target.value)} className="w-20 rounded-lg border border-graphite-line bg-paper px-2 py-1.5 font-mono" aria-label={f} /></td>)}
              <td className={cn('py-2 text-right font-mono font-semibold', x.s === best && 'text-lab')}>{fmt(x.s)}</td>
              <td className="pl-1"><button onClick={() => setRows(rows.filter((_, j) => j !== k))} className="rounded-lg p-1.5 text-graphite-mute hover:bg-paper-sunk" aria-label="Remove"><Trash2 className="h-4 w-4" /></button></td>
            </tr>
          ))}
        </tbody>
      </table>
      <button onClick={() => setRows([...rows, { n: 'New idea', r: 1000, i: 1, c: 50, e: 1 }])} className="btn-ghost mt-3 py-2 text-[14px]"><Plus className="h-4 w-4" />Add idea</button>
      <p className="mt-3 text-[13px] text-graphite-mute">Impact scale: 3 massive, 2 high, 1 medium, 0.5 low, 0.25 minimal.</p>
    </div>
  );
}

/** Two-proportion z-test, two sided. */
export function abTest(nA: number, cA: number, nB: number, cB: number) {
  const pA = cA / nA, pB = cB / nB, p = (cA + cB) / (nA + nB);
  const se = Math.sqrt(p * (1 - p) * (1 / nA + 1 / nB));
  const z = se ? (pB - pA) / se : 0;
  const cdf = (x: number) => 0.5 * (1 + erf(x / Math.SQRT2));
  const pValue = 2 * (1 - cdf(Math.abs(z)));
  return { pA, pB, lift: pA ? (pB - pA) / pA : 0, z, pValue };
}
function erf(x: number) {
  const s = Math.sign(x), a = Math.abs(x), t = 1 / (1 + 0.3275911 * a);
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-a * a);
  return s * y;
}

function AbTool() {
  const [nA, setNA] = useState(5000), [cA, setCA] = useState(400), [nB, setNB] = useState(5000), [cB, setCB] = useState(460);
  const r = abTest(nA, cA, nB, cB);
  const sig = r.pValue < 0.05;
  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-graphite-line p-4"><p className="font-semibold">Control (A)</p><div className="mt-3 grid grid-cols-2 gap-3"><Num label="Users" value={nA} onChange={setNA} /><Num label="Conversions" value={cA} onChange={setCA} /></div></div>
        <div className="rounded-2xl border border-graphite-line p-4"><p className="font-semibold">Variant (B)</p><div className="mt-3 grid grid-cols-2 gap-3"><Num label="Users" value={nB} onChange={setNB} /><Num label="Conversions" value={cB} onChange={setCB} /></div></div>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <Out label="Conversion A / B" value={`${fmt(r.pA * 100, 1)}% / ${fmt(r.pB * 100, 1)}%`} tone="signal" />
        <Out label="Relative lift" value={`${r.lift >= 0 ? '+' : ''}${fmt(r.lift * 100, 1)}%`} tone="signal" />
        <Out label="p-value" value={fmt(r.pValue, 3)} tone={sig ? 'lab' : 'caution'} />
      </div>
      <p className="mt-4 rounded-2xl bg-paper-sunk p-4 text-[14px] leading-relaxed">{sig ? 'Unlikely to be chance at 95% confidence. Check guardrails and segments before shipping.' : 'Could easily be chance. Keep the test running to the planned sample size, or accept there is no clear effect.'}</p>
    </div>
  );
}

function Unit() {
  const [aov, setAov] = useState(400), [take, setTake] = useState(20), [fee, setFee] = useState(25), [del, setDel] = useState(45), [disc, setDisc] = useState(20), [pay, setPay] = useState(2);
  const rev = aov * (take / 100) + fee;
  const cost = del + disc + aov * (pay / 100);
  const cm = rev - cost;
  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-3">
        <Num label="Average order value" value={aov} onChange={setAov} suffix={'\u20B9'} />
        <Num label="Commission" value={take} onChange={setTake} suffix="%" />
        <Num label="Fees charged to customer" value={fee} onChange={setFee} suffix={'\u20B9'} />
        <Num label="Delivery cost" value={del} onChange={setDel} suffix={'\u20B9'} />
        <Num label="Discount paid by us" value={disc} onChange={setDisc} suffix={'\u20B9'} />
        <Num label="Payment gateway fee" value={pay} onChange={setPay} step={0.1} suffix="%" />
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <Out label="Revenue per order" value={`\u20B9${fmt(rev, 1)}`} tone="signal" />
        <Out label="Variable cost per order" value={`\u20B9${fmt(cost, 1)}`} tone="signal" />
        <Out label="Contribution per order" value={`\u20B9${fmt(cm, 1)}`} tone={cm >= 0 ? 'lab' : 'caution'} />
      </div>
      <p className="mt-4 rounded-2xl bg-paper-sunk p-4 text-[14px] leading-relaxed">
        {cm >= 0 ? `Each order adds \u20B9${fmt(cm, 1)} towards fixed costs.` : `Each order loses \u20B9${fmt(-cm, 1)}. Break-even order value at these settings: \u20B9${fmt((del + disc - fee) / (take / 100 - pay / 100), 0)}.`}
      </p>
    </div>
  );
}

function Fermi() {
  const [base, setBase] = useState({ n: 'People in Mumbai', v: 20000000 });
  const [factors, setFactors] = useState([{ n: 'Share who take an auto on a given day', v: 10 }, { n: 'Rides per person that day', v: 2, plain: true }]);
  const result = factors.reduce((acc, f) => acc * ((f as { plain?: boolean }).plain ? f.v : f.v / 100), base.v);
  return (
    <div>
      <div className="space-y-2.5">
        <div className="grid grid-cols-[1fr_150px] gap-2">
          <input value={base.n} onChange={(e) => setBase({ ...base, n: e.target.value })} className="rounded-lg border border-graphite-line bg-paper px-2.5 py-2 text-[14px]" aria-label="Starting quantity" />
          <input type="number" value={base.v} onChange={(e) => setBase({ ...base, v: parseFloat(e.target.value) || 0 })} className="rounded-lg border border-graphite-line bg-paper px-2.5 py-2 font-mono text-[14px]" aria-label="Starting value" />
        </div>
        {factors.map((f, i) => (
          <div key={i} className="grid grid-cols-[24px_1fr_110px_70px_32px] items-center gap-2">
            <span className="text-center font-mono text-graphite-mute">x</span>
            <input value={f.n} onChange={(e) => setFactors(factors.map((x, j) => (j === i ? { ...x, n: e.target.value } : x)))} className="rounded-lg border border-graphite-line bg-paper px-2.5 py-2 text-[14px]" aria-label="Assumption" />
            <input type="number" value={f.v} onChange={(e) => setFactors(factors.map((x, j) => (j === i ? { ...x, v: parseFloat(e.target.value) || 0 } : x)))} className="rounded-lg border border-graphite-line bg-paper px-2.5 py-2 font-mono text-[14px]" aria-label="Value" />
            <button onClick={() => setFactors(factors.map((x, j) => (j === i ? { ...x, plain: !(x as { plain?: boolean }).plain } : x)))} className="rounded-lg border border-graphite-line px-2 py-2 font-mono text-[12px]" title="Switch between a percentage and a plain number">{(f as { plain?: boolean }).plain ? 'num' : '%'}</button>
            <button onClick={() => setFactors(factors.filter((_, j) => j !== i))} className="rounded-lg p-2 text-graphite-mute hover:bg-paper-sunk" aria-label="Remove"><Trash2 className="h-4 w-4" /></button>
          </div>
        ))}
      </div>
      <button onClick={() => setFactors([...factors, { n: 'Another assumption', v: 50 }])} className="btn-ghost mt-3 py-2 text-[14px]"><Plus className="h-4 w-4" />Add assumption</button>
      <div className="mt-4"><Out label="Estimate" value={fmt(result)} /></div>
      <p className="mt-3 text-[13px] text-graphite-mute">Say each line out loud with a reason. Then compare the result with a number you already know.</p>
    </div>
  );
}

function Jtbd() {
  const [s, setS] = useState('my regular help does not turn up on a weekday morning');
  const [m, setM] = useState('get the dishes and floors done within the hour');
  const [o, setO] = useState('leave for work on time without stress');
  return (
    <div>
      <div className="space-y-3">
        <label className="block"><span className="text-[13px] text-graphite-mute">When (situation)</span><input value={s} onChange={(e) => setS(e.target.value)} className="mt-1 w-full rounded-xl border border-graphite-line bg-paper px-3 py-2.5" /></label>
        <label className="block"><span className="text-[13px] text-graphite-mute">I want to (motivation)</span><input value={m} onChange={(e) => setM(e.target.value)} className="mt-1 w-full rounded-xl border border-graphite-line bg-paper px-3 py-2.5" /></label>
        <label className="block"><span className="text-[13px] text-graphite-mute">So I can (outcome)</span><input value={o} onChange={(e) => setO(e.target.value)} className="mt-1 w-full rounded-xl border border-graphite-line bg-paper px-3 py-2.5" /></label>
      </div>
      <blockquote className="mt-5 rounded-2xl border-l-4 border-lab-bright bg-paper p-5 text-[17px] leading-relaxed">When {s || '...'}, I want to {m || '...'}, so I can {o || '...'}.</blockquote>
      <ul className="mt-4 space-y-1.5 text-[14px] text-graphite-soft">
        <li className={s.split(' ').length >= 5 ? 'text-lab' : ''}>{s.split(' ').length >= 5 ? 'Specific situation' : 'Make the situation more specific'}</li>
        <li className={!/app|feature|button/i.test(m) ? 'text-lab' : 'text-caution'}>{!/app|feature|button/i.test(m) ? 'Motivation is about progress, not a product' : 'Remove product words from the motivation'}</li>
      </ul>
    </div>
  );
}

function Pmf() {
  const [v, setV] = useState(32), [sd, setSd] = useState(41), [nd, setNd] = useState(27);
  const total = v + sd + nd || 1;
  const pct = (v / total) * 100;
  return (
    <div>
      <p className="text-[15px]">&ldquo;How would you feel if you could no longer use this product?&rdquo;</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <Num label="Very disappointed" value={v} onChange={setV} />
        <Num label="Somewhat disappointed" value={sd} onChange={setSd} />
        <Num label="Not disappointed" value={nd} onChange={setNd} />
      </div>
      <div className="mt-5 h-4 overflow-hidden rounded-full bg-paper-sunk"><div className="h-full rounded-full bg-lab" style={{ width: `${Math.min(100, pct)}%` }} /></div>
      <div className="relative mt-1 h-4 text-[11px] text-graphite-mute"><span className="absolute" style={{ left: '40%' }}>40% rough bar</span></div>
      <div className="mt-3"><Out label="Very disappointed share" value={`${fmt(pct, 1)}%`} tone={pct >= 40 ? 'lab' : 'caution'} /></div>
    </div>
  );
}

function Precision() {
  const [t, setT] = useState(60);
  // 200 cases, half truly positive. Scores spread so the trade-off is visible.
  const cases = useMemo(() => Array.from({ length: 200 }, (_, i) => ({ pos: i % 2 === 0, score: i % 2 === 0 ? 35 + ((i * 37) % 60) : 5 + ((i * 53) % 65) })), []);
  const tp = cases.filter((c) => c.pos && c.score >= t).length, fp = cases.filter((c) => !c.pos && c.score >= t).length;
  const fn = cases.filter((c) => c.pos && c.score < t).length, tn = 200 - tp - fp - fn;
  const precision = tp + fp ? tp / (tp + fp) : 0, recall = tp / (tp + fn);
  return (
    <div>
      <Slider label="Confidence threshold to flag" value={t} set={setT} min={5} max={95} />
      <div className="mt-4 grid grid-cols-2 gap-2 text-center text-[13px]">
        <div className="rounded-xl bg-lab-wash p-3"><p className="font-mono text-xl font-semibold text-lab">{tp}</p>Caught correctly</div>
        <div className="rounded-xl bg-caution-wash p-3"><p className="font-mono text-xl font-semibold text-caution">{fp}</p>Flagged wrongly</div>
        <div className="rounded-xl bg-caution-wash p-3"><p className="font-mono text-xl font-semibold text-caution">{fn}</p>Missed</div>
        <div className="rounded-xl bg-paper-sunk p-3"><p className="font-mono text-xl font-semibold">{tn}</p>Correctly left alone</div>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2"><Out label="Precision" value={`${fmt(precision * 100, 0)}%`} tone="signal" /><Out label="Recall" value={`${fmt(recall * 100, 0)}%`} tone="signal" /></div>
    </div>
  );
}

function NorthStar() {
  const [metric, setMetric] = useState('Orders delivered on time per week');
  const checks = [
    { k: 'value', label: 'It happens at the moment the user gets value', on: true },
    { k: 'want', label: 'Users would want more of it, not less', on: true },
    { k: 'fast', label: 'It moves within weeks, so the team can learn', on: true },
    { k: 'game', label: 'It is hard to push up in a harmful way', on: false },
    { k: 'all', label: 'Several teams can move it', on: true }
  ];
  const [state, setState] = useState(Object.fromEntries(checks.map((c) => [c.k, c.on])) as Record<string, boolean>);
  const score = Object.values(state).filter(Boolean).length;
  return (
    <div>
      <label className="block"><span className="text-[13px] text-graphite-mute">Your proposed north star</span><input value={metric} onChange={(e) => setMetric(e.target.value)} className="mt-1 w-full rounded-xl border border-graphite-line bg-paper px-3 py-2.5 text-[15px]" /></label>
      <ul className="mt-4 space-y-2">
        {checks.map((c) => (
          <li key={c.k}><label className="flex cursor-pointer items-center gap-3 rounded-xl border border-graphite-line px-3 py-2.5 text-[14px]"><input type="checkbox" checked={state[c.k]} onChange={(e) => setState({ ...state, [c.k]: e.target.checked })} className="h-4 w-4 accent-[#127A55]" />{c.label}</label></li>
        ))}
      </ul>
      <div className="mt-4"><Out label={`"${metric}" passes`} value={`${score} of 5`} tone={score >= 4 ? 'lab' : 'caution'} /></div>
      {!state.game && <p className="mt-3 text-[14px] text-graphite-soft">Add a guardrail that would catch the harmful way to push it up.</p>}
    </div>
  );
}

export function ConceptTool({ id }: { id: ToolId }) {
  const T = { northstar: NorthStar, funnel: Funnel, retention: Retention, rice: Rice, abtest: AbTool, unit: Unit, fermi: Fermi, jtbd: Jtbd, pmf: Pmf, precision: Precision }[id];
  return <T />;
}

export function Quiz({ checks }: { checks: { q: string; options: string[]; answer: number; why: string }[] }) {
  const [picked, setPicked] = useState<Record<number, number>>({});
  return (
    <ol className="space-y-6">
      {checks.map((c, i) => (
        <li key={i}>
          <p className="font-medium">{i + 1}. {c.q}</p>
          <div className="mt-3 grid gap-2">
            {c.options.map((o, j) => {
              const chosen = picked[i] === j, done = picked[i] !== undefined;
              return (
                <button key={j} disabled={done} onClick={() => setPicked({ ...picked, [i]: j })} className={cn('rounded-xl border px-4 py-2.5 text-left text-[15px] transition', !done && 'border-graphite-line hover:border-graphite', done && j === c.answer && 'border-lab bg-lab-wash', chosen && j !== c.answer && 'border-caution bg-caution-wash', done && !chosen && j !== c.answer && 'border-graphite-line opacity-60')}>
                  {o}
                </button>
              );
            })}
          </div>
          {picked[i] !== undefined && <p className="mt-2 text-[14px] text-graphite-soft"><span className={cn('font-semibold', picked[i] === c.answer ? 'text-lab' : 'text-caution')}>{picked[i] === c.answer ? 'Right. ' : 'Not quite. '}</span>{c.why}</p>}
        </li>
      ))}
    </ol>
  );
}
