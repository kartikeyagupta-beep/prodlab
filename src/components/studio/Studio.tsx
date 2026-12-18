'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Copy, Download, Eye, FilePlus2, Layers, Link2, Plus, Sparkles, Trash2, Upload, X, CheckCircle2, AlertTriangle, Briefcase } from 'lucide-react';
import { useSynced } from '@/lib/account';
import { SaveStatus } from '@/components/SaveStatus';
import { FRAME, GRID, PALETTE, snap, uid, newEl, blankProject, starterProject, reviewProject, describeProject, type El, type ElType, type Project, type Screen } from '@/lib/studio';
import { cn } from '@/lib/utils';

export function Studio({ briefFromCase }: { briefFromCase?: { name: string; problem: string } }) {
  const [projects, setProjects, ready, status] = useSynced<Project[]>('studio', []);
  const [openId, setOpenId] = useState<string | null>(null);
  const handled = useRef(false);

  useEffect(() => {
    if (!ready || handled.current || !briefFromCase) return;
    handled.current = true;
    const p = blankProject(briefFromCase.name, { problem: briefFromCase.problem });
    setProjects((ps) => [p, ...ps]);
    setOpenId(p.id);
  }, [ready, briefFromCase, setProjects]);

  const open = projects.find((p) => p.id === openId);
  const save = (p: Project) => setProjects((ps) => ps.map((x) => (x.id === p.id ? { ...p, updated: Date.now() } : x)));

  if (open) return <><div className="mb-3"><SaveStatus status={status} /></div><Editor project={open} onChange={save} onClose={() => setOpenId(null)} /></>;

  const create = (p: Project) => { setProjects((ps) => [p, ...ps]); setOpenId(p.id); };
  const importFile = (file: File) => file.text().then((t) => {
    try {
      const p = JSON.parse(t) as Project;
      if (!Array.isArray(p.screens)) throw new Error('bad');
      create({ ...p, id: uid('p'), updated: Date.now() });
    } catch { alert('That file is not a Prodlab studio project.'); }
  });

  return (
    <div>
      <div className="mb-5"><SaveStatus status={status} /></div>
      <div className="grid gap-4 sm:grid-cols-3">
        <button onClick={() => create(blankProject())} className="card flex flex-col items-start p-6 text-left transition hover:-translate-y-0.5 hover:border-graphite"><FilePlus2 className="h-6 w-6 text-lab" /><span className="mt-4 font-semibold">Blank project</span><span className="mt-1 text-[14px] text-graphite-mute">Start from one empty screen.</span></button>
        <button onClick={() => create(starterProject())} className="card flex flex-col items-start p-6 text-left transition hover:-translate-y-0.5 hover:border-graphite"><Layers className="h-6 w-6 text-signal" /><span className="mt-4 font-semibold">Example flow</span><span className="mt-1 text-[14px] text-graphite-mute">Three linked screens to see how it works.</span></button>
        <label className="card flex cursor-pointer flex-col items-start p-6 transition hover:-translate-y-0.5 hover:border-graphite"><Upload className="h-6 w-6 text-caution" /><span className="mt-4 font-semibold">Import a project</span><span className="mt-1 text-[14px] text-graphite-mute">A .json file exported from the studio.</span><input type="file" accept="application/json,.json" className="sr-only" onChange={(e) => e.target.files?.[0] && importFile(e.target.files[0])} /></label>
      </div>
      <h2 className="mt-12 text-xl font-semibold">Your projects</h2>
      {!ready ? <p className="mt-3 text-graphite-mute">Loading...</p> : projects.length === 0 ? (
        <p className="mt-3 text-graphite-mute">None yet. Start one above.</p>
      ) : (
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => {
            const r = reviewProject(p);
            return (
              <li key={p.id} className="card flex flex-col p-5">
                <button onClick={() => setOpenId(p.id)} className="text-left">
                  <MiniScreen screen={p.screens[0]} />
                  <p className="mt-4 font-semibold">{p.name}</p>
                  <p className="text-[13px] text-graphite-mute">{p.screens.length} screen{p.screens.length > 1 ? 's' : ''} {'\u00b7'} review {r.score}/100</p>
                </button>
                <div className="mt-4 flex gap-2">
                  <button onClick={() => setOpenId(p.id)} className="btn-primary flex-1 py-2 text-[14px]">Open</button>
                  <button onClick={() => setProjects((ps) => ps.map((x) => (x.id === p.id ? { ...x, inPortfolio: !x.inPortfolio } : x)))} className={cn('btn-ghost py-2 text-[14px]', p.inPortfolio && '!border-lab !text-lab')} title="Show in portfolio"><Briefcase className="h-4 w-4" /></button>
                  <button onClick={() => confirm(`Delete "${p.name}"?`) && setProjects((ps) => ps.filter((x) => x.id !== p.id))} className="btn-ghost py-2 text-[14px]" aria-label="Delete project"><Trash2 className="h-4 w-4" /></button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function MiniScreen({ screen, scale = 0.42 }: { screen?: Screen; scale?: number }) {
  return (
    <div className="mx-auto overflow-hidden rounded-[18px] border-2 border-graphite bg-paper-raised" style={{ width: FRAME.w * scale, height: FRAME.h * scale * 0.6 }}>
      <div style={{ transform: `scale(${scale})`, transformOrigin: 'top left', width: FRAME.w, height: FRAME.h, position: 'relative' }}>
        {screen?.els.map((e) => <ElView key={e.id} el={e} />)}
      </div>
    </div>
  );
}

export function ElView({ el, selected, preview }: { el: El; selected?: boolean; preview?: boolean }) {
  const lines = el.text.split('\n');
  const base = 'absolute overflow-hidden';
  const style = { left: el.x, top: el.y, width: el.w, height: el.h };
  const ring = selected ? 'outline outline-2 outline-offset-1 outline-signal' : '';
  const linkMark = el.link && !preview ? <Link2 className="absolute right-1.5 top-1.5 h-3.5 w-3.5 text-signal" /> : null;
  switch (el.type) {
    case 'header': return <div className={cn(base, ring, 'flex items-center border-b border-graphite-line bg-paper-raised px-4 text-[17px] font-semibold')} style={style}>{lines[0]}{linkMark}</div>;
    case 'text': return <div className={cn(base, ring, 'whitespace-pre-wrap text-[14px] leading-snug text-graphite-soft')} style={style}>{el.text}{linkMark}</div>;
    case 'button': return <div className={cn(base, ring, 'flex items-center justify-center rounded-xl bg-graphite text-[15px] font-semibold text-paper')} style={style}>{lines[0]}{linkMark}</div>;
    case 'secondary': return <div className={cn(base, ring, 'flex items-center justify-center rounded-xl border-2 border-graphite text-[15px] font-semibold')} style={style}>{lines[0]}{linkMark}</div>;
    case 'input': return <div className={cn(base, ring, 'flex items-center rounded-xl border border-graphite-mute bg-paper-raised px-3 text-[14px] text-graphite-mute')} style={style}>{lines[0]}{linkMark}</div>;
    case 'card': return <div className={cn(base, ring, 'rounded-xl border border-graphite-line bg-paper-raised p-3')} style={style}><p className="text-[15px] font-semibold">{lines[0]}</p>{lines.slice(1).map((l, i) => <p key={i} className="text-[13px] text-graphite-mute">{l}</p>)}{linkMark}</div>;
    case 'image': return <div className={cn(base, ring, 'flex items-center justify-center rounded-xl bg-paper-sunk text-[13px] text-graphite-mute')} style={{ ...style, backgroundImage: 'linear-gradient(135deg,transparent 49.5%,#D9DAD3 49.5%,#D9DAD3 50.5%,transparent 50.5%),linear-gradient(45deg,transparent 49.5%,#D9DAD3 49.5%,#D9DAD3 50.5%,transparent 50.5%)' }}><span className="rounded bg-paper-sunk px-1.5">{lines[0]}</span>{linkMark}</div>;
    case 'list': return <div className={cn(base, ring, 'divide-y divide-graphite-line rounded-xl border border-graphite-line bg-paper-raised')} style={style}>{lines.map((l, i) => <div key={i} className="flex items-center gap-2 px-3 py-3 text-[14px]"><span className="h-6 w-6 rounded-full bg-paper-sunk" />{l}</div>)}{linkMark}</div>;
    case 'chip': return <div className={cn(base, ring, 'flex items-center justify-center rounded-full border border-graphite-mute text-[13px]')} style={style}>{lines[0]}{linkMark}</div>;
    case 'divider': return <div className={cn(base, ring, 'flex items-center')} style={style}><div className="h-px w-full bg-graphite-line" /></div>;
    case 'tabbar': return <div className={cn(base, ring, 'flex items-center justify-around border-t border-graphite-line bg-paper-raised text-[11px] text-graphite-mute')} style={style}>{lines.map((l, i) => <span key={i} className="flex flex-col items-center gap-1"><span className={cn('h-5 w-5 rounded-md', i === 0 ? 'bg-graphite' : 'bg-paper-sunk')} />{l}</span>)}{linkMark}</div>;
  }
}

function Editor({ project, onChange, onClose }: { project: Project; onChange: (p: Project) => void; onClose: () => void }) {
  const [screenId, setScreenId] = useState(project.screens[0].id);
  const [sel, setSel] = useState<string | null>(null);
  const [mode, setMode] = useState<'edit' | 'preview' | 'review'>('edit');
  const screen = project.screens.find((s) => s.id === screenId) ?? project.screens[0];
  const el = screen.els.find((e) => e.id === sel);
  const canvasRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const fit = () => { const w = canvasRef.current?.parentElement?.clientWidth ?? FRAME.w; setScale(Math.min(1, (w - 16) / FRAME.w)); };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [mode]);

  const setScreen = (s: Screen) => onChange({ ...project, screens: project.screens.map((x) => (x.id === s.id ? s : x)) });
  const setEl = (e: El) => setScreen({ ...screen, els: screen.els.map((x) => (x.id === e.id ? e : x)) });
  const add = (type: ElType) => {
    const bottom = screen.els.filter((e) => e.type !== 'tabbar').reduce((m, e) => Math.max(m, e.y + e.h), 64);
    const e = newEl(type, bottom + 16);
    setScreen({ ...screen, els: [...screen.els, e] });
    setSel(e.id);
  };
  const remove = () => { if (!el) return; setScreen({ ...screen, els: screen.els.filter((x) => x.id !== el.id) }); setSel(null); };
  const duplicate = () => { if (!el) return; const c = { ...el, id: uid(), y: snap(el.y + el.h + GRID) }; setScreen({ ...screen, els: [...screen.els, c] }); setSel(c.id); };

  useEffect(() => {
    if (mode !== 'edit') return;
    const onKey = (e: KeyboardEvent) => {
      if (!el || (e.target as HTMLElement).closest('input,textarea,select')) return;
      const d = e.shiftKey ? GRID * 2 : GRID;
      const moves: Record<string, [number, number]> = { ArrowUp: [0, -d], ArrowDown: [0, d], ArrowLeft: [-d, 0], ArrowRight: [d, 0] };
      if (moves[e.key]) { e.preventDefault(); setEl({ ...el, x: el.x + moves[e.key][0], y: el.y + moves[e.key][1] }); }
      if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); remove(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // Pointer drag for move and resize. Positions snap to the grid.
  const drag = (e: React.PointerEvent, target: El, kind: 'move' | 'resize') => {
    e.stopPropagation();
    e.preventDefault();
    setSel(target.id);
    const sx = e.clientX, sy = e.clientY, start = { ...target };
    const onMove = (m: PointerEvent) => {
      const dx = (m.clientX - sx) / scale, dy = (m.clientY - sy) / scale;
      const next = kind === 'move'
        ? { ...start, x: snap(Math.min(Math.max(start.x + dx, -start.w + 24), FRAME.w - 24)), y: snap(Math.min(Math.max(start.y + dy, 0), FRAME.h - 16)) }
        : { ...start, w: Math.max(GRID * 3, snap(start.w + dx)), h: Math.max(GRID, snap(start.h + dy)) };
      setScreen({ ...screen, els: screen.els.map((x) => (x.id === target.id ? next : x)) });
    };
    const onUp = () => { window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const addScreen = () => { const s: Screen = { id: uid('s'), name: `Screen ${project.screens.length + 1}`, els: [{ ...newEl('header'), text: `Screen ${project.screens.length + 1}` }] }; onChange({ ...project, screens: [...project.screens, s] }); setScreenId(s.id); setSel(null); };
  const dupScreen = () => { const s: Screen = { ...screen, id: uid('s'), name: `${screen.name} copy`, els: screen.els.map((e) => ({ ...e, id: uid() })) }; onChange({ ...project, screens: [...project.screens, s] }); setScreenId(s.id); };
  const delScreen = () => { if (project.screens.length < 2 || !confirm(`Delete screen "${screen.name}"?`)) return; const rest = project.screens.filter((s) => s.id !== screen.id); onChange({ ...project, screens: rest }); setScreenId(rest[0].id); setSel(null); };
  const exportJson = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(project, null, 2)], { type: 'application/json' })); a.download = `${project.name.replace(/[^a-z0-9 _-]/gi, '').trim() || 'project'}.json`; a.click(); URL.revokeObjectURL(a.href); };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <button onClick={onClose} className="btn-ghost py-2 text-[14px]"><ArrowLeft className="h-4 w-4" />Projects</button>
        <input value={project.name} onChange={(e) => onChange({ ...project, name: e.target.value })} className="min-w-0 flex-1 rounded-xl border border-transparent bg-transparent px-2 py-1.5 text-xl font-semibold hover:border-graphite-line focus:border-graphite focus:outline-none" aria-label="Project name" />
        <div className="flex gap-1 rounded-full border border-graphite-line bg-paper-raised p-1" role="tablist">
          {(['edit', 'preview', 'review'] as const).map((m) => (
            <button key={m} role="tab" aria-selected={mode === m} onClick={() => { setMode(m); setSel(null); }} className={cn('rounded-full px-4 py-1.5 text-[14px] font-medium capitalize', mode === m ? 'bg-graphite text-paper' : 'text-graphite-soft')}>{m === 'preview' ? <span className="flex items-center gap-1.5"><Eye className="h-4 w-4" />Preview</span> : m === 'review' ? <span className="flex items-center gap-1.5"><Sparkles className="h-4 w-4" />Review</span> : 'Edit'}</button>
          ))}
        </div>
        <button onClick={exportJson} className="btn-ghost py-2 text-[14px]"><Download className="h-4 w-4" />Export</button>
      </div>

      {mode === 'preview' ? <Preview project={project} /> : mode === 'review' ? <Review project={project} onOpen={(id) => { setScreenId(id); setMode('edit'); }} /> : (
        <div className="grid gap-5 lg:grid-cols-[220px_minmax(0,1fr)_280px]">
          {/* Left: screens and components */}
          <aside className="space-y-5">
            <div className="card p-4">
              <p className="eyebrow">Screens</p>
              <ul className="mt-3 space-y-1">
                {project.screens.map((s, i) => (
                  <li key={s.id}><button onClick={() => { setScreenId(s.id); setSel(null); }} className={cn('w-full truncate rounded-lg px-3 py-2 text-left text-[14px]', s.id === screen.id ? 'bg-graphite text-paper' : 'hover:bg-paper-sunk')}>{i + 1}. {s.name}</button></li>
                ))}
              </ul>
              <div className="mt-3 flex gap-1.5">
                <button onClick={addScreen} className="btn-ghost flex-1 px-2 py-1.5 text-[13px]"><Plus className="h-3.5 w-3.5" />Add</button>
                <button onClick={dupScreen} className="btn-ghost px-2 py-1.5" aria-label="Duplicate screen"><Copy className="h-3.5 w-3.5" /></button>
                <button onClick={delScreen} disabled={project.screens.length < 2} className="btn-ghost px-2 py-1.5 disabled:opacity-30" aria-label="Delete screen"><Trash2 className="h-3.5 w-3.5" /></button>
              </div>
            </div>
            <div className="card p-4">
              <p className="eyebrow">Add to screen</p>
              <div className="mt-3 grid grid-cols-2 gap-1.5 lg:grid-cols-1">
                {PALETTE.map((p) => <button key={p.type} onClick={() => add(p.type)} className="rounded-lg border border-graphite-line px-3 py-2 text-left text-[13px] hover:border-graphite">{p.label}</button>)}
              </div>
            </div>
          </aside>

          {/* Centre: canvas */}
          <div className="card flex justify-center overflow-hidden bg-paper-sunk p-2 sm:p-6">
            <div ref={canvasRef} style={{ width: FRAME.w * scale, height: FRAME.h * scale }}>
              <div onPointerDown={() => setSel(null)} className="relative overflow-hidden rounded-[28px] border-[3px] border-graphite bg-paper-raised" style={{ width: FRAME.w, height: FRAME.h, transform: `scale(${scale})`, transformOrigin: 'top left', backgroundImage: 'radial-gradient(#E4E4DE 1px, transparent 1px)', backgroundSize: `${GRID * 2}px ${GRID * 2}px` }}>
                {screen.els.map((e) => (
                  <div key={e.id} onPointerDown={(ev) => drag(ev, e, 'move')} className="touch-none" style={{ cursor: 'move' }}>
                    <ElView el={e} selected={e.id === sel} />
                    {e.id === sel && <span onPointerDown={(ev) => drag(ev, e, 'resize')} className="absolute z-10 h-4 w-4 cursor-nwse-resize rounded-sm border-2 border-signal bg-paper-raised" style={{ left: e.x + e.w - 8, top: e.y + e.h - 8 }} aria-label="Resize" />}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: inspector */}
          <aside className="space-y-5">
            {el ? (
              <div className="card space-y-3 p-4">
                <div className="flex items-center justify-between"><p className="eyebrow">{PALETTE.find((p) => p.type === el.type)?.label}</p><button onClick={() => setSel(null)} className="rounded p-1 hover:bg-paper-sunk" aria-label="Close"><X className="h-4 w-4" /></button></div>
                {el.type !== 'divider' && <label className="block"><span className="text-[13px] text-graphite-mute">Text {['card', 'list', 'tabbar', 'text'].includes(el.type) && '(new line for each line)'}</span><textarea value={el.text} onChange={(e) => setEl({ ...el, text: e.target.value })} rows={3} className="mt-1 w-full rounded-lg border border-graphite-line bg-paper p-2 text-[14px]" /></label>}
                <label className="block"><span className="text-[13px] text-graphite-mute">When tapped, go to</span>
                  <select value={el.link ?? ''} onChange={(e) => setEl({ ...el, link: e.target.value || undefined })} className="mt-1 w-full rounded-lg border border-graphite-line bg-paper p-2 text-[14px]">
                    <option value="">Nothing</option>
                    {project.screens.filter((s) => s.id !== screen.id).map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                  </select>
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {(['x', 'y', 'w', 'h'] as const).map((k) => <label key={k} className="block"><span className="text-[11px] uppercase text-graphite-mute">{k}</span><input type="number" step={GRID} value={el[k]} onChange={(e) => setEl({ ...el, [k]: parseInt(e.target.value) || 0 })} className="w-full rounded-lg border border-graphite-line bg-paper px-1.5 py-1.5 font-mono text-[13px]" /></label>)}
                </div>
                <div className="flex gap-2"><button onClick={duplicate} className="btn-ghost flex-1 py-2 text-[13px]"><Copy className="h-3.5 w-3.5" />Duplicate</button><button onClick={remove} className="btn-ghost flex-1 py-2 text-[13px] text-caution"><Trash2 className="h-3.5 w-3.5" />Delete</button></div>
                <p className="text-[12px] text-graphite-mute">Arrow keys move by 8px; hold Shift for 16px.</p>
              </div>
            ) : (
              <div className="card space-y-3 p-4">
                <p className="eyebrow">Screen</p>
                <label className="block"><span className="text-[13px] text-graphite-mute">Screen name</span><input value={screen.name} onChange={(e) => setScreen({ ...screen, name: e.target.value })} className="mt-1 w-full rounded-lg border border-graphite-line bg-paper p-2 text-[14px]" /></label>
                <p className="text-[13px] text-graphite-mute">Tap a component to edit it. Drag to move; drag the corner to resize.</p>
              </div>
            )}
            <div className="card space-y-3 p-4">
              <p className="eyebrow">Brief</p>
              {(['problem', 'user', 'metric'] as const).map((k) => (
                <label key={k} className="block"><span className="text-[13px] text-graphite-mute">{k === 'problem' ? 'Problem you are solving' : k === 'user' ? 'Who it is for' : 'How you will measure success'}</span><textarea value={project.brief[k]} onChange={(e) => onChange({ ...project, brief: { ...project.brief, [k]: e.target.value } })} rows={2} className="mt-1 w-full rounded-lg border border-graphite-line bg-paper p-2 text-[14px]" /></label>
              ))}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

function Preview({ project }: { project: Project }) {
  const [id, setId] = useState(project.screens[0].id);
  const [history, setHistory] = useState<string[]>([]);
  const screen = project.screens.find((s) => s.id === id) ?? project.screens[0];
  const go = (to?: string) => { if (to && project.screens.some((s) => s.id === to)) { setHistory([...history, id]); setId(to); } };
  return (
    <div className="flex flex-col items-center">
      <p className="mb-4 text-[14px] text-graphite-mute">Tap anything linked to move through the flow. <button onClick={() => { setId(project.screens[0].id); setHistory([]); }} className="font-semibold text-graphite underline">Restart</button>{history.length > 0 && <> {'\u00b7'} <button onClick={() => { setId(history[history.length - 1]); setHistory(history.slice(0, -1)); }} className="font-semibold text-graphite underline">Back</button></>}</p>
      <div className="max-w-full overflow-x-auto">
        <div className="relative overflow-hidden rounded-[28px] border-[3px] border-graphite bg-paper-raised" style={{ width: FRAME.w, height: FRAME.h }}>
          {screen.els.map((e) => (
            <div key={e.id} onClick={() => go(e.link)} className={e.link ? 'cursor-pointer' : ''} role={e.link ? 'button' : undefined} tabIndex={e.link ? 0 : undefined} onKeyDown={(k) => k.key === 'Enter' && go(e.link)}><ElView el={e} preview /></div>
          ))}
        </div>
      </div>
      <p className="mt-3 font-mono text-[12px] text-graphite-mute">{screen.name}</p>
    </div>
  );
}

function Review({ project, onOpen }: { project: Project; onOpen: (screenId: string) => void }) {
  const r = useMemo(() => reviewProject(project), [project]);
  const [ai, setAi] = useState<string>('');
  const [busy, setBusy] = useState(false);
  const askAi = async () => {
    setBusy(true);
    setAi('');
    try {
      const res = await fetch('/api/studio/review', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ description: describeProject(project) }) });
      const body = await res.json();
      setAi(body.text || body.error || 'No answer.');
    } catch { setAi('Could not reach the reviewer. Try again.'); }
    setBusy(false);
  };
  return (
    <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
      <div className="card p-6 text-center">
        <p className="eyebrow">Flow and usability check</p>
        <p className="mt-4 text-6xl font-semibold tracking-tight">{r.score}</p>
        <p className="text-[13px] text-graphite-mute">out of 100</p>
        <p className="mt-4 text-[13px] leading-relaxed text-graphite-mute">Checks links, dead ends, tap targets, placeholder copy and focus. It cannot tell you if the idea is right: test that with people.</p>
      </div>
      <div className="space-y-6">
        <div className="card p-6">
          <p className="font-semibold">{r.findings.length ? `${r.findings.length} things to look at` : 'No problems found'}</p>
          <ul className="mt-4 space-y-3">
            {r.findings.map((f, i) => (
              <li key={i} className="flex gap-3 text-[15px]">
                {f.level === 'issue' ? <AlertTriangle className="mt-0.5 h-4 w-4 flex-none text-caution" /> : <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-graphite-mute" />}
                <span>{f.screen && <button onClick={() => onOpen(project.screens.find((s) => s.name === f.screen)!.id)} className="mr-1.5 font-semibold underline">{f.screen}:</button>}{f.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="card p-6">
          <p className="font-semibold">Walkthrough by simulated users</p>
          <p className="mt-1 text-[14px] text-graphite-mute">Three AI personas read your screens and say where they would hesitate. A rehearsal, not a replacement for real users.</p>
          <button onClick={askAi} disabled={busy} className="btn-primary mt-4 disabled:opacity-50"><Sparkles className="h-4 w-4" />{busy ? 'Reading your screens...' : 'Run the walkthrough'}</button>
          {ai && <div className="mt-5 whitespace-pre-wrap rounded-2xl bg-signal-wash p-5 text-[15px] leading-relaxed">{ai}</div>}
        </div>
        <Link href="/portfolio" className="inline-flex items-center gap-2 text-[15px] font-semibold"><Briefcase className="h-4 w-4" />Add finished projects to your portfolio</Link>
      </div>
    </div>
  );
}
