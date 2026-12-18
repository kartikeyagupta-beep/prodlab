/** Wireframe studio: data model, templates and the review rules. Pure, so it is testable. */

export type ElType = 'header' | 'text' | 'button' | 'secondary' | 'input' | 'card' | 'image' | 'list' | 'tabbar' | 'chip' | 'divider';

export interface El { id: string; type: ElType; x: number; y: number; w: number; h: number; text: string; link?: string }
export interface Screen { id: string; name: string; els: El[] }
export interface Brief { problem: string; user: string; metric: string }
export interface Project { id: string; name: string; brief: Brief; screens: Screen[]; updated: number; inPortfolio?: boolean }

export const FRAME = { w: 360, h: 720 };
export const GRID = 8;
export const snap = (n: number) => Math.round(n / GRID) * GRID;

export const PALETTE: { type: ElType; label: string; w: number; h: number; text: string }[] = [
  { type: 'header', label: 'Header', w: 360, h: 56, text: 'Screen title' },
  { type: 'text', label: 'Text', w: 312, h: 48, text: 'Short helpful text' },
  { type: 'button', label: 'Primary button', w: 312, h: 48, text: 'Continue' },
  { type: 'secondary', label: 'Secondary button', w: 312, h: 48, text: 'Secondary action' },
  { type: 'input', label: 'Input', w: 312, h: 48, text: 'Phone number' },
  { type: 'card', label: 'Card', w: 312, h: 104, text: 'Card title\nOne line of detail' },
  { type: 'image', label: 'Image', w: 312, h: 160, text: 'Image' },
  { type: 'list', label: 'List', w: 312, h: 168, text: 'First item\nSecond item\nThird item' },
  { type: 'chip', label: 'Chip', w: 96, h: 32, text: 'Filter' },
  { type: 'divider', label: 'Divider', w: 312, h: 8, text: '' },
  { type: 'tabbar', label: 'Tab bar', w: 360, h: 64, text: 'Home\nSearch\nOrders\nProfile' }
];

let counter = 0;
export const uid = (p = 'e') => `${p}${Date.now().toString(36)}${(counter++).toString(36)}${Math.random().toString(36).slice(2, 5)}`;

export function newEl(type: ElType, y = 80): El {
  const p = PALETTE.find((x) => x.type === type)!;
  const fullWidth = p.w >= FRAME.w;
  return { id: uid(), type, x: fullWidth ? 0 : 24, y: type === 'tabbar' ? FRAME.h - p.h : type === 'header' ? 0 : snap(y), w: p.w, h: p.h, text: p.text };
}

export function blankProject(name = 'Untitled project', brief?: Partial<Brief>): Project {
  const s1: Screen = { id: uid('s'), name: 'Home', els: [newEl('header')] };
  s1.els[0].text = 'Home';
  return { id: uid('p'), name, brief: { problem: '', user: '', metric: '', ...brief }, screens: [s1], updated: Date.now() };
}

/** A three-screen starter so first-time users see how links work. */
export function starterProject(): Project {
  const p = blankProject('Repeat booking flow', { problem: 'Households book only in emergencies and do not come back.', user: 'Working couple in a city flat whose regular help is unreliable.', metric: 'Share of households with a scheduled booking within 14 days.' });
  const [home] = p.screens;
  const rate: Screen = { id: uid('s'), name: 'Rate visit', els: [] };
  const done: Screen = { id: uid('s'), name: 'Booked', els: [] };
  home.els = [
    { ...newEl('header'), text: 'Your visit is complete' },
    { ...newEl('card', 80), text: 'Priya cleaned for 2 hours\nKitchen, floors, dishes' },
    { ...newEl('button', 208), text: 'Rate the visit', link: rate.id },
    { ...newEl('secondary', 272), text: 'Skip' }
  ];
  rate.els = [
    { ...newEl('header'), text: 'How was it?' },
    { ...newEl('text', 80), text: 'Tap a star to rate your visit' },
    { ...newEl('image', 144), h: 64, text: 'Five stars' },
    { ...newEl('button', 232), text: 'Book Priya every Tuesday', link: done.id },
    { ...newEl('secondary', 296), text: 'Not now' }
  ];
  done.els = [
    { ...newEl('header'), text: 'Booked' },
    { ...newEl('text', 96), text: 'Priya will come every Tuesday at 9 am. Change or skip any week.' },
    { ...newEl('button', 176), text: 'Back to home', link: home.id }
  ];
  p.screens = [home, rate, done];
  return p;
}

export interface Finding { level: 'issue' | 'tip'; screen?: string; text: string }

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
const DEFAULT_TEXT = new Set(PALETTE.map((p) => p.text).filter(Boolean));

