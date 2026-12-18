'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Wordmark } from './Logo';
import { AccountMenu, Avatar, SignOutButton } from './AccountMenu';
import { useAccount } from '@/lib/account';
import { NAV_GROUPS } from '@/lib/nav';
import { cn } from '@/lib/utils';

function MobileAccount() {
  const { user, signInAvailable } = useAccount();
  if (user) {
    return (
      <div className="sm:col-span-2">
        <div className="flex items-center gap-3 border-t border-graphite-line pt-4"><Avatar name={user.name} image={user.image} /><div className="min-w-0"><p className="truncate font-semibold">{user.name}</p><p className="truncate text-[13px] text-graphite-mute">{user.email}</p></div></div>
        <div className="mt-3 grid grid-cols-2 gap-2"><Link href="/dashboard" className="btn-primary">Dashboard</Link><Link href="/account" className="btn-ghost">Settings</Link></div>
        <SignOutButton className="btn-ghost mt-2 w-full" />
      </div>
    );
  }
  return (
    <div className="flex gap-2 pb-2 sm:col-span-2">
      {signInAvailable && <Link href="/signin" className="btn-ghost flex-1">Sign in</Link>}
      <Link href={signInAvailable ? '/signin' : '/learn'} className="btn-primary flex-1">Start free</Link>
    </div>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();
  useEffect(() => { setOpen(false); setMenu(null); }, [path]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(null);
    window.addEventListener('keydown', key);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('keydown', key); };
  }, []);
  return (
    <header className={cn('sticky top-0 z-50 transition-colors duration-300', scrolled || menu ? 'border-b border-graphite-line bg-paper/90 backdrop-blur-md' : 'bg-paper')} onMouseLeave={() => setMenu(null)}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-full focus:bg-graphite focus:px-4 focus:py-2 focus:text-paper">Skip to main content</a>
      <div className="wrap flex h-[68px] items-center justify-between">
        <Link href="/" aria-label="Prodlab home"><Wordmark /></Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV_GROUPS.map((g) => (
            <div key={g.label} className="relative" onMouseEnter={() => setMenu(g.label)}>
              <button onClick={() => setMenu(menu === g.label ? null : g.label)} aria-expanded={menu === g.label} className={cn('flex items-center gap-1 rounded-full px-4 py-2 text-[15px] font-medium transition', menu === g.label ? 'bg-paper-sunk text-graphite' : 'text-graphite-soft hover:text-graphite')}>
                {g.label}<ChevronDown className={cn('h-4 w-4 transition', menu === g.label && 'rotate-180')} />
              </button>
              {menu === g.label && (
                <div className="absolute left-0 top-full pt-2">
                  <ul className="w-[300px] rounded-2xl border border-graphite-line bg-paper-raised p-2 shadow-[0_24px_48px_-24px_rgba(20,22,26,.35)]">
                    {g.items.map((it) => (
                      <li key={it.href}><Link href={it.href} className="block rounded-xl px-3 py-2.5 hover:bg-paper-sunk"><span className="block text-[15px] font-medium">{it.label}</span><span className="block text-[13px] text-graphite-mute">{it.note}</span></Link></li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="hidden items-center gap-2 lg:flex"><AccountMenu /></div>
        <button className="rounded-full p-2 lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <div className="max-h-[calc(100dvh-68px)] overflow-y-auto border-t border-graphite-line bg-paper lg:hidden">
          <nav className="wrap grid gap-6 py-5 sm:grid-cols-2" aria-label="Mobile">
            {NAV_GROUPS.map((g) => (
              <div key={g.label}>
                <p className="eyebrow">{g.label}</p>
                <ul className="mt-2">{g.items.map((it) => <li key={it.href}><Link href={it.href} className="block py-2.5 text-[17px] font-medium">{it.label}</Link></li>)}</ul>
              </div>
            ))}
            <MobileAccount />
          </nav>
        </div>
      )}
    </header>
  );
}
