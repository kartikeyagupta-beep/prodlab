import { notFound } from 'next/navigation';
import Link from 'next/link';
import { store } from '@/lib/store';
import { PortfolioView, type PortfolioProfile } from '@/components/portfolio/Portfolio';
import type { Project } from '@/lib/studio';
import type { LabProject } from '@/components/ailab/AiLab';
import { pageMeta } from '@/lib/seo';

export const dynamic = 'force-dynamic';

async function load(handle: string) {
  const s = store();
  const owner = await s.profileByHandle(handle.toLowerCase()).catch(() => null);
  if (!owner?.published) return null;
  const [p, st, ai] = await Promise.all([s.get(owner.userId, 'profile'), s.get(owner.userId, 'studio'), s.get(owner.userId, 'aiLab')]);
  const profile = { name: '', headline: '', about: '', email: '', link: '', ...(p?.value as Partial<PortfolioProfile> | undefined) };
  if (!owner.showEmail) profile.email = '';
  return { profile, studio: ((st?.value as Project[]) ?? []).filter((x) => x.inPortfolio), lab: ((ai?.value as LabProject[]) ?? []).filter((x) => x.inPortfolio) };
}

export async function generateMetadata({ params }: { params: Promise<{ handle: string }> }) {
  const d = await load((await params).handle);
  const name = d?.profile.name || 'Portfolio';
  // People choose to share these; search engines are kept out so nobody is found by name without asking for it.
  return pageMeta({ title: `${name}: product portfolio`, description: d?.profile.headline || 'A product portfolio built on Prodlab.', path: `/p/${(await params).handle}`, noindex: true });
}

export default async function PublicPortfolio({ params }: { params: Promise<{ handle: string }> }) {
  const d = await load((await params).handle);
  if (!d) notFound();
  return (
    <section className="wrap py-10 sm:py-16">
      <PortfolioView profile={d.profile} studio={d.studio} lab={d.lab} publicView />
      <p className="no-print mt-6 text-center text-[13px] text-graphite-mute">Built on <Link href="/" className="font-semibold text-graphite underline">Prodlab</Link>, where people learn product management by doing it.</p>
    </section>
  );
}
