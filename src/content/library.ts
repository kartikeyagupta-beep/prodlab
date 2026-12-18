/**
 * The free library. Every link here was checked before it went in, and every
 * summary is our own words: we point people to the source, we never copy it.
 * YouTube items use the video id so the page can show a thumbnail and play it
 * in YouTube's own player; essays open on the author's site.
 */

export type ResourceKind = 'video' | 'essay' | 'lecture';

export interface Resource {
  id: string;
  kind: ResourceKind;
  title: string;
  source: string; // who made it
  url: string;
  youtubeId?: string;
  minutes?: number;
  /** Two or three sentences, ours, on why it is worth the time. */
  why: string;
  /** One thing to do after watching or reading. */
  tryThis: string;
}

export interface Path {
  slug: string;
  title: string;
  blurb: string;
  outcome: string;
  items: string[]; // resource ids, in order
  practice: { label: string; href: string };
}

const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;

export const RESOURCES: Resource[] = [
  // Foundations
  {
    id: 'good-pm-bad-pm',
    kind: 'essay',
    title: 'Good Product Manager / Bad Product Manager',
    source: 'Ben Horowitz and David Weiden, a16z',
    url: 'https://a16z.com/good-product-manager-bad-product-manager/',
    minutes: 8,
    why: 'A short training note written for a product team in the 1990s that still sets the bar for owning outcomes. Read it as a list of habits, not a job description.',
    tryThis: 'Pick three "good PM" habits and write one sentence each on how you showed it in a past project.'
  },
  {
    id: 'hire-a-pm',
    kind: 'essay',
    title: 'How to Hire a Product Manager',
    source: 'Ken Norton, Bring the Donuts',
    url: 'https://www.bringthedonuts.com/essays/productmanager.html',
    minutes: 11,
    why: 'The essay many interviewers have read, so it tells you what they are listening for: raw thinking ability, product instinct and the ability to lead without authority.',
    tryThis: 'Answer the essay\u2019s favourite question type out loud: pick a product you use daily and say what you would change and why.'
  },
  {
    id: 'four-big-risks',
    kind: 'essay',
    title: 'The Four Big Risks',
    source: 'Marty Cagan, SVPG',
    url: 'https://www.svpg.com/four-big-risks/',
    minutes: 6,
    why: 'Value, usability, feasibility and viability. A simple way to check any idea before you defend it in an interview or a review.',
    tryThis: 'Take one feature idea and write the riskiest assumption under each of the four risks.'
  },
  {
    id: 'stanford-pm-101',
    kind: 'lecture',
    title: 'Product Management 101: The Product Lifecycle',
    source: 'Stanford Online (free webinar)',
    url: 'https://learn.stanford.edu/Product-Mngmt-WBN-On-Demand.html',
    minutes: 54,
    why: 'Two experienced product leaders walk through how products move from idea to launch to growth. A good first hour if you are new to the role.',
    tryThis: 'Draw the lifecycle for a product you know and mark where it sits today.'
  },
  {
    id: 'yc-building-product',
    kind: 'video',
    title: 'Building Product',
    source: 'Michael Seibel, Y Combinator',
    url: yt('C27RVio2rOs'),
    youtubeId: 'C27RVio2rOs',
    why: 'How early teams decide what to build: talk to users, ship small, measure, repeat. The loop every PM case is really testing.',
    tryThis: 'Write the build, measure, learn loop for one feature you would add to an app you use.'
  },
  // Users and discovery
  {
    id: 'yc-talk-to-users',
    kind: 'video',
    title: 'How To Talk To Users',
    source: 'Gustaf Alstr\u00f6mer, Y Combinator',
    url: yt('z1iF1c8w5Lg'),
    youtubeId: 'z1iF1c8w5Lg',
    why: 'The questions that get real answers (what did you do last time) and the ones that get polite lies (would you use this). Directly useful in user research rounds.',
    tryThis: 'Write five interview questions about a problem, none of which mention your solution.'
  },
  {
    id: 'yc-user-interview',
    kind: 'video',
    title: 'How to Run a User Interview',
    source: 'Emmett Shear, How to Start a Startup (2014)',
    url: yt('lHs9hQBSoJU'),
    youtubeId: 'lHs9hQBSoJU',
    why: 'A practical lecture on running interviews: who to talk to, how to listen, and how to turn notes into decisions.',
    tryThis: 'Interview two people about how they order groceries and note one surprise from each.'
  },
  {
    id: 'yc-products-users-love',
    kind: 'video',
    title: 'How to Build Products Users Love',
    source: 'Kevin Hale, How to Start a Startup (2014)',
    url: yt('12D8zEdOPYo'),
    youtubeId: '12D8zEdOPYo',
    why: 'Why small details of the experience earn word of mouth, with concrete examples of delight that cost little to build.',
    tryThis: 'List three moments in an app you use where a small change would make you tell a friend.'
  },
  {
    id: 'pg-dont-scale',
    kind: 'essay',
    title: 'Do Things that Don\u2019t Scale',
    source: 'Paul Graham',
    url: 'https://paulgraham.com/ds.html',
    minutes: 20,
    why: 'Early products grow because their makers recruit and delight users by hand. A useful counterweight to answers that jump straight to automation.',
    tryThis: 'For a new feature, write the manual version you would run for the first 50 users.'
  },
  {
    id: 'yc-plan-mvp',
    kind: 'video',
    title: 'How to Plan an MVP',
    source: 'Michael Seibel, Y Combinator',
    url: yt('1hHMwLxN6EM'),
    youtubeId: '1hHMwLxN6EM',
    why: 'How to cut a product down to the smallest thing that tests the main assumption, and why a time box beats a feature list.',
    tryThis: 'Cut a feature you like down to a version you could ship in two weeks.'
  },
  // Metrics and growth
  {
    id: 'yc-measure-product',
    kind: 'video',
    title: 'How to Measure Your Product',
    source: 'Suhail Doshi, Y Combinator',
    url: yt('MABmQhOlmJA'),
    youtubeId: 'MABmQhOlmJA',
    why: 'The founder of an analytics company on picking the few numbers that matter, especially retention, and ignoring the rest.',
    tryThis: 'Pick a product and name its one number that best shows users getting value.'
  },
  {
    id: 'yc-consumer-metrics',
    kind: 'video',
    title: 'Consumer Startup Metrics',
    source: 'Y Combinator Startup School',
    url: yt('fdD4y4Civp4'),
    youtubeId: 'fdD4y4Civp4',
    minutes: 22,
    why: 'Acquisition, activation, retention and revenue for consumer apps, explained with the definitions interviewers expect.',
    tryThis: 'Write the formula for weekly retention for a food delivery app.'
  },
  {
    id: 'yc-b2b-metrics',
    kind: 'video',
    title: 'B2B Startup Metrics',
    source: 'Y Combinator Startup School',
    url: yt('_mKeVGSqQac'),
    youtubeId: '_mKeVGSqQac',
    minutes: 23,
    why: 'The business software version: revenue retention, churn, sales cycle. Useful for any SaaS or payments PM round.',
    tryThis: 'Explain net revenue retention to a friend in two sentences.'
  },
  {
    id: 'lenny-activation',
    kind: 'essay',
    title: 'How to determine your activation metric',
    source: 'Lenny Rachitsky, Lenny\u2019s Newsletter',
    url: 'https://www.lennysnewsletter.com/p/how-to-determine-your-activation-metric',
    why: 'A step by step way to find the moment a new user first gets value, with examples from well known software companies. The key test: it should drive retention, not just sit next to it.',
    tryThis: 'Propose an activation moment for a UPI payments app and say how you would check it.'
  },
  {
    id: 'firstround-pmf',
    kind: 'essay',
    title: 'How to measure product-market fit',
    source: 'First Round Review',
    url: 'https://review.firstround.com/how-to-measure-product-market-fit/',
    why: 'Covers the survey approach Sean Ellis made popular: ask users how they would feel if they could no longer use the product, and track the share who say very disappointed.',
    tryThis: 'Write the survey question and the one follow-up you would ask the very disappointed group.'
  },
  {
    id: 'yc-keep-users',
    kind: 'video',
    title: 'How To Keep Your Users',
    source: 'David Lieb, Y Combinator',
    url: yt('VNxBZ7ka5J0'),
    youtubeId: 'VNxBZ7ka5J0',
    why: 'Retention curves, what a flattening curve means, and why fixing retention comes before growth.',
    tryThis: 'Sketch a retention curve for a product you think has product-market fit, and one that does not.'
  },
  {
    id: 'yc-growth',
    kind: 'video',
    title: 'Growth for Startups',
    source: 'Gustaf Alstr\u00f6mer, Y Combinator',
    url: yt('6lY9CYIY4pQ'),
    youtubeId: '6lY9CYIY4pQ',
    why: 'Growth from someone who worked on it at Airbnb: retention first, then channels that fit the product.',
    tryThis: 'Name two growth channels for a new edtech app and say why each fits.'
  },
  {
    id: 'yc-pricing',
    kind: 'video',
    title: 'Startup Pricing 101',
    source: 'Kevin Hale, Y Combinator',
    url: yt('jwXlo9gy_k4'),
    youtubeId: 'jwXlo9gy_k4',
    why: 'Pricing as a product decision: value based pricing, tiers and why most teams charge too little.',
    tryThis: 'Design three pricing tiers for a resume review app and say who each is for.'
  },
  {
    id: 'eladgil-pm',
    kind: 'essay',
    title: 'Product management overview',
    source: 'Elad Gil, High Growth Handbook',
    url: 'https://growth.eladgil.com/book/chapter-7-product-management/product-management-overview/',
    why: 'How the PM role changes as a company grows, from founder-led product to a real product team.',
    tryThis: 'Write what the first PM at a 30-person startup should own in month one.'
  },
  // AI products
  {
    id: 'karpathy-software',
    kind: 'video',
    title: 'Software Is Changing (Again)',
    source: 'Andrej Karpathy, Y Combinator AI Startup School',
    url: yt('LCEmiRjPEtQ'),
    youtubeId: 'LCEmiRjPEtQ',
    minutes: 39,
    why: 'How language models change what software is, and why good AI products keep a person in the loop with easy ways to check and correct.',
    tryThis: 'Pick an AI feature you use and describe how it lets you verify its output.'
  },
  {
    id: 'ng-building-faster',
    kind: 'video',
    title: 'Building Faster with AI',
    source: 'Andrew Ng, Y Combinator',
    url: yt('RNJCfif1dPY'),
    youtubeId: 'RNJCfif1dPY',
    minutes: 43,
    why: 'When building gets cheap, deciding what to build and getting fast feedback become the bottleneck. That is the PM\u2019s job.',
    tryThis: 'Write how you would test an AI feature idea with users in one week.'
  },
  {
    id: 'yc-ai-moats',
    kind: 'video',
    title: 'The 7 Most Powerful Moats For AI Startups',
    source: 'Y Combinator',
    url: yt('bxBzsSsqQAM'),
    youtubeId: 'bxBzsSsqQAM',
    minutes: 45,
    why: 'What protects an AI product when the models are available to everyone. Useful for any strategy question on AI.',
    tryThis: 'Name the moat you would build for an AI tutor app in India.'
  },
  {
    id: 'yc-ai-prompting',
    kind: 'video',
    title: 'State-Of-The-Art Prompting For AI Agents',
    source: 'Y Combinator',
    url: yt('DL82mGde6wo'),
    youtubeId: 'DL82mGde6wo',
    minutes: 31,
    why: 'How teams write, test and improve prompts in production. AI PMs are increasingly expected to read and judge these.',
    tryThis: 'Write a three-line prompt for a support bot, then list two ways it could fail.'
  },
  {
    id: 'yc-vertical-agents',
    kind: 'video',
    title: 'Vertical AI Agents Could Be 10X Bigger Than SaaS',
    source: 'Y Combinator',
    url: yt('ASABxNenD_U'),
    youtubeId: 'ASABxNenD_U',
    why: 'An argument for AI agents built for one industry. Good material for a market or strategy round.',
    tryThis: 'Pick one Indian industry and describe an agent that would do a full job in it.'
  },
  // Design and launch
  {
    id: 'yc-design-convert',
    kind: 'video',
    title: 'Design Tips to Convert More Customers',
    source: 'Y Combinator Design Review',
    url: yt('tJTxDqjO4vg'),
    youtubeId: 'tJTxDqjO4vg',
    why: 'Real product pages reviewed live, with concrete fixes for clarity and conversion. Good training for teardown and redesign questions.',
    tryThis: 'Open a landing page you like and write three changes that would make its main action clearer.'
  },
  {
    id: 'yc-first-impression',
    kind: 'video',
    title: 'Does Your Startup Website Pass The First Impression Test?',
    source: 'Y Combinator Design Review',
    url: yt('pqwOL6YfRIo'),
    youtubeId: 'pqwOL6YfRIo',
    why: 'Whether a visitor understands what a product does in a few seconds. The same test applies to any first screen you design.',
    tryThis: 'Show a home screen to a friend for five seconds and ask what the product does.'
  },
  {
    id: 'yc-stripe-design',
    kind: 'video',
    title: 'Stripe Head of Design Katie Dill Reviews Startup Websites',
    source: 'Katie Dill and Aaron Epstein, Y Combinator',
    url: yt('DY5Z-uZ6ZMc'),
    youtubeId: 'DY5Z-uZ6ZMc',
    why: 'A design leader explains what she notices first and why. Useful for learning to give specific design feedback.',
    tryThis: 'Write feedback on one screen in the studio the way she does: what works, what confuses, one fix.'
  },
  {
    id: 'yc-dot-plots',
    kind: 'video',
    title: 'Dot Plots: How to Actually See What Your Users Are Doing',
    source: 'David Lieb, Y Combinator',
    url: yt('e5-6rEwzxLs'),
    youtubeId: 'e5-6rEwzxLs',
    why: 'A simple way to look at individual user behaviour over time instead of averages. A strong idea to bring into a metrics interview.',
    tryThis: 'Sketch a dot plot for ten users of an app you know and describe what pattern you would hope to see.'
  },
  {
    id: 'yc-best-launch',
    kind: 'video',
    title: 'The Best Way To Launch Your Startup',
    source: 'Kat Ma\u00f1alac, Y Combinator Startup School',
    url: yt('u36A-YTxiOw'),
    youtubeId: 'u36A-YTxiOw',
    why: 'Launching is a repeated activity, not one event. Directly useful for go-to-market questions.',
    tryThis: 'Write three small launches you could run for one feature over a month.'
  },
  {
    id: 'yc-launch-again',
    kind: 'video',
    title: 'How to Launch (Again and Again)',
    source: 'Kat Ma\u00f1alac, Y Combinator',
    url: yt('3xU050kMbHM'),
    youtubeId: '3xU050kMbHM',
    why: 'The companion talk: keep finding reasons and channels to launch as the product improves.',
    tryThis: 'Pick a feature you would ship and name the audience and channel for its launch.'
  },
  // More users, metrics, AI
  {
    id: 'yc-adora-product',
    kind: 'video',
    title: 'Building Product, Talking to Users, and Growing',
    source: 'Adora Cheung, How to Start a Startup (2014)',
    url: yt('1e4izfOsijE'),
    youtubeId: '1e4izfOsijE',
    why: 'A founder of a home services startup on learning from users by doing the work yourself. Close to many Indian marketplace cases.',
    tryThis: 'Write how you would spend one day doing the job of your product\u2019s service partner.'
  },
  {
    id: 'yc-groww',
    kind: 'video',
    title: 'Groww: If Your Customers Don\u2019t Love It or Hate It, You\u2019ve Already Lost',
    source: 'Y Combinator',
    url: yt('ObBAxL2dFzw'),
    youtubeId: 'ObBAxL2dFzw',
    why: 'A Y Combinator conversation with Groww, the Indian investing app. Useful context for any fintech product question in India.',
    tryThis: 'Write the one thing a first-time investor should feel after their first week on an investing app.'
  },
  {
    id: 'yc-real-pmf',
    kind: 'video',
    title: 'The Real Product Market Fit',
    source: 'Michael Seibel, Y Combinator',
    url: yt('FBOLk9s9Ci4'),
    youtubeId: 'FBOLk9s9Ci4',
    why: 'What product-market fit feels like in practice, beyond the survey. Pairs with the product-market fit concept page.',
    tryThis: 'Name one product you think has fit in India and the evidence you would point to.'
  },
  {
    id: 'yc-alex-growth',
    kind: 'video',
    title: 'Growth',
    source: 'Alex Schultz, How to Start a Startup (2014)',
    url: yt('vJqlG5ytLDs'),
    youtubeId: 'vJqlG5ytLDs',
    why: 'A growth leader on retention first, then the right growth channels. A classic for growth PM interviews.',
    tryThis: 'Draw the retention curve you would want to see before spending on acquisition.'
  },
  {
    id: 'yc-b2b-pricing',
    kind: 'video',
    title: 'How To Price For B2B',
    source: 'Tom Blomfield, Y Combinator Startup School',
    url: yt('4hjiRmgmHiU'),
    youtubeId: '4hjiRmgmHiU',
    why: 'Pricing software for businesses. Useful for B2B SaaS and pricing questions.',
    tryThis: 'Price a help desk tool for a 10-person and a 500-person company.'
  },
  {
    id: 'yc-ai-ideas',
    kind: 'video',
    title: 'How To Get AI Startup Ideas',
    source: 'Y Combinator',
    url: yt('TANaRNMbYgk'),
    youtubeId: 'TANaRNMbYgk',
    minutes: 43,
    why: 'Where useful AI products come from: real, repeated work people already do. Good input for AI product sense rounds.',
    tryThis: 'List three repetitive jobs at an Indian business that an AI agent could take over.'
  },
  {
    id: 'yc-ai-questions',
    kind: 'video',
    title: 'Ask These Questions Before Starting An AI Startup',
    source: 'Y Combinator',
    url: yt('DJjZzzPANBY'),
    youtubeId: 'DJjZzzPANBY',
    minutes: 40,
    why: 'Questions to test whether an AI idea is worth building. Works as a checklist for AI product interviews.',
    tryThis: 'Run one AI lab project idea through these questions before building it.'
  }

];

