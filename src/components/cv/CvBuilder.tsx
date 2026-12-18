'use client';
import { useEffect, useRef } from 'react';
import { Plus, Printer, Trash2, CheckCircle2, AlertCircle } from 'lucide-react';
import { useSynced } from '@/lib/account';
import { SaveStatus } from '@/components/SaveStatus';
import { ROLES, checkBullet } from '@/content/roles';
import { uid } from '@/lib/studio';
import { cn } from '@/lib/utils';

interface Job { id: string; role: string; company: string; dates: string; bullets: string[] }
interface Cv {
  name: string; email: string; phone: string; city: string; link: string;
  summary: string;
  jobs: Job[];
  projects: Job[];
  education: { id: string; degree: string; school: string; year: string }[];
  skills: string;
  role: string;
}

const EMPTY: Cv = {
  name: '', email: '', phone: '', city: '', link: '', summary: '', role: 'apm',
  jobs: [{ id: 'j1', role: '', company: '', dates: '', bullets: [''] }],
  projects: [{ id: 'p1', role: '', company: '', dates: '', bullets: [''] }],
  education: [{ id: 'e1', degree: '', school: '', year: '' }],
  skills: ''
};

const field = 'w-full rounded-lg border border-graphite-line bg-paper px-3 py-2 text-[14px] focus:border-graphite focus:outline-none';

