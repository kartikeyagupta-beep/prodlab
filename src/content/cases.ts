/**
 * Thirty product cases set at Indian startups.
 *
 * Rules every case follows:
 * - Company context is limited to what the company says publicly about itself
 *   or what anyone can see by using the product. No internal data.
 * - Any number that is not public is marked illustrative and exists only so the
 *   case can be practised. It is not a claim about the company.
 * - The prompt is a practice question. It does not say the company has this
 *   problem or plan.
 */

export type CaseType = 'product-sense' | 'root-cause' | 'metrics' | 'estimation' | 'prioritisation' | 'strategy' | 'ai';
export type Level = 'Starter' | 'Core' | 'Stretch';

export interface Case {
  slug: string;
  title: string;
  company: string;
  type: CaseType;
  level: Level;
  minutes: number;
  prompt: string;
  context: string[];
  clarify: string[];
  approach: { step: string; detail: string }[];
  strong: string[];
  traps: string[];
  numbers?: { label: string; value: string }[]; // always illustrative
  followUps: string[];
}

export const CASE_TYPES: { id: CaseType; label: string; blurb: string }[] = [
  { id: 'product-sense', label: 'Product sense', blurb: 'Design or improve a product for a user and a goal.' },
  { id: 'root-cause', label: 'Root cause', blurb: 'A number moved. Find out why before you fix anything.' },
  { id: 'metrics', label: 'Metrics', blurb: 'Define success, pick a north star, design a dashboard.' },
  { id: 'estimation', label: 'Estimation', blurb: 'Size a market or a load with a clear, checkable structure.' },
  { id: 'prioritisation', label: 'Prioritisation', blurb: 'Too many ideas, too little time. Choose and defend.' },
  { id: 'strategy', label: 'Strategy', blurb: 'Enter, compete, price or partner. Think like the business.' },
  { id: 'ai', label: 'AI products', blurb: 'Scope an AI feature: value, failure modes, trust and cost.' }
];

export const typeLabel = (t: CaseType) => CASE_TYPES.find((c) => c.id === t)?.label ?? t;

const ILLUSTRATIVE = 'Illustrative numbers for practice, not company data.';
export const ILLUSTRATIVE_NOTE = ILLUSTRATIVE;

