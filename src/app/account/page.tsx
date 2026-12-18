import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { currentUser } from '@/lib/auth';
import { AccountSettings } from '@/components/account/AccountSettings';
import { pageMeta, CANONICAL_SET, SITE_URL } from '@/lib/seo';

export const metadata = pageMeta({ title: 'Account settings', description: 'Manage your Prodlab account.', path: '/account', noindex: true });
export const dynamic = 'force-dynamic';

export default async function AccountPage() {
  if (!(await currentUser())) redirect('/signin?callbackUrl=/account');
  const h = await headers();
  const origin = CANONICAL_SET ? SITE_URL : `${h.get('x-forwarded-proto') ?? 'http'}://${h.get('host')}`;
  return (
    <section className="wrap py-12 sm:py-16">
      <p className="eyebrow mx-auto max-w-3xl">Account</p>
      <h1 className="mx-auto mb-8 mt-3 max-w-3xl text-[clamp(2rem,4vw,3rem)] font-semibold lowercase tracking-[-0.035em]">settings</h1>
      <AccountSettings origin={origin} />
    </section>
  );
}
