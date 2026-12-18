import 'server-only';
/** Optional label for a call, kept so call sites read the same as Operand's. */
export interface Meter { feature?: string; userId?: string | null }
const recordUsage = (_m: Meter | undefined, _i: number, _o: number) => {};

/**
 * One AI client, several providers, tried in order.
 *
 * Claude is first when ANTHROPIC_API_KEY is set and the account has credit.
 * Behind it sit free tiers that speak the OpenAI chat format: Groq, Google
 * Gemini, OpenRouter and Cerebras. When a provider refuses (no credit, a daily
 * cap, a rate limit, an outage), the next one answers, so a learner mid-mock
 * never sees the site run out of AI.
 *
 * Order: AI_PROVIDERS="anthropic,groq,gemini,openrouter,cerebras" (any subset).
 * Without it, every provider with a key is used in that order.
 *
 * Keys and model overrides:
 *   ANTHROPIC_API_KEY   ANTHROPIC_MODEL   (default claude-sonnet-5-5)
 *   GROQ_API_KEY        GROQ_MODEL        (default openai/gpt-oss-120b)
 *   GEMINI_API_KEY      GEMINI_MODEL      (default gemini-3.5-flash-lite)
 *   OPENROUTER_API_KEY  OPENROUTER_MODEL  (default openai/gpt-oss-120b:free)
 *   CEREBRAS_API_KEY    CEREBRAS_MODEL    (default gpt-oss-120b)
 *
 * Free-tier caps change often; check each console's limits page. A provider
 * that fails is skipped for 10 minutes so every request does not pay for a
 * known-dead provider first.
 */

export type ProviderId = 'anthropic' | 'groq' | 'gemini' | 'openrouter' | 'cerebras';

interface Provider {
  id: ProviderId;
  key: string;
  model: string;
  /** OpenAI-compatible chat completions URL; absent for Anthropic. */
  url?: string;
}

const OPENAI_COMPAT: Record<Exclude<ProviderId, 'anthropic'>, { url: string; env: string; modelEnv: string; model: string }> = {
  groq: { url: 'https://api.groq.com/openai/v1/chat/completions', env: 'GROQ_API_KEY', modelEnv: 'GROQ_MODEL', model: 'openai/gpt-oss-120b' },
  gemini: { url: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions', env: 'GEMINI_API_KEY', modelEnv: 'GEMINI_MODEL', model: 'gemini-3.5-flash-lite' },
  openrouter: { url: 'https://openrouter.ai/api/v1/chat/completions', env: 'OPENROUTER_API_KEY', modelEnv: 'OPENROUTER_MODEL', model: 'openai/gpt-oss-120b:free' },
  cerebras: { url: 'https://api.cerebras.ai/v1/chat/completions', env: 'CEREBRAS_API_KEY', modelEnv: 'CEREBRAS_MODEL', model: 'gpt-oss-120b' }
};

const ALL: ProviderId[] = ['anthropic', 'groq', 'gemini', 'openrouter', 'cerebras'];

function provider(id: ProviderId): Provider | null {
  if (id === 'anthropic') {
    const key = process.env.ANTHROPIC_API_KEY;
    return key ? { id, key, model: process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5' } : null;
  }
  const c = OPENAI_COMPAT[id];
  const key = process.env[c.env];
  return key ? { id, key, url: c.url, model: process.env[c.modelEnv] || c.model } : null;
}

export function aiProviders(): Provider[] {
  const order = (process.env.AI_PROVIDERS || '').split(',').map((s) => s.trim()).filter((s): s is ProviderId => (ALL as string[]).includes(s));
  return (order.length ? order : ALL).map(provider).filter((p): p is Provider => !!p);
}

export function aiConfigured(): boolean {
  return aiProviders().length > 0;
}

/** The first configured model, for display and logs. */
export function aiModel(): string {
  return aiProviders()[0]?.model ?? 'none';
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

// A provider that just failed is benched for a while. Per server instance, which is enough.
const benched = new Map<ProviderId, number>();
const BENCH_MS = 10 * 60 * 1000;
function live(): Provider[] {
  const all = aiProviders();
  if (!all.length) throw new Error('No AI provider configured');
  const now = Date.now();
  const up = all.filter((p) => (benched.get(p.id) ?? 0) < now);
  return up.length ? up : all; // all benched: try them all anyway
}
function bench(p: Provider, err: unknown) {
  benched.set(p.id, Date.now() + BENCH_MS);
  console.warn(`[ai] ${p.id} failed, trying the next provider:`, (err as Error)?.message?.slice(0, 200));
}

async function failure(res: Response, id: string) {
  const detail = await res.text().catch(() => '');
  return new Error(`${id} ${res.status}: ${detail.slice(0, 200)}`);
}

/* ---------- Anthropic ---------- */

function anthropicHeaders(p: Provider) {
  return { 'x-api-key': p.key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' };
}

async function anthropicStream(p: Provider, system: string, messages: ChatMessage[], maxTokens: number, meter?: Meter) {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: anthropicHeaders(p),
    body: JSON.stringify({ model: p.model, max_tokens: maxTokens, system, messages, stream: true })
  });
  if (!res.ok || !res.body) throw await failure(res, 'anthropic');
  let input = 0;
  let output = 0;
  return sseText(
    res.body,
    (evt) => {
      if (evt.type === 'content_block_delta' && evt.delta?.type === 'text_delta') return evt.delta.text;
      if (evt.type === 'message_start') input = evt.message?.usage?.input_tokens ?? input;
      if (evt.type === 'message_delta') output = evt.usage?.output_tokens ?? output;
      return null;
    },
    () => recordUsage(meter, input, output)
  );
}

async function anthropicText(p: Provider, system: string, messages: ChatMessage[], maxTokens: number, meter?: Meter) {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: anthropicHeaders(p),
    body: JSON.stringify({ model: p.model, max_tokens: maxTokens, system, messages })
  });
  if (!res.ok) throw await failure(res, 'anthropic');
  const body = await res.json();
  recordUsage(meter, body?.usage?.input_tokens ?? 0, body?.usage?.output_tokens ?? 0);
  return (body.content ?? []).filter((b: any) => b.type === 'text').map((b: any) => b.text).join('') as string;
}