export const CASES: Case[] = [
  /* ---------------- Product sense ---------------- */
  {
    slug: 'swiggy-solo-diners',
    title: 'Design a better ordering experience for people eating alone',
    company: 'Swiggy',
    type: 'product-sense',
    level: 'Starter',
    minutes: 25,
    prompt: 'Swiggy wants more orders from people who eat alone, such as students and working professionals living by themselves. Design a product improvement for them.',
    context: ['Swiggy runs food delivery and Instamart, a quick commerce grocery service, in Indian cities.', 'Restaurants list menus built mostly around regular portions and combos.'],
    clarify: ['Is the goal more orders, larger orders, or more frequent customers?', 'Any city tier or price band to focus on?', 'Is this for the food app only or Instamart too?'],
    approach: [
      { step: 'Pick a segment', detail: 'Split solo diners by need: budget students, busy professionals, health-focused eaters. Choose one and say why (size, frequency, pain).' },
      { step: 'Map the journey', detail: 'Open app, browse, decide, check price, pay, wait, eat. Mark where a solo diner drops: minimum order value, portion size, delivery fee share.' },
      { step: 'List problems', detail: 'Portions too big, fees feel high on small baskets, too much choice at 9 pm, repeat ordering is slow.' },
      { step: 'Ideas', detail: 'Single-portion filter with restaurant-supplied mini meals; a weekly meal plan with saved slots; fee bundling for repeat small orders.' },
      { step: 'Choose and define', detail: 'Pick one, describe the first version, and name the metric: orders per solo user per week, with contribution margin as the guardrail.' }
    ],
    strong: ['Names one segment and sticks to it', 'Ties every idea to a step in the journey', 'Thinks about the restaurant side, not just the diner', 'Names a guardrail so the fix does not lose money'],
    traps: ['Listing ten features with no choice', 'Ignoring unit economics of small orders', 'Designing for everyone who eats alone at once'],
    followUps: ['Restaurants say small portions hurt their margins. What now?', 'How would you run the first test in one city?']
  },
  {
    slug: 'cred-first-time-card',
    title: 'Improve the experience for first-time credit card users',
    company: 'CRED',
    type: 'product-sense',
    level: 'Core',
    minutes: 30,
    prompt: 'Many young Indians are getting their first credit card. Design a CRED experience that helps first-time card users.',
    context: ['CRED lets members pay credit card bills and offers rewards for paying on time.', 'Membership has historically been aimed at people with good credit scores.'],
    clarify: ['What does success look like for CRED: new members, retention, or engagement?', 'Do first-time users qualify for membership today?', 'Any regulatory limits on what advice we can give?'],
    approach: [
      { step: 'Understand the user', detail: 'A first-time cardholder fears debt, misses due dates, and does not understand minimum due, interest-free period or credit score effects.' },
      { step: 'Pick the core problem', detail: 'Missed or partial payments are the costly mistake. Everything else is secondary.' },
      { step: 'Ideas', detail: 'A plain-language bill explainer; reminders tied to salary day; a "pay in full" nudge showing interest saved; a simple score tracker.' },
      { step: 'Choose', detail: 'The bill explainer plus salary-day reminders: cheapest to build, directly reduces missed payments.' },
      { step: 'Measure', detail: 'On-time full payment rate for new cardholders; guardrail: no drop in bill payment volume.' }
    ],
    strong: ['Starts from the user\u2019s fear and knowledge gap', 'Respects that financial advice has rules', 'Links the fix to CRED\u2019s business: on-time payers are its core members'],
    traps: ['Proposing a loan product as the answer', 'Forgetting that the card issuer, not CRED, sets interest and due dates'],
    followUps: ['How would you keep this from feeling like a lecture?', 'What would you build second and why?']
  },
  {
    slug: 'urban-company-trust',
    title: 'Help first-time customers trust a home service professional',
    company: 'Urban Company',
    type: 'product-sense',
    level: 'Core',
    minutes: 30,
    prompt: 'A first-time customer is about to book a professional to come into their home. Design features that make them comfortable booking.',
    context: ['Urban Company lists home services such as cleaning, repairs, salon at home and appliance service, done by professionals it trains and lists.'],
    clarify: ['Which service category: high-trust (salon at home) or low-trust (AC service)?', 'Where in the funnel do first-timers drop today?', 'Are we optimising for first booking or repeat?'],
    approach: [
      { step: 'Segment', detail: 'Pick women booking salon at home for the first time: trust and safety concerns are highest and repeat value is high.' },
      { step: 'Trust questions', detail: 'Who is coming, are they trained, what will it cost, what if something goes wrong, is it hygienic.' },
      { step: 'Ideas', detail: 'Professional profile with training badges and ratings; fixed price shown before booking; live arrival tracking; one-tap support during the visit; hygiene checklist shared after.' },
      { step: 'Choose', detail: 'Profile plus fixed upfront price: they answer the two biggest fears before payment.' },
      { step: 'Measure', detail: 'First booking conversion from service page; guardrail: cancellations within 24 hours.' }
    ],
    strong: ['Treats trust as a list of specific fears, each with an answer', 'Considers the professional\u2019s safety and dignity too', 'Picks a measurable point in the funnel'],
    traps: ['Saying "add reviews" and stopping', 'Ignoring the professional side of the marketplace'],
    followUps: ['A professional asks to hide their photo. How do you handle it?', 'How would this change for AC repair?']
  },
  {
    slug: 'meesho-first-order',
    title: 'Get a first-time online shopper to place an order',
    company: 'Meesho',
    type: 'product-sense',
    level: 'Starter',
    minutes: 25,
    prompt: 'Meesho attracts many people who have never shopped online. Design the first-order experience for them.',
    context: ['Meesho is an e-commerce app known for low prices and a large share of users outside the biggest cities.', 'It describes itself as charging zero commission to sellers.'],
    clarify: ['Who is the user: language, phone, payment habits?', 'Is cash on delivery available?', 'What happens after the first order matters too?'],
    approach: [
      { step: 'User', detail: 'A first-time shopper in a smaller town, on a low-cost Android phone, comfortable in a regional language, unsure about returns and online payment.' },
      { step: 'Barriers', detail: 'Language, fear of fraud, size and quality doubt, return hassle, slow data.' },
      { step: 'Ideas', detail: 'Regional language by default; real customer photos up front; size help with a simple fit question; cash on delivery clearly shown; return steps explained in one screen; light pages for slow networks.' },
      { step: 'Choose', detail: 'Language default plus a one-screen returns promise: removes the two biggest blockers.' },
      { step: 'Measure', detail: 'First-order conversion within 7 days of install; guardrail: return rate.' }
    ],
    strong: ['Designs for the real phone, network and language', 'Treats returns as a trust feature, not a cost only'],
    traps: ['Designing for a metro shopper', 'Pushing online payment before trust exists'],
    followUps: ['Return rates rise after your change. What do you do?']
  },
  {
    slug: 'rapido-women-riders',
    title: 'Make bike taxis work for women commuters',
    company: 'Rapido',
    type: 'product-sense',
    level: 'Stretch',
    minutes: 35,
    prompt: 'Design improvements that would make more women comfortable taking a bike taxi for their daily commute.',
    context: ['Rapido offers bike taxis, autos and cabs in Indian cities through its app.'],
    clarify: ['Daily commute or occasional trips?', 'Which cities and times of day?', 'Is offering women captains in scope?'],
    approach: [
      { step: 'User and job', detail: 'A working woman commuting 5 to 10 km at peak hours who wants speed without feeling unsafe or awkward.' },
      { step: 'Concerns', detail: 'Captain behaviour, route deviation, helmet hygiene, late-night availability, family worry.' },
      { step: 'Ideas', detail: 'Option to request a woman captain where supply exists; trip sharing with family by default; route deviation alerts; fresh helmet liner; saved commute with the same trusted captains.' },
      { step: 'Choose', detail: 'Default trip sharing plus route alerts: works in every city now, does not depend on supply.' },
      { step: 'Measure', detail: 'Share of rides by women riders and their 4-week retention; guardrail: incident reports.' }
    ],
    strong: ['Separates what works today from what needs supply', 'Thinks about the family as a stakeholder', 'Takes safety seriously without promising what cannot be guaranteed'],
    traps: ['Only proposing women captains without the supply question', 'Treating safety as a marketing message'],
    followUps: ['How would you recruit women captains, and what is the risk?']
  },

  /* ---------------- Root cause ---------------- */
  {
    slug: 'zomato-orders-drop',
    title: 'Orders dropped 8% week on week in one city',
    company: 'Zomato',
    type: 'root-cause',
    level: 'Starter',
    minutes: 25,
    prompt: 'Food delivery orders in one large city fell 8% this week compared with last week. Other cities are flat. Find the cause.',
    context: ['Zomato runs food delivery and restaurant discovery, and owns Blinkit for quick commerce.'],
    clarify: ['Is the drop in users ordering, or orders per user?', 'Sudden on one day or gradual?', 'Any app release, price or fee change, or local event?'],
    approach: [
      { step: 'Check the data', detail: 'Is tracking broken? Compare app analytics with payment records.' },
      { step: 'External', detail: 'Weather, festival, strike, local holiday, a competitor offer, a cricket final.' },
      { step: 'Internal', detail: 'App release in that city, fee or discount change, restaurant outages, delivery partner shortage.' },
      { step: 'Break it down', detail: 'Orders = sessions x conversion. Split by platform, new vs repeat users, restaurant clusters, time of day. Find the slice that moved.' },
      { step: 'Confirm and act', detail: 'Pick the most likely cause, say what data would prove it, and the fix.' }
    ],
    strong: ['Checks the data is right first', 'Uses a formula to split the drop', 'Moves from broad to narrow without guessing'],
    traps: ['Jumping to "a competitor launched an offer"', 'Listing causes with no order or test'],
    numbers: [{ label: 'Orders last week', value: '1,000,000 (illustrative)' }, { label: 'Orders this week', value: '920,000 (illustrative)' }],
    followUps: ['You find delivery times went up 6 minutes. What next?']
  },
  {
    slug: 'phonepe-failed-payments',
    title: 'UPI payment failures went up on Android',
    company: 'PhonePe',
    type: 'root-cause',
    level: 'Core',
    minutes: 30,
    prompt: 'Payment failure rate on Android rose from 2% to 3.5% over two days. iOS is unchanged. What happened?',
    context: ['PhonePe is a UPI payments app used for peer to peer and merchant payments in India.', 'UPI payments involve the app, the payer\u2019s bank, the payee\u2019s bank and the NPCI network.'],
    clarify: ['Which failure codes rose?', 'Any Android release in the window?', 'Is it all banks or a few?'],
    approach: [
      { step: 'Split by failure reason', detail: 'User errors (wrong PIN, insufficient balance), bank declines, timeouts, app crashes.' },
      { step: 'Split by layer', detail: 'App version, Android OS version, device maker, bank, merchant vs peer payments.' },
      { step: 'Hypotheses', detail: 'A new app version with a bug; one bank\u2019s server issue (would hit iOS too unless app-specific); an OS update changing background behaviour.' },
      { step: 'Narrow', detail: 'iOS flat means it is likely in the Android app or Android-specific device behaviour, not the banks.' },
      { step: 'Act', detail: 'Roll back or hotfix the release; tell users with retry guidance.' }
    ],
    strong: ['Uses the iOS comparison to rule out bank-side causes', 'Knows the parts of a UPI payment'],
    traps: ['Blaming NPCI without evidence', 'Ignoring user-error codes'],
    followUps: ['It is one bank on Android only. How is that possible?']
  },
  {
    slug: 'nykaa-cart-abandon',
    title: 'Cart abandonment rose after a checkout redesign',
    company: 'Nykaa',
    type: 'root-cause',
    level: 'Core',
    minutes: 25,
    prompt: 'After a checkout redesign, cart abandonment rose from 62% to 70%. The team wants to roll back. What do you do?',
    context: ['Nykaa sells beauty, personal care and fashion online and through stores.'],
    clarify: ['Was the redesign an A/B test or a full launch?', 'Which step lost the most users?', 'Any change in payment options or delivery fees at the same time?'],
    approach: [
      { step: 'Find the step', detail: 'Funnel the checkout: cart, address, delivery, payment, confirm. Compare old vs new by step.' },
      { step: 'Segments', detail: 'New vs returning, app vs web, cash on delivery vs prepaid, device type.' },
      { step: 'Hypotheses', detail: 'A field now required; delivery fee shown later and as a surprise; slower page load; a payment option moved.' },
      { step: 'Decide', detail: 'Roll back only if no single fix is clear in a day; otherwise fix the step and test again.' }
    ],
    strong: ['Asks if it was tested', 'Finds the exact step before proposing a fix', 'Makes a clear call on rollback'],
    traps: ['Rolling back without learning why', 'Treating abandonment as one number'],
    followUps: ['The drop is only on cash on delivery orders. Why?']
  },
  {
    slug: 'groww-sip-cancellations',
    title: 'SIP cancellations doubled in a month',
    company: 'Groww',
    type: 'root-cause',
    level: 'Stretch',
    minutes: 30,
    prompt: 'Monthly SIP cancellations on the app doubled last month. Figure out why and what Groww should do.',
    context: ['Groww is an investing app for stocks, mutual funds and more.', 'A SIP is a systematic investment plan: a fixed amount invested every month.'],
    clarify: ['Cancellations or pauses?', 'New investors or long-time ones?', 'What did the market do last month?'],
    approach: [
      { step: 'Market first', detail: 'A falling market often triggers cancellations. Check if peers saw the same.' },
      { step: 'Segment', detail: 'By investor tenure, fund type, SIP amount, city tier. Market-driven panic hits newer investors most.' },
      { step: 'Product changes', detail: 'Any new cancel flow, payment mandate issue, or bank auto-debit failures shown as cancellations?' },
      { step: 'Respond', detail: 'If market-driven: pause option instead of cancel, plain education on long-term investing within the rules. If product-driven: fix it.' }
    ],
    strong: ['Separates market behaviour from product problems', 'Offers a pause instead of only fighting cancels', 'Stays within what an app may say about investing'],
    traps: ['Promising returns in a retention message', 'Ignoring auto-debit failures'],
    followUps: ['How do you measure if a pause option helped?']
  },
  {
    slug: 'blinkit-delivery-time',
    title: 'Average delivery time rose by 3 minutes',
    company: 'Blinkit',
    type: 'root-cause',
    level: 'Core',
    minutes: 25,
    prompt: 'Blinkit\u2019s average delivery time in one city went up by 3 minutes this month. Diagnose it.',
    context: ['Blinkit delivers groceries and everyday items in minutes from nearby dark stores.'],
    clarify: ['Average hides spread: is it all orders or a long tail?', 'Which part of the time: packing, waiting for a rider, or travel?', 'New stores or new areas added?'],
    approach: [
      { step: 'Split the time', detail: 'Order to pick, pick to pack, pack to rider pickup, travel. Find the stage that grew.' },
      { step: 'Split by place and time', detail: 'Store, pin code, hour of day. A few stores or peak hours often explain an average.' },
      { step: 'Causes by stage', detail: 'Packing: bigger baskets, new staff, stock-outs. Rider wait: fewer riders, rain. Travel: wider coverage area, traffic, road work.' },
      { step: 'Fix', detail: 'Match the fix to the stage, and check customer impact: did conversion or ratings drop?' }
    ],
    strong: ['Breaks delivery into stages', 'Looks at the distribution, not only the average', 'Checks whether customers noticed'],
    traps: ['Blaming traffic without data', 'Missing that new areas raise the average by design'],
    followUps: ['It is only in two new stores. Is that a problem?']
  },

  /* ---------------- Metrics ---------------- */
  {
    slug: 'zepto-cafe-success',
    title: 'Define success for a cafe inside a quick commerce app',
    company: 'Zepto',
    type: 'metrics',
    level: 'Core',
    minutes: 25,
    prompt: 'Zepto offers Zepto Cafe, ready-to-eat food and drinks delivered quickly. How would you define and measure success for it?',
    context: ['Zepto is a quick commerce app delivering groceries and essentials from dark stores.', 'Zepto Cafe sells snacks and beverages prepared for fast delivery.'],
    clarify: ['Is the goal new users, more orders from existing users, or profit?', 'Does Cafe share riders and stores with grocery?'],
    approach: [
      { step: 'Goal', detail: 'Raise order frequency of existing users by adding a daily-use category.' },
      { step: 'North star', detail: 'Weekly Cafe orders per active Zepto user.' },
      { step: 'Inputs', detail: 'Cafe discovery rate, conversion on Cafe page, repeat rate within 7 days, prep plus delivery time.' },
      { step: 'Guardrails', detail: 'Grocery delivery time must not worsen; food quality ratings; contribution margin per Cafe order.' },
      { step: 'Read it', detail: 'Check whether Cafe adds orders or replaces grocery orders (cannibalisation).' }
    ],
    strong: ['Picks one north star tied to a goal', 'Names guardrails that protect the core business', 'Checks cannibalisation'],
    traps: ['Ten metrics with no hierarchy', 'Only counting Cafe revenue'],
    followUps: ['Cafe orders rise but grocery orders fall. Success or not?']
  },
  {
    slug: 'apna-north-star',
    title: 'Pick a north star for a jobs app',
    company: 'Apna',
    type: 'metrics',
    level: 'Starter',
    minutes: 20,
    prompt: 'Apna connects job seekers with employers. What should its north star metric be, and why?',
    context: ['Apna is a jobs and networking app used widely by job seekers in India.'],
    clarify: ['Who pays: employers or job seekers?', 'Which side is harder to grow?'],
    approach: [
      { step: 'Value moment', detail: 'Value happens when a job seeker and employer connect and a hire happens.' },
      { step: 'Candidates', detail: 'Applications (easy to inflate), interviews scheduled (closer), hires (best but slow to measure).' },
      { step: 'Choose', detail: 'Weekly interviews scheduled through the app: close to value, measurable quickly.' },
      { step: 'Support', detail: 'Applications per job, employer response rate, time to first response; guardrail: spam reports.' }
    ],
    strong: ['Explains why applications are a weak north star', 'Balances both sides of the marketplace'],
    traps: ['Choosing downloads or registrations'],
    followUps: ['How would you measure hires if employers do not report them?']
  },
  {
    slug: 'swiggy-instamart-dashboard',
    title: 'Design the weekly dashboard for a dark store manager',
    company: 'Swiggy Instamart',
    type: 'metrics',
    level: 'Core',
    minutes: 25,
    prompt: 'Design the weekly dashboard an Instamart dark store manager should look at.',
    context: ['Instamart delivers groceries quickly from dark stores in Indian cities.'],
    clarify: ['What decisions does the store manager control?', 'One store or a cluster?'],
    approach: [
      { step: 'Decisions first', detail: 'Staffing, stock ordering, picking process, rider coordination.' },
      { step: 'Metrics by decision', detail: 'Orders per hour by slot; pick time; fill rate (orders fully fulfilled); stock-outs of top items; wastage of perishables; rider wait time.' },
      { step: 'Layout', detail: 'Top: orders, fill rate, on-time rate vs target. Middle: slot heatmap. Bottom: top stock-outs and wastage.' },
      { step: 'Alerts', detail: 'Flag only what needs action this week.' }
    ],
    strong: ['Starts from decisions, not data', 'Includes wastage, which store managers control'],
    traps: ['Putting company-level metrics on a store dashboard'],
    followUps: ['Which one number would you send by message every morning?']
  },
  {
    slug: 'razorpay-checkout-metrics',
    title: 'Measure the health of a payment checkout product',
    company: 'Razorpay',
    type: 'metrics',
    level: 'Stretch',
    minutes: 30,
    prompt: 'You own the checkout product that merchants embed to accept payments. What metrics tell you it is healthy?',
    context: ['Razorpay provides payment products for businesses in India, including a checkout that merchants add to their sites and apps.'],
    clarify: ['Who is the customer: the merchant, the shopper, or both?', 'Is revenue per transaction or per merchant?'],
    approach: [
      { step: 'Two customers', detail: 'Merchants want high success rates and easy setup. Shoppers want fast, trusted payment.' },
      { step: 'Core', detail: 'Payment success rate by method (UPI, cards, netbanking, wallets).' },
      { step: 'Supporting', detail: 'Checkout load time, drop-off at method selection, saved method usage, merchant integration time, merchant churn.' },
      { step: 'Guardrails', detail: 'Fraud rate, chargebacks, support tickets per thousand payments.' }
    ],
    strong: ['Treats success rate as the core and splits it by method', 'Includes merchant-side health'],
    traps: ['Only measuring payment volume, which mostly reflects merchants\u2019 own growth'],
    followUps: ['Success rate drops only for one card network. What do you do?']
  },

  /* ---------------- Estimation ---------------- */
  {
    slug: 'upi-daily-chai',
    title: 'How many UPI payments are made for tea in India each day?',
    company: 'UPI (market)',
    type: 'estimation',
    level: 'Starter',
    minutes: 15,
    prompt: 'Estimate the number of UPI payments made at tea stalls in India on a typical day.',
    context: ['UPI is India\u2019s real-time payments system, widely used at small shops through QR codes.'],
    clarify: ['Tea stalls only, or cafes too?', 'Paid by the drinker each time?'],
    approach: [
      { step: 'Structure', detail: 'Urban adults x share who drink tea outside daily x cups per day x share paid by UPI.' },
      { step: 'Assumptions', detail: 'State each number and why. Urban and rural behaviour differ; split them if time allows.' },
      { step: 'Calculate', detail: 'Do the arithmetic out loud and round sensibly.' },
      { step: 'Sense check', detail: 'Compare with a known anchor, for example total daily UPI transactions, if you know it.' }
    ],
    strong: ['Clear formula before numbers', 'States assumptions with reasons', 'Sense-checks the answer'],
    traps: ['Precision without structure', 'Forgetting shared payments (one person pays for friends)'],
    numbers: [{ label: 'Share of tea stall payments by UPI', value: '40% in cities (illustrative)' }],
    followUps: ['How would the answer change in five years?']
  },
  {
    slug: 'irctc-peak-load',
    title: 'Estimate peak booking requests for Tatkal at 10 am',
    company: 'IRCTC (market)',
    type: 'estimation',
    level: 'Core',
    minutes: 20,
    prompt: 'Tatkal train booking opens at a fixed time each morning. Estimate the booking attempts in the first minute.',
    context: ['IRCTC runs online train ticket booking for Indian Railways. Tatkal is a quota of tickets that opens a day before travel.'],
    clarify: ['AC and non-AC open at different times; which one?', 'Attempts or successful bookings?'],
    approach: [
      { step: 'Supply side', detail: 'Trains per day x Tatkal seats per train gives the ceiling on successful bookings.' },
      { step: 'Demand side', detail: 'People trying = several times the seats; each tries multiple times and from multiple devices.' },
      { step: 'Concentrate', detail: 'Share of attempts in the first minute.' },
      { step: 'Use it', detail: 'Turn attempts per minute into requests per second for capacity planning.' }
    ],
    strong: ['Uses supply as a ceiling', 'Accounts for retries', 'Converts to a number an engineer can use'],
    traps: ['Mixing attempts and bookings'],
    followUps: ['What product change would cut the peak load in half?']
  },
  {
    slug: 'lenskart-tier2-market',
    title: 'Size the market for prescription eyewear in tier 2 cities',
    company: 'Lenskart',
    type: 'estimation',
    level: 'Core',
    minutes: 20,
    prompt: 'Estimate the annual market for prescription glasses in India\u2019s tier 2 cities, in rupees.',
    context: ['Lenskart sells eyewear online and through a large network of stores in India.'],
    clarify: ['Frames plus lenses, or lenses only?', 'Which cities count as tier 2?'],
    approach: [
      { step: 'People', detail: 'Tier 2 population x share needing vision correction x share who wear glasses.' },
      { step: 'Frequency', detail: 'Replacement cycle in years gives purchases per year.' },
      { step: 'Price', detail: 'Average spend per pair, split by price band.' },
      { step: 'Total and check', detail: 'Multiply, then compare with how many stores the market could support.' }
    ],
    strong: ['Separates need from purchase', 'Uses replacement cycle'],
    traps: ['Counting everyone who needs glasses as a buyer every year'],
    followUps: ['Which number in your estimate are you least sure of, and how would you check it?']
  },
  {
    slug: 'physicswallah-batch-servers',
    title: 'How many live class viewers at the same time?',
    company: 'PhysicsWallah',
    type: 'estimation',
    level: 'Stretch',
    minutes: 20,
    prompt: 'Estimate peak concurrent viewers for live classes on an exam-prep app the evening before a major entrance exam season.',
    context: ['PhysicsWallah offers online and offline test preparation, including live classes.'],
    clarify: ['Which exams?', 'Live only or recorded too?'],
    approach: [
      { step: 'Students', detail: 'Exam takers x share preparing with this app x share in a live batch.' },
      { step: 'Behaviour', detail: 'Share attending live on a peak evening, and overlap of class slots.' },
      { step: 'Peak', detail: 'Concurrent = attendees in the busiest slot.' },
      { step: 'Use it', detail: 'Bandwidth = viewers x bitrate. Note how a lower default quality changes cost.' }
    ],
    strong: ['Turns the estimate into infrastructure cost'],
    traps: ['Ignoring that classes are spread over slots'],
    followUps: ['How would you cut streaming cost without hurting learning?']
  },

  /* ---------------- Prioritisation ---------------- */
  {
    slug: 'zerodha-roadmap',
    title: 'Pick one of four features for a trading app',
    company: 'Zerodha',
    type: 'prioritisation',
    level: 'Core',
    minutes: 25,
    prompt: 'You have one quarter. Options: price alerts on more instruments, a simpler beginner mode, faster order placement, and a family account view. Which do you build first?',
    context: ['Zerodha is a stockbroker whose Kite platform is used for trading and investing in India.'],
    clarify: ['What is the company goal this year?', 'Who are the users we care most about now?', 'Any regulatory deadlines?'],
    approach: [
      { step: 'Goal', detail: 'Agree the goal first, for example retain active traders or grow new investors.' },
      { step: 'Score', detail: 'For each: users affected, impact on the goal, confidence, effort, risk.' },
      { step: 'Risk lens', detail: 'Order speed touches reliability: high impact, high risk. Beginner mode affects many users but may add support load.' },
      { step: 'Decide', detail: 'Choose, explain what you are not doing and when you would revisit.' }
    ],
    strong: ['Anchors on a goal before scoring', 'Says clearly what will not be built', 'Weighs risk, not just impact'],
    traps: ['Using a framework mechanically with made-up scores', 'Choosing everything'],
    followUps: ['The CEO prefers a different option. How do you respond?']
  },
  {
    slug: 'practo-backlog',
    title: 'Too many requests from doctors and patients',
    company: 'Practo',
    type: 'prioritisation',
    level: 'Starter',
    minutes: 20,
    prompt: 'Doctors want better schedule tools; patients want faster appointment confirmation; sales wants a new clinic dashboard. Prioritise.',
    context: ['Practo helps people find doctors, book appointments and talk to doctors online, and offers software for clinics.'],
    clarify: ['Which side drives revenue?', 'Which problem causes the most lost bookings?'],
    approach: [
      { step: 'Link to outcomes', detail: 'Slow confirmation loses patients; poor schedules cause it; the dashboard helps sell.' },
      { step: 'Find the chain', detail: 'Schedule tools may fix confirmation speed. One project could solve two requests.' },
      { step: 'Decide', detail: 'Build schedule tools that enable instant confirmation; defer the dashboard with a date.' }
    ],
    strong: ['Spots that two requests share a root cause'],
    traps: ['Ranking by who shouts loudest'],
    followUps: ['How do you tell sales their request is deferred?']
  },
  {
    slug: 'cars24-sell-flow',
    title: 'Where to invest: inspection, pricing or payment?',
    company: 'Cars24',
    type: 'prioritisation',
    level: 'Core',
    minutes: 25,
    prompt: 'Car sellers drop off at three steps: booking an inspection, accepting the price offer, and waiting for payment. You can fix one this quarter. Which one?',
    context: ['Cars24 buys and sells used cars, with inspections and online listing.'],
    clarify: ['Drop-off rate at each step?', 'Cost of each fix?', 'Is the goal more cars bought or better margins?'],
    approach: [
      { step: 'Funnel math', detail: 'Lost sellers at each step x value per car. The biggest absolute loss is the candidate.' },
      { step: 'Controllability', detail: 'Price acceptance depends on the market; payment speed is fully in our control.' },
      { step: 'Decide', detail: 'Pick the step with the most recoverable value per unit of effort.' }
    ],
    strong: ['Does funnel math', 'Weighs what the team can actually control'],
    traps: ['Choosing the lowest conversion step without looking at volume'],
    numbers: [
      { label: 'Inspection booked to done', value: '70% (illustrative)' },
      { label: 'Offer accepted', value: '45% (illustrative)' },
      { label: 'Payment completed on time', value: '90% (illustrative)' }
    ],
    followUps: ['What would change your decision?']
  },
  {
    slug: 'bookmyshow-features',
    title: 'Three ideas for a ticketing app, one team',
    company: 'BookMyShow',
    type: 'prioritisation',
    level: 'Starter',
    minutes: 20,
    prompt: 'Ideas: group booking with split payment, better seat previews, and a watchlist for upcoming releases. Prioritise for the next quarter.',
    context: ['BookMyShow sells tickets for movies, live events and more in India.'],
    clarify: ['What is the goal: more tickets per order, more orders, or retention?'],
    approach: [
      { step: 'Goal', detail: 'Pick one goal and say why.' },
      { step: 'Size', detail: 'Share of bookings that are group bookings; how often users return between releases.' },
      { step: 'Choose', detail: 'If tickets per order: group booking. If retention: watchlist with release alerts.' }
    ],
    strong: ['Shows that the answer depends on the goal'],
    traps: ['Picking the most fun feature'],
    followUps: ['How would you test group booking cheaply first?']
  },

  /* ---------------- Strategy ---------------- */
  {
    slug: 'swiggy-tier3-entry',
    title: 'Should a food delivery app expand to smaller towns?',
    company: 'Swiggy',
    type: 'strategy',
    level: 'Stretch',
    minutes: 35,
    prompt: 'Should Swiggy push harder into tier 3 towns? Make a recommendation.',
    context: ['Swiggy operates food delivery and quick commerce across many Indian cities.'],
    clarify: ['What is the goal: growth or profit?', 'Any target timeline?'],
    approach: [
      { step: 'Demand', detail: 'Order frequency, average order value and willingness to pay delivery fees in smaller towns.' },
      { step: 'Supply', detail: 'Restaurant density and quality, delivery partner availability.' },
      { step: 'Economics', detail: 'Per-order economics with lower order values and shorter distances.' },
      { step: 'Options', detail: 'Full launch, lighter model (fewer restaurants, fixed slots), or wait.' },
      { step: 'Recommend', detail: 'Choose, with the test that would prove or kill it.' }
    ],
    strong: ['Covers demand, supply and economics', 'Offers a lighter model instead of yes or no', 'Ends with a test'],
    traps: ['Saying "huge untapped market" without economics'],
    followUps: ['A local competitor charges no delivery fee. How do you respond?']
  },
  {
    slug: 'meesho-pricing-sellers',
    title: 'Should a zero-commission marketplace start charging sellers?',
    company: 'Meesho',
    type: 'strategy',
    level: 'Stretch',
    minutes: 30,
    prompt: 'Meesho says it charges sellers zero commission. Should it ever charge? Argue a position.',
    context: ['Meesho describes itself as charging zero commission to sellers, and earns from other sources such as advertising and services.'],
    clarify: ['Is the question about now or in the future?', 'What are the current revenue sources?'],
    approach: [
      { step: 'Why zero works', detail: 'Draws many small sellers, keeps prices low, which draws price-sensitive buyers.' },
      { step: 'Risks of charging', detail: 'Sellers raise prices or leave; buyers follow; a competitor gains.' },
      { step: 'Alternatives', detail: 'Ads, paid tools, logistics services, which charge only sellers who choose them.' },
      { step: 'Position', detail: 'Keep zero commission and grow optional paid services, with a trigger for when to rethink.' }
    ],
    strong: ['Explains the flywheel', 'Offers options beyond yes or no'],
    traps: ['Treating commission as the only lever'],
    followUps: ['What data would make you change your mind?']
  },
  {
    slug: 'khatabook-new-product',
    title: 'What should a merchant app build next?',
    company: 'Khatabook',
    type: 'strategy',
    level: 'Core',
    minutes: 30,
    prompt: 'Khatabook helps small merchants keep records. Recommend the next product line it should build.',
    context: ['Khatabook offers a digital ledger app for small businesses to record credit and payments.'],
    clarify: ['Which merchants: kirana stores, wholesalers, service businesses?', 'Revenue or engagement goal?'],
    approach: [
      { step: 'What merchants struggle with', detail: 'Collecting dues, managing stock, accepting payments, getting working capital, filing taxes.' },
      { step: 'Right to win', detail: 'The ledger already knows who owes what. That data helps with collections and credit.' },
      { step: 'Options', detail: 'Collections reminders with payment links; inventory; lending with partners.' },
      { step: 'Recommend', detail: 'Pick one, explain the right to win, the risk (credit risk, regulation) and the first test.' }
    ],
    strong: ['Uses existing data as the right to win', 'Names regulation as a risk for lending'],
    traps: ['Recommending lending without the risk discussion'],
    followUps: ['How would you price it?']
  },
  {
    slug: 'licious-quick-commerce',
    title: 'Respond to quick commerce selling meat in minutes',
    company: 'Licious',
    type: 'strategy',
    level: 'Core',
    minutes: 30,
    prompt: 'Quick commerce apps now sell fresh meat with very fast delivery. How should a specialist D2C meat brand respond?',
    context: ['Licious sells fresh meat and seafood online in Indian cities and positions itself on quality and freshness.'],
    clarify: ['Is Licious losing customers, or is this a forecast?', 'Does it sell on quick commerce apps today?'],
    approach: [
      { step: 'Customer view', detail: 'Who values speed most, who values quality and range most.' },
      { step: 'Options', detail: 'Match speed; double down on quality and range; sell through quick commerce as a channel; mix.' },
      { step: 'Trade-offs', detail: 'Speed needs dark stores near customers: costly. Selling through others loses customer data and margin.' },
      { step: 'Recommend', detail: 'Choose a mix with a clear reason and a metric to watch.' }
    ],
    strong: ['Treats quick commerce as both a threat and a possible channel'],
    traps: ['Matching speed without counting the cost'],
    followUps: ['What would you measure to know it is working?']
  },

  /* ---------------- AI products ---------------- */
  {
    slug: 'swiggy-ai-ordering',
    title: 'Design an AI assistant that helps decide what to eat',
    company: 'Swiggy',
    type: 'ai',
    level: 'Core',
    minutes: 30,
    prompt: 'Design an AI assistant inside a food delivery app that helps users decide what to order. Cover value, risks and how you would measure it.',
    context: ['Swiggy runs food delivery across Indian cities with a large range of restaurants.'],
    clarify: ['Chat, voice, or a smarter feed?', 'Is the goal faster decisions or bigger orders?'],
    approach: [
      { step: 'Problem', detail: 'Decision fatigue: users scroll for minutes and sometimes leave without ordering.' },
      { step: 'Design', detail: 'Ask two or three questions (budget, mood, diet), suggest three options with reasons, one tap to add.' },
      { step: 'Failure modes', detail: 'Wrong dietary info (allergies, veg), made-up dishes, prices out of date, slow replies.' },
      { step: 'Safeguards', detail: 'Only suggest real menu items from live data; never claim allergy safety; show price from the menu, not the model.' },
      { step: 'Measure', detail: 'Time to order and conversion for assistant users vs a holdout; guardrail: wrong-item complaints.' }
    ],
    strong: ['Grounds the model in live menu data', 'Names concrete failure modes and fixes', 'Uses a holdout to measure'],
    traps: ['Saying "use AI to personalise" with no design', 'Ignoring dietary and allergy risk'],
    followUps: ['The model costs too much per conversation. What do you change?']
  },
  {
    slug: 'unacademy-ai-tutor',
    title: 'An AI doubt solver for exam preparation',
    company: 'Unacademy',
    type: 'ai',
    level: 'Stretch',
    minutes: 30,
    prompt: 'Design an AI doubt-solving feature for students preparing for competitive exams.',
    context: ['Unacademy offers online courses and test preparation for Indian exams.'],
    clarify: ['Which subjects? Maths answers can be checked; essays cannot.', 'Free or paid users?'],
    approach: [
      { step: 'Job', detail: 'A student stuck on a problem at night wants to understand, not just see the answer.' },
      { step: 'Design', detail: 'Photo of the question, step by step hints first, full solution on request, link to the matching lesson.' },
      { step: 'Risk', detail: 'Wrong answers taught confidently. Mitigate with verified solution banks, a confidence flag, and a "report wrong" button routed to educators.' },
      { step: 'Measure', detail: 'Doubts solved without escalation, practice accuracy afterwards, and reported error rate.' }
    ],
    strong: ['Designs for learning, not just answers', 'Has a plan for wrong answers'],
    traps: ['Measuring only number of doubts asked'],
    followUps: ['Students use it to cheat on tests. What do you do?']
  },
  {
    slug: 'razorpay-ai-support',
    title: 'Should an AI agent answer merchant support tickets?',
    company: 'Razorpay',
    type: 'ai',
    level: 'Core',
    minutes: 25,
    prompt: 'A payments company gets many merchant support tickets. Should an AI agent answer them? Design the rollout.',
    context: ['Razorpay provides payment products for businesses in India.'],
    clarify: ['Which ticket types: setup questions, failed payments, settlement delays, disputes?', 'Can the agent take actions or only answer?'],
    approach: [
      { step: 'Sort tickets', detail: 'By risk and volume. Setup questions: low risk, high volume. Disputes and money movement: high risk.' },
      { step: 'Start narrow', detail: 'AI answers low-risk tickets with sources; humans handle anything touching money.' },
      { step: 'Trust', detail: 'Easy handoff to a human, show what the agent looked up, never promise refunds.' },
      { step: 'Measure', detail: 'Resolution without reopening, merchant satisfaction, time to resolve; guardrail: wrong-answer escalations.' }
    ],
    strong: ['Splits tickets by risk', 'Keeps humans on money decisions'],
    traps: ['Full automation from day one'],
    followUps: ['When would you let the agent issue refunds?']
  },
  {
    slug: 'meesho-ai-catalogue',
    title: 'Use AI to help small sellers list products',
    company: 'Meesho',
    type: 'ai',
    level: 'Starter',
    minutes: 25,
    prompt: 'Many small sellers struggle to write good listings. Design an AI feature that helps them.',
    context: ['Meesho is a marketplace with many small sellers, many listing in regional languages.'],
    clarify: ['What makes a listing good: photos, title, attributes?', 'Do sellers use phones only?'],
    approach: [
      { step: 'Problem', detail: 'Poor titles and missing attributes mean products do not show up in search.' },
      { step: 'Design', detail: 'Seller uploads photos; AI suggests title, category and attributes in their language; seller confirms each.' },
      { step: 'Risks', detail: 'Wrong attributes (fabric, size) lead to returns. Seller must confirm; flag low-confidence fields.' },
      { step: 'Measure', detail: 'Listing completion time, search impressions per listing, return rate on AI-assisted listings.' }
    ],
    strong: ['Keeps the seller in control', 'Measures returns, not just speed'],
    traps: ['Auto-publishing AI listings'],
    followUps: ['Sellers accept every suggestion without reading. Is that a problem?']
  }
];

export const caseBySlug = (slug: string) => CASES.find((c) => c.slug === slug);
