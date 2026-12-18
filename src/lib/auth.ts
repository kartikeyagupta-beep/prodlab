import NextAuth from 'next-auth';
import { cookies } from 'next/headers';
import { MongoDBAdapter } from '@auth/mongodb-adapter';
import { getMongoClient, dbConfigured } from '@/lib/db';
import { authConfig } from '@/lib/auth.config';

/** Google sign-in is on when Google keys and a database are both present. */
export const authEnabled = !!(process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET && dbConfigured());

/**
 * Local preview accounts, for testing the signed-in experience on a machine
 * with no Google keys. Off unless PRODLAB_PREVIEW_AUTH=1, and always off once a
 * canonical address is set or on a Vercel production deploy.
 */
export const previewAuth =
  process.env.PRODLAB_PREVIEW_AUTH === '1' && !process.env.NEXT_PUBLIC_CANONICAL_URL && process.env.VERCEL_ENV !== 'production' && !authEnabled;
export const PREVIEW_COOKIE = 'prodlab_preview';

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  ...(dbConfigured() ? { adapter: MongoDBAdapter(getMongoClient, { databaseName: process.env.MONGODB_DB || 'prodlab' }) } : {}),
  session: { strategy: dbConfigured() ? 'database' : 'jwt', maxAge: 60 * 60 * 24 * 30 },
  callbacks: {
    session({ session, user, token }) {
      if (session.user) session.user.id = (user?.id ?? token?.sub ?? '') as string;
      return session;
    }
  }
});

export interface AppUser { id: string; name: string; email: string; image: string | null }

export async function currentUser(): Promise<AppUser | null> {
  if (previewAuth) {
    const c = (await cookies()).get(PREVIEW_COOKIE);
    return c?.value === '1' ? { id: 'preview-user', name: 'Preview User', email: 'preview@prodlab.local', image: null } : null;
  }
  if (!authEnabled) return null;
  const s = await auth().catch(() => null);
  if (!s?.user?.id) return null;
  return { id: s.user.id, name: s.user.name ?? 'Prodlab member', email: s.user.email ?? '', image: s.user.image ?? null };
}

export const signInAvailable = () => authEnabled || previewAuth;
