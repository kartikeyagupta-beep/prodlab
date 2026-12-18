import { Portfolio } from '@/components/portfolio/Portfolio';
import { PageHead } from '@/components/PageHead';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Product manager portfolio builder',
  description: 'Turn your studio prototypes and AI lab projects into a clean PM portfolio page, with the problem, user, metric, screens and test results. Save as PDF.',
  path: '/portfolio'
});

export default function PortfolioPage() {
  return (
    <>
      <div className="no-print"><PageHead eyebrow="Portfolio" title="show the work, not just the words" body="Your best studio prototypes and AI lab projects on one page: the problem, the user, the metric, the screens and the test results. Interviewers trust work they can see." /></div>
      <section className="wrap pb-24"><Portfolio /></section>
    </>
  );
}
