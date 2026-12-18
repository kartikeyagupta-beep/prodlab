import { AiLab } from '@/components/ailab/AiLab';
import { PageHead } from '@/components/PageHead';
import { aiConfigured } from '@/lib/ai';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'AI product lab: build and test an AI feature like an AI PM',
  description: 'Guided AI product projects: write the prompt, build test cases, run and grade them, name the risks, estimate cost and write a launch decision. Exports a one-page spec.',
  path: '/ai-lab'
});
export const dynamic = 'force-dynamic';

export default function AiLabPage() {
  return (
    <>
      <PageHead eyebrow="AI lab" title="ship an AI feature, properly" body="AI PM interviews ask how you would know an AI feature is good enough. Here you find out: write the instructions, test them against tricky cases, grade the results, cost it, and make the call." />
      <section className="wrap pb-24"><AiLab aiOn={aiConfigured()} /></section>
    </>
  );
}
