import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Check } from 'lucide-react';
import { currentUser, signInAvailable, previewAuth } from '@/lib/auth';
import { GoogleButton } from '@/components/GoogleButton';
import { Mark } from '@/components/Logo';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({ title: 'Sign in', description: 'Sign in to Prodlab with Google.', path: '/signin', noindex: true });
export const dynamic = 'force-dynamic';

const ERRORS: Record<string, string> = {
  OAuthAccountNotLinked: 'That email is already linked to a different sign-in. Use the account you signed up with.',
  AccessDenied: 'Sign-in was cancelled or not allowed.',
  Unavailable: 'Sign-in is not switched on yet.',
  Configuration: 'Sign-in is having trouble right now. Try again in a minute.'
};

export default async function SignIn({ searchParams }: { searchParams: Promise<{ callbackUrl?: string; error?: string }> }) {
  const { callbackUrl, error } = await searchParams;
  const back = callbackUrl?.startsWith('/') && !callbackUrl.startsWith('//') ? callbackUrl : '/dashboard';
  if (await currentUser()) redirect(back);
  const on = signInAvailable();
  return (
    <section className="wrap grid min-h-[78vh] items-center gap-12 py-14 lg:grid-cols-2">
      <div className="hidden lg:block">
        <p className="eyebrow">Your account</p>
        <h1 className="display mt-4 max-w-[13ch] text-[clamp(3rem,6vw,5rem)]">pick up where you left off</h1>
        <ul className="mt-8 space-y-3 text-[16px] text-graphite-soft">
          {['Prototypes, AI projects, CV and case notes saved to your account', 'Work on your laptop, continue on your phone', 'Interview scores and progress over time', 'A public portfolio link you control'].map((x) => <li key={x} className="flex gap-3"><Check className="mt-0.5 h-5 w-5 flex-none text-lab" />{x}</li>)}
        </ul>
      </div>
      <div className="card mx-auto w-full max-w-md p-8 text-center sm:p-10">
        <Mark className="mx-auto h-12 w-12" />
        <h2 className="mt-6 text-3xl font-semibold lowercase tracking-[-0.03em]">sign in to prodlab</h2>
        <p className="mt-3 text-[15px] leading-relaxed text-graphite-mute">Free. One click with your Google account. Anything you already made in this browser comes with you.</p>
        {error && <p role="alert" className="mt-5 rounded-xl bg-caution-wash px-4 py-3 text-left text-[14px] text-caution">{ERRORS[error] ?? 'Sign-in did not work. Try again.'}</p>}
        <div className="mt-8">
          {on ? <GoogleButton callbackUrl={back} label={previewAuth ? 'Continue (local preview account)' : 'Continue with Google'} /> : <p className="rounded-2xl bg-paper-sunk p-4 text-[14px] text-graphite-soft">Accounts are not switched on yet. Everything works without one; your work is saved in this browser.</p>}
        </div>
        <p className="mt-6 text-[12px] leading-relaxed text-graphite-mute">We use your Google name, email and photo to create your account, and nothing else from Google. See our <Link href="/privacy" className="underline">privacy notice</Link>.</p>
        <Link href="/learn" className="mt-5 inline-block text-[14px] font-medium text-graphite-mute hover:text-graphite">Continue without an account</Link>
      </div>
    </section>
  );
}
