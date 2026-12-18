/**
 * Interview question bank.
 *
 * "reported" questions were posted publicly by candidates (Glassdoor,
 * AmbitionBox) or collected from candidate reports by prep sites (Exponent,
 * Prepfully). Each carries the link it came from. Wording is lightly edited
 * for clarity; the company named is where the candidate said they were asked.
 * We cannot confirm any single report, so the page says "reported", never "asked".
 *
 * "practice" questions are ours, written in the same style. They make no claim
 * about any company.
 */

export type QType = 'product-sense' | 'root-cause' | 'metrics' | 'estimation' | 'strategy' | 'prioritisation' | 'ai' | 'behavioural' | 'sql';

export interface Question {
  id: string;
  text: string;
  type: QType;
  company?: string;
  kind: 'reported' | 'practice';
  source?: { label: string; url: string };
}

export const Q_TYPES: { id: QType; label: string }[] = [
  { id: 'product-sense', label: 'Product sense' },
  { id: 'root-cause', label: 'Root cause' },
  { id: 'metrics', label: 'Metrics' },
  { id: 'estimation', label: 'Estimation' },
  { id: 'strategy', label: 'Strategy' },
  { id: 'prioritisation', label: 'Prioritisation' },
  { id: 'ai', label: 'AI products' },
  { id: 'behavioural', label: 'Behavioural' },
  { id: 'sql', label: 'Data and SQL' }
];

const gd = (url: string) => ({ label: 'Glassdoor candidate report', url });
const ab = (url: string) => ({ label: 'AmbitionBox candidate report', url });
const ex = (url: string) => ({ label: 'Exponent, from candidate reports', url });
const pf = (url: string) => ({ label: 'Prepfully, from candidate reports', url });

const R = (id: string, type: QType, company: string, text: string, source: { label: string; url: string }): Question => ({ id, type, company, text, kind: 'reported', source });
const P = (id: string, type: QType, text: string, company?: string): Question => ({ id, type, text, company, kind: 'practice' });

