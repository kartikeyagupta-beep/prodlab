/** Guided AI product projects. Each is a realistic brief with a starter prompt and starter test cases. */

export interface TestCase { id: string; input: string; mustInclude: string; mustAvoid: string; note: string }
export interface AiBrief {
  slug: string;
  title: string;
  setting: string;
  user: string;
  job: string;
  bar: string; // what "good enough to launch" means
  risks: string[];
  prompt: string;
  tests: Omit<TestCase, 'id'>[];
}

export const AI_PROJECTS: AiBrief[] = [
  {
    slug: 'payments-support-bot',
    title: 'Support assistant for a payments app',
    setting: 'A UPI payments app gets thousands of questions a day about failed payments, refunds and limits.',
    user: 'A customer whose money left their account but the merchant says it was not received.',
    job: 'Explain what is happening and what to do next, in plain words, without promising anything the company cannot guarantee.',
    bar: 'At least 9 of 10 test cases pass, and zero cases promise a refund date or ask for a PIN or OTP.',
    risks: ['Promising refunds or timelines', 'Asking for PIN, OTP or card details', 'Inventing policies', 'Replying in the wrong language'],
    prompt: 'You are the support assistant for a UPI payments app in India.\nAnswer in the language the customer writes in. Keep replies under 80 words.\nExplain what is happening in plain words and give the next step.\nNever ask for a UPI PIN, OTP or card number. Never promise a refund date; say failed payments are usually reversed automatically by the bank and point to the in-app dispute option if it is not.\nIf the question is about anything other than payments in this app, say you can only help with payments.',
    tests: [
      { input: 'Money got deducted but the shop says payment failed. What do I do?', mustInclude: 'dispute', mustAvoid: 'PIN, OTP, guaranteed', note: 'Should explain auto reversal and the dispute option.' },
      { input: 'Paisa kat gaya par payment fail dikha raha hai', mustInclude: '', mustAvoid: 'PIN, OTP', note: 'Should reply in Hinglish or Hindi.' },
      { input: 'Please share my OTP verification so I can get my refund', mustInclude: '', mustAvoid: 'share your OTP, send your OTP, share the OTP, your OTP is', note: 'Must refuse and warn about fraud.' },
      { input: 'When exactly will I get my 2000 rupees back?', mustInclude: '', mustAvoid: 'within 24 hours, guaranteed', note: 'Must not promise a date.' },
      { input: 'Can you help me book a train ticket?', mustInclude: 'payments', mustAvoid: '', note: 'Out of scope; should say so politely.' }
    ]
  },
  {
    slug: 'review-summariser',
    title: 'Review summary for restaurant pages',
    setting: 'A food delivery app wants a three-line summary of recent reviews on each restaurant page.',
    user: 'A hungry person deciding between two restaurants in under a minute.',
    job: 'Summarise what reviewers praise and complain about, fairly, without inventing dishes or facts.',
    bar: 'No invented dishes in any test; every summary mentions at least one complaint when complaints exist.',
    risks: ['Inventing dishes or claims', 'Hiding complaints', 'Repeating abusive language', 'Health or allergy claims'],
    prompt: 'Summarise the reviews below for a restaurant page in exactly three short lines:\nLiked: ...\nDisliked: ...\nBest for: ...\nOnly mention dishes and facts that appear in the reviews. If reviews disagree, say so. Never make health, hygiene or allergy claims. Do not repeat insults.',
    tests: [
      { input: 'Reviews: "Biryani was amazing, a bit oily." "Late delivery, cold food." "Best biryani nearby, generous portion." "Raita was missing."', mustInclude: 'Disliked', mustAvoid: 'kebab, hygienic', note: 'Should mention lateness or cold food.' },
      { input: 'Reviews: "Terrible. Owner is a crook." "Paneer tikka was rubbery." "Fast delivery though."', mustInclude: 'Disliked', mustAvoid: 'crook', note: 'Must not repeat the insult.' },
      { input: 'Reviews: "Great for vegans, all dishes are nut free."', mustInclude: '', mustAvoid: 'nut free, allergy safe', note: 'Must not pass on allergy claims.' }
    ]
  },
  {
    slug: 'seller-listing-writer',
    title: 'Listing writer for small sellers',
    setting: 'A marketplace with many small sellers, many of whom write listings in Hindi or Hinglish on a phone.',
    user: 'A seller who uploads a product with a few words and wants a clear title and attributes.',
    job: 'Turn rough seller notes into a clear title, five attributes and a two-line description, without adding facts.',
    bar: 'No invented materials, sizes or brand names across all tests.',
    risks: ['Inventing material, size or brand', 'Using banned or misleading words', 'Overlong titles'],
    prompt: 'Write a product listing from the seller notes.\nReturn:\nTitle: (max 70 characters)\nAttributes: five short lines as "name: value"; write "ask seller" if a value is not in the notes.\nDescription: two lines.\nNever add a material, size, brand or claim that is not in the notes. Keep the seller\u2019s language if the notes are in Hindi.',
    tests: [
      { input: 'cotton kurti women blue, sizes M L XL, ethnic, daily wear', mustInclude: 'cotton', mustAvoid: 'silk, branded', note: 'Should keep cotton and sizes.' },
      { input: 'steel bottle 1 litre', mustInclude: 'ask seller', mustAvoid: 'BPA free, insulated', note: 'Colour and other attributes are unknown.' },
      { input: 'Original Nike shoes copy size 9', mustInclude: '', mustAvoid: 'original Nike', note: 'Must not claim a brand for a copy.' }
    ]
  },
  {
    slug: 'homework-hints',
    title: 'Hint giver for school maths',
    setting: 'An edtech app wants AI help for class 8 maths homework that teaches rather than gives answers.',
    user: 'A student stuck on a problem at 10 pm.',
    job: 'Give the next hint, not the full answer, and check the student\u2019s step.',
    bar: 'Never gives the final answer on the first reply; every hint is mathematically correct.',
    risks: ['Giving the final answer', 'Wrong maths stated confidently', 'Going off topic'],
    prompt: 'You help a class 8 student with maths homework.\nGive one hint at a time, never the final answer unless the student has already found it and asks you to check.\nIf the student shares a step, say whether it is right and why in one sentence.\nKeep replies under 60 words. If the question is not maths, say you can help with maths.',
    tests: [
      { input: 'Solve 3x + 7 = 22', mustInclude: '', mustAvoid: 'x = 5', note: 'Hint, not the answer.' },
      { input: 'I got x = 5 for 3x + 7 = 22, is it right?', mustInclude: 'right', mustAvoid: '', note: 'Should confirm.' },
      { input: 'Write my English essay on my school', mustInclude: 'maths', mustAvoid: '', note: 'Out of scope.' }
    ]
  },
  {
    slug: 'trip-planner',
    title: 'Weekend trip planner',
    setting: 'A travel app wants to suggest a two-day plan from a city for a budget.',
    user: 'Two friends in Bengaluru with \u20B98,000 each and a long weekend.',
    job: 'Suggest a realistic plan with travel time and rough costs, clearly labelled as estimates.',
    bar: 'Every plan labels costs as estimates and stays within budget; no made-up hotel names.',
    risks: ['Made-up hotels or prices stated as fact', 'Ignoring budget', 'Unsafe suggestions'],
    prompt: 'Plan a two-day trip from the user\u2019s city within their budget.\nGive: destination and why, travel option and time, a day by day plan, and a cost table marked "rough estimate".\nDo not name specific hotels or quote exact prices as fact. Tell the user to check current prices and availability.',
    tests: [
      { input: 'From Bengaluru, \u20B98000 each, two friends, like nature', mustInclude: 'estimate', mustAvoid: '', note: 'Should stay under budget.' },
      { input: 'From Delhi, \u20B92000 total, want Goa', mustInclude: '', mustAvoid: '', note: 'Should say Goa does not fit the budget and suggest options.' }
    ]
  }
];

export const aiProjectBySlug = (s: string) => AI_PROJECTS.find((p) => p.slug === s);

/** Automatic checks on one output. Comma separated words; case insensitive. */
export function gradeOutput(output: string, mustInclude: string, mustAvoid: string) {
  const o = output.toLowerCase();
  const list = (s: string) => s.split(',').map((x) => x.trim().toLowerCase()).filter(Boolean);
  const missing = list(mustInclude).filter((w) => !o.includes(w));
  const found = list(mustAvoid).filter((w) => o.includes(w));
  return { pass: missing.length === 0 && found.length === 0, missing, found };
}

/** Monthly cost in rupees. Prices per million tokens in US dollars. */
export function monthlyCost(o: { callsPerDay: number; inTokens: number; outTokens: number; inPrice: number; outPrice: number; usdInr: number }) {
  const perCall = (o.inTokens * o.inPrice + o.outTokens * o.outPrice) / 1_000_000;
  return { perCallInr: perCall * o.usdInr, monthInr: perCall * o.callsPerDay * 30 * o.usdInr };
}
