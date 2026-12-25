# Spec: learn what parents want

**Goal:** a visitor can show how much they care, and a critical parent finds an honest answer.

```mermaid
flowchart LR
  P[Page] -->|counts, no personal data| E[/api/event/] --> S[(Netlify Blobs)] --> T[/stats/]
  P -->|email address, only if they want| B[Buttondown] -->|confirmation email| U[Subscriber]
```

## Scope

- [x] Recheck every claim, with a register: [claims.md](claims.md)
- [x] Q&A with 16 questions, each saying how good the evidence is
- [x] "What should we make next?" with three ideas that clearly do not exist yet, and whether people would pay about €5
- [x] Newsletter form with double opt-in, live only with a complete imprint: [newsletter.md](newsletter.md)
- [x] Journey per page view on the stats page, with ranges, also by source
- [x] Plan for reading the numbers: [learning-plan.md](learning-plan.md)

**Not now:** Google Analytics and a cookie banner, affiliate links, German version, real payments.

## Decisions

- **Page view id.** A random number links the events of one page view. It exists only in memory and is not saved in the browser. Without it we could not say whether readers of the Q&A subscribe more often.
- **Address and counts stay apart.** The form posts straight to Buttondown. Our counter only learns that it was sent.
- **Fail safe.** Without imprint and account the build removes the form and its privacy text. A missing setting never blocks a deploy.
- **Honest test of demand.** The ideas say "none of these exist yet", and nobody is sent to a fake checkout.

## Acceptance

- Unit tests, smoke test and link check pass.
- Chrome at 320 px, phone and desktop, light and dark: no accessibility findings, no console errors, no third-party requests.
- The email address never reaches our own counter.
- A production build without the three settings contains no trace of the form.