export const PATHS: Path[] = [
  {
    slug: 'foundations',
    title: 'What a PM actually does',
    blurb: 'The role, the habits interviewers listen for, and a way to test any idea.',
    outcome: 'You can explain the job in your own words and judge an idea against four risks.',
    items: ['good-pm-bad-pm', 'hire-a-pm', 'four-big-risks', 'stanford-pm-101', 'yc-building-product', 'eladgil-pm'],
    practice: { label: 'Try a product sense case', href: '/cases?type=product-sense' }
  },
  {
    slug: 'users',
    title: 'Users and discovery',
    blurb: 'Talk to users, find the real problem, and ship the smallest thing that tests it.',
    outcome: 'You can plan user interviews and cut an idea to a first version.',
    items: ['yc-talk-to-users', 'yc-user-interview', 'yc-products-users-love', 'yc-adora-product', 'pg-dont-scale', 'yc-plan-mvp'],
    practice: { label: 'Try a root cause case', href: '/cases?type=root-cause' }
  },
  {
    slug: 'metrics',
    title: 'Metrics and growth',
    blurb: 'Pick the numbers that matter, read retention, and grow on top of it.',
    outcome: 'You can choose a north star, define activation and diagnose a drop.',
    items: ['yc-measure-product', 'yc-consumer-metrics', 'yc-b2b-metrics', 'lenny-activation', 'firstround-pmf', 'yc-real-pmf', 'yc-keep-users', 'yc-growth', 'yc-alex-growth', 'yc-groww', 'yc-pricing', 'yc-b2b-pricing'],
    practice: { label: 'Try a metrics case', href: '/cases?type=metrics' }
  },
  {
    slug: 'ai-products',
    title: 'Building AI products',
    blurb: 'What changes when the product is a model: trust, checking, moats and speed.',
    outcome: 'You can scope an AI feature, name its failure modes and its moat.',
    items: ['karpathy-software', 'ng-building-faster', 'yc-ai-ideas', 'yc-ai-questions', 'yc-ai-moats', 'yc-ai-prompting', 'yc-vertical-agents'],
    practice: { label: 'Try an AI product case', href: '/cases?type=ai' }
  },
  {
    slug: 'design-launch',
    title: 'Design and launch',
    blurb: 'Judge a screen like a designer, see what users really do, and launch more than once.',
    outcome: 'You can critique a design specifically and plan a launch.',
    items: ['yc-first-impression', 'yc-design-convert', 'yc-stripe-design', 'yc-dot-plots', 'yc-best-launch', 'yc-launch-again'],
    practice: { label: 'Redesign a screen in the studio', href: '/studio' }
  }
];

export const resourceById = (id: string) => RESOURCES.find((r) => r.id === id);
export const pathBySlug = (slug: string) => PATHS.find((p) => p.slug === slug);
