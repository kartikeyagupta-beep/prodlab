import Link from 'next/link';
import { ArrowRight, ArrowUpRight, PlayCircle, BookOpen } from 'lucide-react';
import { ChipChart, ChipNote, ChipPhone, LearnMock, CaseMock, InterviewMock, NextMock } from '@/components/home/Mockups';
import { RoundTabs } from '@/components/home/RoundTabs';
import { RESOURCES, PATHS, resourceById } from '@/content/library';
import { CASES, typeLabel } from '@/content/cases';
import { ROUNDS, questionsFor } from '@/lib/interview/rounds';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Prodlab: product management practice, free to start',
  description: 'Learn product management from the best free lectures and essays, solve product cases set at Indian startups, and practise PM interviews with an AI interviewer.',
  path: '/'
});

const SOURCES = ['Y Combinator', 'Stanford Online', 'Marty Cagan', 'Ken Norton', 'Ben Horowitz', 'Paul Graham', 'Andrej Karpathy', 'Andrew Ng', 'Lenny Rachitsky', 'First Round Review', 'Elad Gil'];

function Split({ id, eyebrow, title, body, points, cta, art, flip }: { id?: string; eyebrow: string; title: string; body: string; points: string[]; cta: { href: string; label: string }; art: React.ReactNode; flip?: boolean }) {
  return (
    <section id={id} className="wrap grid items-center gap-10 py-16 md:grid-cols-2 md:gap-16 md:py-24">
      <div className={`min-w-0 ${flip ? 'md:order-2' : ''}`}>
        <p className="eyebrow reveal">{eyebrow}</p>
        <h2 className="h2 reveal reveal-d1 mt-4">{title}</h2>
        <p className="reveal reveal-d2 mt-5 max-w-md text-[17px] leading-relaxed text-graphite-soft">{body}</p>
        <ul className="reveal reveal-d2 mt-6 space-y-2.5">
          {points.map((p) => (
            <li key={p} className="flex gap-3 text-[15px] text-graphite-soft"><span className="mt-[9px] h-1.5 w-1.5 flex-none rounded-full bg-lab-bright" />{p}</li>
          ))}
        </ul>
        <Link href={cta.href} className="reveal reveal-d3 group mt-8 inline-flex items-center gap-2 text-[15px] font-semibold">
          {cta.label}<ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </Link>
      </div>
      <div className={`reveal reveal-d1 min-w-0 ${flip ? 'md:order-1' : ''}`}>{art}</div>
    </section>
  );
}

