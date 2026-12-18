'use server';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { authEnabled, previewAuth, PREVIEW_COOKIE, signIn, signOut } from '@/lib/auth';

const safe = (to?: string) => (to && to.startsWith('/') && !to.startsWith('//') ? to : '/dashboard');

export async function signInWithGoogle(formData: FormData) {
  const to = safe(String(formData.get('callbackUrl') ?? ''));
  if (authEnabled) await signIn('google', { redirectTo: to });
  if (previewAuth) {
    (await cookies()).set(PREVIEW_COOKIE, '1', { httpOnly: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 });
    redirect(to);
  }
  redirect('/signin?error=Unavailable');
}

export async function signOutAction() {
  if (previewAuth) {
    (await cookies()).delete(PREVIEW_COOKIE);
    redirect('/');
  }
  if (authEnabled) await signOut({ redirectTo: '/' });
  redirect('/');
}
