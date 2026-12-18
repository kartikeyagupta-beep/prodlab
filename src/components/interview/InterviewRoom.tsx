'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Mic, MicOff, RotateCcw, Send, Shuffle, Volume2, VolumeX } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Report } from '@/lib/interview/score';
import { useAccount } from '@/lib/account';

export interface RoomRound { id: string; label: string; intro: string; minutes: number; questions: { id: string; text: string; company?: string }[] }
type Msg = { role: 'user' | 'assistant'; content: string };
type Stage = 'setup' | 'room' | 'scoring' | 'report';

const DONE = 'That is all I have for this question';
const MAX_FOLLOWUPS = 6;

/* Browser speech recognition, where the browser has it (Chrome, Edge, Safari). */
type Rec = { lang: string; continuous: boolean; interimResults: boolean; start(): void; stop(): void; onresult: ((e: any) => void) | null; onend: (() => void) | null; onerror: ((e: any) => void) | null };
function makeRecognizer(): Rec | null {
  if (typeof window === 'undefined') return null;
  const C = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
  return C ? (new C() as Rec) : null;
}

export function InterviewRoom({ rounds, initialRound, initialQuestion }: { rounds: RoomRound[]; initialRound?: string; initialQuestion?: string }) {
  const [roundId, setRoundId] = useState(rounds.find((r) => r.id === initialRound)?.id ?? rounds[0].id);
  const round = rounds.find((r) => r.id === roundId)!;
  const [qId, setQId] = useState(round.questions.find((q) => q.id === initialQuestion)?.id ?? round.questions[0].id);
  const question = round.questions.find((q) => q.id === qId) ?? round.questions[0];

  const [stage, setStage] = useState<Stage>('setup');
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const [speak, setSpeak] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceOk, setVoiceOk] = useState(false);
  const [mode, setMode] = useState<'ai' | 'script' | null>(null);
  const [report, setReport] = useState<Report | null>(null);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState<'no' | 'yes' | 'failed'>('no');
  const { user, signInAvailable } = useAccount();
  const recRef = useRef<Rec | null>(null);
  const baseRef = useRef('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setVoiceOk(!!makeRecognizer()); }, []);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }); }, [msgs, busy]);

  const followUps = msgs.filter((m) => m.role === 'assistant').length;
  const finished = msgs.some((m) => m.role === 'assistant' && m.content.includes(DONE)) || followUps >= MAX_FOLLOWUPS;
  const answered = msgs.some((m) => m.role === 'user' && m.content.trim());

  const say = (text: string) => {
    if (!speak || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-IN';
    u.rate = 1.02;
    window.speechSynthesis.speak(u);
  };

  const pickRound = (id: string) => {
    setRoundId(id);
    setQId(rounds.find((r) => r.id === id)!.questions[0].id);
  };
  const shuffle = () => {
    const others = round.questions.filter((q) => q.id !== qId);
    if (others.length) setQId(others[Math.floor(Math.random() * others.length)].id);
  };

  const start = () => {
    setMsgs([]);
    setReport(null);
    setError('');
    setStage('room');
    say(question.text);
  };

  const stopListening = () => {
    recRef.current?.stop();
    setListening(false);
  };
  const toggleMic = () => {
    if (listening) return stopListening();
    const rec = makeRecognizer();
    if (!rec) return;
    rec.lang = 'en-IN';
    rec.continuous = true;
    rec.interimResults = true;
    baseRef.current = draft ? draft.trimEnd() + ' ' : '';
    rec.onresult = (e: any) => {
      let text = '';
      for (let i = 0; i < e.results.length; i++) text += e.results[i][0].transcript;
      setDraft(baseRef.current + text);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recRef.current = rec;
    rec.start();
    setListening(true);
  };

  const send = async () => {
    const content = draft.trim();
    if (!content || busy || finished) return;
    stopListening();
    const next: Msg[] = [...msgs, { role: 'user', content }];
    setMsgs(next);
    setDraft('');
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/interview/turn', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ round: round.id, question: question.text, transcript: next })
      });
      if (!res.ok || !res.body) throw new Error(res.status === 429 ? 'Too many answers in a minute. Wait a moment and send again.' : 'The interviewer could not reply. Send again.');
      setMode((res.headers.get('x-interviewer') as 'ai' | 'script') ?? 'script');
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let reply = '';
      setMsgs([...next, { role: 'assistant', content: '' }]);
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += dec.decode(value, { stream: true });
        setMsgs([...next, { role: 'assistant', content: reply }]);
      }
      say(reply);
    } catch (e) {
      setMsgs(next);
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const score = async () => {
    stopListening();
    setStage('scoring');
    setError('');
    try {
      const res = await fetch('/api/interview/score', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ round: round.id, question: question.text, transcript: msgs })
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || 'Scoring failed.');
      setReport(body);
      setStage('report');
      setSaved('no');
      if (user) {
        fetch('/api/me/interviews', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ round: round.id, question: question.text, overall: body.overall, dimensions: body.dimensions.map((d: { label: string; score: number }) => ({ label: d.label, score: d.score })), source: body.source }) })
          .then((r) => setSaved(r.ok ? 'yes' : 'failed'))
          .catch(() => setSaved('failed'));
      }
    } catch (e) {
      setError((e as Error).message);
      setStage('room');
    }
  };

  const answers = msgs.filter((m) => m.role === 'user').length;
  const words = useMemo(() => msgs.filter((m) => m.role === 'user').reduce((n, m) => n + m.content.split(/\s+/).filter(Boolean).length, 0), [msgs]);

  /* ---------- Setup ---------- */
  if (stage === 'setup') {
    return (
      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="card p-6 sm:p-8">
          <p className="font-semibold">1. Pick a round</p>
          <div className="mt-4 flex flex-wrap gap-2" role="radiogroup" aria-label="Round">
            {rounds.map((r) => (
              <button key={r.id} role="radio" aria-checked={r.id === roundId} onClick={() => pickRound(r.id)} className={cn('chip !px-4 !py-2 !text-[14px] transition', r.id === roundId && '!border-graphite !bg-graphite !text-paper')}>
                {r.label}
              </button>
            ))}
          </div>
          <p className="mt-4 text-[15px] leading-relaxed text-graphite-mute">{round.intro}</p>
          <div className="mt-8 flex items-center justify-between gap-3">
            <p className="font-semibold">2. Your question</p>
            {round.questions.length > 1 && <button onClick={shuffle} className="btn-ghost py-2 text-[14px]"><Shuffle className="h-4 w-4" />Another</button>}
          </div>
          <div className="mt-4 rounded-2xl bg-paper-sunk p-5">
            {question.company && <span className="chip mb-3">{question.company}</span>}
            <p className="text-[17px] leading-relaxed">{question.text}</p>
          </div>
        </div>
        <div className="card flex flex-col p-6 sm:p-8">
          <p className="font-semibold">3. How it works</p>
          <ol className="mt-4 space-y-3 text-[15px] leading-relaxed text-graphite-soft">
            <li>Answer by typing{voiceOk ? ' or speaking' : ''}. Think out loud; structure counts.</li>
            <li>The interviewer follows up, up to {MAX_FOLLOWUPS} times.</li>
            <li>End whenever you like and get a scorecard.</li>
          </ol>
          <label className="mt-6 flex cursor-pointer items-center justify-between rounded-2xl border border-graphite-line px-4 py-3 text-[15px]">
            <span className="flex items-center gap-2">{speak ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}Read questions aloud</span>
            <input type="checkbox" checked={speak} onChange={(e) => setSpeak(e.target.checked)} className="h-5 w-5 accent-[#127A55]" />
          </label>
          <button onClick={start} className="btn-primary mt-auto w-full py-3.5 text-base">Start the interview<ArrowRight className="h-4 w-4" /></button>
          <p className="mt-3 text-center text-[12px] text-graphite-mute">About {round.minutes} minutes. {user ? 'Your score is saved to your history.' : 'Sign in to keep a history of your scores.'}</p>
        </div>
      </div>
    );
  }

  /* ---------- Report ---------- */
  if (stage === 'report' && report) {
    return (
      <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
        <div className="card flex flex-col items-center p-8 text-center">
          <p className="eyebrow">{round.label}</p>
          <div className="relative mt-6 h-40 w-40">
            <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
              <circle cx="50" cy="50" r="44" fill="none" stroke="#EEEEE8" strokeWidth="8" />
              <circle cx="50" cy="50" r="44" fill="none" stroke="#127A55" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${(report.overall / 100) * 276.5} 276.5`} />
            </svg>
            <span className="absolute inset-0 flex flex-col items-center justify-center"><span className="text-5xl font-semibold tracking-tight">{report.overall}</span><span className="text-[13px] text-graphite-mute">out of 100</span></span>
          </div>
          <p className="mt-3 text-[13px] text-graphite-mute">{user ? (saved === 'yes' ? <Link href="/dashboard" className="underline">Saved to your history</Link> : saved === 'failed' ? 'Could not save to your history.' : 'Saving to your history...') : signInAvailable ? <Link href="/signin?callbackUrl=/interview" className="underline">Sign in to track your scores over time</Link> : null}</p>
          <p className="mt-3 text-[14px] text-graphite-mute">{words} words across {answers} answer{answers === 1 ? '' : 's'}</p>
          {report.source === 'checklist' && (
            <p className="mt-4 rounded-2xl bg-caution-wash p-3 text-left text-[13px] leading-relaxed text-graphite">This is a coverage checklist, not a judgement of quality: it checks whether you touched each skill. Scores cap at 3 of 4. AI scoring switches on when the site has an AI key.</p>
          )}
          <div className="mt-auto flex w-full flex-col gap-2 pt-6">
            <button onClick={start} className="btn-primary w-full"><RotateCcw className="h-4 w-4" />Try this question again</button>
            <button onClick={() => { shuffle(); setStage('setup'); }} className="btn-ghost w-full">New question</button>
          </div>
        </div>
        <div className="space-y-6">
          <div className="card p-6 sm:p-8">
            <p className="font-semibold">Scorecard</p>
            <ul className="mt-5 space-y-5">
              {report.dimensions.map((d) => (
                <li key={d.id}>
                  <div className="flex items-center justify-between gap-3"><span className="font-medium">{d.label}</span><span className="font-mono text-[13px] text-graphite-mute">{d.score}/4</span></div>
                  <div className="mt-2 grid grid-cols-4 gap-1">{[1, 2, 3, 4].map((n) => <span key={n} className={cn('h-2 rounded-full', n <= d.score ? 'bg-lab' : 'bg-paper-sunk')} />)}</div>
                  <p className="mt-2 text-[14px] leading-relaxed text-graphite-soft">{d.note}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="card p-6"><p className="font-semibold text-lab">What worked</p><ul className="mt-3 space-y-2 text-[15px] text-graphite-soft">{report.strengths.length ? report.strengths.map((s) => <li key={s}>{s}</li>) : <li>Nothing stood out yet. Give a longer, structured answer next time.</li>}</ul></div>
            <div className="card p-6"><p className="font-semibold text-caution">Work on next</p><ul className="mt-3 space-y-2 text-[15px] text-graphite-soft">{report.improve.map((s) => <li key={s}>{s}</li>)}</ul></div>
          </div>
          <details className="card p-6">
            <summary className="cursor-pointer font-semibold">Transcript</summary>
            <div className="mt-4 space-y-3 text-[14px] leading-relaxed">
              <p><span className="font-semibold">Interviewer: </span>{question.text}</p>
              {msgs.map((m, i) => <p key={i}><span className="font-semibold">{m.role === 'user' ? 'You' : 'Interviewer'}: </span>{m.content}</p>)}
            </div>
          </details>
          <Link href="/cases" className="inline-flex items-center gap-2 text-[15px] font-semibold">Read worked approaches in the case library<ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    );
  }

  /* ---------- Room ---------- */
  return (
    <div className="card mx-auto flex max-w-3xl flex-col overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-graphite-line px-5 py-4">
        <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-signal" /><span className="font-semibold">{round.label}</span>{mode === 'script' && <span className="chip !py-0.5 !text-[11px]">Scripted interviewer</span>}</div>
        <div className="flex items-center gap-2">
          <button onClick={() => setSpeak(!speak)} className="rounded-full p-2 text-graphite-soft hover:bg-paper-sunk" aria-label={speak ? 'Stop reading aloud' : 'Read aloud'} aria-pressed={speak}>{speak ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}</button>
          <button onClick={score} disabled={!answered || busy} className="btn-ghost py-2 text-[14px] disabled:opacity-40">End and score</button>
        </div>
      </div>
      <div className="max-h-[56vh] min-h-[320px] space-y-4 overflow-y-auto px-5 py-6" aria-live="polite">
        <Bubble who="assistant">{question.text}</Bubble>
        {msgs.map((m, i) => <Bubble key={i} who={m.role}>{m.content || <Typing />}</Bubble>)}
        {busy && msgs[msgs.length - 1]?.role === 'user' && <Bubble who="assistant"><Typing /></Bubble>}
        <div ref={endRef} />
      </div>
      {error && <p className="mx-5 mb-3 rounded-xl bg-caution-wash px-4 py-2.5 text-[14px] text-caution" role="alert">{error}</p>}
      {stage === 'scoring' ? (
        <div className="border-t border-graphite-line px-5 py-6 text-center text-[15px] text-graphite-mute">Scoring your answers<Typing /></div>
      ) : finished ? (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-graphite-line px-5 py-5">
          <p className="text-[15px] text-graphite-soft">The interviewer is done with this question.</p>
          <button onClick={score} className="btn-primary">See my scorecard<ArrowRight className="h-4 w-4" /></button>
        </div>
      ) : (
        <div className="border-t border-graphite-line p-4">
          <label htmlFor="answer" className="sr-only">Your answer</label>
          <textarea
            id="answer"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); send(); } }}
            rows={4}
            disabled={busy}
            placeholder={listening ? 'Listening...' : 'Type your answer. Ctrl and Enter to send.'}
            className="w-full resize-none rounded-2xl border border-graphite-line bg-paper p-4 text-[15px] leading-relaxed outline-none focus:border-graphite disabled:opacity-60"
          />
          <div className="mt-3 flex items-center justify-between gap-3">
            {voiceOk ? (
              <button onClick={toggleMic} className={cn('btn py-2.5', listening ? 'bg-caution text-paper' : 'border border-graphite-line bg-paper-raised')} aria-pressed={listening}>
                {listening ? <><MicOff className="h-4 w-4" />Stop</> : <><Mic className="h-4 w-4" />Speak</>}
              </button>
            ) : <span className="text-[12px] text-graphite-mute">Voice answers need Chrome, Edge or Safari.</span>}
            <button onClick={send} disabled={!draft.trim() || busy} className="btn-primary py-2.5 disabled:opacity-40"><Send className="h-4 w-4" />Send</button>
          </div>
        </div>
      )}
    </div>
  );
}

function Bubble({ who, children }: { who: 'user' | 'assistant'; children: React.ReactNode }) {
  return (
    <div className={cn('max-w-[88%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-[15px] leading-relaxed', who === 'user' ? 'ml-auto rounded-tr-md bg-graphite text-paper' : 'rounded-tl-md bg-signal-wash')}>
      {children}
    </div>
  );
}
function Typing() {
  return <span className="ml-1 inline-flex gap-1 align-middle"><span className="dot h-1.5 w-1.5 rounded-full bg-signal" /><span className="dot h-1.5 w-1.5 rounded-full bg-signal" /><span className="dot h-1.5 w-1.5 rounded-full bg-signal" /></span>;
}
