import assert from 'node:assert/strict';
import { ROUNDS, questionsFor, roundById } from '../src/lib/interview/rounds';
import { checklistReport, normaliseScore, overallFrom } from '../src/lib/interview/score';
import { undash, allow } from '../src/lib/interview/guard';
import { CASES } from '../src/content/cases';

let n = 0;
const eq = (a: unknown, b: unknown, m: string) => { assert.deepEqual(a, b, m); n++; };
const ok = (c: unknown, m: string) => { assert.ok(c, m); n++; };

eq(ROUNDS.length, 8, 'eight rounds');
for (const r of ROUNDS) {
  ok(questionsFor(r.id).length >= 4, `${r.id} has questions`);
  ok(r.dimensions.length >= 4 && r.followUps.length >= 3, `${r.id} rubric and follow-ups`);
  ok(new Set(r.dimensions.map((d) => d.id)).size === r.dimensions.length, `${r.id} unique dimension ids`);
}
ok(questionsFor('metrics').filter((q) => q.caseSlug).every((q) => CASES.some((c) => c.slug === q.caseSlug)), 'case questions map to cases');

eq(normaliseScore(3), 3, '0-4 stays');
eq(normaliseScore(8), 3, '0-10 scales');
eq(normaliseScore(100), 4, '0-100 scales');
eq(normaliseScore('x'), 0, 'junk is 0');
eq(normaliseScore(-2), 0, 'negative clamps');
eq(overallFrom([{ score: 4 }, { score: 2 }]), 75, 'overall');
eq(overallFrom([]), 0, 'empty overall');

const r = roundById('product-sense')!;
const empty = checklistReport(r, ['ok']);
ok(empty.dimensions.every((d) => d.score <= 1), 'short answer scores low');
eq(empty.source, 'checklist', 'labelled checklist');
const long = checklistReport(r, ['First I will pick a user segment, students, because their pain is sharpest. Then the journey, then ideas and options, and I would choose one with a trade-off. The success metric is orders per user, with margin as a guardrail. To summarise, my recommendation is the single portion filter. '.repeat(2)]);
ok(long.dimensions.every((d) => d.score <= 3), 'checklist never gives 4');
ok(long.overall > empty.overall, 'covering more scores higher');
ok(long.improve.length <= 3 && long.strengths.length <= 2, 'bounded lists');

eq(undash('a \u2014 b \u2013 c'), 'a, b - c', 'dashes removed');
let allowed = 0;
for (let i = 0; i < 25; i++) if (allow('t', 20)) allowed++;
eq(allowed, 20, 'rate limit');
console.log(`interviewer: ${n} checks passed`);
