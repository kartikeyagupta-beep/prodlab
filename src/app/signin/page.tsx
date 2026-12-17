import Link from 'next/link';
import { redirect } from 'next/navigation';
import { authEnabled, signIn, currentUser } from '@/lib/auth';
import { Mark } from '@/components/Logo';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({ title: 'Sign in', description: 'Sign in to Prodlab with Google.', path: '/signin', noindex: true });
export const dynamic = 'force-dynamic';

export default async function SignIn({ searchParams }: { searchParams: Promise<{ callbackUrl?: string }> }) {
  const { callbackUrl } = await searchParams;
  const back = callbackUrl?.startsWith('/') ? callbackUrl : '/learn';
  if (await currentUser()) redirect(back);
  return (
    <section className="wrap flex min-h-[70vh] items-center justify-center py-16">
      <div className="card w-full max-w-md p-8 text-center sm:p-10">
        <Mark className="mx-auto h-12 w-12" />
        <h1 className="mt-6 text-3xl font-semibold lowercase tracking-[-0.03em]">welcome to prodlab</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-graphite-mute">Signing in will save your progress and interview history. Everything else works without an account.</p>
        {authEnabled ? (
          <form action={async () => { 'use server'; await signIn('google', { redirectTo: back }); }} className="mt-8">
            <button className="btn-primary w-full py-3.5 text-base">Continue with Google</button>
          </form>
        ) : (
          <p className="mt-8 rounded-2xl bg-paper-sunk p-4 text-[14px] text-graphite-soft">Accounts are not switched on yet. You can use the library, cases and mock interviews now without one.</p>
        )}
        <Link href="/learn" className="mt-4 inline-block text-[14px] font-medium text-graphite-mute hover:text-graphite">Continue without an account</Link>
      </div>
    </section>
  );
}