/* ---------- OpenAI-compatible (Groq, Gemini, OpenRouter, Cerebras) ---------- */

function compatBody(p: Provider, system: string, messages: ChatMessage[], maxTokens: number, stream: boolean) {
  return JSON.stringify({ model: p.model, max_tokens: maxTokens, stream, messages: [{ role: 'system', content: system }, ...messages] });
}
function compatHeaders(p: Provider) {
  const h: Record<string, string> = { Authorization: `Bearer ${p.key}`, 'Content-Type': 'application/json' };
  if (p.id === 'openrouter') {
    h['HTTP-Referer'] = process.env.NEXT_PUBLIC_CANONICAL_URL || 'https://prodlab.local';
    h['X-Title'] = 'Prodlab';
  }
  return h;
}

async function compatStream(p: Provider, system: string, messages: ChatMessage[], maxTokens: number, meter?: Meter) {
  const res = await fetch(p.url!, { method: 'POST', headers: compatHeaders(p), body: compatBody(p, system, messages, maxTokens, true) });
  if (!res.ok || !res.body) throw await failure(res, p.id);
  let input = 0;
  let output = 0;
  return sseText(
    res.body,
    (evt) => {
      if (evt.usage) {
        input = evt.usage.prompt_tokens ?? input;
        output = evt.usage.completion_tokens ?? output;
      }
      return evt.choices?.[0]?.delta?.content ?? null;
    },
    () => recordUsage(meter, input, output)
  );
}

async function compatText(p: Provider, system: string, messages: ChatMessage[], maxTokens: number, meter?: Meter) {
  const res = await fetch(p.url!, { method: 'POST', headers: compatHeaders(p), body: compatBody(p, system, messages, maxTokens, false) });
  if (!res.ok) throw await failure(res, p.id);
  const body = await res.json();
  recordUsage(meter, body?.usage?.prompt_tokens ?? 0, body?.usage?.completion_tokens ?? 0);
  return (body.choices?.[0]?.message?.content ?? '') as string;
}

/* ---------- shared ---------- */

/** Turn an SSE body into a plain text stream, using `pick` to pull text out of each event. */
function sseText(body: ReadableStream<Uint8Array>, pick: (evt: any) => string | null, done: () => void): ReadableStream<Uint8Array> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = '';
  let closed = false;
  const finish = () => {
    if (!closed) {
      closed = true;
      done();
    }
  };
  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      const { done: end, value } = await reader.read();
      if (end) {
        finish();
        controller.close();
        return;
      }
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() ?? '';
      for (const line of lines) {
        if (!line.startsWith('data:')) continue;
        const json = line.slice(5).trim();
        if (!json || json === '[DONE]') continue;
        try {
          const text = pick(JSON.parse(json));
          if (text) controller.enqueue(encoder.encode(text));
        } catch {
          /* partial or non-JSON line: ignore */
        }
      }
    },
    cancel() {
      finish();
      void reader.cancel();
    }
  });
}

/** Pull the JSON object out of a reply that may carry prose or code fences around it. */
export function extractJSON<T>(text: string): T {
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start < 0 || end < start) throw new Error('No JSON in reply');
  return JSON.parse(text.slice(start, end + 1)) as T;
}

/**
 * Stream a reply as plain text chunks. The browser receives only text: no
 * event framing, no metadata, and no sign of which provider answered.
 */
export async function streamText(system: string, messages: ChatMessage[], maxTokens = 600, meter?: Meter): Promise<ReadableStream<Uint8Array>> {
  let last: unknown = new Error('No AI provider configured');
  for (const p of live()) {
    try {
      return p.id === 'anthropic' ? await anthropicStream(p, system, messages, maxTokens, meter) : await compatStream(p, system, messages, maxTokens, meter);
    } catch (err) {
      bench(p, err);
      last = err;
    }
  }
  throw last;
}

/** One complete reply, parsed as JSON. The prompt must ask for JSON only. */
export async function completeJSON<T>(system: string, messages: ChatMessage[], maxTokens = 2000, meter?: Meter): Promise<T> {
  let last: unknown = new Error('No AI provider configured');
  for (const p of live()) {
    try {
      // Reasoning models on free tiers spend tokens thinking; give them room.
      const budget = p.id === 'anthropic' ? maxTokens : Math.max(maxTokens * 2, 2000);
      const text = p.id === 'anthropic' ? await anthropicText(p, system, messages, budget, meter) : await compatText(p, system, messages, budget, meter);
      return extractJSON<T>(text);
    } catch (err) {
      bench(p, err);
      last = err;
    }
  }
  throw last;
}

/** One complete plain-text reply. */
export async function completeText(system: string, messages: ChatMessage[], maxTokens = 1200, meter?: Meter): Promise<string> {
  let last: unknown = new Error('No AI provider configured');
  for (const p of live()) {
    try {
      const budget = p.id === 'anthropic' ? maxTokens : Math.max(maxTokens * 2, 2000);
      const text = p.id === 'anthropic' ? await anthropicText(p, system, messages, budget, meter) : await compatText(p, system, messages, budget, meter);
      if (text.trim()) return text.replace(/<think>[\s\S]*?<\/think>/g, '').trim();
    } catch (err) {
      bench(p, err);
      last = err;
    }
  }
  throw last;
}