export function CvBuilder({ initialRole }: { initialRole?: string }) {
  const [cv, setCv, ready, status] = useSynced<Cv>('cv', { ...EMPTY, role: initialRole ?? 'apm' });
  const applied = useRef(false);
  useEffect(() => {
    if (!ready || applied.current) return;
    applied.current = true;
    if (initialRole && ROLES.some((r) => r.slug === initialRole) && cv.role !== initialRole) setCv({ ...cv, role: initialRole });
  }, [ready, initialRole, cv, setCv]);
  const role = ROLES.find((r) => r.slug === cv.role) ?? ROLES[0];
  const text = JSON.stringify(cv).toLowerCase();
  const allBullets = [...cv.jobs, ...cv.projects].flatMap((j) => j.bullets).filter((b) => b.trim());
  const good = allBullets.filter((b) => checkBullet(b).ok).length;

  const setList = (k: 'jobs' | 'projects', list: Job[]) => setCv({ ...cv, [k]: list });

  const jobsEditor = (k: 'jobs' | 'projects', label: string, a: string, b: string) => (
    <div className="space-y-4">
      {cv[k].map((j, i) => (
        <div key={j.id} className="rounded-2xl border border-graphite-line p-4">
          <div className="grid gap-2 sm:grid-cols-3">
            <input value={j.role} onChange={(e) => setList(k, cv[k].map((x) => (x.id === j.id ? { ...x, role: e.target.value } : x)))} placeholder={a} className={field} aria-label={a} />
            <input value={j.company} onChange={(e) => setList(k, cv[k].map((x) => (x.id === j.id ? { ...x, company: e.target.value } : x)))} placeholder={b} className={field} aria-label={b} />
            <input value={j.dates} onChange={(e) => setList(k, cv[k].map((x) => (x.id === j.id ? { ...x, dates: e.target.value } : x)))} placeholder="Jun 2024 to Present" className={field} aria-label="Dates" />
          </div>
          <ul className="mt-3 space-y-2">
            {j.bullets.map((bl, bi) => {
              const c = checkBullet(bl);
              return (
                <li key={bi}>
                  <div className="flex gap-2">
                    <textarea value={bl} onChange={(e) => setList(k, cv[k].map((x) => (x.id === j.id ? { ...x, bullets: x.bullets.map((y, yi) => (yi === bi ? e.target.value : y)) } : x)))} rows={2} placeholder="Built / launched / cut ... with a number" className={cn(field, 'flex-1')} aria-label={`Bullet ${bi + 1}`} />
                    <button onClick={() => setList(k, cv[k].map((x) => (x.id === j.id ? { ...x, bullets: x.bullets.filter((_, yi) => yi !== bi) } : x)))} className="self-start rounded-lg p-2 text-graphite-mute hover:bg-paper-sunk" aria-label="Remove bullet"><Trash2 className="h-4 w-4" /></button>
                  </div>
                  {bl.trim() && <p className={cn('mt-1 flex gap-1.5 text-[12px]', c.ok ? 'text-lab' : 'text-caution')}>{c.ok ? <><CheckCircle2 className="h-3.5 w-3.5" />Strong bullet</> : <><AlertCircle className="h-3.5 w-3.5 flex-none" />{c.issues.join(' ')}</>}</p>}
                </li>
              );
            })}
          </ul>
          <div className="mt-3 flex gap-2">
            <button onClick={() => setList(k, cv[k].map((x) => (x.id === j.id ? { ...x, bullets: [...x.bullets, ''] } : x)))} className="btn-ghost py-1.5 text-[13px]"><Plus className="h-3.5 w-3.5" />Bullet</button>
            {cv[k].length > 1 && <button onClick={() => setList(k, cv[k].filter((x) => x.id !== j.id))} className="btn-ghost py-1.5 text-[13px]"><Trash2 className="h-3.5 w-3.5" />Remove {i + 1}</button>}
          </div>
        </div>
      ))}
      <button onClick={() => setList(k, [...cv[k], { id: uid('j'), role: '', company: '', dates: '', bullets: [''] }])} className="btn-ghost py-2 text-[14px]"><Plus className="h-4 w-4" />Add {label}</button>
    </div>
  );

  if (!ready) return <p className="text-graphite-mute">Loading...</p>;

  return (
    <div className="grid gap-8 xl:grid-cols-[1fr_minmax(0,620px)]">
      <div className="no-print space-y-6">
        <SaveStatus status={status} />
        <div className="card p-5">
          <p className="font-semibold">Target role</p>
          <select value={cv.role} onChange={(e) => setCv({ ...cv, role: e.target.value })} className={cn(field, 'mt-3')} aria-label="Target role">{ROLES.map((r) => <option key={r.slug} value={r.slug}>{r.title}</option>)}</select>
          <p className="mt-3 text-[13px] text-graphite-mute">Keywords for this role. Green ones already appear in your CV; use the rest only if they are true.</p>
          <div className="mt-2 flex flex-wrap gap-1.5">{role.keywords.map((k) => <span key={k} className={cn('rounded-full px-2.5 py-1 text-[12px]', text.includes(k.toLowerCase()) ? 'bg-lab-wash text-lab' : 'bg-paper-sunk text-graphite-mute')}>{k}</span>)}</div>
          <p className="mt-4 text-[14px]"><span className="font-semibold">{good} of {allBullets.length}</span> bullets pass the checks.</p>
        </div>
        <div className="card space-y-3 p-5">
          <p className="font-semibold">Contact</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {(['name', 'email', 'phone', 'city', 'link'] as const).map((k) => <input key={k} value={cv[k]} onChange={(e) => setCv({ ...cv, [k]: e.target.value })} placeholder={k === 'link' ? 'LinkedIn or portfolio link' : k[0].toUpperCase() + k.slice(1)} className={field} aria-label={k} />)}
          </div>
          <textarea value={cv.summary} onChange={(e) => setCv({ ...cv, summary: e.target.value })} rows={3} placeholder="Two lines: who you are and the product problems you are good at." className={field} aria-label="Summary" />
        </div>
        <div className="card p-5"><p className="mb-3 font-semibold">Experience</p>{jobsEditor('jobs', 'role', 'Role', 'Company')}</div>
        <div className="card p-5"><p className="mb-1 font-semibold">Projects</p><p className="mb-3 text-[13px] text-graphite-mute">Studio and AI lab projects count. Say what you built and what you found.</p>{jobsEditor('projects', 'project', 'Project', 'Where (e.g. Prodlab studio)')}</div>
        <div className="card space-y-3 p-5">
          <p className="font-semibold">Education</p>
          {cv.education.map((e) => (
            <div key={e.id} className="grid gap-2 sm:grid-cols-[1fr_1fr_100px_auto]">
              <input value={e.degree} onChange={(v) => setCv({ ...cv, education: cv.education.map((x) => (x.id === e.id ? { ...x, degree: v.target.value } : x)) })} placeholder="Degree" className={field} aria-label="Degree" />
              <input value={e.school} onChange={(v) => setCv({ ...cv, education: cv.education.map((x) => (x.id === e.id ? { ...x, school: v.target.value } : x)) })} placeholder="College" className={field} aria-label="College" />
              <input value={e.year} onChange={(v) => setCv({ ...cv, education: cv.education.map((x) => (x.id === e.id ? { ...x, year: v.target.value } : x)) })} placeholder="Year" className={field} aria-label="Year" />
              <button onClick={() => setCv({ ...cv, education: cv.education.filter((x) => x.id !== e.id) })} className="rounded-lg p-2 text-graphite-mute hover:bg-paper-sunk" aria-label="Remove"><Trash2 className="h-4 w-4" /></button>
            </div>
          ))}
          <button onClick={() => setCv({ ...cv, education: [...cv.education, { id: uid('e'), degree: '', school: '', year: '' }] })} className="btn-ghost py-1.5 text-[13px]"><Plus className="h-3.5 w-3.5" />Add education</button>
          <p className="pt-2 font-semibold">Skills</p>
          <input value={cv.skills} onChange={(e) => setCv({ ...cv, skills: e.target.value })} placeholder="SQL, user research, A/B testing, Figma, prompt writing" className={field} aria-label="Skills" />
        </div>
      </div>

      <div className="xl:sticky xl:top-24 xl:self-start">
        <div className="no-print mb-3 flex items-center justify-between"><p className="text-[14px] text-graphite-mute">One page, plain layout that hiring software can read.</p><button onClick={() => window.print()} className="btn-primary py-2 text-[14px]"><Printer className="h-4 w-4" />Save as PDF</button></div>
        <article className="print-sheet card bg-white p-8 font-sans text-[12.5px] leading-[1.45] text-black">
          <h2 className="text-[22px] font-bold">{cv.name || 'Your name'}</h2>
          <p className="mt-1 text-[12px]">{[cv.email, cv.phone, cv.city, cv.link].filter(Boolean).join('  |  ') || 'email  |  phone  |  city  |  link'}</p>
          {cv.summary && <p className="mt-3">{cv.summary}</p>}
          <Section title="Experience" items={cv.jobs} />
          <Section title="Projects" items={cv.projects} />
          {cv.education.some((e) => e.degree || e.school) && (
            <section className="mt-4"><h3 className="border-b border-black pb-0.5 text-[12px] font-bold uppercase tracking-wide">Education</h3>{cv.education.filter((e) => e.degree || e.school).map((e) => <p key={e.id} className="mt-1.5 flex justify-between gap-4"><span><b>{e.degree}</b>{e.school && `, ${e.school}`}</span><span>{e.year}</span></p>)}</section>
          )}
          {cv.skills && <section className="mt-4"><h3 className="border-b border-black pb-0.5 text-[12px] font-bold uppercase tracking-wide">Skills</h3><p className="mt-1.5">{cv.skills}</p></section>}
        </article>
      </div>
    </div>
  );
}

function Section({ title, items }: { title: string; items: Job[] }) {
  const shown = items.filter((j) => j.role || j.company || j.bullets.some((b) => b.trim()));
  if (!shown.length) return null;
  return (
    <section className="mt-4">
      <h3 className="border-b border-black pb-0.5 text-[12px] font-bold uppercase tracking-wide">{title}</h3>
      {shown.map((j) => (
        <div key={j.id} className="mt-2">
          <p className="flex justify-between gap-4"><span><b>{j.role}</b>{j.company && `, ${j.company}`}</span><span>{j.dates}</span></p>
          <ul className="ml-4 mt-0.5 list-disc">{j.bullets.filter((b) => b.trim()).map((b, i) => <li key={i}>{b}</li>)}</ul>
        </div>
      ))}
    </section>
  );
}
