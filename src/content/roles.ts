/** Role-specific guidance. Company names are examples of where such roles exist, not job listings. */

export interface Role {
  slug: string;
  title: string;
  oneLine: string;
  day: string[];
  rounds: string[];
  showOff: string[];
  cvBullets: string[];
  keywords: string[];
  portfolio: string;
  prep: { label: string; href: string }[];
  examples: string;
}

export const ROLES: Role[] = [
  {
    slug: 'apm',
    title: 'Associate PM (first PM role)',
    oneLine: 'For students and early career people breaking into product.',
    day: ['Own a small feature end to end with a senior PM nearby', 'Write specs, run stand-ups, chase decisions', 'Pull data, talk to users, write release notes'],
    rounds: ['Product sense', 'Estimation', 'Root cause', 'Behavioural', 'Sometimes SQL or an assignment'],
    showOff: ['Structured thinking out loud', 'Curiosity about users', 'Comfort with numbers', 'Evidence you ship things, even small ones'],
    cvBullets: ['Built a campus food pre-order app used by 1,200 students in 6 weeks; cut queue time at peak from 15 to 4 minutes.', 'Ran 18 user interviews for a fintech internship project and turned the findings into 3 prioritised features, 2 of which shipped.'],
    keywords: ['user research', 'product requirements', 'A/B test', 'SQL', 'roadmap', 'stakeholders', 'metrics'],
    portfolio: 'Redesign one flow of an app you use daily in the studio, with a brief and a review, plus one AI lab project.',
    prep: [{ label: 'What a PM actually does', href: '/learn/foundations' }, { label: 'Estimation concept', href: '/concepts/estimation' }, { label: 'Starter cases', href: '/cases' }, { label: 'Reported questions', href: '/questions' }],
    examples: 'Large Indian tech companies and fast-growing startups run APM or Product Analyst entry routes.'
  },
  {
    slug: 'growth-pm',
    title: 'Growth PM',
    oneLine: 'Owns acquisition, activation, retention and monetisation numbers.',
    day: ['Find the biggest leak in the funnel', 'Run experiments every week', 'Work closely with marketing and data'],
    rounds: ['Metrics', 'Root cause', 'Experiment design', 'Growth strategy'],
    showOff: ['Funnel and cohort fluency', 'Experiment design and reading results', 'Commercial sense'],
    cvBullets: ['Redesigned onboarding for 400k monthly sign-ups; lifted day 7 retention from 18% to 23% across 4 A/B tests.', 'Introduced a referral reward that drove 12% of new users at 40% lower cost than paid channels.'],
    keywords: ['activation', 'retention', 'cohort', 'experimentation', 'funnel', 'CAC', 'LTV', 'referral'],
    portfolio: 'An onboarding redesign in the studio plus a written experiment plan with sample size and guardrails.',
    prep: [{ label: 'Funnels', href: '/concepts/funnels' }, { label: 'Retention', href: '/concepts/retention-cohorts' }, { label: 'A/B testing', href: '/concepts/ab-testing' }, { label: 'Metrics cases', href: '/cases?type=metrics' }],
    examples: 'Consumer apps in food delivery, quick commerce, fintech and edtech hire growth PMs.'
  },
  {
    slug: 'fintech-pm',
    title: 'Fintech PM',
    oneLine: 'Payments, lending, cards, investing: products where trust and rules come first.',
    day: ['Work within RBI and partner bank rules', 'Design for failures: pending payments, disputes', 'Balance conversion against fraud and risk'],
    rounds: ['Product sense on money flows', 'Root cause on payment failures', 'Metrics with risk guardrails', 'Behavioural'],
    showOff: ['How UPI and cards actually work', 'Designing for trust and failure', 'Risk awareness'],
    cvBullets: ['Cut payment failure rate from 3.1% to 2.2% by routing retries to the healthiest bank channel, recovering about 40k payments a month.', 'Shipped a dispute flow for pending UPI payments that cut related support tickets 50% in 8 weeks.'],
    keywords: ['UPI', 'payments', 'success rate', 'risk', 'compliance', 'KYC', 'fraud', 'credit'],
    portfolio: 'A teardown of a payment flow, a redesign of its failure state, and an AI support bot project with safety tests.',
    prep: [{ label: 'UPI payment teardown', href: '/teardowns/upi-payment-moment' }, { label: 'Payments support bot', href: '/ai-lab' }, { label: 'Razorpay checkout metrics case', href: '/cases/razorpay-checkout-metrics' }],
    examples: 'Fintech companies such as Razorpay, PhonePe, CRED, Scapia, Groww and Paytm hire product managers.'
  },
  {
    slug: 'ai-pm',
    title: 'AI PM',
    oneLine: 'Builds features on top of models: judges quality, risk and cost.',
    day: ['Define what good output looks like and test for it', 'Decide where people stay in control', 'Track quality, cost and latency'],
    rounds: ['AI product sense', 'Evaluation and metrics', 'Trade-offs on cost and risk', 'Behavioural'],
    showOff: ['Writing and testing prompts', 'Evaluation thinking: precision, recall, test sets', 'Naming failure modes and safeguards', 'Cost per use'],
    cvBullets: ['Launched an AI reply assistant for support agents after building a 300-case test set; cut handling time 28% with no rise in escalations.', 'Reduced AI cost per conversation 60% by routing simple intents to a smaller model.'],
    keywords: ['LLM', 'evaluation', 'prompt', 'precision', 'recall', 'guardrails', 'latency', 'cost'],
    portfolio: 'Two AI lab projects with test results and a launch decision, plus a wireframe of the AI feature in the studio.',
    prep: [{ label: 'AI evaluation concept', href: '/concepts/ai-evals' }, { label: 'AI lab', href: '/ai-lab' }, { label: 'Building AI products path', href: '/learn/ai-products' }, { label: 'AI cases', href: '/cases?type=ai' }],
    examples: 'Enterprise software companies such as Sprinklr, Freshworks and Zoho, and most consumer apps, now hire for AI product work.'
  },
  {
    slug: 'marketplace-pm',
    title: 'Marketplace and delivery PM',
    oneLine: 'Food, quick commerce, home services, mobility: balancing two or three sides.',
    day: ['Balance customers, partners and delivery fleet', 'Work with operations daily', 'Watch unit economics closely'],
    rounds: ['Product sense with supply constraints', 'Root cause on delivery and orders', 'Unit economics', 'Strategy'],
    showOff: ['Thinking about every side of the marketplace', 'Ops empathy', 'Unit economics'],
    cvBullets: ['Introduced order batching in 2 cities; cut delivery cost per order 11% while keeping on-time rate above 92%.', 'Launched a partner earnings screen that reduced delivery partner churn 15% in a quarter.'],
    keywords: ['marketplace', 'supply', 'unit economics', 'delivery time', 'operations', 'contribution margin'],
    portfolio: 'The quick commerce teardown, a studio redesign of the partner side of a flow, and a unit economics note.',
    prep: [{ label: 'Unit economics', href: '/concepts/unit-economics' }, { label: 'Quick commerce teardown', href: '/teardowns/ten-minute-grocery' }, { label: 'Snabbit cases', href: '/cases/snabbit-arrival-metric' }],
    examples: 'Swiggy, Zomato, Blinkit, Zepto, Urban Company, Snabbit, Rapido and Porter run marketplace products.'
  },
  {
    slug: 'b2b-saas-pm',
    title: 'B2B SaaS and platform PM',
    oneLine: 'Software for businesses: buyers, users and admins are different people.',
    day: ['Talk to customers and sales every week', 'Write detailed specs with engineering', 'Plan pricing, packaging and integrations'],
    rounds: ['Product sense for business users', 'Prioritisation across customers', 'Pricing and strategy', 'Behavioural'],
    showOff: ['Separating buyer, user and admin needs', 'Saying no to custom requests', 'Pricing sense'],
    cvBullets: ['Built bulk import used by 70% of new accounts in month one; cut onboarding time from 9 days to 3.', 'Repackaged plans into 3 tiers; raised upgrades from the free plan 22% in two quarters.'],
    keywords: ['B2B', 'SaaS', 'onboarding', 'pricing', 'integrations', 'API', 'enterprise', 'churn'],
    portfolio: 'A Zoho or Freshworks-style onboarding redesign in the studio and a pricing tier note.',
    prep: [{ label: 'B2B metrics video', href: '/learn/metrics' }, { label: 'Freshworks pricing case', href: '/cases/freshworks-pricing-tiers' }, { label: 'Zoho onboarding case', href: '/cases/zoho-smb-onboarding' }],
    examples: 'Zoho, Freshworks, Sprinklr, Chargebee and many Indian SaaS startups hire B2B PMs.'
  }
];

