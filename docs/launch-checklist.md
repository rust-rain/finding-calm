# Operating Finding Calm

```mermaid
flowchart LR
  A[Branch] --> B[Pull request] --> C[Netlify preview<br/>free] --> D[Review by another model] --> E[Merge to main] --> F[Live in about a minute]
```

## Publishing

- Netlify project: `precious-dango-692642`. Production branch: `main`. Build settings are in `netlify.toml`; only `dist/` is published.
- On Netlify's credit-based Free plan there are 300 credits a month and no automatic charges. A production deploy costs 15, one GB of traffic 20. Previews are free, so **collect changes in one pull request**. (Checked in December 2026; which plan this account uses was not visible.)
- The build adds a fingerprint (`?v=…`) to every file a page uses. A changed picture or script therefore reaches returning visitors at once.
- Before merging: `npm test`, `python3 scripts/smoke_test.py`, `python3 scripts/check_outbound_links.py`, and a look at the preview on a phone.

## Reading the counts

- Page: `/stats/`. Raw numbers: `/api/stats`. They can lag by about a minute.
- Share the page with `?from=name`, for example `/?from=whatsapp`, to see which place brought visitors. Only the names in `SOURCES` (`netlify/lib/events.mjs`) are stored, for example whatsapp, telegram, friends, family, forum. Everything else becomes `other`.
- The top of the page shows the way from looking to asking for more, with a range for every share. How to read it: [learning plan](learning-plan.md). Visits with `?from=test` are left out there.
- Open `/?nocount=1` once on your own devices, so you do not count yourself.
- Previews write to their own store (`events-preview`), never to the real one.
- A new link, sample, question, idea or answer needs its name in `netlify/lib/events.mjs`. `npm test` fails if it is missing.

## Imprint and address

Set `IMPRINT_ADDRESS` (lines separated by `;`) and `IMPRINT_EMAIL` in Netlify under *Project configuration → Environment variables*, then trigger a deploy. They appear in the imprint and the privacy page and stay out of this public repository.

## Newsletter

The page asks anonymously who would want it. The form replaces that question once the imprint is complete and `NEWSLETTER_USERNAME` is set. Steps: [newsletter.md](newsletter.md).

## Name and domain

Changing the site name or adding a domain in Netlify needs no code change: the build takes the address from Netlify. Trigger a deploy afterwards.

## Rollback

Netlify → *Deploys* → choose the last good deploy → *Publish deploy*. Then revert the commit on `main`.
