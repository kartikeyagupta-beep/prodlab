import { CASES, type CaseType } from '@/content/cases';
import { QUESTIONS } from '@/content/questions';

/**
 * PM interview rounds. Each round has a rubric the scorer uses, questions drawn
 * from the case bank (plus behavioural prompts), and scripted follow-ups so the
 * interviewer still works when no AI provider is configured.
 */

export type RoundId = CaseType | 'behavioural';

export interface Dimension {
  id: string;
  label: string;
  /** What a 4 out of 4 sounds like. */
  great: string;
  /** Words that usually show this dimension was covered. Used only by the offline checklist. */
  cues: string[];
}

export interface Round {
  id: RoundId;
  label: string;
  minutes: number;
  intro: string;
  dimensions: Dimension[];
  followUps: string[];
}

const STRUCTURE: Dimension = {
  id: 'structure',
  label: 'Structure',
  great: 'States a plan before diving in, and the answer follows it.',
  cues: ['first', 'then', 'finally', 'structure', 'break', 'steps', 'approach', 'framework']
};
const COMMS: Dimension = {
  id: 'communication',
  label: 'Communication',
  great: 'Clear, concise, checks in with the interviewer, ends with a summary.',
  cues: ['to summarise', 'in summary', 'so my recommendation', 'does that make sense', 'to recap']
};

