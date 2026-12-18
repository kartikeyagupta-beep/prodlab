import { redirect } from 'next/navigation';
import { currentUser } from '@/lib/auth';
import { Dashboard } from '@/components/account/Dashboard';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({ title: 'Dashboard', description: 'Your Prodlab progress.', path: '/dashboard', noindex: true });
export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  if (!(await currentUser())) redirect('/signin?callbackUrl=/dashboard');
  return <section className="wrap py-12 sm:py-16"><Dashboard /></section>;
}
