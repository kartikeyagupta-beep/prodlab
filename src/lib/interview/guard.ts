import { z } from 'zod';

export const TurnBody = z.object({
  round: z.string().max(40),
  question: z.string().min(5).max(1200),
  transcript: z
    .array(z.object({ role: z.enum(['user', 'assistant']), content: z.string().max(6000) }))
    .max(24)
});

/** A small per-instance rate limit. Enough to stop a loop; not a security boundary. */
const hits = new Map<string, number[]>();
export function allow(key: string, perMinute = 20) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length <= perMinute;
}

export const clientKey = (req: Request) => req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';

/** House style: no em or en dashes in anything the AI says. */
export const undash = (s: string) => s.replace(/\s*\u2014\s*/g, ', ').replace(/\u2013/g, '-');
