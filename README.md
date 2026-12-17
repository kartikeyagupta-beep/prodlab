# Prodlab

Product management practice: a free curated library, 30 product cases set at Indian startups, and an AI interviewer for PM rounds.

## Run it

```
npm install
cp .env.example .env.local   # every value is optional
npm run dev
```

With no keys at all the site still works: library and cases are static, and the interviewer falls back to scripted follow-ups and a coverage checklist (labelled as such on the scorecard). Add any one AI key to switch on live follow-ups and AI scoring. Google sign-in needs `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET` and `MONGODB_URI`.

Every page is `noindex` until `NEXT_PUBLIC_CANONICAL_URL` is set to the confirmed domain.

## Content rules

- Library links are checked before they go in; summaries are our own words. YouTube IDs must be in `tests/verified-youtube-ids.json`.
- Cases use public facts only. Any invented number is labelled illustrative.
- No em or en dashes anywhere. `npm test` enforces both.

## Checks

```
npm test
npx tsc --noEmit
npx next build
```
