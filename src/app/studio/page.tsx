import { Studio } from '@/components/studio/Studio';
import { PageHead } from '@/components/PageHead';
import { caseBySlug } from '@/content/cases';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Free wireframe studio for product managers',
  description: 'Sketch mobile screens, link them into a clickable prototype, check the flow for usability problems and get a walkthrough from simulated users. Free, in your browser.',
  path: '/studio'
});

export default async function StudioPage({ searchParams }: { searchParams: Promise<{ case?: string }> }) {
  const c = caseBySlug((await searchParams).case ?? '');
  return (
    <>
      <PageHead eyebrow="Studio" title="sketch it, link it, test it" body="Build phone screens from simple blocks, link them into a prototype you can click through, then check the flow and hear where simulated users get stuck. Everything stays in your browser." />
      <section className="wrap pb-24"><Studio briefFromCase={c ? { name: `${c.company}: ${c.title}`, problem: c.prompt } : undefined} /></section>
    </>
  );
}
