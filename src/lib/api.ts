import 'server-only';
import { NextResponse } from 'next/server';
import { currentUser, type AppUser } from '@/lib/auth';

export const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: { 'cache-control': 'no-store' } });

/** Browsers send Origin on cross-site writes. Reject writes whose Origin is not this site. */
export function sameOrigin(req: Request) {
  const origin = req.headers.get('origin');
  if (!origin) return true; // same-origin fetches from older browsers, server calls
  try {
    return new URL(origin).host === (req.headers.get('x-forwarded-host') ?? req.headers.get('host'));
  } catch {
    return false;
  }
}

export async function withUser(req: Request, write: boolean, fn: (u: AppUser) => Promise<Response>) {
  if (write && !sameOrigin(req)) return json({ error: 'Bad origin' }, 403);
  const u = await currentUser();
  if (!u) return json({ error: 'Sign in first' }, 401);
  try {
    return await fn(u);
  } catch (e) {
    console.error('[api]', e);
    return json({ error: 'Something went wrong saving your work. Try again.' }, 500);
  }
}
