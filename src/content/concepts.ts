/**
 * Concept lessons. Each one is short, written in our own words, and paired
 * with an interactive tool so the idea is learned by changing numbers, not by
 * reading. Every lesson ends with a quick check.
 */

export type ToolId = 'northstar' | 'funnel' | 'retention' | 'rice' | 'abtest' | 'unit' | 'fermi' | 'jtbd' | 'pmf' | 'precision';

export interface Check {
  q: string;
  options: string[];
  answer: number;
  why: string;
}

export interface Concept {
  slug: string;
  title: string;
  oneLine: string;
  minutes: number;
  body: string[];
  inInterviews: string;
  tool: ToolId;
  checks: Check[];
  related: { label: string; href: string }[];
}

export const CONCEPTS: Concept[] = [
  {
    slug: 'north-star-metric',
    title: 'North star metric',
    oneLine: 'The one number that best shows users getting value, which the whole team can move.',
    minutes: 8,
    body: [
      'A north star metric is the single number a product team agrees best captures the value users get. Revenue is usually a result of it, not the north star itself.',
      'A good one is close to the moment of value (an order delivered, a lesson finished), counts something users would want more of, and moves within weeks, so the team can learn from it.',
      'It never travels alone. Input metrics are the levers teams pull to move it. Guardrails are the numbers that must not get worse while it moves, such as delivery time, refunds or margin.'
    ],
    inInterviews: 'Expect "what is the north star for X?" or "how would you define success?". Say the goal first, then the value moment, then the metric, then one guardrail.',
    tool: 'northstar',
    checks: [
      { q: 'Which is the strongest north star for a food delivery app?', options: ['App downloads', 'Orders delivered on time per week', 'Total revenue', 'Restaurants listed'], answer: 1, why: 'It sits at the value moment and includes quality. Downloads and listings are inputs; revenue is an outcome.' },
      { q: 'Why add a guardrail?', options: ['To have more charts', 'So the north star cannot be pushed up in a harmful way', 'Because investors ask', 'To replace the north star'], answer: 1, why: 'Without guardrails a team can raise orders by, say, giving away margin or slowing deliveries.' }
    ],
    related: [{ label: 'Metrics cases', href: '/cases?type=metrics' }, { label: 'Measure your product (video)', href: '/learn/metrics' }]
  },
  {
    slug: 'funnels',
    title: 'Funnels and drop-off',
    oneLine: 'Every journey loses people at each step. Find the step that loses the most value.',
    minutes: 8,
    body: [
      'A funnel is the sequence of steps a user takes towards a goal: open app, view product, add to cart, pay. At each step some people leave.',
      'Step conversion is the share who move from one step to the next. Overall conversion is the share who make it from the first step to the last.',
      'The biggest percentage drop is not always the best place to work. Weigh the number of people lost, how fixable the step is, and how close it is to money.'
    ],
    inInterviews: 'Funnel numbers are a favourite: "here is a funnel, where would you work and why?". Compute step conversions out loud before choosing.',
    tool: 'funnel',
    checks: [
      { q: '10,000 view, 3,000 add to cart, 1,500 pay. What is cart to pay conversion?', options: ['15%', '30%', '50%', '10%'], answer: 2, why: '1,500 / 3,000 = 50%.' },
      { q: 'Why might you fix payment before product page even if product page drops more?', options: ['Payment is easier to measure', 'Users at payment have shown strong intent and fixes there often pay back faster', 'Product pages never matter', 'Because of SEO'], answer: 1, why: 'Late-stage users are close to money; small fixes there recover high-intent orders.' }
    ],
    related: [{ label: 'Root cause cases', href: '/cases?type=root-cause' }]
  },
  {
    slug: 'retention-cohorts',
    title: 'Retention and cohorts',
    oneLine: 'If the curve flattens, some users found lasting value. If it falls to zero, growth is a leaky bucket.',
    minutes: 10,
    body: [
      'A cohort is a group of users who started in the same period. Retention is the share of a cohort still active after N days or weeks.',
      'Plot it and look at the shape. Every product loses people early. What matters is whether the curve flattens. A flat tail means a core group gets lasting value.',
      'Compare cohorts over time. If newer cohorts retain better, the product is improving. If they retain worse, growth may be bringing in the wrong users.'
    ],
    inInterviews: 'Retention shows up in metrics and root cause rounds. Say which cohort, which activity counts as "active", and what the tail looks like.',
    tool: 'retention',
    checks: [
      { q: 'A retention curve keeps falling towards zero. What does that suggest?', options: ['Strong product-market fit', 'No group of users finds lasting value yet', 'Marketing is too good', 'Nothing'], answer: 1, why: 'A curve that never flattens means nobody sticks.' },
      { q: 'Newer cohorts retain worse than older ones. A likely cause?', options: ['The product got better', 'A new channel is bringing users who fit less well', 'Retention cannot change', 'Older users are bots'], answer: 1, why: 'Channel mix often changes who arrives, and so how many stay.' }
    ],
    related: [{ label: 'How to keep your users (video)', href: '/learn/metrics' }]
  },
  {
    slug: 'prioritisation-rice',
    title: 'Prioritisation with RICE',
    oneLine: 'Reach times impact times confidence, divided by effort. A way to argue, not a way to stop thinking.',
    minutes: 8,
    body: [
      'RICE scores each idea: Reach (how many people in a period), Impact (how much it helps each, often 0.25 to 3), Confidence (how sure you are, as a percentage), and Effort (person-weeks).',
      'Score = Reach x Impact x Confidence / Effort. It forces you to write assumptions down and compare ideas on the same scale.',
      'Use it to start the conversation. Strategy, risk and dependencies can still override the ranking, and you should say so out loud.'
    ],
    inInterviews: 'In prioritisation rounds, agree the goal first, score quickly, then make a call and name what you will not do.',
    tool: 'rice',
    checks: [
      { q: 'Reach 2,000, impact 1, confidence 50%, effort 2. RICE score?', options: ['500', '1,000', '2,000', '4,000'], answer: 0, why: '2,000 x 1 x 0.5 / 2 = 500.' },
      { q: 'When should you go against the RICE ranking?', options: ['Never', 'When strategy, risk or a dependency makes another item more important, and you say why', 'When you prefer a feature', 'When effort is low'], answer: 1, why: 'Scores support judgement; they do not replace it.' }
    ],
    related: [{ label: 'Prioritisation cases', href: '/cases?type=prioritisation' }]
  },
  {
    slug: 'ab-testing',
    title: 'A/B testing',
    oneLine: 'Show two versions to random groups, then check whether the difference is bigger than chance.',
    minutes: 10,
    body: [
      'An A/B test splits users randomly between the current version (control) and a change (variant), then compares a metric.',
      'Small samples produce noisy results. A difference is called statistically significant when it would rarely appear by chance alone, often judged at 95% confidence.',
      'Decide the metric, guardrails and sample size before starting. Stopping the moment the result looks good inflates false wins.'
    ],
    inInterviews: 'Expect "the test is up 2%, do you ship?". Ask about sample size, significance, guardrails and whether the effect holds across segments.',
    tool: 'abtest',
    checks: [
      { q: 'Why decide sample size before a test?', options: ['To save money', 'So you do not stop early on a lucky swing', 'Because tools require it', 'It does not matter'], answer: 1, why: 'Peeking and stopping early makes chance results look like wins.' },
      { q: 'Conversion is up and significant, but refunds rose. What do you do?', options: ['Ship', 'Treat refunds as a guardrail and investigate before shipping', 'Ignore refunds', 'Rerun until refunds fall'], answer: 1, why: 'A guardrail breach can wipe out the gain.' }
    ],
    related: [{ label: 'Metrics cases', href: '/cases?type=metrics' }]
  },
  {
    slug: 'unit-economics',
    title: 'Unit economics',
    oneLine: 'Does each order, ride or customer make or lose money once every cost is counted?',
    minutes: 10,
    body: [
      'Unit economics looks at one unit of the business, such as one order, and asks what it earns and what it costs.',
      'Contribution margin is what is left from that unit after variable costs: delivery, payment fees, discounts, support. Fixed costs like offices sit outside it.',
      'Many consumer apps in India grew with negative units. Interviewers want to see that you know which lever moves it: order value, take rate, delivery cost, or discounts.'
    ],
    inInterviews: 'Strategy and product sense answers get stronger when you check the unit: "this works only if average order value stays above X".',
    tool: 'unit',
    checks: [
      { q: 'Order value 400, commission 20%, delivery cost 45, discount 20. Contribution per order?', options: ['15', '35', '80', '-5'], answer: 0, why: '80 commission - 45 delivery - 20 discount = 15.' },
      { q: 'Which lever usually moves contribution fastest for a delivery app?', options: ['Logo redesign', 'Batching orders to cut delivery cost per order', 'More app screens', 'A new font'], answer: 1, why: 'Delivery cost is often the largest variable cost.' }
    ],
    related: [{ label: 'Strategy cases', href: '/cases?type=strategy' }]
  },
  {
    slug: 'estimation',
    title: 'Estimation',
    oneLine: 'Build the number from parts you can defend, then check it against something you know.',
    minutes: 8,
    body: [
      'Estimation questions test structure, not trivia. Start with a formula, choose the top-down (population based) or bottom-up (supply based) path, and state each assumption with a reason.',
      'Keep numbers round and do the arithmetic out loud. Split a segment only when it changes the answer a lot.',
      'Finish with a sense check: compare with a known anchor, or estimate the other way and see if the two meet.'
    ],
    inInterviews: 'Write the equation first. Interviewers forgive a wrong assumption; they do not forgive a missing structure.',
    tool: 'fermi',
    checks: [
      { q: 'What should come first in an estimation answer?', options: ['The final number', 'The formula you will use', 'A joke', 'The company\u2019s revenue'], answer: 1, why: 'Structure first lets the interviewer follow and correct you.' },
      { q: 'Your answer is 10 times bigger than a known anchor. What next?', options: ['Ignore the anchor', 'Find which assumption is off and adjust', 'Multiply by 10 again', 'Give up'], answer: 1, why: 'The sense check exists to catch exactly this.' }
    ],
    related: [{ label: 'Estimation cases', href: '/cases?type=estimation' }]
  },
  {
    slug: 'jobs-to-be-done',
    title: 'Jobs to be done',
    oneLine: 'People do not want your product. They want progress in a situation.',
    minutes: 7,
    body: [
      'Jobs to be done describes what a person is trying to get done in a specific situation, and why. The same person can have very different jobs at 8 am and 11 pm.',
      'A useful job statement: When [situation], I want to [motivation], so I can [outcome]. It keeps you away from demographics and close to real behaviour.',
      'Competition then includes anything that does the same job, including doing nothing or asking a friend.'
    ],
    inInterviews: 'In product sense rounds, a clear job statement for your chosen segment makes every later idea easy to judge.',
    tool: 'jtbd',
    checks: [
      { q: 'Which is a job statement?', options: ['Women aged 25 to 34', 'When my maid does not come, I want help within the hour so I can leave for work on time', 'A cleaning app', 'Users want more features'], answer: 1, why: 'It names a situation, a motivation and an outcome.' }
    ],
    related: [{ label: 'Product sense cases', href: '/cases?type=product-sense' }]
  },
  {
    slug: 'product-market-fit',
    title: 'Product-market fit',
    oneLine: 'When a clear group of users would be very disappointed to lose your product.',
    minutes: 7,
    body: [
      'Product-market fit is when a product satisfies a real market so well that demand pulls it forward. It shows up in retention, word of mouth and users who complain when it breaks.',
      'One widely used survey asks users how they would feel if they could no longer use the product. A large share answering "very disappointed" is a sign of fit; many teams use around 40% as a rough bar.',
      'Treat the survey as one signal next to retention, not a verdict. Then study the very disappointed group: who they are and what they love.'
    ],
    inInterviews: 'Useful in strategy and growth questions: "should we grow now?" depends on whether fit exists for a segment.',
    tool: 'pmf',
    checks: [
      { q: 'What do you do with the "very disappointed" group?', options: ['Ignore them', 'Study who they are and what they value, then find more people like them', 'Send them discounts', 'Remove them from data'], answer: 1, why: 'They show who the product is really for.' }
    ],
    related: [{ label: 'How to measure product-market fit', href: '/learn/metrics' }]
  },
  {
    slug: 'ai-evals',
    title: 'AI evaluation: precision and recall',
    oneLine: 'Every AI feature trades catching more cases against being wrong more often.',
    minutes: 10,
    body: [
      'Many AI features make a yes or no call: is this message spam, is this review fake, should this ticket go to a human. Each call can be right or wrong in two ways.',
      'Precision: of everything the model flagged, how much was right. Recall: of everything it should have flagged, how much it caught. Moving the threshold trades one for the other.',
      'Which one matters more is a product decision. Flagging fraud wants high recall; auto-sending replies to customers wants high precision. Write test cases before launch and measure both.'
    ],
    inInterviews: 'In AI product rounds, name the failure you fear most, pick the metric that guards against it, and say how you would test before launch.',
    tool: 'precision',
    checks: [
      { q: 'An AI auto-replies to customers. Which matters more?', options: ['Recall', 'Precision', 'Neither', 'Speed only'], answer: 1, why: 'A wrong public reply is costly; it is better to send fewer, correct replies and hand the rest to people.' },
      { q: 'Lowering the threshold usually does what?', options: ['Raises recall, lowers precision', 'Raises both', 'Lowers both', 'Nothing'], answer: 0, why: 'The model flags more, catching more true cases and more false ones.' }
    ],
    related: [{ label: 'AI project lab', href: '/ai-lab' }, { label: 'AI cases', href: '/cases?type=ai' }]
  }
];

export const conceptBySlug = (s: string) => CONCEPTS.find((c) => c.slug === s);
