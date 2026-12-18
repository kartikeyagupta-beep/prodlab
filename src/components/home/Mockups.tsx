import { Check, Lightbulb, Mic, Play, Sparkles } from 'lucide-react';

/* Small pictures that sit inside the hero headline, between words. */
export function ChipNote() {
  return (
    <span aria-hidden="true" className="floaty mx-[.12em] inline-flex h-[.78em] w-[1.15em] translate-y-[.06em] items-center justify-center rounded-[.18em] bg-[#FFE58A] align-baseline shadow-[0_6px_18px_-8px_rgba(0,0,0,.35)]" style={{ ['--r' as string]: '-6deg' }}>
      <span className="block h-[.06em] w-[.6em] rounded bg-graphite/40 shadow-[0_.14em_0_#14161A66,0_.28em_0_#14161A40]" />
    </span>
  );
}
export function ChipChart() {
  return (
    <span aria-hidden="true" className="floaty mx-[.12em] inline-flex h-[.78em] w-[1.3em] translate-y-[.06em] items-end gap-[.07em] rounded-full bg-lab-wash px-[.2em] pb-[.16em] align-baseline" style={{ ['--r' as string]: '4deg', animationDelay: '-1.5s' }}>
      {[0.22, 0.34, 0.28, 0.46].map((h, i) => (
        <span key={i} className="w-[.15em] rounded-[.04em] bg-lab" style={{ height: `${h}em` }} />
      ))}
    </span>
  );
}
export function ChipPhone() {
  return (
    <span aria-hidden="true" className="floaty mx-[.12em] inline-flex h-[.82em] w-[.52em] translate-y-[.08em] flex-col gap-[.05em] rounded-[.1em] border-[.04em] border-graphite bg-paper-raised p-[.06em] align-baseline" style={{ ['--r' as string]: '8deg', animationDelay: '-3s' }}>
      <span className="h-[.2em] rounded-[.03em] bg-signal" />
      <span className="h-[.08em] w-[.3em] rounded bg-graphite-line" />
      <span className="h-[.08em] rounded bg-graphite-line" />
    </span>
  );
}

function Frame({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`card relative overflow-hidden p-5 shadow-[0_30px_60px_-30px_rgba(20,22,26,.25)] sm:p-6 ${className}`}>{children}</div>;
}

