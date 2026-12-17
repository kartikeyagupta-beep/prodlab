import type { NextAuthConfig } from 'next-auth';
import Google from 'next-auth/providers/google';

/** Edge-safe half of the auth setup. The adapter lives in auth.ts (Node only). */
export const authConfig = {
  providers: [
    Google({
      allowDangerousEmailAccountLinking: true,
      authorization: { params: { prompt: 'select_account', scope: 'openid email profile' } }
    })
  ],
  pages: { signIn: '/signin', error: '/signin' },
  trustHost: true
} satisfies NextAuthConfig;
