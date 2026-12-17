'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Wordmark } from './Logo';
import { cn } from '@/lib/utils';

const NAV = [
  { href: '/learn', label: 'Learn' },
  { href: '/cases', label: 'Cases' },
  { href: '/interview', label: 'Mock interview' },
  { href: '/#next', label: 'Portfolio' }
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className={cn('sticky top-0 z-50 transition-colors duration-300', scrolled ? 'border-b border-graphite-line bg-paper/85 backdrop-blur-md' : 'bg-paper')}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-full focus:bg-graphite focus:px-4 focus:py-2 focus:text-paper">Skip to main content</a>
      <div className="wrap flex h-[68px] items-center justify-between">
        <Link href="/" aria-label="Prodlab home"><Wordmark /></Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="rounded-full px-4 py-2 text-[15px] font-medium text-graphite-soft transition hover:bg-paper-sunk hover:text-graphite">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <Link href="/signin" className="btn px-4 py-2.5 text-graphite-soft hover:text-graphite">Sign in</Link>
          <Link href="/learn" className="btn-primary py-2.5">Start free</Link>
        </div>
        <button className="rounded-full p-2 md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-graphite-line bg-paper md:hidden">
          <nav className="wrap flex flex-col py-3" aria-label="Mobile">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="py-3 text-lg font-medium">{n.label}</Link>
            ))}
            <div className="mt-3 flex gap-2 pb-2">
              <Link href="/signin" onClick={() => setOpen(false)} className="btn-ghost flex-1">Sign in</Link>
              <Link href="/learn" onClick={() => setOpen(false)} className="btn-primary flex-1">Start free</Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
