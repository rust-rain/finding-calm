# Pro White Noise — V1 launch tasks

This file tracks the concrete remaining work before a public V1 launch.

## V1 decisions

- No affiliate links for V1 or the near future.
- The site should first earn trust, prove usefulness, and collect basic visitor-behavior signals.
- Deployment should use an existing static hosting service connected to GitHub.
- Publishing should update automatically when we push to the selected production branch.
- Recommended default host for V1: Cloudflare Pages.

## Task 1 — Remove affiliate behavior and commercial framing

**Status:** Mostly complete in the repo. Final pre-launch check still needed after the production URL and outbound links are confirmed.

**Goal:** Make V1 feel trustworthy and useful, not monetized.

**Work:**
- Remove any affiliate-link language from visible copy unless it is explicitly historical/legal placeholder text that is clearly inactive.
- Ensure recommendation links are normal outbound links only.
- Update disclosure copy so it says there are no affiliate links or paid placements in V1.
- Remove or disable any affiliate-specific URL parameters if present.

**Acceptance criteria:**
- A visitor can clearly understand that V1 is not monetized through affiliate links.
- No outbound recommendation link contains affiliate/tracking partner parameters.
- Legal/disclosure page matches the actual V1 behavior.
- Main page copy does not create suspicion that recommendations are paid placements.

## Task 2 — Choose production deployment service and branch

**Status:** Partially complete. Recommended service is Cloudflare Pages and default production branch is `main`; GitHub remote/deployment connection still needs to be configured.

**Goal:** Decide the exact Git-based deployment path before public launch.

**Recommended default:** Cloudflare Pages connected to GitHub.

**Work:**
- Confirm the GitHub repository that will be used for deployment.
- Choose the production branch, e.g. `main` or `production`.
- Configure deploys so pushing to that branch publishes the site automatically.
- Configure preview deploys for pull requests or non-production branches if supported.

**Acceptance criteria:**
- Deployment service is connected to the correct GitHub repo.
- Production branch is documented in this file or `README.md`.
- A push to the production branch triggers a successful deployment.
- A non-production change can be previewed safely before becoming public.

## Task 3 — Configure static hosting

**Status:** Partially complete. Static hosting settings are documented; Cloudflare Pages `_headers`, `robots.txt`, and `404.html` are added. Actual provider setup still needs the GitHub remote and Cloudflare project.

**Goal:** Publish the static site with minimal moving parts.

**Work:**
- Configure static hosting with no build command unless a build step is introduced later.
- Use the repository root as the output directory.
- Confirm `index.html`, assets, audio files, and legal pages are served correctly.
- Enable HTTPS through the hosting provider.

**Acceptance criteria:**
- Public URL loads the homepage over HTTPS.
- CSS, JavaScript, images, audio, favicon, and legal pages load without 404s.
- Audio playback works from the deployed URL on desktop and mobile.
- Deployment does not depend on this laptop being online.

## Task 4 — Final domain and metadata pass

**Goal:** Remove placeholder domain references and make sharing look clean.

**Work:**
- Choose the final production domain.
- Replace placeholder canonical, Open Graph, and social URLs with the real domain.
- Verify page title, description, favicon, and social preview metadata.
- Confirm internal links use stable relative or production-safe URLs.

**Acceptance criteria:**
- No placeholder domain remains in `index.html`, legal pages, README, or docs intended for launch.
- Sharing the homepage shows a reasonable title, description, and image preview.
- Canonical URL points to the final production domain.
- Navigation works from every public page.

## Task 5 — Complete legal pages for V1 reality

**Goal:** Make legal pages honest, simple, and aligned with the actual launch setup.

**Work:**
- Complete imprint/operator details.
- Update privacy policy with the real hosting provider.
- If analytics are enabled, document the provider and data collected.
- If analytics are not enabled at launch, state that clearly and avoid analytics claims elsewhere.
- Update disclosure page to reflect no affiliate links or sponsorships in V1.

**Acceptance criteria:**
- Imprint contains the required real operator/contact details.
- Privacy policy names the actual host and analytics setup, if any.
- Disclosure page accurately says there are no affiliate links, paid placements, or sponsorships in V1.
- Footer links to all legal pages and all legal pages render correctly.

## Task 6 — Add privacy-friendly analytics, or explicitly defer it

