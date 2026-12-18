import 'server-only';
import type { Collection, Db } from 'mongodb';
import { getMongoClient, dbConfigured } from '@/lib/db';

/**
 * Everything a signed-in user saves. One document per (user, key) for synced
 * workspaces, one profile per user, and an append-only interview history.
 * Two implementations: MongoDB in real deployments, memory for local previews.
 */

export const SYNC_KEYS = ['studio', 'aiLab', 'cv', 'profile', 'notes', 'progress'] as const;
export type SyncKey = (typeof SYNC_KEYS)[number];
export const MAX_DOC_BYTES = 900_000; // under MongoDB's 16 MB limit with plenty of room; stops runaway payloads

export interface Profile { userId: string; handle?: string; published: boolean; showEmail: boolean; created: number }
export interface InterviewRecord { userId: string; round: string; question: string; overall: number; dimensions: { label: string; score: number }[]; source: string; at: number }
export interface UserData { key: SyncKey; value: unknown; updated: number }

export interface Store {
  get(userId: string, key: SyncKey): Promise<UserData | null>;
  put(userId: string, key: SyncKey, value: unknown, updated: number): Promise<UserData>;
  all(userId: string): Promise<UserData[]>;
  profile(userId: string): Promise<Profile>;
  setProfile(userId: string, patch: Partial<Omit<Profile, 'userId' | 'created'>>): Promise<Profile>;
  profileByHandle(handle: string): Promise<Profile | null>;
  addInterview(r: InterviewRecord): Promise<void>;
  interviews(userId: string, limit?: number): Promise<InterviewRecord[]>;
  deleteUser(userId: string): Promise<void>;
}

const blankProfile = (userId: string): Profile => ({ userId, published: false, showEmail: false, created: Date.now() });

/* ---------- MongoDB ---------- */

async function db(): Promise<Db> {
  const client = await getMongoClient();
  return client.db(process.env.MONGODB_DB || 'prodlab');
}
const col = async <T extends object>(name: string): Promise<Collection<T>> => (await db()).collection<T>(name);

let indexed = false;
async function ensureIndexes() {
  if (indexed) return;
  indexed = true;
  const d = await db();
  await Promise.all([
    d.collection('userdata').createIndex({ userId: 1, key: 1 }, { unique: true }),
    d.collection('profiles').createIndex({ userId: 1 }, { unique: true }),
    d.collection('profiles').createIndex({ handle: 1 }, { unique: true, partialFilterExpression: { handle: { $type: 'string' } } }),
    d.collection('interviews').createIndex({ userId: 1, at: -1 })
  ]).catch(() => { indexed = false; });
}

const mongoStore: Store = {
  async get(userId, key) {
    await ensureIndexes();
    const d = await (await col<UserData & { userId: string }>('userdata')).findOne({ userId, key }, { projection: { _id: 0, userId: 0 } });
    return d ?? null;
  },
  async put(userId, key, value, updated) {
    await ensureIndexes();
    const doc = { key, value, updated };
    await (await col('userdata')).updateOne({ userId, key }, { $set: { ...doc, userId } }, { upsert: true });
    return doc;
  },
  async all(userId) {
    return (await col<UserData & { userId: string }>('userdata')).find({ userId }, { projection: { _id: 0, userId: 0 } }).toArray();
  },
  async profile(userId) {
    await ensureIndexes();
    const c = await col<Profile>('profiles');
    const p = await c.findOne({ userId }, { projection: { _id: 0 } });
    if (p) return p;
    const fresh = blankProfile(userId);
    await c.updateOne({ userId }, { $setOnInsert: fresh }, { upsert: true });
    return fresh;
  },
  async setProfile(userId, patch) {
    const c = await col<Profile>('profiles');
    await this.profile(userId);
    const unset = patch.handle === undefined && 'handle' in patch ? { $unset: { handle: '' as const } } : {};
    const { handle, ...rest } = patch;
    await c.updateOne({ userId }, { $set: { ...rest, ...(handle ? { handle } : {}) }, ...unset });
    return (await c.findOne({ userId }, { projection: { _id: 0 } }))!;
  },
  async profileByHandle(handle) {
    return (await col<Profile>('profiles')).findOne({ handle }, { projection: { _id: 0 } });
  },
  async addInterview(r) {
    await ensureIndexes();
    await (await col<InterviewRecord>('interviews')).insertOne({ ...r });
  },
  async interviews(userId, limit = 50) {
    return (await col<InterviewRecord>('interviews')).find({ userId }, { projection: { _id: 0 } }).sort({ at: -1 }).limit(limit).toArray();
  },
  async deleteUser(userId) {
    const d = await db();
    const { ObjectId } = await import('mongodb');
    const oid = ObjectId.isValid(userId) ? new ObjectId(userId) : null;
    await Promise.all([
      d.collection('userdata').deleteMany({ userId }),
      d.collection('profiles').deleteMany({ userId }),
      d.collection('interviews').deleteMany({ userId }),
      ...(oid ? [d.collection('sessions').deleteMany({ userId: oid }), d.collection('accounts').deleteMany({ userId: oid }), d.collection('users').deleteOne({ _id: oid })] : [])
    ]);
  }
};

/* ---------- Memory (local preview only) ---------- */

declare global {
  // eslint-disable-next-line no-var
  var _prodlabMem: { data: Map<string, UserData>; profiles: Map<string, Profile>; interviews: InterviewRecord[] } | undefined;
}
const mem = (global._prodlabMem ??= { data: new Map<string, UserData>(), profiles: new Map<string, Profile>(), interviews: [] as InterviewRecord[] });

export const memoryStore: Store = {
  async get(userId, key) { return mem.data.get(`${userId}:${key}`) ?? null; },
  async put(userId, key, value, updated) { const d = { key, value, updated }; mem.data.set(`${userId}:${key}`, d); return d; },
  async all(userId) { return [...mem.data.entries()].filter(([k]) => k.startsWith(`${userId}:`)).map(([, v]) => v); },
  async profile(userId) { if (!mem.profiles.has(userId)) mem.profiles.set(userId, blankProfile(userId)); return mem.profiles.get(userId)!; },
  async setProfile(userId, patch) {
    const p = { ...(await this.profile(userId)), ...patch };
    if (patch.handle) for (const o of mem.profiles.values()) if (o.userId !== userId && o.handle === patch.handle) throw Object.assign(new Error('taken'), { code: 11000 });
    mem.profiles.set(userId, p);
    return p;
  },
  async profileByHandle(handle) { return [...mem.profiles.values()].find((p) => p.handle === handle) ?? null; },
  async addInterview(r) { mem.interviews.unshift(r); },
  async interviews(userId, limit = 50) { return mem.interviews.filter((r) => r.userId === userId).slice(0, limit); },
  async deleteUser(userId) {
    for (const k of [...mem.data.keys()]) if (k.startsWith(`${userId}:`)) mem.data.delete(k);
    mem.profiles.delete(userId);
    mem.interviews = mem.interviews.filter((r) => r.userId !== userId);
  }
};

export const store = (): Store => (dbConfigured() ? mongoStore : memoryStore);

/** Public handles: lowercase letters, digits and hyphens, 3 to 30 long, not reserved. */
const RESERVED = new Set(['admin', 'api', 'prodlab', 'support', 'help', 'about', 'settings', 'account', 'login', 'signin', 'null', 'undefined']);
export function validHandle(h: string) {
  return /^[a-z0-9](?:[a-z0-9-]{1,28})[a-z0-9]$/.test(h) && !h.includes('--') && !RESERVED.has(h);
}
