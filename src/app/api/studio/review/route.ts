import { NextResponse } from 'next/server';
import { z } from 'zod';
import { aiConfigured, completeText } from '@/lib/ai';
import { allow, clientKey, undash } from '@/lib/interview/guard';

export const runtime = 'nodejs';

const Body = z.object({ description: z.string().min(20).max(12000) });

const SYSTEM = [
  'You run a quick usability walkthrough of a mobile wireframe for a product manager in India.',
  'Play three short personas who fit the brief: one first-time user, one hurried regular, one less tech-confident user (for example an older parent or someone more comfortable in a regional language).',
  'For each persona: walk the screens in order in 2 to 4 sentences, say exactly where they hesitate or get stuck and why, quoting the button or text involved.',
  'Then list the 3 changes that would help most, most important first.',
  'Be concrete and honest. Do not praise. Do not invent screens that are not described. Plain text, short paragraphs, no markdown symbols, no em or en dashes.'
].join('\n');

export async function POST(req: Request) {
  if (!allow(clientKey(req), 6)) return NextResponse.json({ error: 'Too many requests. Wait a minute.' }, { status: 429 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Add a few screens first.' }, { status: 400 });
  if (!aiConfigured()) return NextResponse.json({ text: 'Simulated users switch on when the site has an AI key. Until then, use the checks on this page, then show the preview to three real people and watch where they pause.' });
  try {
    const text = await completeText(SYSTEM, [{ role: 'user', content: parsed.data.description }], 1100, { feature: 'studio_review' });
    return NextResponse.json({ text: undash(text) });
  } catch {
    return NextResponse.json({ error: 'The reviewer is busy. Try again in a minute.' }, { status: 503 });
  }
}
