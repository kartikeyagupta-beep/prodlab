import Link from 'next/link';
import { Wordmark } from './Logo';
import { NAV_GROUPS } from '@/lib/nav';

export function SiteFooter() {
  return (
    <footer className="border-t border-graphite-line bg-paper-sunk">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div>
          <Wordmark />
          <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-graphite-mute">Learn product management by doing it: real cases, honest feedback, real work to show. Free to start.</p>
        </div>
        {NAV_GROUPS.map((g) => (
          <div key={g.label}>
            <p className="eyebrow">{g.label}</p>
            <ul className="mt-4 space-y-1">{g.items.map((it) => <li key={it.href}><Link href={it.href} className="inline-block py-1 text-[15px] text-graphite-soft hover:text-graphite">{it.label}</Link></li>)}</ul>
          </div>
        ))}
      </div>
      <div className="wrap border-t border-graphite-line py-6 text-[13px] leading-relaxed text-graphite-mute">
        <p className="mb-2"><Link href="/privacy" className="underline">Privacy notice</Link></p>
        <p>Prodlab is independent and is not affiliated with, or endorsed by, any company named in its cases, questions, teardowns or library. Company names are used only to describe practice material. Cases use public information; any number marked illustrative is made up for practice. Reported questions link to the public post they came from. Teardown screens are our own drawings, not screenshots. Videos play in YouTube&rsquo;s own player and essays open on their authors&rsquo; sites.</p>
        <p className="mt-2">&copy; {new Date().getFullYear()} Prodlab</p>
      </div>
    </footer>
  );
}
