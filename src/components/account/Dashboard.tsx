'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, Brain, Briefcase, FileText, FlaskConical, Layers, Mic, Puzzle, Eye } from 'lucide-react';
import { useAccount, useSynced } from '@/lib/account';
import { useProgress } from '@/components/Progress';
import { PATHS, RESOURCES, resourceById } from '@/content/library';
import { CONCEPTS } from '@/content/concepts';
import { TEARDOWNS } from '@/content/teardowns';
import { CASES } from '@/content/cases';
import { ROLES, checkBullet } from '@/content/roles';
import type { Project } from '@/lib/studio';
import type { LabProject } from '@/components/ailab/AiLab';
import { Avatar } from '@/components/AccountMenu';

interface Interview { round: string; question: string; overall: number; at: number; source: string }

export function Dashboard() {
  const { user } = useAccount();
  const { progress, ready } = useProgress();
  const [notes] = useSynced<Record<string, string>>('notes', {});
  const [studio] = useSynced<Project[]>('studio', []);
  const [lab] = useSynced<LabProject[]>('aiLab', []);
  const [cv] = useSynced<{ role?: string; jobs?: { bullets: string[] }[]; projects?: { bullets: string[] }[] }>('cv', {});
  const [ivs, setIvs] = useState<Interview[] | null>(null);
  useEffect(() => { fetch('/api/me/interviews').then((r) => r.json()).then((b) => setIvs(b.items ?? [])).catch(() => setIvs([])); }, []);
  if (!user || !ready) return <p className="text-graphite-mute">Loading your dashboard...</p>;

  const attempted = CASES.filter((c) => (notes[c.slug] ?? '').trim().split(/\s+/).filter(Boolean).length >= 15);
  const bullets = [...(cv.jobs ?? []), ...(cv.projects ?? [])].flatMap((j) => j.bullets).filter((b) => b.trim());
  const strong = bullets.filter((b) => checkBullet(b).ok).length;
  const avg = ivs?.length ? Math.round(ivs.reduce((s, i) => s + i.overall, 0) / ivs.length) : null;
  const nextLesson = PATHS.flatMap((p) => p.items.map((id) => ({ p, id }))).find((x) => !progress.lessons.includes(x.id));
  const nextConcept = CONCEPTS.find((c) => !progress.concepts.includes(c.slug));
  const nextCase = CASES.find((c) => !attempted.includes(c));
  const role = ROLES.find((r) => r.slug === cv.role);

  const stats = [
    { icon: BookOpen, label: 'Lessons done', value: `${progress.lessons.length} / ${RESOURCES.length}`, href: '/learn' },
    { icon: Brain, label: 'Concepts learned', value: `${progress.concepts.length} / ${CONCEPTS.length}`, href: '/concepts' },
    { icon: Eye, label: 'Teardowns read', value: `${progress.teardowns.length} / ${TEARDOWNS.length}`, href: '/teardowns' },
    { icon: Puzzle, label: 'Cases attempted', value: `${attempted.length} / ${CASES.length}`, href: '/cases' },
    { icon: Mic, label: 'Mock interviews', value: ivs ? `${ivs.length}${avg !== null ? ` \u00b7 avg ${avg}` : ''}` : '...', href: '/interview' },
    { icon: Layers, label: 'Prototypes', value: String(studio.length), href: '/studio' },
    { icon: FlaskConical, label: 'AI projects', value: String(lab.length), href: '/ai-lab' },
    { icon: FileText, label: 'Strong CV bullets', value: `${strong} / ${bullets.length}`, href: '/cv' }
  ];

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center gap-4">
        <Avatar name={user.name} image={user.image} size={56} />
        <div><p className="eyebrow">Dashboard</p><h1 className="text-[clamp(2rem,4vw,3rem)] font-semibold lowercase leading-tight tracking-[-0.035em]">hi, {user.name.split(' ')[0].toLowerCase()}</h1></div>
      </div>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="card group p-5 transition hover:-translate-y-0.5 hover:border-graphite">
            <s.icon className="h-5 w-5 text-lab" />
            <p className="mt-4 font-mono text-2xl font-semibold">{s.value}</p>
            <p className="text-[14px] text-graphite-mute">{s.label}</p>
          </Link>
        ))}
      </section>

      <section>
        <h2 className="text-xl font-semibold">Pick up where you left off</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {nextLesson && <Next eyebrow={`Lesson \u00b7 ${nextLesson.p.title}`} title={resourceById(nextLesson.id)!.title} href={`/learn/${nextLesson.p.slug}`} />}
          {nextConcept && <Next eyebrow="Concept" title={nextConcept.title} href={`/concepts/${nextConcept.slug}`} />}
          {nextCase && <Next eyebrow={`Case \u00b7 ${nextCase.company}`} title={nextCase.title} href={`/cases/${nextCase.slug}`} />}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="card p-6">
          <div className="flex items-center justify-between"><h2 className="font-semibold">Interview history</h2><Link href="/interview" className="text-[14px] font-semibold">New interview</Link></div>
          {!ivs ? <p className="mt-4 text-graphite-mute">Loading...</p> : ivs.length === 0 ? <p className="mt-4 text-[15px] text-graphite-mute">No interviews yet. Your scores will show here so you can see yourself improve.</p> : (
            <>
              <div className="mt-5 flex h-24 items-end gap-1.5" aria-label="Recent scores">
                {[...ivs].slice(0, 20).reverse().map((i, k) => <span key={k} title={`${i.overall}`} className="w-5 rounded-t bg-lab/70" style={{ height: `${Math.max(4, i.overall)}%` }} />)}
              </div>
              <ul className="mt-5 divide-y divide-graphite-line">
                {ivs.slice(0, 8).map((i, k) => (
                  <li key={k} className="flex items-center gap-3 py-3">
                    <span className="w-12 font-mono text-lg font-semibold">{i.overall}</span>
                    <span className="min-w-0 flex-1"><span className="block truncate text-[14px]">{i.question}</span><span className="text-[12px] text-graphite-mute">{i.round.replace('-', ' ')} {'\u00b7'} {new Date(i.at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}{i.source === 'checklist' ? ' \u00b7 checklist' : ''}</span></span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="font-semibold">Your work</h2>
            <ul className="mt-4 space-y-2">
              {studio.slice(0, 3).map((p) => <li key={p.id}><Link href="/studio" className="flex items-center gap-2 text-[15px] hover:text-lab"><Layers className="h-4 w-4 text-graphite-mute" />{p.name}</Link></li>)}
              {lab.slice(0, 3).map((p) => <li key={p.id}><Link href="/ai-lab" className="flex items-center gap-2 text-[15px] hover:text-lab"><FlaskConical className="h-4 w-4 text-graphite-mute" />{p.title}</Link></li>)}
              {!studio.length && !lab.length && <li className="text-[15px] text-graphite-mute">Nothing yet. <Link href="/studio" className="underline">Start a prototype</Link> or an <Link href="/ai-lab" className="underline">AI project</Link>.</li>}
            </ul>
            <Link href="/portfolio" className="btn-ghost mt-5 py-2 text-[14px]"><Briefcase className="h-4 w-4" />Portfolio</Link>
          </div>
          <div className="rounded-[22px] bg-graphite p-6 text-paper">
            <p className="eyebrow !text-paper/60">Target role</p>
            <p className="mt-2 text-xl font-semibold">{role ? role.title : 'Not chosen yet'}</p>
            <p className="mt-1 text-[14px] text-paper/70">{role ? role.oneLine : 'Pick one to get a prep plan, CV keywords and a portfolio project.'}</p>
            <Link href={role ? `/roles/${role.slug}` : '/roles'} className="btn-lab mt-5">{role ? 'Open the guide' : 'Choose a role'}<ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function Next({ eyebrow, title, href }: { eyebrow: string; title: string; href: string }) {
  return (
    <Link href={href} className="card group flex flex-col p-5 transition hover:-translate-y-0.5 hover:border-graphite">
      <p className="eyebrow">{eyebrow}</p>
      <p className="mt-2 font-semibold leading-snug">{title}</p>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[14px] font-semibold">Continue<ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
    </Link>
  );
}
