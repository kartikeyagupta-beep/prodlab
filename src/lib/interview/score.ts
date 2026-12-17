import type { Round } from './rounds';

export interface DimensionScore {
  id: string;
  label: string;
  score: number; // 0 to 4
  note: string;
}
export interface Report {
  overall: number; // 0 to 100
  dimensions: DimensionScore[];
  strengths: string[];
  improve: string[];
  source: 'ai' | 'checklist';
}

const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));

/** Models sometimes answer 0 to 10 or 0 to 100. Bring every score onto 0 to 4. */
export function normaliseScore(n: unknown): number {
  const v = typeof n === 'number' ? n : Number(n);
  if (!Number.isFinite(v)) return 0;
  if (v <= 4) return clamp(Math.round(v), 0, 4);
  if (v <= 10) return clamp(Math.round((v / 10) * 4), 0, 4);
  return clamp(Math.round((v / 100) * 4), 0, 4);
}

export const overallFrom = (dims: { score: number }[]) =>
  dims.length ? Math.round((dims.reduce((s, d) => s + d.score, 0) / (dims.length * 4)) * 100) : 0;

/**
 * Offline scoring. It cannot judge quality, so it is honest about that: it
 * checks whether each rubric area was covered at all, using cue words, and
 * caps every score at 3. The report tells the learner it is a checklist.
 */
export function checklistReport(round: Round, answers: string[]): Report {
  const text = answers.join('\n').toLowerCase();
  const words = text.split(/\s+/).filter(Boolean).length;
  const dimensions = round.dimensions.map((d) => {
    const hits = d.cues.filter((c) => text.includes(c)).length;
    const score = words < 40 ? Math.min(1, hits) : clamp(hits >= 3 ? 3 : hits, 0, 3);
    const note = hits ? `Covered (${hits} signal${hits > 1 ? 's' : ''}). Aim for: ${d.great}` : `Not clearly covered. Aim for: ${d.great}`;
    return { id: d.id, label: d.label, score, note };
  });
  const sorted = [...dimensions].sort((a, b) => b.score - a.score);
  return {
    overall: overallFrom(dimensions),
    dimensions,
    strengths: sorted.filter((d) => d.score >= 2).slice(0, 2).map((d) => `${d.label} came through.`),
    improve: sorted.reverse().filter((d) => d.score <= 1).slice(0, 3).map((d) => `${d.label}: ${round.dimensions.find((x) => x.id === d.id)!.great}`),
    source: 'checklist'
  };
}
