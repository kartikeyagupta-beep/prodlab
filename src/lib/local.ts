'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * State kept in this browser only. Reads after mount (so server and client
 * render the same first frame), tolerates blocked storage, and writes on change.
 */
export function useLocal<T>(key: string, initial: T): [T, (v: T | ((p: T) => T)) => void, boolean] {
  const [value, setValue] = useState<T>(initial);
  const [ready, setReady] = useState(false);
  const first = useRef(true);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setValue(JSON.parse(raw));
    } catch { /* blocked or corrupt: keep initial */ }
    setReady(true);
  }, [key]);
  useEffect(() => {
    if (!ready) return;
    if (first.current) { first.current = false; return; }
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* full or blocked */ }
  }, [key, value, ready]);
  const set = useCallback((v: T | ((p: T) => T)) => setValue(v), []);
  return [value, set, ready];
}

export function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const KEYS = {
  studio: 'prodlab:studio:v1',
  aiLab: 'prodlab:ailab:v1',
  cv: 'prodlab:cv:v1',
  profile: 'prodlab:profile:v1'
};
