import { z } from 'zod';
import { store, validHandle } from '@/lib/store';
import { json, withUser } from '@/lib/api';

export const dynamic = 'force-dynamic';

const Patch = z.object({ handle: z.string().max(40).optional(), published: z.boolean().optional(), showEmail: z.boolean().optional() });

export async function PATCH(req: Request) {
  return withUser(req, true, async (u) => {
    const p = Patch.safeParse(await req.json().catch(() => null));
    if (!p.success) return json({ error: 'Bad request' }, 400);
    const patch = { ...p.data };
    if (patch.handle !== undefined) {
      patch.handle = patch.handle.trim().toLowerCase();
      if (!validHandle(patch.handle)) return json({ error: 'Use 3 to 30 lowercase letters, numbers or single hyphens.' }, 400);
      const owner = await store().profileByHandle(patch.handle);
      if (owner && owner.userId !== u.id) return json({ error: 'That link is taken. Try another.' }, 409);
    }
    if (patch.published) {
      const current = await store().profile(u.id);
      if (!(patch.handle ?? current.handle)) return json({ error: 'Choose your link first.' }, 400);
    }
    try {
      return json({ profile: await store().setProfile(u.id, patch) });
    } catch (e) {
      if ((e as { code?: number }).code === 11000) return json({ error: 'That link is taken. Try another.' }, 409);
      throw e;
    }
  });
}