export const ROUNDS: Round[] = [
  {
    id: 'product-sense',
    label: 'Product sense',
    minutes: 30,
    intro: 'Design or improve a product. I care about who you build for and why, more than how many ideas you have.',
    dimensions: [
      STRUCTURE,
      { id: 'user', label: 'User focus', great: 'Picks one segment with a reason and designs for its real pain.', cues: ['segment', 'user', 'persona', 'pain', 'need', 'journey'] },
      { id: 'ideas', label: 'Solutions', great: 'A few distinct ideas, then a clear choice with trade-offs.', cues: ['idea', 'option', 'prioritise', 'choose', 'trade-off', 'tradeoff'] },
      { id: 'metrics', label: 'Success metric', great: 'One metric tied to the goal, plus a guardrail.', cues: ['metric', 'measure', 'guardrail', 'success', 'retention', 'conversion'] },
      COMMS
    ],
    followUps: ['Why that segment over the others?', 'What is the smallest version you could ship in two weeks?', 'What could go wrong with your chosen idea?', 'How would you know in a month that it worked?']
  },
  {
    id: 'root-cause',
    label: 'Root cause',
    minutes: 25,
    intro: 'A number moved. Walk me through how you would find out why before suggesting fixes.',
    dimensions: [
      { id: 'clarify', label: 'Clarifying', great: 'Pins down the metric definition, timing and scope before hypothesising.', cues: ['sudden', 'gradual', 'definition', 'how is', 'when did', 'scope'] },
      { id: 'data', label: 'Data check', great: 'Rules out tracking or reporting errors first.', cues: ['tracking', 'data', 'logging', 'bug', 'instrument'] },
      { id: 'breakdown', label: 'Breakdown', great: 'Splits the metric by formula and segments to find the slice that moved.', cues: ['segment', 'platform', 'region', 'new users', 'funnel', 'split', 'cohort'] },
      { id: 'hypotheses', label: 'Hypotheses', great: 'Internal and external causes, ordered by likelihood, each with a test.', cues: ['internal', 'external', 'release', 'competitor', 'seasonal', 'hypothesis'] },
      COMMS
    ],
    followUps: ['How would you check the data itself is right?', 'Which segment would you look at first, and why?', 'Say you find the cause. What do you do in the next 24 hours?']
  },
  {
    id: 'metrics',
    label: 'Metrics',
    minutes: 25,
    intro: 'Define success for a product or feature. I want one clear north star and the reasons behind it.',
    dimensions: [
      { id: 'goal', label: 'Goal', great: 'Starts from what the product is for, before naming metrics.', cues: ['goal', 'mission', 'value', 'purpose', 'why'] },
      { id: 'northstar', label: 'North star', great: 'One metric close to user value, hard to game, measurable quickly.', cues: ['north star', 'primary', 'per user', 'weekly', 'active'] },
      { id: 'inputs', label: 'Inputs and guardrails', great: 'Input metrics the team can move, and guardrails that protect the business.', cues: ['input', 'driver', 'guardrail', 'counter', 'cannibal'] },
      STRUCTURE,
      COMMS
    ],
    followUps: ['How could your north star be gamed?', 'What guardrail would stop you shipping?', 'Your metric goes up but revenue goes down. What happened?']
  },
  {
    id: 'estimation',
    label: 'Estimation',
    minutes: 15,
    intro: 'Estimate a number out loud. Structure and stated assumptions matter more than the final figure.',
    dimensions: [
      { id: 'formula', label: 'Formula', great: 'Writes the equation before any numbers.', cues: ['multiply', 'times', 'x', 'formula', 'equation', 'population'] },
      { id: 'assumptions', label: 'Assumptions', great: 'Each number is stated with a reason.', cues: ['assume', 'because', 'roughly', 'about', 'percent', '%'] },
      { id: 'math', label: 'Arithmetic', great: 'Clean, rounded, correct arithmetic said out loud.', cues: ['crore', 'lakh', 'million', 'billion', 'thousand', 'equals'] },
      { id: 'check', label: 'Sense check', great: 'Compares the answer with a known anchor.', cues: ['sanity', 'sense check', 'compare', 'seems', 'reasonable', 'check'] },
      COMMS
    ],
    followUps: ['Which assumption are you least sure of?', 'How would you check this number with real data?', 'What if that share were half?']
  },
  {
    id: 'prioritisation',
    label: 'Prioritisation',
    minutes: 20,
    intro: 'Too many options, too little time. Choose and defend it.',
    dimensions: [
      { id: 'goal', label: 'Goal first', great: 'Agrees the goal before ranking anything.', cues: ['goal', 'objective', 'this quarter', 'strategy'] },
      { id: 'criteria', label: 'Criteria', great: 'Clear criteria: impact, reach, confidence, effort, risk.', cues: ['impact', 'effort', 'reach', 'confidence', 'risk', 'cost'] },
      { id: 'decision', label: 'Decision', great: 'Makes a call and says what will not be done.', cues: ['recommend', 'i would', 'first', 'not do', 'defer', 'later'] },
      { id: 'stakeholders', label: 'Stakeholders', great: 'Thinks about who is affected and how to tell them.', cues: ['stakeholder', 'team', 'sales', 'engineering', 'leadership', 'communicate'] },
      COMMS
    ],
    followUps: ['Your CEO disagrees. What do you say?', 'What would make you change your ranking?', 'How do you tell the team whose request lost?']
  },
  {
    id: 'strategy',
    label: 'Strategy',
    minutes: 30,
    intro: 'A business question: enter, compete, price or partner. Make a recommendation.',
    dimensions: [
      STRUCTURE,
      { id: 'market', label: 'Market and customer', great: 'Understands who the customer is and how the market works.', cues: ['customer', 'market', 'segment', 'demand', 'competitor'] },
      { id: 'economics', label: 'Economics', great: 'Looks at unit economics and what it costs to win.', cues: ['margin', 'cost', 'revenue', 'unit economics', 'price', 'profit'] },
      { id: 'recommendation', label: 'Recommendation', great: 'A clear call, the risks, and the test that would prove it.', cues: ['recommend', 'risk', 'test', 'pilot', 'next step'] },
      COMMS
    ],
    followUps: ['What is the biggest risk in your recommendation?', 'How would a competitor respond?', 'What would you test first, and for how long?']
  },
  {
    id: 'ai',
    label: 'AI products',
    minutes: 25,
    intro: 'Scope an AI feature. I listen for real value, honest failure modes, trust and cost.',
    dimensions: [
      { id: 'problem', label: 'Problem', great: 'A real user problem where AI is the right tool, not a solution looking for one.', cues: ['problem', 'user', 'pain', 'job'] },
      { id: 'design', label: 'Design', great: 'Concrete flow: inputs, outputs, where the person stays in control.', cues: ['flow', 'input', 'output', 'confirm', 'control', 'suggest'] },
      { id: 'failure', label: 'Failure modes', great: 'Names how it fails (wrong, made up, slow, costly) and the safeguard for each.', cues: ['hallucinat', 'wrong', 'fail', 'error', 'safeguard', 'fallback', 'cost'] },
      { id: 'measure', label: 'Measurement', great: 'Compares against a holdout, with quality and trust guardrails.', cues: ['holdout', 'a/b', 'experiment', 'measure', 'quality', 'accuracy'] },
      COMMS
    ],
    followUps: ['How do you know the model is wrong in production?', 'The cost per use is too high. What do you change?', 'What should the AI never do here?']
  },
  {
    id: 'behavioural',
    label: 'Behavioural',
    minutes: 20,
    intro: 'Tell me about real situations. I want specifics: what you did, not what the team did.',
    dimensions: [
      { id: 'situation', label: 'Situation', great: 'Sets context in two or three sentences.', cues: ['when i was', 'at my', 'project', 'team', 'situation'] },
      { id: 'action', label: 'Your actions', great: 'Specific actions in the first person, with reasons.', cues: ['i decided', 'i did', 'i led', 'i spoke', 'i built', 'i proposed'] },
      { id: 'result', label: 'Result', great: 'A measurable result and what changed.', cues: ['result', 'increased', 'reduced', '%', 'outcome', 'shipped'] },
      { id: 'learning', label: 'Reflection', great: 'What they learned and would do differently.', cues: ['learned', 'differently', 'next time', 'realised', 'mistake'] },
      COMMS
    ],
    followUps: ['What exactly did you do, as opposed to the team?', 'What was the measurable result?', 'What would you do differently now?']
  }
];

export const BEHAVIOURAL_QUESTIONS = [
  'Tell me about a product decision you made with incomplete data.',
  'Tell me about a time you disagreed with an engineer or designer. What happened?',
  'Describe a time you had to say no to a stakeholder.',
  'Tell me about something you built or shipped that failed. What did you learn?',
  'Why product management, and why now?'
];

export const roundById = (id: string) => ROUNDS.find((r) => r.id === id);

export interface Question {
  id: string;
  round: RoundId;
  text: string;
  caseSlug?: string;
  company?: string;
}

/** Case prompts first, then the question bank (reported, then practice) for the same round. */
export function questionsFor(round: RoundId): Question[] {
  const bank = QUESTIONS.filter((q) => q.type === round).map((q) => ({ id: q.id, round, text: q.text, company: q.company }));
  if (round === 'behavioural') return [...BEHAVIOURAL_QUESTIONS.map((text, i) => ({ id: `beh-${i}`, round, text })), ...bank];
  return [...CASES.filter((c) => c.type === round).map((c) => ({ id: c.slug, round, text: c.prompt, caseSlug: c.slug, company: c.company })), ...bank];
}
