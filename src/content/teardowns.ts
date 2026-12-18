/**
 * Teardowns: a user walks through a common product pattern, panel by panel.
 * Screens are our own drawings of patterns many Indian apps share. They are
 * not screenshots and do not claim to show any one company's current app.
 */

export type Block =
  | { t: 'header'; text: string }
  | { t: 'eta'; text: string; sub?: string }
  | { t: 'search'; text: string }
  | { t: 'chips'; items: string[] }
  | { t: 'card'; title: string; sub?: string; badge?: string }
  | { t: 'price'; now: string; was?: string; note?: string }
  | { t: 'progress'; label: string; pct: number }
  | { t: 'button'; text: string; ghost?: boolean }
  | { t: 'toast'; text: string; tone?: 'ok' | 'warn' }
  | { t: 'big'; text: string; sub?: string; tone?: 'ok' | 'warn' }
  | { t: 'list'; items: string[] }
  | { t: 'avatar'; name: string; sub: string };

export interface Panel {
  screen: Block[];
  thought: string;
  principle: string;
  explain: string;
  pm: string; // what a PM would measure or watch
}

export interface Teardown {
  slug: string;
  title: string;
  pattern: string;
  seenIn: string;
  persona: { name: string; about: string };
  intro: string;
  panels: Panel[];
  takeaways: string[];
  practice: { label: string; href: string };
}

