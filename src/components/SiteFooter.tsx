import Link from 'next/link';
import { Wordmark } from './Logo';

const COLS = [
  { title: 'Practise', links: [['Learning paths', '/learn'], ['Case library', '/cases'], ['Mock interview', '/interview']] },
  { title: 'Rounds', links: [['Product sense', '/cases?type=product-sense'], ['Root cause', '/cases?type=root-cause'], ['Metrics', '/cases?type=metrics'], ['AI products', '/cases?type=ai']] },
  { title: 'Prodlab', links: [['How it works', '/#how'], ['Coming next', '/#next'], ['Sign in', '/signin']] }
];

export function SiteFooter() {
  return (
    <footer className="border-t border-graphite-line bg-paper-sunk">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Wordmark />
          <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-graphite-mute">Learn product management by doing it: real cases, honest feedback, free to start.</p>
        </div>
        {COLS.map((c) => (
          <div key={c.title}>
            <p className="eyebrow">{c.title}</p>
            <ul className="mt-4 space-y-1">
              {c.links.map(([label, href]) => (
                <li key={href}><Link href={href} className="inline-block py-1 text-[15px] text-graphite-soft hover:text-graphite">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="wrap border-t border-graphite-line py-6 text-[13px] leading-relaxed text-graphite-mute">
        <p>Prodlab is independent and is not affiliated with, or endorsed by, any company named in its cases or library. Cases use public information only; any number marked illustrative is made up for practice. Videos play in YouTube&rsquo;s own player and essays open on their authors&rsquo; sites.</p>
        <p className="mt-2">&copy; {new Date().getFullYear()} Prodlab</p>
      </div>
    </footer>
  );
}
