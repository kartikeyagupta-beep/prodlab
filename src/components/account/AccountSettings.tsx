'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Copy, Download, Globe, Lock, Trash2 } from 'lucide-react';
import { useAccount, clearLocalWork } from '@/lib/account';
import { Avatar, SignOutButton } from '@/components/AccountMenu';
import { cn } from '@/lib/utils';

export function AccountSettings({ origin }: { origin: string }) {
  const { user, profile, refresh } = useAccount();
  const [handle, setHandle] = useState('');
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [confirmText, setConfirmText] = useState('');
  useEffect(() => { setHandle(profile?.handle ?? (user ? user.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30) : '')); }, [profile?.handle, user]);
  if (!user || !profile) return <p className="text-graphite-mute">Loading...</p>;

  const patch = async (body: object, okText: string) => {
    setBusy(true);
    setMsg(null);
    try {
      const r = await fetch('/api/me/profile', { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
      const b = await r.json();
      if (!r.ok) throw new Error(b.error);
      await refresh();
      setMsg({ ok: true, text: okText });
    } catch (e) {
      setMsg({ ok: false, text: (e as Error).message || 'Could not save.' });
    }
    setBusy(false);
  };

  const del = async () => {
    setBusy(true);
    const r = await fetch('/api/me/delete', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ confirm: confirmText }) });
    if (r.ok) { clearLocalWork(); window.location.href = '/?deleted=1'; return; }
    setMsg({ ok: false, text: (await r.json()).error || 'Could not delete the account.' });
    setBusy(false);
  };

  const url = profile.handle ? `${origin}/p/${profile.handle}` : '';
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="card flex flex-wrap items-center gap-4 p-6">
        <Avatar name={user.name} image={user.image} size={56} />
        <div className="min-w-0 flex-1"><p className="text-lg font-semibold">{user.name}</p><p className="truncate text-[14px] text-graphite-mute">{user.email} {'\u00b7'} signed in with Google</p></div>
        <SignOutButton className="btn-ghost py-2 text-[14px]" />
      </div>

      <div className="card p-6">
        <h2 className="flex items-center gap-2 font-semibold">{profile.published ? <Globe className="h-4 w-4 text-lab" /> : <Lock className="h-4 w-4" />}Public portfolio</h2>
        <p className="mt-1 text-[14px] text-graphite-mute">Your portfolio is private until you publish it. Published pages are hidden from search engines; only people with the link can find them.</p>
        <label className="mt-5 block text-[13px] text-graphite-mute" htmlFor="handle">Your link</label>
        <div className="mt-1 flex flex-wrap gap-2">
          <div className="flex min-w-0 flex-1 items-center rounded-xl border border-graphite-line bg-paper px-3 focus-within:border-graphite">
            <span className="whitespace-nowrap font-mono text-[13px] text-graphite-mute">/p/</span>
            <input id="handle" value={handle} onChange={(e) => setHandle(e.target.value.toLowerCase())} maxLength={30} className="w-full bg-transparent py-2.5 font-mono text-[14px] outline-none" />
          </div>
          <button onClick={() => patch({ handle }, 'Link saved.')} disabled={busy || handle === profile.handle} className="btn-ghost py-2 text-[14px] disabled:opacity-40">Save link</button>
        </div>
        <div className="mt-5 space-y-3">
          <Toggle on={profile.published} disabled={busy || !profile.handle} label="Publish my portfolio" note={profile.handle ? 'Anyone with the link can see projects you marked for your portfolio.' : 'Save a link first.'} onChange={(v) => patch({ published: v }, v ? 'Your portfolio is live.' : 'Your portfolio is private again.')} />
          <Toggle on={profile.showEmail} disabled={busy} label="Show my contact email on the public page" note="Off by default." onChange={(v) => patch({ showEmail: v }, 'Saved.')} />
        </div>
        {profile.published && url && (
          <div className="mt-5 flex flex-wrap items-center gap-2 rounded-xl bg-lab-wash p-3">
            <Link href={`/p/${profile.handle}`} className="min-w-0 flex-1 break-all font-mono text-[13px] text-lab underline">{url}</Link>
            <button onClick={() => navigator.clipboard?.writeText(url).then(() => setMsg({ ok: true, text: 'Link copied.' }))} className="btn-ghost py-1.5 text-[13px]"><Copy className="h-3.5 w-3.5" />Copy</button>
          </div>
        )}
        {msg && <p role="status" className={cn('mt-4 text-[14px]', msg.ok ? 'text-lab' : 'text-caution')}>{msg.text}</p>}
      </div>

      <div className="card p-6">
        <h2 className="font-semibold">Your data</h2>
        <p className="mt-1 text-[14px] text-graphite-mute">Download everything saved in your account: prototypes, AI projects, CV, notes, progress and interview scores.</p>
        <a href="/api/me/export" className="btn-ghost mt-4 py-2 text-[14px]"><Download className="h-4 w-4" />Download my data</a>
      </div>

      <div className="card border-caution/40 p-6">
        <h2 className="font-semibold text-caution">Delete account</h2>
        <p className="mt-1 text-[14px] text-graphite-mute">Permanently deletes your account and everything saved with it, and unpublishes your portfolio. This cannot be undone. Download your data first if you want a copy.</p>
        <label className="mt-4 block text-[13px] text-graphite-mute" htmlFor="confirm">Type DELETE to confirm</label>
        <div className="mt-1 flex flex-wrap gap-2">
          <input id="confirm" value={confirmText} onChange={(e) => setConfirmText(e.target.value)} className="rounded-xl border border-graphite-line bg-paper px-3 py-2 font-mono text-[14px]" autoComplete="off" />
          <button onClick={del} disabled={busy || confirmText !== 'DELETE'} className="btn bg-caution py-2 text-[14px] text-paper disabled:opacity-40"><Trash2 className="h-4 w-4" />Delete my account</button>
        </div>
      </div>
      <p className="text-center text-[13px] text-graphite-mute"><Link href="/privacy" className="underline">How we handle your data</Link></p>
    </div>
  );
}

function Toggle({ on, label, note, onChange, disabled }: { on: boolean; label: string; note: string; onChange: (v: boolean) => void; disabled?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-xl border border-graphite-line p-4">
      <div><p className="text-[15px] font-medium">{label}</p><p className="text-[13px] text-graphite-mute">{note}</p></div>
      <button role="switch" aria-checked={on} aria-label={label} disabled={disabled} onClick={() => onChange(!on)} className={cn('relative h-7 w-12 flex-none rounded-full transition disabled:opacity-40', on ? 'bg-lab' : 'bg-graphite-line')}>
        <span className={cn('absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all', on ? 'left-6' : 'left-1')} />
      </button>
    </div>
  );
}