export const QUESTIONS: Question[] = [
  /* ---------- Reported: Indian companies ---------- */
  R('fk-group-buy', 'product-sense', 'Flipkart', 'Design a group buy feature for Flipkart.', gd('https://www.glassdoor.ie/Interview/Flipkart-Interview-E300494-RVW87532961.htm')),
  R('fk-double-swiggy', 'strategy', 'Flipkart', 'How would you double the revenue of Swiggy?', gd('https://www.glassdoor.ie/Interview/Flipkart-Interview-E300494-RVW87532961.htm')),
  R('fk-cattle', 'strategy', 'Flipkart', 'Should Flipkart enter the cattle trading market?', gd('https://www.glassdoor.co.uk/Interview/Flipkart-Interview-E300494-RVW21836484.htm')),
  R('fk-warehouse', 'product-sense', 'Flipkart', 'Design a warehouse storage space for a category of products.', gd('https://www.glassdoor.com/Interview/Flipkart-Interview-E300494-RVW1792262.htm')),
  R('fk-curtains', 'strategy', 'Flipkart', 'If you had to sell curtains, how would you set up your shop in person?', gd('https://www.glassdoor.co.uk/Interview/Flipkart-Interview-E300494-RVW53791399.htm')),
  R('fk-maps-feature', 'product-sense', 'Flipkart', 'Add a new feature to the Google Maps app.', gd('https://www.glassdoor.com.au/Interview/Flipkart-Interview-E300494-RVW45847580.htm')),
  R('fk-search-success', 'metrics', 'Flipkart', 'How would you measure the success of Google search results?', gd('https://www.glassdoor.com/Interview/Flipkart-Interview-E300494-RVW7299749.htm')),
  R('fk-seller-reco', 'product-sense', 'Flipkart', 'How would you give recommendations to sellers on Flipkart?', gd('https://www.glassdoor.com/Interview/Flipkart-Interview-E300494-RVW7299749.htm')),
  R('fk-zepto-pass', 'strategy', 'Flipkart', 'Zepto launched a pass that gives unlimited free deliveries. What do you do now?', gd('https://www.glassdoor.co.uk/Interview/Flipkart-Interview-E300494-RVW96030885.htm')),
  R('fk-own-product', 'behavioural', 'Flipkart', 'Take one product from your work experience, explain it end to end, and the metrics you used to measure its success.', gd('https://www.glassdoor.co.uk/Interview/Flipkart-Interview-E300494-RVW96030885.htm')),
  R('fk-ai-health', 'ai', 'Flipkart', 'Design a product that uses AI to improve the healthcare sector.', gd('https://www.glassdoor.com/Interview/Flipkart-Interview-E300494-RVW92041340.htm')),
  R('fk-uber-priority', 'prioritisation', 'Flipkart', 'What would be your top priority if you were working at Uber?', gd('https://www.glassdoor.co.in/Interview/Flipkart-Interview-E300494-RVW8814668.htm')),
  R('fk-fav-product', 'product-sense', 'Flipkart', 'Name a product you use regularly. What do you like about it, and what would you change?', gd('https://www.glassdoor.ie/Interview/Flipkart-Interview-E300494-RVW79472281.htm')),
  R('sw-camera', 'product-sense', 'Swiggy', 'Design a camera for an elderly person.', gd('https://www.glassdoor.co.uk/Interview/Swiggy-Interview-E952680-RVW96826257.htm')),
  R('sw-docs-rca', 'root-cause', 'Swiggy', 'Google Docs usage dropped 5%. Find the root cause.', ab('https://www.ambitionbox.com/interviews/swiggy-question/no-specific-questions-just-about-the-work-i-did-in-my-previous-company-how-did-i-solve-product-problems-and-where-do-i-see-myself-in-3-5-years-qYUT1xQx')),
  R('sw-fleet', 'strategy', 'Swiggy', 'If Swiggy wanted to cut delivery fleet time, what should it do?', ab('https://www.ambitionbox.com/interviews/swiggy-question/no-specific-questions-just-about-the-work-i-did-in-my-previous-company-how-did-i-solve-product-problems-and-where-do-i-see-myself-in-3-5-years-qYUT1xQx')),
  R('sw-nearest-outlet', 'product-sense', 'Swiggy', 'Design a screen that shows the nearest outlet of a restaurant chain.', ab('https://www.ambitionbox.com/interviews/swiggy-question/no-specific-questions-just-about-the-work-i-did-in-my-previous-company-how-did-i-solve-product-problems-and-where-do-i-see-myself-in-3-5-years-qYUT1xQx')),
  R('ay-swiggy-dau', 'estimation', 'Astroyogi', 'Estimate the daily active users of Swiggy in one city.', gd('https://www.glassdoor.com/Interview/Astroyogi-Interview-E535499-RVW104252608.htm')),
  R('ay-swiggy-funnel', 'metrics', 'Astroyogi', 'A food app funnel goes home 50,000, product page 30,000, checkout 25,000, payment 10,000. Where is the drop-off, where would you optimise, and why?', gd('https://www.glassdoor.com/Interview/Astroyogi-Interview-E535499-RVW104252608.htm')),
  R('me-search-filters', 'product-sense', 'Meesho', 'How would you improve search filters?', gd('https://static.glassdoor.co.in/Interview/Meesho-Interview-E1503776-RVW104284631.htm')),
  R('me-returns', 'root-cause', 'Meesho', 'Returns on the platform are higher than expected. Find the reasons, then fix them.', gd('https://static.glassdoor.co.in/Interview/Meesho-Interview-E1503776-RVW104284631.htm')),
  R('me-three-metrics', 'metrics', 'Meesho', 'What three metrics would you use to judge a product\u2019s performance?', gd('https://www.glassdoor.co.in/Interview/Meesho-Interview-E1503776-RVW90146538.htm')),
  R('me-sql', 'sql', 'Meesho', 'Live SQL round: write queries against a product dataset.', gd('https://www.glassdoor.co.in/Interview/Meesho-Interview-E1503776-RVW90146538.htm')),
  R('me-stakeholder', 'behavioural', 'Meesho', 'Give an example of managing stakeholders in your previous company.', gd('https://www.glassdoor.sg/Interview/Meesho-Interview-E1503776-RVW96149961.htm')),
  R('pt-lending', 'product-sense', 'Paytm', 'Design a lending product.', ab('https://www.ambitionbox.com/interviews/paytm-interview-questions/product-manager')),
  R('pt-atm-blind', 'product-sense', 'Paytm', 'Design an ATM for blind people.', ab('https://www.ambitionbox.com/interviews/paytm-interview-questions/product-manager')),
  R('pt-family-safety', 'product-sense', 'Paytm', 'Design a family safety dashboard that gives parents a high-level view of their children\u2019s digital habits.', pf('https://prepfully.com/interview-guides/paytm-product-manager')),
  R('pt-change', 'behavioural', 'Paytm', 'How did you communicate the need for a major change to the team?', pf('https://prepfully.com/interview-guides/paytm-product-manager')),
  R('cr-five-improvements', 'product-sense', 'CRED', 'Take-home: suggest five key improvements to the CRED platform, based on market research.', gd('https://www.glassdoor.ca/Interview/Cred-UK-Interview-Questions-E7960398.htm')),
  R('zo-backlog', 'prioritisation', 'Zomato', 'How should a backlog be prioritised?', pf('https://prepfully.com/interview-questions/zomato/product-manager?page=11')),
  R('zo-launch', 'behavioural', 'Zomato', 'Explain a product you were involved in from the beginning to launch.', pf('https://prepfully.com/interview-questions/zomato/product-manager?page=11')),
  R('zo-data', 'behavioural', 'Zomato', 'Tell me about a time you had to analyse many data points. What insight did you draw?', pf('https://prepfully.com/interview-questions/zomato/product-manager?page=5')),
  R('zo-opposed', 'behavioural', 'Zomato', 'When did you last work on a project that powerful stakeholders opposed?', pf('https://prepfully.com/interview-questions/zomato/product-manager?page=5')),

  /* ---------- Reported: global companies, useful practice anywhere ---------- */
  R('g-alarm-2100', 'product-sense', 'Google', 'Design an alarm clock for kids in the 2100s.', gd('https://static-pc.glassdoor.de/Interview/Google-Associate-Project-Manager-Interview-Questions-EI_IE9079.0,6_KO7,32_IP5.htm')),
  R('g-bad-reviews', 'root-cause', 'Google', 'An app on the Play Store is suddenly getting many negative reviews. Why, and what do you do?', gd('https://static-pc.glassdoor.de/Interview/Google-Associate-Project-Manager-Interview-Questions-EI_IE9079.0,6_KO7,32_IP5.htm')),
  R('g-building', 'product-sense', 'Google', 'Design an app for a 20-floor building that has both labs and offices.', gd('https://static-pc.glassdoor.de/Interview/Google-Associate-Project-Manager-Interview-Questions-EI_IE9079.0,6_KO7,32_IP5.htm')),
  R('g-maps-storage', 'estimation', 'Google', 'Estimate the storage needed for the first version of Google Maps.', gd('https://static.glassdoor.de/Interview/Google-Interview-E9079-RVW90720831.htm')),
  R('g-elderly-shop', 'product-sense', 'Google', 'Design a shopping experience for elderly users, and estimate its total addressable market.', ex('https://www.tryexponent.com/guides/google-product-manager-interview')),
  R('g-quantum', 'strategy', 'Google', 'Google has invented the first quantum computer. How would you turn it into a product?', ex('https://www.tryexponent.com/guides/google-product-manager-interview')),
  R('m-parking', 'product-sense', 'Meta', 'Design a parking solution for Google Maps.', ex('https://www.tryexponent.com/guides/facebook-pm-interview')),
  R('m-handymen', 'product-sense', 'Meta', 'Create a tool to connect handymen with consumers.', ex('https://www.tryexponent.com/guides/facebook-pm-interview')),
  R('m-stories-goals', 'metrics', 'Meta', 'You are the PM for Instagram Stories. How would you define goals for your team?', gd('https://www.glassdoor.co.uk/Interview/Meta-Interview-E40772-RVW64256087.htm')),

  /* ---------- Practice: our own ---------- */
  P('p-upi-elderly', 'product-sense', 'Design a UPI payment experience for people over 65 who are new to smartphones.'),
  P('p-train-app', 'product-sense', 'Improve the experience of finding a confirmed train seat during festival season.'),
  P('p-kirana', 'product-sense', 'Design a product that helps a kirana store owner compete with quick commerce.'),
  P('p-farmers', 'product-sense', 'Design a product that helps small farmers get a fair price for their crop.'),
  P('p-commute', 'product-sense', 'Design a product for office commuters in Bengaluru.'),
  P('p-exam', 'product-sense', 'Design a product to help a student in a small town prepare for a government exam.'),
  P('p-regional-news', 'product-sense', 'Design a news app for people who read only in their regional language.'),
  P('p-wedding', 'product-sense', 'Design a product that makes planning an Indian wedding less stressful.'),
  P('p-blinkit-rating', 'root-cause', 'App store rating for a quick commerce app fell from 4.5 to 4.1 in a month. Investigate.'),
  P('p-signups-up-orders-flat', 'root-cause', 'Sign-ups grew 30% but first orders stayed flat. Why?'),
  P('p-otp-fail', 'root-cause', 'OTP login success rate dropped on one telecom network. What do you check?'),
  P('p-watch-time', 'root-cause', 'Average watch time per user on a video app fell 10% after a redesign of the home feed.'),
  P('p-support-tickets', 'root-cause', 'Support tickets about refunds doubled this week. Walk through your investigation.'),
  P('p-ns-edtech', 'metrics', 'Pick a north star metric for a live-class edtech app and defend it.'),
  P('p-ns-marketplace', 'metrics', 'How would you measure the health of a two-sided home services marketplace?'),
  P('p-ab-test', 'metrics', 'An A/B test shows conversion up 2% but revenue per user down 1%. Ship or not?'),
  P('p-feature-success', 'metrics', 'You launched saved addresses in checkout. How do you know it worked?'),
  P('p-ugc-health', 'metrics', 'What metrics show the health of a short video creator community?'),
  P('p-est-upi-day', 'estimation', 'Estimate the number of UPI transactions in India on a typical day.'),
  P('p-est-auto', 'estimation', 'Estimate the number of autorickshaw rides in Mumbai per day.'),
  P('p-est-chai', 'estimation', 'Estimate the annual revenue of a chai stall near a metro station.'),
  P('p-est-ev', 'estimation', 'Estimate the market for electric two-wheeler charging in Delhi.'),
  P('p-est-cricket', 'estimation', 'Estimate peak concurrent viewers for an India versus Pakistan match on a streaming app.'),
  P('p-est-storage', 'estimation', 'Estimate the storage needed for all photos sent on a messaging app in India in a year.'),
  P('p-str-tier2', 'strategy', 'Should a premium D2C brand open offline stores in tier 2 cities?'),
  P('p-str-free-delivery', 'strategy', 'A competitor removed delivery fees for all orders. How do you respond?'),
  P('p-str-super-app', 'strategy', 'Should a payments app become a super app? Argue for or against.'),
  P('p-str-b2b', 'strategy', 'A consumer app wants to start selling to businesses. What would you check first?'),
  P('p-str-price-rise', 'strategy', 'You must raise subscription prices by 20%. How do you do it with the least churn?'),
  P('p-pr-three', 'prioritisation', 'You have three engineers for a quarter and ten feature requests. How do you choose?'),
  P('p-pr-tech-debt', 'prioritisation', 'Engineering wants a full quarter for tech debt; sales wants features. Decide.'),
  P('p-pr-launch-cut', 'prioritisation', 'A launch is two weeks late. What do you cut, and how do you decide?'),
  P('p-ai-support', 'ai', 'Should a bank use an AI agent for customer support? Where would you draw the line?'),
  P('p-ai-resume', 'ai', 'Design an AI feature that helps job seekers write better resumes. How do you stop it making things up?'),
  P('p-ai-voice', 'ai', 'Design a voice assistant in Hindi for first-time internet users.'),
  P('p-ai-eval', 'ai', 'How would you know an AI feature is good enough to launch?'),
  P('p-ai-cost', 'ai', 'Your AI feature is popular but costs more per user than you earn. What do you change?'),
  P('p-beh-failure', 'behavioural', 'Tell me about a product decision that turned out wrong.'),
  P('p-beh-no', 'behavioural', 'Tell me about a time you said no to a senior stakeholder.'),
  P('p-beh-ambiguity', 'behavioural', 'Describe a time you made progress with very little direction.'),
  P('p-beh-engineer', 'behavioural', 'Tell me about a disagreement with an engineer and how it ended.'),
  P('p-beh-why-pm', 'behavioural', 'Why product management, and why now?'),
  P('p-sql-retention', 'sql', 'Write a query for week 1 retention of users who signed up in January.'),
  P('p-sql-funnel', 'sql', 'Write a query that returns the share of users at each funnel step for last week.'),
  P('p-sql-top', 'sql', 'Write a query for the top 5 restaurants by repeat customers in each city.')
];

export const REPORTED_COUNT = QUESTIONS.filter((q) => q.kind === 'reported').length;
export const COMPANIES_REPORTED = Array.from(new Set(QUESTIONS.filter((q) => q.kind === 'reported').map((q) => q.company!)));
