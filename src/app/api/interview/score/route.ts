import { NextResponse } from 'next/server';
import { aiConfigured, completeJSON } from '@/lib/ai';
import { roundById } from '@/lib/interview/rounds';
import { scorerSystem } from '@/lib/interview/prompts';
import { TurnBody, allow, clientKey, undash } from '@/lib/interview/guard';
import { checklistReport, normaliseScore, overallFrom, type Report } from '@/lib/interview/score';

export const runtime = 'nodejs';

interface AiScore {
  dimensions?: { id?: string; score?: unknown; note?: string }[];
  strengths?: string[];
  improve?: string[];
}

export async function POST(req: Request) {
  if (!allow(clientKey(req), 8)) return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
  const parsed = TurnBody.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  const { round: roundId, question, transcript } = parsed.data;
  const round = roundById(roundId);
  if (!round) return NextResponse.json({ error: 'Unknown round' }, { status: 400 });
  const answers = transcript.filter((m) => m.role === 'user').map((m) => m.content);
  if (!answers.join('').trim()) return NextResponse.json({ error: 'Answer at least once before scoring.' }, { status: 400 });

  const fallback = () => NextResponse.json(checklistReport(round, answers));
  if (!aiConfigured()) return fallback();

  try {
    const convo = transcript.map((m) => `${m.role === 'user' ? 'Candidate' : 'Interviewer'}: ${m.content}`).join('\n\n');
    const ai = await completeJSON<AiScore>(scorerSystem(round, question), [{ role: 'user', content: convo }], 900, { feature: 'interview_score' });
    const dimensions = round.dimensions.map((d) => {
      const hit = ai.dimensions?.find((x) => x.id === d.id);
      return { id: d.id, label: d.label, score: normaliseScore(hit?.score), note: undash(hit?.note || d.great) };
    });
    const report: Report = {
      overall: overallFrom(dimensions),
      dimensions,
      strengths: (ai.strengths ?? []).slice(0, 2).map(undash),
      improve: (ai.improve ?? []).slice(0, 3).map(undash),
      source: 'ai'
    };
    return NextResponse.json(report);
  } catch {
    return fallback();
  }
}
