# V1 launch: spec

**Date:** 2026-12-23. **Goal:** a public first version that is honest and safe enough to share, and that tells us whether tired parents find it useful.

```mermaid
flowchart LR
  A[Parent opens the page] --> B[Reads the safety box]
  B --> C[Plays a sample]
  C --> D[Picks playlist, app or machine]
  A & C & D --> E["POST /api/event<br/>no cookies, no visitor ID"]
  E --> F[(Netlify Blobs:<br/>one key per event)]
  F --> G[/stats/ page: daily totals/]
```

## Decisions

| # | Decision | Why |
|---|---|---|
| 1 | No affiliate links in V1 | They need programme approval, tax and disclosure work, and would cost trust before there are visitors. Outbound clicks already show whether they would be worth it. |
| 2 | First-party, cookieless event counting instead of Google Analytics | Google Analytics needs an account and, in the EU, a consent banner that hides most visitors. Our own function needs no account and costs nothing. |
| 3 | Netlify, production branch `main` | Already connected. The free `netlify.app` address is used until there is a domain. |
| 4 | Publish `dist/`, not the repository root | The live site was serving the task board, QA notes and prompts. |
| 5 | Compile Tailwind, self-host fonts | No visitor data to Google or a CDN, faster, no runtime compiler. |
| 6 | English, unchanged | A German version is an open question. The language and country counts will help to answer it. |
| 7 | Replace the rain recording with generated brown noise | The recording has no known licence. |

## What we want to learn

1. Do visitors use the sampler, and do they listen for more than a minute?
2. Do they want a playlist, an app or a machine?
3. Why did they come? (one-tap question)
4. Which language and country are they from, and which shared link brought them (`?from=name`)?

Every event is sent at most once per page view, so a count means "page views in which this happened". Sources are stored only from a fixed list, never as free text.

## Acceptance checks

- [ ] `npm test` and `python3 scripts/smoke_test.py` pass.
- [ ] Browser check: phone and desktop, light and dark, no horizontal scroll, no console errors, no third-party requests.
- [ ] Audio: only one sample plays, including rapid switching.
- [ ] Deploy preview stores an event and shows it on `/stats/`.
- [ ] Production: internal files return 404, legal pages have no placeholders, a real event is counted.

## Out of scope

Paid domain, affiliate enrolment, German version, clinical review, hands-on product tests.
