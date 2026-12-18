import { store } from '@/lib/store';
import { withUser } from '@/lib/api';

export const dynamic = 'force-dynamic';

/** Everything we hold about the signed-in person, as one JSON file. */
export async function GET(req: Request) {
  return withUser(req, false, async (u) => {
    const s = store();
    const body = { exportedAt: new Date().toISOString(), account: { name: u.name, email: u.email }, profile: await s.profile(u.id), workspaces: await s.all(u.id), interviews: await s.interviews(u.id, 1000) };
    return new Response(JSON.stringify(body, null, 2), { headers: { 'content-type': 'application/json', 'content-disposition': 'attachment; filename="prodlab-export.json"', 'cache-control': 'no-store' } });
  });
}