export const TEARDOWNS: Teardown[] = [
  {
    slug: 'ten-minute-grocery',
    title: 'Why quick commerce apps lead with the clock',
    pattern: 'Quick commerce home, cart and checkout',
    seenIn: 'A pattern common across quick commerce apps such as Blinkit, Zepto and Swiggy Instamart.',
    persona: { name: 'Aditi', about: '29, product analyst in Gurugram. Out of milk at 8:40 pm, guests arriving at 9.' },
    intro: 'Aditi has one job: get milk and snacks before her friends arrive. Watch how each screen answers the question in her head before she asks it.',
    panels: [
      { screen: [{ t: 'eta', text: '9 minutes', sub: 'Delivering to Home, Sector 45' }, { t: 'search', text: 'Search for milk, chips, ice...' }, { t: 'chips', items: ['Dairy', 'Snacks', 'Drinks', 'Fruits'] }, { t: 'card', title: 'Order again', sub: 'Toned milk 500 ml, Bread' }], thought: 'Nine minutes. Okay, I can do this before they arrive.', principle: 'Answer the first worry first', explain: 'The biggest question for an urgent shopper is "will it reach in time?". Putting delivery time above everything else removes that doubt before browsing starts.', pm: 'Watch session to cart conversion when the estimate is high versus low, and how often the promise is kept.' },
      { screen: [{ t: 'header', text: 'Dairy' }, { t: 'card', title: 'Toned milk 500 ml', sub: 'Usually bought', badge: 'Bestseller' }, { t: 'price', now: '\u20B929', was: '\u20B930' }, { t: 'card', title: 'Paneer 200 g', sub: 'Fresh today' }, { t: 'button', text: 'Add' }], thought: 'The one I always buy is right there. Done.', principle: 'Fewer choices, faster decisions', explain: 'A short list with a clear default ("usually bought") reduces choice overload. In a hurry, people pick the familiar option if it is easy to find.', pm: 'Measure time from opening a category to first add, and the share of adds from "order again".' },
      { screen: [{ t: 'header', text: 'Cart' }, { t: 'list', items: ['Toned milk 500 ml x2', 'Salted chips x2'] }, { t: 'progress', label: 'Add \u20B952 more for free delivery', pct: 72 }, { t: 'card', title: 'Add ice cream?', sub: 'Goes well with guests' }], thought: 'Fifty-two rupees away from free delivery. Fine, ice cream it is.', principle: 'Goal gradient', explain: 'People push harder as a goal gets close. A progress bar to free delivery turns a fee into a target, and the basket grows.', pm: 'Watch average order value and the share of carts that cross the threshold, with margin per order as a guardrail.' },
      { screen: [{ t: 'big', text: 'Order placed', sub: 'Arriving in 9 minutes', tone: 'ok' }, { t: 'avatar', name: 'Ravi is packing your order', sub: 'Then on the way' }, { t: 'progress', label: 'Packing', pct: 30 }], thought: 'Someone is already on it. I can stop worrying.', principle: 'Show the work', explain: 'Seeing progress (packing, picked up, nearby) makes waiting feel shorter and more trustworthy than a silent timer.', pm: 'Track "where is my order" support contacts per thousand orders; they should fall as tracking improves.' }
    ],
    takeaways: ['Lead with the answer to the user\u2019s biggest worry.', 'Make the familiar choice the easy one.', 'Turn fees into goals the user wants to reach.', 'Show progress while people wait.'],
    practice: { label: 'Try the Blinkit delivery time case', href: '/cases/blinkit-delivery-time' }
  },
  {
    slug: 'upi-payment-moment',
    title: 'The three seconds after you pay with UPI',
    pattern: 'UPI payment and confirmation',
    seenIn: 'A pattern common across UPI apps such as PhonePe, Google Pay and Paytm.',
    persona: { name: 'Mr Rao', about: '61, retired teacher in Hyderabad. Paying a chemist \u20B9480. New to paying by phone.' },
    intro: 'For a first-time UPI user, the scariest moment is right after entering the PIN. Did the money go? Did it go to the right person?',
    panels: [
      { screen: [{ t: 'header', text: 'Pay' }, { t: 'avatar', name: 'Sai Medicals', sub: 'Verified merchant' }, { t: 'big', text: '\u20B9480' }, { t: 'button', text: 'Pay \u20B9480' }], thought: 'Sai Medicals. Yes, that is the shop. Four hundred eighty.', principle: 'Confirm who and how much', explain: 'Showing the payee name and the amount in large type, before the PIN, lets people catch mistakes when it is still cheap to fix them.', pm: 'Watch payments to the wrong recipient and cancellations at this screen.' },
      { screen: [{ t: 'big', text: 'Processing', sub: 'Do not close the app' }, { t: 'progress', label: 'Talking to your bank', pct: 60 }], thought: 'Please work. Please work.', principle: 'Explain the wait', explain: 'A short, honest status ("talking to your bank") is calmer than a spinner. It also tells the user what not to do, like pressing back.', pm: 'Measure duplicate payment attempts during processing.' },
      { screen: [{ t: 'big', text: 'Paid \u20B9480', sub: 'to Sai Medicals, 7:42 pm', tone: 'ok' }, { t: 'card', title: 'UPI ref 3021 8840 1123', sub: 'Show this to the shop' }, { t: 'button', text: 'Share receipt', ghost: true }], thought: 'Green tick and a sound. The shopkeeper heard it too.', principle: 'Peak-end rule', explain: 'People remember the strongest moment and the end. A clear success screen, often with a sound and animation, makes the whole payment feel safe.', pm: 'Track repeat payments within 7 days for first-time users.' },
      { screen: [{ t: 'big', text: 'Payment pending', sub: 'Your bank has not confirmed yet', tone: 'warn' }, { t: 'toast', text: 'If money left your account, it is usually reversed automatically.', tone: 'warn' }, { t: 'button', text: 'Check status' }, { t: 'button', text: 'Get help', ghost: true }], thought: 'Pending? But the money is gone! At least it says what happens next.', principle: 'Design the failure path too', explain: 'Some payments get stuck between banks. Saying what happened, what will happen and what to do keeps trust when things go wrong.', pm: 'Measure support tickets per pending payment and time to resolution.' }
    ],
    takeaways: ['Prevent errors before the point of no return.', 'Explain every wait in plain words.', 'Make success unmistakable.', 'A good failure screen protects trust.'],
    practice: { label: 'Try the PhonePe payment failures case', href: '/cases/phonepe-failed-payments' }
  },
  {
    slug: 'house-help-in-minutes',
    title: 'Letting a stranger into your home in ten minutes',
    pattern: 'On-demand home services booking',
    seenIn: 'A pattern seen in on-demand home services apps such as Snabbit and Urban Company.',
    persona: { name: 'Neha', about: '34, works in Mumbai, two kids. Her regular help just called in sick.' },
    intro: 'Speed gets Neha to open the app. Trust decides whether she books. Every screen has to answer: who is coming, what will it cost, and is it safe?',
    panels: [
      { screen: [{ t: 'eta', text: 'Help in ~10 min', sub: 'Near Andheri West' }, { t: 'chips', items: ['Dishes', 'Floors', 'Laundry', 'Kitchen'] }, { t: 'price', now: 'From \u20B999 / hour', note: 'Pay only for time used' }, { t: 'button', text: 'Book now' }], thought: 'Ten minutes and pay by the hour. No contract. Worth a try.', principle: 'Lower the cost of trying', explain: 'Hourly pricing with no commitment makes the first booking low risk. A first-time user is buying a trial, not a relationship.', pm: 'Measure first-booking conversion from the home screen, split by new and returning visitors.' },
      { screen: [{ t: 'header', text: 'Your expert' }, { t: 'avatar', name: 'Sunita', sub: 'Background verified \u00b7 Trained \u00b7 4.8 rating' }, { t: 'list', items: ['Arriving in 8 min', 'Will do: dishes, floors', '2 hours booked'] }], thought: 'A name, a face, verified. That helps.', principle: 'Make trust specific', explain: 'Generic promises ("safe and trusted") do little. A named person with specific checks gives the user something real to trust.', pm: 'Watch cancellations after the expert is assigned.' },
      { screen: [{ t: 'big', text: 'Sunita is 2 min away' }, { t: 'progress', label: 'On the way', pct: 80 }, { t: 'button', text: 'Call Sunita', ghost: true }, { t: 'button', text: 'Help', ghost: true }], thought: 'I can see her coming and I can call if needed.', principle: 'Control reduces anxiety', explain: 'Live tracking and a way to reach the person and support give a sense of control at the most anxious moment, just before the door opens.', pm: 'Track safety and support contacts during visits.' },
      { screen: [{ t: 'big', text: 'All done', sub: '2 hours \u00b7 \u20B9198', tone: 'ok' }, { t: 'card', title: 'Book Sunita again?', sub: 'Every Tuesday, 9 am' }, { t: 'button', text: 'Book weekly' }, { t: 'button', text: 'Not now', ghost: true }], thought: 'She was good. Same person every week would be perfect.', principle: 'Ask at the moment of delight', explain: 'The best time to turn a one-off into a habit is right after a good experience, with the same trusted person on offer.', pm: 'Measure share of first-time users who schedule a repeat within 14 days.' }
    ],
    takeaways: ['Make the first try cheap and reversible.', 'Trust comes from specifics, not slogans.', 'Give control during the anxious moments.', 'Ask for commitment right after delight.'],
    practice: { label: 'Try the Snabbit repeat booking case', href: '/cases/snabbit-repeat-bookings' }
  },
  {
    slug: 'card-bill-rewards',
    title: 'How rewards turn a chore into a habit',
    pattern: 'Credit card bill payment with rewards',
    seenIn: 'A pattern seen in card and bill payment apps such as CRED and Scapia.',
    persona: { name: 'Karan', about: '27, software engineer in Bengaluru. Two credit cards, forgets due dates.' },
    intro: 'Paying a credit card bill is a chore. Apps in this space turn it into something people open on purpose. Here is how.',
    panels: [
      { screen: [{ t: 'header', text: 'Bills' }, { t: 'card', title: 'Card ending 4417', sub: 'Due in 3 days', badge: 'Due soon' }, { t: 'price', now: '\u20B918,240', note: 'Full amount due' }, { t: 'button', text: 'Pay now' }], thought: 'Three days. Good thing it reminded me.', principle: 'Make the deadline visible', explain: 'Missing a due date costs real money. A clear countdown uses loss aversion to prompt action before it is too late.', pm: 'Measure on-time full payments and late fees avoided.' },
      { screen: [{ t: 'header', text: 'Pay' }, { t: 'list', items: ['Full amount \u20B918,240', 'Minimum due \u20B9910', 'Other amount'] }, { t: 'toast', text: 'Paying the full amount avoids interest.', tone: 'ok' }], thought: 'Full amount is selected by default. Fine.', principle: 'Defaults shape choices', explain: 'Most people keep the pre-selected option. Defaulting to the full amount nudges people away from expensive interest.', pm: 'Track the share paying in full versus minimum.' },
      { screen: [{ t: 'big', text: 'Paid', sub: 'You earned 1,824 coins', tone: 'ok' }, { t: 'card', title: 'Coins are worth \u20B9182', sub: 'Use them on your next trip' }], thought: 'Oh nice, that is real money towards travel.', principle: 'Make rewards concrete', explain: 'Points feel abstract. Showing their value in rupees, tied to something the user wants, makes the reward feel earned and real.', pm: 'Measure reward redemption rate and repeat use of the app.' },
      { screen: [{ t: 'header', text: 'Autopay' }, { t: 'card', title: 'Pay my bill automatically', sub: 'On the due date, full amount' }, { t: 'button', text: 'Turn on autopay' }], thought: 'Never think about this again? Yes please.', principle: 'Remove the next decision', explain: 'Once trust exists, removing the chore entirely is the best retention. Autopay keeps the user without needing reminders.', pm: 'Track autopay adoption and failed debits as a guardrail.' }
    ],
    takeaways: ['Make deadlines and losses visible.', 'Set helpful defaults.', 'Show rewards in rupees.', 'When trusted, take the chore away.'],
    practice: { label: 'Try the CRED first-time card user case', href: '/cases/cred-first-time-card' }
  }
];

export const teardownBySlug = (s: string) => TEARDOWNS.find((t) => t.slug === s);
