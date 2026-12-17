import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { RESOURCES, PATHS, resourceById } from '../src/content/library';
import { CASES, CASE_TYPES } from '../src/content/cases';
import VERIFIED from './verified-youtube-ids.json';

let n = 0;
const ok = (c: unknown, m: string) => { assert.ok(c, m); n++; };

// Library: unique ids, https links, YouTube ids match their URL and exist in the verified YC catalogue.
const ids = new Set<string>();
const ycIds = new Set<string>(VERIFIED);
for (const r of RESOURCES) {
  ok(!ids.has(r.id), `duplicate resource ${r.id}`); ids.add(r.id);
  ok(r.url.startsWith('https://'), `${r.id} must be https`);
  ok(r.why.length > 40 && r.tryThis.length > 20, `${r.id} needs a why and a task`);
  if (r.youtubeId) {
    ok(r.url.endsWith(r.youtubeId), `${r.id} url and id differ`);
    ok(ycIds.has(r.youtubeId), `${r.id} video id not in the verified catalogue`);
  }
}
for (const p of PATHS) {
  ok(p.items.length >= 4, `${p.slug} too short`);
  for (const id of p.items) ok(resourceById(id), `${p.slug} points at missing ${id}`);
}
ok(new Set(PATHS.flatMap((p) => p.items)).size === RESOURCES.length, 'every resource sits in exactly one path');

// Cases: 30, unique slugs, every type present, illustrative numbers labelled.
ok(CASES.length === 30, `expected 30 cases, got ${CASES.length}`);
ok(new Set(CASES.map((c) => c.slug)).size === CASES.length, 'duplicate case slug');
for (const t of CASE_TYPES) ok(CASES.filter((c) => c.type === t.id).length >= 4, `type ${t.id} needs 4+ cases`);
for (const c of CASES) {
  ok(/^[a-z0-9-]+$/.test(c.slug), `bad slug ${c.slug}`);
  ok(c.clarify.length >= 1 && c.approach.length >= 3 && c.strong.length >= 1 && c.traps.length >= 1 && c.followUps.length >= 1, `${c.slug} incomplete`);
  for (const num of c.numbers ?? []) ok(/illustrative/i.test(num.value), `${c.slug}: number "${num.label}" not labelled illustrative`);
}

// House style across all source: no em or en dashes, no banned word.
const walk = (d: string): string[] => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : /\.(tsx?|css)$/.test(f) ? [p] : []; });
for (const f of walk('src')) {
  const s = readFileSync(f, 'utf8');
  ok(!/[\u2014\u2013]/.test(s), `${f} has an em or en dash`);
  ok(!/consult/i.test(s), `${f} uses a banned word`);
}
console.log(`content: ${n} checks passed`);
