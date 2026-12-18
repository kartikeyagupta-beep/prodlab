import assert from 'node:assert/strict';
import { validHandle, memoryStore as s } from '../src/lib/store';

let n = 0;
const ok = (c: unknown, m: string) => { assert.ok(c, m); n++; };

for (const h of ['asha', 'asha-verma', 'pm2027', 'a1b']) ok(validHandle(h), `${h} valid`);
for (const h of ['ab', 'Asha', '-asha', 'asha-', 'a--b', 'admin', 'has space', 'x'.repeat(31), 'a_b']) ok(!validHandle(h), `${h} invalid`);

(async () => {
  await s.put('u1', 'studio', [{ id: 'p' }], 100);
  ok((await s.get('u1', 'studio'))?.updated === 100, 'put and get');
  ok((await s.get('u2', 'studio')) === null, 'users are isolated');
  const prof = await s.profile('u1');
  ok(!prof.published && !prof.showEmail, 'profiles start private');
  await s.setProfile('u1', { handle: 'asha', published: true });
  ok((await s.profileByHandle('asha'))?.userId === 'u1', 'handle lookup');
  await assert.rejects(() => s.setProfile('u2', { handle: 'asha' }), 'duplicate handle rejected'); n++;
  await s.addInterview({ userId: 'u1', round: 'metrics', question: 'q', overall: 60, dimensions: [], source: 'ai', at: 1 });
  await s.addInterview({ userId: 'u2', round: 'metrics', question: 'q', overall: 10, dimensions: [], source: 'ai', at: 2 });
  ok((await s.interviews('u1')).length === 1, 'interview history per user');
  await s.deleteUser('u1');
  ok((await s.get('u1', 'studio')) === null && (await s.profileByHandle('asha')) === null && (await s.interviews('u1')).length === 0, 'delete removes everything');
  ok((await s.interviews('u2')).length === 1, 'delete leaves other users alone');
  console.log(`accounts: ${n} checks passed`);
})();
