'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Briefcase, Settings, LogOut } from 'lucide-react';
import { useAccount, clearLocalWork } from '@/lib/account';
import { signOutAction } from '@/app/actions';

export function Avatar({ name, image, size = 34 }: { name: string; image: string | null; size?: number }) {
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join('') || 'P';
  // eslint-disable-next-line @next/next/no-img-element
  return image ? <img src={image} alt="" width={size} height={size} referrerPolicy="no-referrer" className="rounded-full object-cover" style={{ width: size, height: size }} /> : <span className="flex items-center justify-center rounded-full bg-lab text-[13px] font-semibold text-paper" style={{ width: size, height: size }}>{initials}</span>;
}

export function SignOutButton({ className = '' }: { className?: string }) {
  return (
    <form action={signOutAction} onSubmit={() => clearLocalWork()}>
      <button className={className}><LogOut className="h-4 w-4" />Sign out</button>
    </form>
  );
}

export function AccountMenu() {
  const { user, loading, signInAvailable } = useAccount();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const off = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    document.addEventListener('mousedown', off);
    return () => document.removeEventListener('mousedown', off);
  }, []);
  if (loading) return <span className="h-9 w-24" aria-hidden="true" />;
  if (!user) {
    return (
      <>
        {signInAvailable && <Link href={`/signin?callbackUrl=${encodeURIComponent(path === '/' ? '/dashboard' : path)}`} className="btn px-4 py-2.5 text-graphite-soft hover:text-graphite">Sign in</Link>}
        <Link href={signInAvailable ? '/signin' : '/learn'} className="btn-primary py-2.5">Start free</Link>
      </>
    );
  }
  const item = 'flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[15px] hover:bg-paper-sunk';
  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Account menu" className="flex items-center gap-2 rounded-full border border-graphite-line bg-paper-raised py-1 pl-1 pr-3 hover:border-graphite">
        <Avatar name={user.name} image={user.image} />
        <span className="max-w-[120px] truncate text-[14px] font-medium">{user.name.split(' ')[0]}</span>
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-2 w-64 rounded-2xl border border-graphite-line bg-paper-raised p-2 shadow-[0_24px_48px_-24px_rgba(20,22,26,.35)]">
          <div className="border-b border-graphite-line px-3 pb-3 pt-1"><p className="truncate font-semibold">{user.name}</p><p className="truncate text-[13px] text-graphite-mute">{user.email}</p></div>
          <div className="pt-2">
            <Link href="/dashboard" className={item}><LayoutDashboard className="h-4 w-4" />Dashboard</Link>
            <Link href="/portfolio" className={item}><Briefcase className="h-4 w-4" />Portfolio</Link>
            <Link href="/account" className={item}><Settings className="h-4 w-4" />Account settings</Link>
            <SignOutButton className={`${item} w-full text-left`} />
          </div>
        </div>
      )}
    </div>
  );
}
