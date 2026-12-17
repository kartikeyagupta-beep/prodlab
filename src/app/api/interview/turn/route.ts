import { aiConfigured, streamText } from '@/lib/ai';
import { roundById } from '@/lib/interview/rounds';
import { interviewerSystem } from '@/lib/interview/prompts';
import { TurnBody, allow, clientKey, undash } from '@/lib/interview/guard';

export const runtime = 'nodejs';

/**
 * The interviewer's next line. With an AI provider it streams a follow-up
 * written for this answer. Without one, or if every provider fails, it uses the
 * round's scripted follow-ups in order, so practice never stops.
 */
export async function POST(req: Request) {
  if (!allow(clientKey(req))) return new Response('Too many requests. Wait a minute and try again.', { status: 429 });
  const parsed = TurnBody.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return new Response('Bad request', { status: 400 });
  const { round: roundId, question, transcript } = parsed.data;
  const round = roundById(roundId);
  if (!round) return new Response('Unknown round', { status: 400 });

  const asked = transcript.filter((m) => m.role === 'assistant').length;
  const scripted = () => {
    const line = round.followUps[asked] ?? 'That is all I have for this question. Thank you.';
    return new Response(line, { headers: { 'content-type': 'text/plain; charset=utf-8', 'x-interviewer': 'script' } });
  };

  if (!aiConfigured() || !transcript.length) return scripted();
  try {
    const stream = await streamText(interviewerSystem(round, question), transcript, 300, { feature: 'interview_turn' });
    const decoder = new TextDecoder();
    const encoder = new TextEncoder();
    const clean = stream.pipeThrough(
      new TransformStream<Uint8Array, Uint8Array>({
        transform(chunk, c) {
          c.enqueue(encoder.encode(undash(decoder.decode(chunk, { stream: true }))));
        }
      })
    );
    return new Response(clean, { headers: { 'content-type': 'text/plain; charset=utf-8', 'x-interviewer': 'ai', 'cache-control': 'no-store' } });
  } catch {
    return scripted();
  }
}