export default function Home() {
  const path = PATHS[0];
  const pathItems = path.items.slice(0, 4).map((id, i) => {
    const r = resourceById(id)!;
    return { title: r.title, source: r.source.split(',')[0], done: i < 2 };
  });
  const sample = CASES.find((c) => c.slug === 'swiggy-solo-diners')!;
  const videos = RESOURCES.filter((r) => r.kind === 'video').length;
  const tabs = ROUNDS.map((r) => ({
    id: r.id,
    label: r.label,
    intro: r.intro,
    minutes: r.minutes,
    sample: questionsFor(r.id)[0].text,
    listens: r.dimensions.map((d) => d.great).slice(0, 4)
  }));
  const picks = ['yc-talk-to-users', 'four-big-risks', 'lenny-activation', 'karpathy-software'].map((id) => resourceById(id)!);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="wrap pb-10 pt-14 text-center sm:pt-20">
          <h1 className="display reveal mx-auto max-w-[15ch] text-[clamp(3rem,10vw,8.4rem)]">
            product <ChipNote />management, learned <ChipChart />by doing <ChipPhone />it
          </h1>
          <p className="reveal reveal-d1 mx-auto mt-7 max-w-xl text-[clamp(1.05rem,1.6vw,1.25rem)] leading-relaxed text-graphite-soft">
            The best free lectures in one place, product cases set at Indian startups, and an interviewer that pushes back like a real one.
          </p>
          <div className="reveal reveal-d2 mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/learn" className="btn-primary px-7 py-3.5 text-base">Start free</Link>
            <Link href="/interview" className="btn-ghost px-7 py-3.5 text-base">Try a mock interview</Link>
          </div>
          <p className="reveal reveal-d3 mt-4 text-[14px] text-graphite-mute">No card, no sign-up needed to start.</p>
        </div>
        <div className="relative border-y border-graphite-line bg-paper-raised py-4" aria-label="Where the library comes from">
          <div className="marquee">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
                <span className="px-6 font-mono text-[12px] uppercase tracking-[.14em] text-graphite-mute">Learn from</span>
                {SOURCES.map((s) => (
                  <span key={s} className="flex items-center whitespace-nowrap px-6 text-[17px] font-medium text-graphite-soft">
                    {s}<span className="ml-12 h-1.5 w-1.5 rounded-full bg-lab-bright" />
                  </span>
                ))}
              </div>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-paper-raised" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-paper-raised" />
        </div>
      </section>

      <div id="how">
        <Split
          eyebrow="01 Learn"
          title="the good stuff, minus the noise"
          body="Thousands of PM videos exist. Most repeat each other. We picked the lectures and essays that working product people point to, and put them in paths with one exercise after each."
          points={[`${PATHS.length} learning paths, ${RESOURCES.length} hand-picked lessons`, 'Our own summary of why each one matters', 'A small task after every lesson, so it sticks']}
          cta={{ href: '/learn', label: 'Browse the paths' }}
          art={<LearnMock title={path.title} items={pathItems} />}
        />
        <Split
          flip
          eyebrow="02 Solve"
          title="cases from startups you actually use"
          body="Swiggy, CRED, Meesho, Zerodha, Blinkit and more. Public facts only, and any number we made up says so. Hints open one at a time so you do the thinking."
          points={[`${CASES.length} cases across ${new Set(CASES.map((c) => c.type)).size} round types`, 'Clarifying questions, a worked approach and common traps', 'Follow-up questions an interviewer would ask next']}
          cta={{ href: '/cases', label: 'Open the case library' }}
          art={<CaseMock company={sample.company} type={typeLabel(sample.type)} prompt={sample.prompt} clarify={sample.clarify.slice(0, 3)} />}
        />
        <Split
          eyebrow="03 Interview"
          title="an interviewer that asks why"
          body="Answer by typing or speaking. The interviewer follows up on the weakest part of what you said, then scores you against the same rubric real panels use."
          points={['Eight PM rounds, from product sense to AI products', 'Scorecard with one note per skill', 'Works even without AI, using a scripted interviewer and checklist']}
          cta={{ href: '/interview', label: 'Start a mock interview' }}
          art={<InterviewMock />}
        />
      </div>

      {/* Figures */}
      <section className="bg-graphite text-paper">
        <div className="wrap py-20 md:py-28">
          <h2 className="h2 reveal max-w-3xl">free where it counts. honest about the rest.</h2>
          <div className="mt-14 grid gap-px overflow-hidden rounded-[22px] bg-paper/10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['\u20B90', 'to start, with no card'],
              [String(CASES.length), 'cases at Indian startups'],
              [String(videos), 'free video lessons'],
              [String(ROUNDS.length), 'mock interview rounds']
            ].map(([n, l], i) => (
              <div key={l} className={`reveal reveal-d${(i % 3) + 1} bg-graphite p-7`}>
                <p className="text-[clamp(2.6rem,5vw,4rem)] font-semibold tracking-[-0.04em] text-lab-bright">{n}</p>
                <p className="mt-1 text-[15px] text-paper/70">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rounds */}
      <section className="wrap py-20 md:py-28">
        <div className="max-w-2xl">
          <p className="eyebrow reveal">Every round, covered</p>
          <h2 className="h2 reveal reveal-d1 mt-4">pick the round that worries you most</h2>
        </div>
        <div className="reveal reveal-d2 mt-10"><RoundTabs rounds={tabs} /></div>
      </section>

      {/* Coming next */}
      <section id="next" className="bg-paper-sunk">
        <div className="wrap py-20 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="eyebrow reveal">04 Build, test, show</p>
              <h2 className="h2 reveal reveal-d1 mt-4">a portfolio that proves you can do the job</h2>
            </div>
            <p className="reveal reveal-d2 max-w-sm text-[15px] leading-relaxed text-graphite-mute">Interviewers trust work they can see. These are the next things we are building.</p>
          </div>
          <div className="mt-12"><NextMock /></div>
        </div>
      </section>

      {/* Feature labels */}
      <section className="wrap py-16">
        <div className="flex flex-wrap justify-center gap-2.5">
          {['Hints, not answers', 'No sign-up to start', 'Answer by voice', 'Made-up numbers labelled', 'Cases at Indian startups', 'Free library', 'Rubric-based scores', 'Works on any phone'].map((t, i) => (
            <span key={t} className={`chip reveal reveal-d${(i % 3) + 1} !px-4 !py-2 !text-[14px]`}>{t}</span>
          ))}
        </div>
      </section>

      {/* Resources */}
      <section className="wrap pb-20 md:pb-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="h2 reveal max-w-xl">start with these four</h2>
          <Link href="/learn" className="reveal group inline-flex items-center gap-2 text-[15px] font-semibold">Full library<ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {picks.map((r, i) => (
            <a key={r.id} href={r.url} target="_blank" rel="noopener noreferrer" className={`card reveal reveal-d${(i % 3) + 1} group flex flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-[0_24px_40px_-24px_rgba(20,22,26,.3)]`}>
              <div className="relative aspect-video bg-paper-sunk">
                {r.youtubeId ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={`https://i.ytimg.com/vi/${r.youtubeId}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center bg-lab-wash"><BookOpen className="h-10 w-10 text-lab" /></div>
                )}
                {r.youtubeId && <PlayCircle className="absolute bottom-3 left-3 h-8 w-8 text-white drop-shadow" />}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="eyebrow">{r.kind}</p>
                <p className="mt-2 font-semibold leading-snug">{r.title}</p>
                <p className="mt-1 text-[13px] text-graphite-mute">{r.source}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-4 text-[13px] font-semibold text-lab">Open <ArrowUpRight className="h-3.5 w-3.5" /></span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Closing call to action */}
      <section className="wrap pb-20 md:pb-28">
        <div className="reveal relative overflow-hidden rounded-[28px] bg-lab px-6 py-16 text-center text-paper sm:px-12 md:py-24">
          <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-lab-bright/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-signal/30 blur-3xl" />
          <h2 className="display relative mx-auto max-w-[14ch] text-[clamp(2.6rem,7vw,5.6rem)]">your first case takes 25 minutes</h2>
          <p className="relative mx-auto mt-6 max-w-md text-[17px] text-paper/80">Pick one, think it through, then let the interviewer push on your answer.</p>
          <div className="relative mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/cases" className="btn-lab px-7 py-3.5 text-base">Pick a case</Link>
            <Link href="/interview" className="btn border border-paper/30 px-7 py-3.5 text-base text-paper hover:bg-paper/10">Mock interview</Link>
          </div>
        </div>
      </section>
    </>
  );
}
