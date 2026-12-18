'use client';
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

export interface ClientUser { id: string; name: string; email: string; image: string | null }
export interface ClientProfile { handle?: string; published: boolean; showEmail: boolean }
interface Ctx { user: ClientUser | null; profile: ClientProfile | null; loading: boolean; signInAvailable: boolean; refresh: () => Promise<void> }

const AccountCtx = createContext<Ctx>({ user: null, profile: null, loading: true, signInAvailable: false, refresh: async () => {} });

export function AccountProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<Omit<Ctx, 'refresh'>>({ user: null, profile: null, loading: true, signInAvailable: false });
  const refresh = useCallback(async () => {
    try {
      const r = await fetch('/api/me', { cache: 'no-store' });
      const b = await r.json();
      setState({ user: b.user, profile: b.profile ?? null, loading: false, signInAvailable: !!b.signInAvailable });
    } catch {
      setState((s) => ({ ...s, loading: false }));
    }
  }, []);
  // Re-check on every page change: sign-in and sign-out finish with an in-app navigation, not a full reload.
  const path = usePathname();
  useEffect(() => { refresh(); }, [refresh, path]);
  return <AccountCtx.Provider value={{ ...state, refresh }}>{children}</AccountCtx.Provider>;
}

export const useAccount = () => useContext(AccountCtx);

/* ---------------- Synced workspaces ---------------- */

export type SyncKey = 'studio' | 'aiLab' | 'cv' | 'profile' | 'notes' | 'progress';
export type SyncStatus = 'local' | 'syncing' | 'saved' | 'error';

const LS = (k: SyncKey) => `prodlab:${k}:v1`;
const OWNER = 'prodlab:owner';

function readLS<T>(k: SyncKey): { value: T; t: number } | null {
  try {
    const raw = localStorage.getItem(LS(k));
    if (!raw) return null;
    return { value: JSON.parse(raw) as T, t: Number(localStorage.getItem(`${LS(k)}:t`) || 0) };
  } catch {
    return null;
  }
}
function writeLS(k: SyncKey, value: unknown, t: number) {
  try {
    localStorage.setItem(LS(k), JSON.stringify(value));
    localStorage.setItem(`${LS(k)}:t`, String(t));
  } catch { /* full or blocked */ }
}

/** Wipe this browser's copy of every workspace. Used on sign-out so a shared computer keeps nothing. */
export function clearLocalWork() {
  try {
    for (const k of Object.keys(localStorage)) if (k.startsWith('prodlab:')) localStorage.removeItem(k);
  } catch { /* blocked */ }
}

/**
 * A workspace that lives in this browser and, when signed in, in the account.
 * On sign-in the newer copy wins. If this browser's copy belongs to a different
 * account, it is never uploaded to the new one.
 */
export function useSynced<T>(key: SyncKey, initial: T): [T, (v: T | ((p: T) => T)) => void, boolean, SyncStatus] {
  const { user, loading } = useAccount();
  const [value, setValue] = useState<T>(initial);
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState<SyncStatus>('local');
  const stamp = useRef(0);
  const dirty = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const synced = useRef<string | null>(null);

  // 1. Local copy first, so the page works instantly and offline.
  useEffect(() => {
    const l = readLS<T>(key);
    if (l) { setValue(l.value); stamp.current = l.t; }
    setReady(true);
  }, [key]);

  const push = useCallback(async (v: T, t: number) => {
    setStatus('syncing');
    try {
      const r = await fetch('/api/me/data', { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ key, value: v, updated: t }) });
      const b = await r.json();
      if (!r.ok) throw new Error(b.error);
      if (b.stale && b.item) { setValue(b.item.value); stamp.current = b.item.updated; writeLS(key, b.item.value, b.item.updated); }
      setStatus('saved');
    } catch {
      setStatus('error');
    }
  }, [key]);

  // 2. Once we know who is signed in, reconcile with the account copy.
  useEffect(() => {
    if (!ready || loading) return;
    if (!user) { setStatus('local'); synced.current = null; return; }
    if (synced.current === user.id) return;
    synced.current = user.id;
    (async () => {
      setStatus('syncing');
      let owner: string | null = null;
      try { owner = localStorage.getItem(OWNER); } catch { /* blocked */ }
      const foreign = owner && owner !== user.id;
      try {
        const r = await fetch(`/api/me/data?key=${key}`, { cache: 'no-store' });
        const { item } = await r.json();
        if (item && (foreign || item.updated >= stamp.current)) {
          setValue(item.value); stamp.current = item.updated; writeLS(key, item.value, item.updated); setStatus('saved');
        } else if (foreign) {
          setValue(initial); stamp.current = 0; setStatus('saved');
        } else if (stamp.current > 0) {
          await push(readLS<T>(key)!.value, stamp.current);
        } else setStatus('saved');
        try { localStorage.setItem(OWNER, user.id); } catch { /* blocked */ }
      } catch {
        setStatus('error');
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, loading, user?.id, key]);

  // 3. Every change: save locally now, to the account shortly after.
  useEffect(() => {
    if (!ready || !dirty.current) return;
    dirty.current = false;
    const t = Date.now();
    stamp.current = t;
    writeLS(key, value, t);
    if (user) {
      clearTimeout(timer.current);
      setStatus('syncing');
      timer.current = setTimeout(() => push(value, t), 800);
    }
  }, [value, ready, key, user, push]);

  const set = useCallback((v: T | ((p: T) => T)) => { dirty.current = true; setValue(v); }, []);
  return [value, set, ready, status];
}

/** One-time move of workspaces saved by the earlier version of the site. */
export function migrateOldKeys() {
  try {
    const map: [string, SyncKey][] = [['prodlab:studio:v1', 'studio'], ['prodlab:ailab:v1', 'aiLab'], ['prodlab:cv:v1', 'cv'], ['prodlab:profile:v1', 'profile']];
    for (const [old, k] of map) {
      if (old === LS(k)) { if (localStorage.getItem(old) && !localStorage.getItem(`${old}:t`)) localStorage.setItem(`${old}:t`, String(Date.now())); continue; }
      const v = localStorage.getItem(old);
      if (v && !localStorage.getItem(LS(k))) { localStorage.setItem(LS(k), v); localStorage.setItem(`${LS(k)}:t`, String(Date.now())); }
    }
    const notes: Record<string, string> = {};
    for (const k of Object.keys(localStorage)) if (k.startsWith('prodlab:notes:') && !k.endsWith(':v1') && !k.includes(':v1:')) notes[k.slice(14)] = localStorage.getItem(k) ?? '';
    if (Object.keys(notes).length && !localStorage.getItem(LS('notes'))) writeLS('notes', notes, Date.now());
  } catch { /* blocked */ }
}

// Runs once when the module loads in the browser, before any workspace reads its copy.
if (typeof window !== 'undefined') migrateOldKeys();
