import { NextResponse } from 'next/server';
import { z } from 'zod';
import { aiConfigured, completeText } from '@/lib/ai';
import { allow, clientKey } from '@/lib/interview/guard';

export const runtime = 'nodejs';
export const maxDuration = 60;

const Body = z.object({
  prompt: z.string().min(10).max(6000),
  inputs: z.array(z.object({ id: z.string().max(60), input: z.string().min(1).max(2000) })).min(1).max(10)
});

/** Run the learner's prompt against each test input. Outputs are returned exactly as the model wrote them. */
export async function POST(req: Request) {
  if (!allow(clientKey(req), 4)) return NextResponse.json({ error: 'Too many runs. Wait a minute.' }, { status: 429 });
  if (!aiConfigured()) return NextResponse.json({ error: 'Running tests needs an AI key on the site.' }, { status: 503 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Each test needs an input; at most 10 tests per run.' }, { status: 400 });
  const { prompt, inputs } = parsed.data;
  const outputs: Record<string, string> = {};
  // Two at a time keeps free-tier rate limits happy.
  for (let i = 0; i < inputs.length; i += 2) {
    await Promise.all(inputs.slice(i, i + 2).map(async (t) => {
      try {
        outputs[t.id] = await completeText(prompt, [{ role: 'user', content: t.input }], 500, { feature: 'ai_lab' });
      } catch {
        outputs[t.id] = '[No reply: the AI provider failed for this case. Run again.]';
      }
    }));
  }
  return NextResponse.json({ outputs });
}
