'use client';
import Link from 'next/link';
import { Printer, Layers, FlaskConical } from 'lucide-react';
import { useLocal, KEYS } from '@/lib/local';
import { FRAME, reviewProject, type Project } from '@/lib/studio';
import { ElView } from '@/components/studio/Studio';
import { verdictOf, type LabProject } from '@/components/ailab/AiLab';
import { AI_PROJECTS } from '@/content/ai-projects';

interface Profile { name: string; headline: string; about: string; email: string; link: string }
const field = 'w-full rounded-lg border border-graphite-line bg-paper px-3 py-2 text-[14px] focus:border-graphite focus:outline-none';

export function Portfolio() {
  const [profile, setProfile, r1] = useLocal<Profile>(KEYS.profile, { name: '', headline: '', about: '', email: '', link: '' });
  const [studio, , r2] = useLocal<Project[]>(KEYS.studio, []);
  const [lab, , r3] = useLocal<LabProject[]>(KEYS.aiLab, []);
  if (!r1 || !r2 || !r3) return <p className="text-graphite-mute">Loading...</p>;
  const designs = studio.filter((p) => p.inPortfolio);
  const ais = lab.filter((p) => p.inPortfolio);

  return (
    <div className="grid gap-8 xl:grid-cols-[340px_1fr]">
      <aside className="no-print space-y-5 xl:sticky xl:top-24 xl:self-start">
        <div className="card space-y-2.5 p-5">
          <p className="font-semibold">About you</p>
          <input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} placeholder="Your name" className={field} aria-label="Name" />
          <input value={profile.headline} onChange={(e) => setProfile({ ...profile, headline: e.target.value })} placeholder="Aspiring fintech PM, ex-analyst" className={field} aria-label="Headline" />
          <textarea value={profile.about} onChange={(e) => setProfile({ ...profile, about: e.target.value })} rows={4} placeholder="Three lines: what you care about, how you work, what you want next." className={field} aria-label="About" />
          <input value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} placeholder="Email" className={field} aria-label="Email" />
          <input value={profile.link} onChange={(e) => setProfile({ ...profile, link: e.target.value })} placeholder="LinkedIn link" className={field} aria-label="Link" />
        </div>
        <div className="card p-5 text-[14px] leading-relaxed text-graphite-soft">
          <p className="font-semibold text-graphite">What goes in</p>
          <p className="mt-2">Studio and AI lab projects you mark with the briefcase button. Pick your best two or three; quality beats quantity.</p>
          <div className="mt-3 flex flex-wrap gap-2"><Link href="/studio" className="btn-ghost py-1.5 text-[13px]"><Layers className="h-3.5 w-3.5" />Studio</Link><Link href="/ai-lab" className="btn-ghost py-1.5 text-[13px]"><FlaskConical className="h-3.5 w-3.5" />AI lab</Link></div>
        </div>
        <button onClick={() => window.print()} className="btn-primary w-full"><Printer className="h-4 w-4" />Save as PDF</button>
        <p className="text-[12px] text-graphite-mute">Everything is in this browser only. A public link comes with accounts.</p>
      </aside>

      <article className="print-sheet card bg-white p-6 sm:p-10">
        <header className="border-b border-graphite-line pb-8">
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight tracking-[-0.03em]">{profile.name || 'Your name'}</h2>
          <p className="mt-1 text-lg text-graphite-soft">{profile.headline || 'Your headline'}</p>
          {profile.about && <p className="mt-4 max-w-2xl whitespace-pre-wrap leading-relaxed">{profile.about}</p>}
          <p className="mt-4 text-[14px] text-graphite-mute">{[profile.email, profile.link].filter(Boolean).join('  \u00b7  ')}</p>
        </header>

        {designs.length + ais.length === 0 && <p className="py-16 text-center text-graphite-mute">No projects yet. Mark a studio or AI lab project with the briefcase button and it appears here.</p>}

        {designs.map((p) => {
          const r = reviewProject(p);
          return (
            <section key={p.id} className="border-b border-graphite-line py-10 [break-inside:avoid]">
              <p className="eyebrow">Product design</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight">{p.name}</h3>
              <dl className="mt-5 grid gap-5 sm:grid-cols-3">
                <div><dt className="text-[12px] font-semibold uppercase tracking-wide text-graphite-mute">Problem</dt><dd className="mt-1 text-[15px] leading-relaxed">{p.brief.problem || 'Not written'}</dd></div>
                <div><dt className="text-[12px] font-semibold uppercase tracking-wide text-graphite-mute">User</dt><dd className="mt-1 text-[15px] leading-relaxed">{p.brief.user || 'Not written'}</dd></div>
                <div><dt className="text-[12px] font-semibold uppercase tracking-wide text-graphite-mute">Success metric</dt><dd className="mt-1 text-[15px] leading-relaxed">{p.brief.metric || 'Not written'}</dd></div>
              </dl>
              <div className="mt-6 flex gap-4 overflow-x-auto pb-2">
                {p.screens.map((s) => (
                  <figure key={s.id} className="flex-none">
                    <div className="overflow-hidden rounded-[16px] border-2 border-graphite bg-white" style={{ width: FRAME.w * 0.5, height: FRAME.h * 0.5 }}>
                      <div style={{ transform: 'scale(0.5)', transformOrigin: 'top left', width: FRAME.w, height: FRAME.h, position: 'relative' }}>{s.els.map((e) => <ElView key={e.id} el={e} preview />)}</div>
                    </div>
                    <figcaption className="mt-1.5 text-center text-[12px] text-graphite-mute">{s.name}</figcaption>
                  </figure>
                ))}
              </div>
              <p className="mt-3 text-[13px] text-graphite-mute">{p.screens.length} screens, flow and usability check {r.score}/100.</p>
            </section>
          );
        })}

        {ais.map((p) => {
          const b = AI_PROJECTS.find((x) => x.slug === p.slug);
          const passed = p.tests.filter((t) => verdictOf(p, t) === 'pass').length;
          return (
            <section key={p.id} className="border-b border-graphite-line py-10 [break-inside:avoid]">
              <p className="eyebrow">AI product</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-3 max-w-2xl leading-relaxed">{b?.setting} {b?.job}</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl bg-lab-wash p-4"><p className="text-[12px] text-lab">Tests passing</p><p className="font-mono text-2xl font-semibold text-lab">{passed} / {p.tests.length}</p></div>
                <div className="rounded-2xl bg-paper-sunk p-4 sm:col-span-2"><p className="text-[12px] text-graphite-mute">Launch bar</p><p className="mt-1 text-[14px]">{b?.bar}</p></div>
              </div>
              <p className="mt-5 text-[12px] font-semibold uppercase tracking-wide text-graphite-mute">Risks and safeguards</p>
              <ul className="mt-2 space-y-1 text-[14px]">{Object.entries(p.risks).filter(([, s]) => s).map(([r, s]) => <li key={r}><b>{r}:</b> {s}</li>)}</ul>
              {p.decision && <><p className="mt-5 text-[12px] font-semibold uppercase tracking-wide text-graphite-mute">Decision</p><p className="mt-1 max-w-2xl leading-relaxed">{p.decision}</p></>}
            </section>
          );
        })}
        <p className="pt-6 text-[12px] text-graphite-mute">Projects built on Prodlab. Company names, where used, refer to practice briefs; no company reviewed or endorsed this work.</p>
      </article>
    </div>
  );
}
