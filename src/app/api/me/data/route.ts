import { z } from 'zod';
import { store, SYNC_KEYS, MAX_DOC_BYTES, type SyncKey } from '@/lib/store';
import { json, withUser } from '@/lib/api';

export const dynamic = 'force-dynamic';

const Key = z.enum(SYNC_KEYS);
const Put = z.object({ key: Key, value: z.unknown(), updated: z.number().int().positive() });

export async function GET(req: Request) {
  return withUser(req, false, async (u) => {
    const key = new URL(req.url).searchParams.get('key');
    if (!key) return json({ items: await store().all(u.id) });
    const k = Key.safeParse(key);
    if (!k.success) return json({ error: 'Unknown key' }, 400);
    return json({ item: await store().get(u.id, k.data) });
  });
}

/** Last write wins, by the client's own updated time; an older write never replaces a newer one. */
export async function PUT(req: Request) {
  return withUser(req, true, async (u) => {
    const raw = await req.text();
    if (raw.length > MAX_DOC_BYTES) return json({ error: 'This workspace is too large to save. Remove some old projects.' }, 413);
    const p = Put.safeParse(JSON.parse(raw || 'null'));
    if (!p.success) return json({ error: 'Bad request' }, 400);
    const s = store();
    const existing = await s.get(u.id, p.data.key as SyncKey);
    if (existing && existing.updated > p.data.updated) return json({ item: existing, stale: true });
    const updated = Math.min(p.data.updated, Date.now() + 60_000);
    return json({ item: await s.put(u.id, p.data.key as SyncKey, p.data.value, updated) });
  });
}
