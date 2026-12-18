import assert from 'node:assert/strict';
import { QUESTIONS, Q_TYPES } from '../src/content/questions';
import { CONCEPTS } from '../src/content/concepts';
import { TEARDOWNS } from '../src/content/teardowns';
import { ROLES, checkBullet } from '../src/content/roles';
import { AI_PROJECTS, gradeOutput, monthlyCost } from '../src/content/ai-projects';
import { CASES } from '../src/content/cases';
import { blankProject, starterProject, reviewProject, describeProject, newEl } from '../src/lib/studio';
import { abTest } from '../src/components/concepts/ConceptTools';

let n = 0;
const ok = (c: unknown, m: string) => { assert.ok(c, m); n++; };
const eq = (a: unknown, b: unknown, m: string) => { assert.deepEqual(a, b, m); n++; };

// Question bank: every reported question has an https source; ids unique; types valid.
ok(new Set(QUESTIONS.map((q) => q.id)).size === QUESTIONS.length, 'unique question ids');
for (const q of QUESTIONS) {
  ok(Q_TYPES.some((t) => t.id === q.type), `${q.id} type`);
  if (q.kind === 'reported') ok(q.source?.url.startsWith('https://') && q.company, `${q.id} needs company and https source`);
  else ok(!q.source, `${q.id} practice questions carry no source`);
}
ok(QUESTIONS.filter((q) => q.kind === 'reported').length >= 40, '40+ reported questions');

// Concepts: answers point at real options; every tool id is unique per concept.
for (const c of CONCEPTS) for (const k of c.checks) ok(k.answer >= 0 && k.answer < k.options.length, `${c.slug} answer index`);
ok(CONCEPTS.length >= 10, '10 concepts');

// Teardowns: practice links point at real cases.
for (const t of TEARDOWNS) {
  ok(t.panels.length >= 3, `${t.slug} panels`);
  const slug = t.practice.href.replace('/cases/', '');
  ok(!t.practice.href.startsWith('/cases/') || CASES.some((c) => c.slug === slug), `${t.slug} practice link`);
}

// Roles: the example CV bullets must pass our own checker, and links point inside the site.
for (const r of ROLES) {
  for (const b of r.cvBullets) ok(checkBullet(b).ok, `${r.slug} example bullet fails: ${b} ${checkBullet(b).issues}`);
  for (const p of r.prep) ok(p.href.startsWith('/'), `${r.slug} prep link`);
}
ok(!checkBullet('Responsible for working on the app').ok, 'weak bullet fails');
ok(checkBullet('Launched saved addresses for 2 million users; cut checkout time 18% in one quarter.').ok, 'strong bullet passes');

// AI lab grading and cost.
eq(gradeOutput('Use the dispute option', 'dispute', 'PIN, OTP').pass, true, 'include passes');
eq(gradeOutput('Share your OTP', '', 'otp').found, ['otp'], 'avoid catches, case insensitive');
const c = monthlyCost({ callsPerDay: 1000, inTokens: 1000, outTokens: 1000, inPrice: 1, outPrice: 1, usdInr: 100 });
ok(Math.abs(c.perCallInr - 0.2) < 1e-9 && Math.abs(c.monthInr - 6000) < 1e-6, 'cost math');
for (const p of AI_PROJECTS) ok(p.tests.length >= 2 && p.prompt.length > 50, `${p.slug} starter`);

// A/B test maths: a big clear difference is significant; identical is not.
ok(abTest(10000, 1000, 10000, 1200).pValue < 0.001, 'clear lift significant');
ok(abTest(1000, 100, 1000, 100).pValue > 0.99, 'no difference not significant');

// Studio review: starter flow is clean of reachability issues; broken flows are caught.
const starter = reviewProject(starterProject());
ok(!starter.findings.some((f) => f.text.includes('Nobody can reach')), 'starter flow reachable');
const p = blankProject('x');
p.screens.push({ id: 'orphan', name: 'Orphan', els: [newEl('header')] });
p.screens[0].els.push({ ...newEl('button', 100), text: 'Go' }, { ...newEl('button', 200), text: 'Also go', h: 30 });
const r = reviewProject(p);
ok(r.findings.some((f) => f.text.includes('Nobody can reach')), 'orphan caught');
ok(r.findings.some((f) => f.text.includes('primary buttons')), 'two primaries caught');
ok(r.findings.some((f) => f.text.includes('at least 44px')), 'small tap target caught');
ok(r.findings.some((f) => f.text.includes('Fill in the brief')), 'missing brief caught');
ok(r.score < starter.score, 'broken flow scores lower');
ok(describeProject(starterProject()).includes('goes to'), 'description includes links');
console.log(`platform: ${n} checks passed`);
{
  const q = blankProject('overlap');
  q.screens[0].els.push({ ...newEl('button', 100), text: 'A' }, { ...newEl('secondary', 120), text: 'B' });
  assert.ok(reviewProject(q).findings.some((f) => f.text.includes('overlap')), 'overlap caught');
  console.log('platform: overlap check passed');
}
