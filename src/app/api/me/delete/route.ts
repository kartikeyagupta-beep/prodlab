import { z } from 'zod';
import { cookies } from 'next/headers';
import { store } from '@/lib/store';
import { json, withUser } from '@/lib/api';
import { PREVIEW_COOKIE } from '@/lib/auth';

export const dynamic = 'force-dynamic';

/** Deletes the account and everything saved with it. The person must type DELETE. */
export async function POST(req: Request) {
  return withUser(req, true, async (u) => {
    const p = z.object({ confirm: z.literal('DELETE') }).safeParse(await req.json().catch(() => null));
    if (!p.success) return json({ error: 'Type DELETE to confirm.' }, 400);
    await store().deleteUser(u.id);
    const jar = await cookies();
    for (const c of jar.getAll()) if (c.name.includes('authjs') || c.name === PREVIEW_COOKIE) jar.delete(c.name);
    return json({ ok: true });
  });
}
