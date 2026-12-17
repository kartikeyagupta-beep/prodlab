import { InterviewRoom } from '@/components/interview/InterviewRoom';
import { PageHead } from '@/components/PageHead';
import { ROUNDS, questionsFor } from '@/lib/interview/rounds';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Free PM mock interview with an AI interviewer',
  description: 'Practise product manager interview rounds: product sense, root cause, metrics, estimation, prioritisation, strategy, AI products and behavioural. Answer by text or voice and get a scorecard.',
  path: '/interview'
});

export default async function Interview({ searchParams }: { searchParams: Promise<{ round?: string; q?: string }> }) {
  const { round, q } = await searchParams;
  const rounds = ROUNDS.map((r) => ({ id: r.id, label: r.label, intro: r.intro, minutes: r.minutes, questions: questionsFor(r.id).map(({ id, text, company }) => ({ id, text, company })) }));
  return (
    <>
      <PageHead eyebrow="Mock interview" title="say it out loud" body="Pick a round, answer the question, and handle the follow-ups. You get a scorecard against the skills PM interviewers actually look for." />
      <section className="wrap pb-24">
        <InterviewRoom rounds={rounds} initialRound={round} initialQuestion={q} />
      </section>
    </>
  );
}