/**
 * Heuristic review: what a careful design reviewer checks first. It cannot judge
 * whether the idea is good; it checks the flow and basic usability.
 */
export function reviewProject(p: Project): { score: number; findings: Finding[] } {
  const f: Finding[] = [];
  const ids = new Set(p.screens.map((s) => s.id));
  if (!p.brief.problem.trim() || !p.brief.user.trim() || !p.brief.metric.trim()) f.push({ level: 'issue', text: 'Fill in the brief: problem, user and success metric. Reviewers judge the design against it.' });
  if (p.screens.length < 2) f.push({ level: 'tip', text: 'A flow usually needs at least two screens. Link a button to the next step.' });

  // Reachability from the first screen.
  const seen = new Set<string>([p.screens[0]?.id]);
  const queue = [p.screens[0]?.id];
  while (queue.length) {
    const next = queue.shift();
    const s = p.screens.find((x) => x.id === next);
    for (const e of s?.els ?? []) if (e.link && ids.has(e.link) && !seen.has(e.link)) { seen.add(e.link); queue.push(e.link); }
  }
  for (const s of p.screens.slice(1)) if (!seen.has(s.id)) f.push({ level: 'issue', screen: s.name, text: 'Nobody can reach this screen from the first one. Link a button or card to it.' });

  for (const s of p.screens) {
    const primaries = s.els.filter((e) => e.type === 'button');
    if (primaries.length > 1) f.push({ level: 'issue', screen: s.name, text: `${primaries.length} primary buttons compete for attention. Keep one; make the rest secondary.` });
    if (!s.els.some((e) => e.type === 'header')) f.push({ level: 'tip', screen: s.name, text: 'No header. Users should always know where they are.' });
    if (p.screens.length > 1 && !s.els.some((e) => e.link && ids.has(e.link))) f.push({ level: 'tip', screen: s.name, text: 'Dead end: nothing on this screen leads anywhere.' });
    for (const e of s.els) {
      if ((e.type === 'button' || e.type === 'secondary' || e.type === 'input') && e.h < 44) f.push({ level: 'issue', screen: s.name, text: `"${e.text || e.type}" is ${e.h}px tall. Make tap targets at least 44px.` });
      if (e.type === 'text' && words(e.text) > 40) f.push({ level: 'tip', screen: s.name, text: 'A long block of text. Most people scan; cut it to the one thing they need.' });
      if (DEFAULT_TEXT.has(e.text) && e.type !== 'image') f.push({ level: 'tip', screen: s.name, text: `"${e.text}" is placeholder text. Write the real words: copy is part of the design.` });
      if (e.x < 0 || e.y < 0 || e.x + e.w > FRAME.w || e.y + e.h > FRAME.h) f.push({ level: 'issue', screen: s.name, text: `"${e.text || e.type}" spills outside the phone frame.` });
      if (e.link && !ids.has(e.link)) f.push({ level: 'issue', screen: s.name, text: `"${e.text}" links to a screen that was deleted.` });
    }
    const tappable = s.els.filter((e) => ['button', 'secondary', 'input', 'card', 'chip'].includes(e.type));
    for (let i = 0; i < tappable.length; i++) for (let j = i + 1; j < tappable.length; j++) {
      const a = tappable[i], b = tappable[j];
      const ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x), oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
      if (ox > 0 && oy > 0) f.push({ level: 'issue', screen: s.name, text: `"${a.text.split('\n')[0]}" and "${b.text.split('\n')[0]}" overlap. One will block taps on the other.` });
    }
    const btns = s.els.filter((e) => e.type === 'button' || e.type === 'secondary');
    if (btns.some((b) => b.y + b.h > FRAME.h * 0.92 && !s.els.some((e) => e.type === 'tabbar'))) f.push({ level: 'tip', screen: s.name, text: 'A button sits at the very bottom edge; leave room for the phone\u2019s gesture bar.' });
  }
  const issues = f.filter((x) => x.level === 'issue').length, tips = f.length - issues;
  return { score: Math.max(0, 100 - issues * 12 - tips * 4), findings: f };
}

/** Plain-text description of the prototype, for AI persona review. */
export function describeProject(p: Project): string {
  const name = (id?: string) => p.screens.find((s) => s.id === id)?.name;
  return [
    `Product brief. Problem: ${p.brief.problem || 'not given'}. User: ${p.brief.user || 'not given'}. Success metric: ${p.brief.metric || 'not given'}.`,
    ...p.screens.map((s, i) => `Screen ${i + 1} "${s.name}": ` + [...s.els].sort((a, b) => a.y - b.y).map((e) => `${e.type} "${e.text.replace(/\n/g, ' / ')}"${e.link ? ` (goes to "${name(e.link)}")` : ''}`).join('; '))
  ].join('\n');
}
