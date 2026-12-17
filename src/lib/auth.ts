import NextAuth from 'next-auth';
import { MongoDBAdapter } from '@auth/mongodb-adapter';
import { getMongoClient, dbConfigured } from '@/lib/db';
import { authConfig } from '@/lib/auth.config';

/** Sign-in is on when Google keys and a database are both present. */
export const authEnabled = !!(process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET && dbConfigured());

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

export async function currentUser() {
  if (!authEnabled) return null;
  const s = await auth().catch(() => null);
  return s?.user?.id ? s.user : null;
}
