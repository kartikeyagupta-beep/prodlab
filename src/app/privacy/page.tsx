import Link from 'next/link';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({ title: 'Privacy notice', description: 'What Prodlab stores about you and how to delete it.', path: '/privacy' });

const SECTIONS: [string, string[]][] = [
  ['What we collect', [
    'When you sign in with Google we receive your name, email address and profile photo. We do not receive your Google password, contacts, files or anything else from your Google account.',
    'We store the work you create while signed in: studio prototypes, AI lab projects, your CV, case notes, learning progress and mock interview scores.',
    'If you are not signed in, your work is saved only in your own browser and never reaches us, except interview answers and prototype descriptions you choose to send for AI feedback.'
  ]],
  ['How we use it', [
    'To run the product: save your work, show your progress and publish your portfolio if you choose to.',
    'Interview answers, AI lab prompts and prototype descriptions sent for AI feedback are passed to an AI provider to produce the reply. We do not use your work to train models.',
    'We do not sell your data or show you ads.'
  ]],
  ['Your public portfolio', [
    'Your portfolio is private until you publish it. Once published, anyone with the link can see the projects you marked for it. Your email shows only if you switch that on.',
    'Published pages ask search engines not to index them. You can unpublish at any time from account settings.'
  ]],
  ['Your choices', [
    'Download all your data from account settings at any time.',
    'Delete your account from account settings. This removes your account, your saved work and your interview history.',
    'Signing out clears the copy of your work kept in that browser, so a shared computer keeps nothing.'
  ]],
  ['Cookies', ['We use one cookie to keep you signed in. We do not use advertising or tracking cookies.']]
];

export default function Privacy() {
  return (
    <article className="wrap max-w-prose py-14 sm:py-20">
      <p className="eyebrow">Privacy</p>
      <h1 className="display mt-4 text-[clamp(2.4rem,6vw,4rem)]">privacy notice</h1>
      <p className="mt-6 text-[17px] leading-relaxed text-graphite-soft">A plain summary of what Prodlab stores and why. This notice is a draft for review before public launch.</p>
      {SECTIONS.map(([h, ps]) => (
        <section key={h} className="mt-10">
          <h2 className="text-xl font-semibold">{h}</h2>
          <ul className="mt-3 space-y-3 text-[16px] leading-relaxed text-graphite-soft">{ps.map((p) => <li key={p}>{p}</li>)}</ul>
        </section>
      ))}
      <p className="mt-12 text-[15px]">Manage your data in <Link href="/account" className="font-semibold underline">account settings</Link>.</p>
    </article>
  );
}
