import { currentUser, signInAvailable } from '@/lib/auth';
import { store } from '@/lib/store';
import { json } from '@/lib/api';

export const dynamic = 'force-dynamic';

export async function GET() {
  const user = await currentUser();
  if (!user) return json({ user: null, signInAvailable: signInAvailable() });
  const profile = await store().profile(user.id).catch(() => null);
  return json({ user, profile, signInAvailable: true });
}