export function LearnMock({ title, items }: { title: string; items: { title: string; source: string; done?: boolean }[] }) {
  const done = items.filter((i) => i.done).length;
  return (
    <Frame>
      <div className="flex items-center justify-between">
        <p className="eyebrow">Learning path</p>
        <span className="chip !border-lab/20 !bg-lab-wash !text-lab">Free</span>
      </div>
      <p className="mt-3 text-xl font-semibold tracking-tight">{title}</p>
      <div className="mt-3 h-1.5 rounded-full bg-paper-sunk">
        <div className="h-full rounded-full bg-lab-bright" style={{ width: `${(done / items.length) * 100}%` }} />
      </div>
      <p className="mt-1.5 text-[13px] text-graphite-mute">{done} of {items.length} done</p>
      <ul className="mt-4 space-y-2">
        {items.map((it) => (
          <li key={it.title} className="flex items-center gap-3 rounded-2xl border border-graphite-line/70 bg-paper px-3 py-2.5">
            <span className={`flex h-8 w-8 flex-none items-center justify-center rounded-full ${it.done ? 'bg-lab text-paper' : 'bg-paper-sunk text-graphite-soft'}`}>
              {it.done ? <Check className="h-4 w-4" /> : <Play className="h-3.5 w-3.5" />}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[14px] font-medium">{it.title}</span>
              <span className="block truncate text-[12px] text-graphite-mute">{it.source}</span>
            </span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

export function CaseMock({ company, type, prompt, clarify }: { company: string; type: string; prompt: string; clarify: string[] }) {
  return (
    <Frame>
      <div className="flex flex-wrap items-center gap-2">
        <span className="chip">{company}</span>
        <span className="chip">{type}</span>
      </div>
      <p className="mt-4 text-[17px] font-medium leading-snug">{prompt}</p>
      <div className="mt-5 rounded-2xl bg-paper-sunk p-4">
        <p className="flex items-center gap-2 text-[13px] font-semibold text-graphite-soft"><Lightbulb className="h-4 w-4 text-caution" /> Questions worth asking first</p>
        <ul className="mt-2 space-y-1.5">
          {clarify.map((c) => (
            <li key={c} className="flex gap-2 text-[14px] text-graphite-soft"><span className="mt-2 h-1 w-1 flex-none rounded-full bg-graphite-mute" />{c}</li>
          ))}
        </ul>
      </div>
      <div className="mt-4 flex items-center justify-between text-[13px] text-graphite-mute">
        <span>Hints unlock one at a time</span>
        <span className="font-mono">25 min</span>
      </div>
    </Frame>
  );
}

export function InterviewMock() {
  const bars: [string, number][] = [['Structure', 3], ['User focus', 4], ['Solutions', 2], ['Success metric', 3]];
  return (
    <Frame>
      <div className="flex items-center justify-between">
        <p className="eyebrow">Product sense round</p>
        <span className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-[12px] font-medium text-signal"><span className="h-2 w-2 rounded-full bg-signal" />Live</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-graphite text-paper"><Mic className="h-3.5 w-3.5" /></span>
        </span>
      </div>
      <div className="mt-4 space-y-3">
        <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-signal-wash px-4 py-3 text-[14px] leading-snug">Why did you pick students over working professionals?</div>
        <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-graphite px-4 py-3 text-[14px] leading-snug text-paper">They order more often at night and feel the fee most, so the pain is sharper and easier to test.</div>
        <div className="flex max-w-[60%] items-center gap-1 rounded-2xl rounded-tl-md bg-signal-wash px-4 py-3">
          <span className="dot h-1.5 w-1.5 rounded-full bg-signal" /><span className="dot h-1.5 w-1.5 rounded-full bg-signal" /><span className="dot h-1.5 w-1.5 rounded-full bg-signal" />
        </div>
      </div>
      <div className="mt-5 rounded-2xl border border-graphite-line p-4">
        <p className="text-[13px] font-semibold text-graphite-soft">Scorecard</p>
        <div className="mt-3 space-y-2.5">
          {bars.map(([label, s]) => (
            <div key={label} className="grid grid-cols-[110px_1fr_24px] items-center gap-3 text-[13px]">
              <span className="text-graphite-soft">{label}</span>
              <span className="grid grid-cols-4 gap-1">
                {[1, 2, 3, 4].map((n) => <span key={n} className={`h-1.5 rounded-full ${n <= s ? 'bg-signal' : 'bg-paper-sunk'}`} />)}
              </span>
              <span className="text-right font-mono text-graphite-mute">{s}/4</span>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

export function NextMock() {
  const hrefs = ['/studio', '/studio', '/portfolio'];
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {[
        { t: 'Studio', d: 'Sketch phone screens, link them into a prototype you can click through, write the brief.', art: <StudioArt /> },
        { t: 'Review', d: 'Automatic flow and usability checks, plus simulated users who say where they would get stuck.', art: <TestArt /> },
        { t: 'Portfolio', d: 'Your best prototypes and AI projects on one page, ready to save as PDF.', art: <PortfolioArt /> }
      ].map((x, i) => (
        <a key={x.t} href={hrefs[i]} className={`card reveal reveal-d${i + 1} flex flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-[0_24px_40px_-24px_rgba(20,22,26,.3)]`}>
          <div className="flex h-40 items-center justify-center bg-paper-sunk">{x.art}</div>
          <div className="p-5">
            <p className="font-semibold">{x.t}</p>
            <p className="mt-2 text-[14px] leading-relaxed text-graphite-mute">{x.d}</p>
          </div>
        </a>
      ))}
    </div>
  );
}

function StudioArt() {
  return (
    <div className="flex gap-2">
      <div className="h-24 w-14 rounded-xl border-2 border-graphite-line bg-paper p-1.5"><div className="h-3 rounded bg-graphite-line" /><div className="mt-1.5 h-8 rounded bg-paper-sunk" /></div>
      <div className="h-24 w-14 -translate-y-2 rounded-xl border-2 border-graphite bg-paper-raised p-1.5 shadow-lg"><div className="h-3 rounded bg-lab-bright" /><div className="mt-1.5 h-8 rounded bg-lab-wash" /><div className="mt-1.5 h-2 w-8 rounded bg-graphite" /></div>
    </div>
  );
}
function TestArt() {
  return (
    <div className="relative h-24 w-40">
      {[[8, 10, '#4F46C8'], [60, 4, '#127A55'], [110, 16, '#A85F00']].map(([x, y, c], i) => (
        <span key={i} className="absolute flex h-9 w-9 items-center justify-center rounded-full text-[11px] font-semibold text-white" style={{ left: x as number, top: y as number, background: c as string }}>U{i + 1}</span>
      ))}
      <div className="absolute bottom-0 left-0 right-0 flex items-end gap-1">
        {[30, 52, 40, 64, 48].map((h, i) => <span key={i} className="flex-1 rounded-t bg-signal/25" style={{ height: h / 2 }} />)}
      </div>
    </div>
  );
}
function PortfolioArt() {
  return (
    <div className="w-36 rounded-xl border border-graphite-line bg-paper-raised p-2.5 shadow-md">
      <div className="flex items-center gap-1.5"><span className="h-5 w-5 rounded-full bg-graphite" /><span className="h-2 w-14 rounded bg-graphite-line" /></div>
      <div className="mt-2 h-10 rounded-md bg-lab-wash" />
      <div className="mt-2 grid grid-cols-3 gap-1"><span className="h-5 rounded bg-paper-sunk" /><span className="h-5 rounded bg-paper-sunk" /><span className="h-5 rounded bg-signal-wash" /></div>
      <Sparkles className="ml-auto mt-1 h-3.5 w-3.5 text-caution" />
    </div>
  );
}
