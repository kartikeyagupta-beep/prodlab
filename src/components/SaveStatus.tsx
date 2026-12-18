'use client';
import Link from 'next/link';
import { Cloud, CloudOff, HardDrive, Loader2 } from 'lucide-react';
import { useAccount, type SyncStatus } from '@/lib/account';

/** Tells people where their work is saved, and invites them to sign in so it is not only in this browser. */
export function SaveStatus({ status }: { status: SyncStatus }) {
  const { user, signInAvailable } = useAccount();
  if (!user) {
    return (
      <p className="flex flex-wrap items-center gap-1.5 text-[13px] text-graphite-mute">
        <HardDrive className="h-3.5 w-3.5" />Saved in this browser only.
        {signInAvailable && <Link href="/signin" className="font-semibold text-graphite underline">Sign in to keep it in your account</Link>}
      </p>
    );
  }
  const map = {
    syncing: [Loader2, 'Saving to your account', 'animate-spin'],
    saved: [Cloud, 'Saved to your account', ''],
    error: [CloudOff, 'Could not save to your account. Your work is safe in this browser; we will retry on the next change.', ''],
    local: [Cloud, 'Saved to your account', '']
  } as const;
  const [Icon, label, spin] = map[status];
  return <p className={`flex items-center gap-1.5 text-[13px] ${status === 'error' ? 'text-caution' : 'text-graphite-mute'}`}><Icon className={`h-3.5 w-3.5 ${spin}`} />{label}</p>;
}
