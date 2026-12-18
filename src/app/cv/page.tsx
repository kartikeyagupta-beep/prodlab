import { CvBuilder } from '@/components/cv/CvBuilder';
import { PageHead } from '@/components/PageHead';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Free product manager CV builder with a bullet checker',
  description: 'Build a one-page PM CV that hiring software can read. Every bullet is checked for an action verb, a number and length, with keywords for the PM role you want.',
  path: '/cv'
});

export default async function CvPage({ searchParams }: { searchParams: Promise<{ role?: string }> }) {
  const { role } = await searchParams;
  return (
    <>
      <div className="no-print"><PageHead eyebrow="CV builder" title="a one-page PM CV, checked line by line" body="Write it on the left, see the page on the right. Every bullet is checked for a strong verb, a number and length. Saved in this browser; save as PDF when ready." /></div>
      <section className="wrap pb-24"><CvBuilder initialRole={role} /></section>
    </>
  );
}