export const roleBySlug = (s: string) => ROLES.find((r) => r.slug === s);

export const WEAK_PHRASES = ['responsible for', 'worked on', 'helped with', 'involved in', 'assisted', 'part of a team', 'various', 'etc'];
export const STRONG_VERBS = ['led', 'launched', 'built', 'shipped', 'designed', 'cut', 'reduced', 'increased', 'grew', 'drove', 'ran', 'owned', 'created', 'introduced', 'redesigned', 'improved', 'lifted', 'raised', 'analysed', 'analyzed', 'defined', 'delivered', 'negotiated', 'automated', 'scaled', 'won', 'started', 'set up', 'wrote', 'turned', 'saved', 'doubled', 'halved', 'repackaged', 'rebuilt', 'restructured', 'migrated', 'partnered', 'hired', 'mentored', 'managed', 'organised', 'organized', 'coordinated', 'implemented', 'developed', 'optimised', 'optimized', 'conducted', 'researched', 'tested', 'piloted', 'expanded', 'opened', 'secured', 'trained', 'prioritised', 'prioritized', 'interviewed', 'mapped', 'priced', 'identified', 'proposed', 'presented', 'established', 'streamlined', 'simplified', 'cleaned', 'tripled'];

/** Checks one CV bullet the way a hiring manager scans it. */
export function checkBullet(b: string) {
  const t = b.trim();
  const lower = t.toLowerCase();
  const words = t.split(/\s+/).filter(Boolean).length;
  const issues: string[] = [];
  if (!t) return { ok: false, issues: ['Empty'] };
  if (!STRONG_VERBS.some((v) => lower.startsWith(v))) issues.push('Start with a strong action verb (built, launched, cut, grew).');
  if (!/\d/.test(t)) issues.push('Add a number: users, %, time, money or scale.');
  if (words < 10) issues.push('Too short to show impact.');
  if (words > 32) issues.push('Too long; keep it to one or two lines.');
  const weak = WEAK_PHRASES.filter((w) => lower.includes(w));
  if (weak.length) issues.push(`Replace weak words: ${weak.join(', ')}.`);
  if (/[\u2014\u2013]/.test(t)) issues.push('Use a comma or a full stop instead of a long dash.');
  return { ok: issues.length === 0, issues };
}
