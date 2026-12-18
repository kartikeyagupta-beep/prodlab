import { z } from 'zod';
import { store } from '@/lib/store';
import { json, withUser } from '@/lib/api';

export const dynamic = 'force-dynamic';

const Body = z.object({
  round: z.string().max(40),
  question: z.string().max(1200),
  overall: z.number().min(0).max(100),
  dimensions: z.array(z.object({ label: z.string().max(60), score: z.number().min(0).max(4) })).max(10),
  source: z.enum(['ai', 'checklist'])
});

export async function GET(req: Request) {
  return withUser(req, false, async (u) => json({ items: await store().interviews(u.id) }));
}

export async function POST(req: Request) {
  return withUser(req, true, async (u) => {
    const p = Body.safeParse(await req.json().catch(() => null));
    if (!p.success) return json({ error: 'Bad request' }, 400);
    await store().addInterview({ ...p.data, userId: u.id, at: Date.now() });
    return json({ ok: true });
  });
}