**Status:** Deferred for V1 unless Ray explicitly changes this before launch.

**Goal:** Learn from visitor behavior without compromising trust.

**Recommended options:** Plausible, Cloudflare Web Analytics, or self-hosted Umami.

**Work:**
- Decide whether analytics are enabled for V1 or deferred until after launch.
- If enabled, use a privacy-friendly setup without invasive tracking.
- Track only useful high-level behavior: page views, returning usage if available, audio plays, outbound clicks, and device/referrer basics.
- Connect existing event hooks if they are still present and useful.

**Acceptance criteria:**
- Analytics decision is documented.
- If analytics are enabled, production dashboard receives test events.
- Analytics setup does not require an ugly cookie banner for the chosen configuration, unless legally necessary.
- Privacy policy accurately describes the analytics setup.

## Task 7 — Mobile and browser launch QA

**Goal:** Catch the practical issues real visitors will notice first.

**Work:**
- Test homepage on mobile viewport, desktop viewport, and at least two browsers.
- Test audio controls on iOS Safari or Android Chrome if possible.
- Check that recommendation cards/sections are readable and tappable on small screens.
- Check that no layout shift or broken spacing makes the site feel unfinished.

**Acceptance criteria:**
- Homepage is usable on mobile without horizontal scrolling.
- Audio controls work reliably after a user tap/click.
- All major sections remain readable on small screens.
- No obvious console errors appear during normal use.

## Task 8 — Performance and accessibility sweep

**Status:** Partially complete. Static smoke test now checks required assets, support files, internal references, and no-affiliate regressions. The large scenario images were converted from PNG to optimized progressive JPEGs, reducing that asset group from about 7.2 MB to about 0.55 MB. Browser/Lighthouse testing still needs to run against the deployed or local page.

**Goal:** Make the static site feel fast, calm, and usable.

**Work:**
- Run Lighthouse or browser audits for performance, accessibility, best practices, and SEO.
- Fix obvious low-effort issues: missing alt text, contrast problems, oversized assets, broken labels, missing document metadata.
- Confirm keyboard focus states and basic navigation are acceptable.

**Acceptance criteria:**
- Lighthouse has no severe V1-blocking issues.
- Images that need alt text have it.
- Interactive controls are reachable and understandable.
- Page loads quickly on a normal mobile connection.

## Task 9 — Outbound link and content verification

**Status:** Partially complete. `scripts/check_outbound_links.py` now verifies current outbound links; final content accuracy should still be reviewed manually near launch.

**Goal:** Avoid launching with stale, misleading, or broken recommendations.

**Work:**
- Re-check all outbound links.
- Confirm app/product names, availability, and claims are still accurate enough for V1.
- Remove claims that sound too certain if they are not backed by current research.
- Ensure recommendation copy prioritizes helpfulness over conversion.

**Acceptance criteria:**
- All outbound links open successfully.
- No recommendation is presented as sponsored or affiliate-backed.
- Claims are cautious, current, and not misleading.
- The page reads like a useful guide, not a sales funnel.

## Task 10 — Launch checklist and rollback path

**Status:** Partially complete. `docs/launch-checklist.md` now documents setup, QA, production smoke testing, and rollback; final provider-specific rollback can be confirmed after Cloudflare Pages is connected.

**Goal:** Make launch boring and recoverable.

**Work:**
- Create a short final launch checklist.
- Document how to roll back to the previous deployed version in the hosting service.
- Confirm who can access the deployment service and GitHub repo.
- Do one final production smoke test after deployment.

**Acceptance criteria:**
- Launch checklist exists and can be followed step by step.
- Rollback path is documented.
- Production deployment is smoke-tested after the final push.
- Ray has reviewed and approved V1 before public sharing.

## Suggested V1 launch order

1. Remove affiliate behavior and update disclosure/legal copy.
2. Choose final domain and deployment service settings.
3. Connect GitHub repo to Cloudflare Pages or chosen host.
4. Deploy a preview and test it.
5. Complete legal/privacy/domain metadata.
6. Decide analytics and wire it if enabled.
7. Run mobile, browser, performance, accessibility, and link QA.
8. Deploy production from the selected branch.
9. Smoke-test production.
10. Share publicly only after Ray's final review.
