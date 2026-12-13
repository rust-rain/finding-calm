# Pro White Noise — V1 Kanban

This file is the lean source of truth for V1 launch work.

## How to use this board

Move task cards between these sections as work changes:

- **OPEN** — ready to start, not currently being worked on.
- **IN PROGRESS** — actively being worked on now.
- **BLOCKED** — cannot progress safely without external input, access, domain, legal detail, or deployed environment.
- **REVIEW NEEDED** — implemented or documented; Ray should review/approve before we close it.
- **CLOSED** — accepted, verified, or intentionally deferred.

Keep cards small. Each task should have a stable ID, owner, next action, acceptance criteria, and evidence when available.

## Current direction (2026-12-13)

The owner supports exploring transparent affiliate income after safety, evidence, legal and technical preparation. No affiliate links have been implemented or authorized for activation by this documentation change. See the [launch readiness review](docs/2026-12-13-launch-readiness-review.md) for prioritized next steps, limitations and release gates. The V1 decisions below record the earlier prototype plan; its no-affiliate and hosting assumptions must be revisited before a new launch.

## Historical V1 decisions

- No affiliate links for V1 or the near future.
- The site should first earn trust, prove usefulness, and collect basic visitor-behavior signals later if useful.
- Deployment should use an existing static hosting service connected to GitHub.
- Publishing should update automatically when we push to the selected production branch.
- Selected V1 host: Netlify, using a no-build static deploy from `netlify.toml`.
- Selected production branch: `production`.
- Analytics are deferred for V1 unless Ray explicitly changes this before launch.

---

## OPEN



### V1-007 — Mobile and browser launch QA

**Owner:** Adam
**Next action:** Run real browser QA on desktop and mobile viewport after addressing the current repo-based findings; test at least two browsers if available.

**Acceptance criteria:**
- Homepage is usable on mobile without horizontal scrolling.
- Audio controls work reliably after a user tap/click.
- Only one audio sample plays at a time.
- Recommendation sections remain readable and tappable on small screens.
- No obvious console errors appear during normal use.

**Evidence so far:**
- Repo-based overnight QA pass saved in `qa/manual-test-runs/2026-05-06-overnight-pass.md`.
- Confirmed issues captured in `qa/bugs.md`, including audio race risk, storage-guard risk, and extra top gap on legal/404 pages.
- Improvements captured in `qa/improvements.md`, including tap-target sizing and mobile horizontal-scroll affordances.
- Still pending: true browser/device verification.

### V1-008 — Lighthouse / accessibility QA

**Owner:** Adam
**Next action:** Run Lighthouse or equivalent browser audit once a browser/deployed URL is available.

**Acceptance criteria:**
- No severe V1-blocking Lighthouse issues.
- Images that need alt text have it.
- Interactive controls are reachable and understandable.
- Page loads quickly on a normal mobile connection.

**Evidence so far:**
- `python3 scripts/smoke_test.py` passes.
- Missing-alt/button-label checks passed via local parser.
- Scenario images reduced from about 7.2 MB to about 0.55 MB total.

### V1-009 — Final recommendation content accuracy review

**Owner:** Adam + Ray
**Next action:** Do a final near-launch manual read of recommendation claims and product/app availability.

**Acceptance criteria:**
- App/product names and links are current enough for launch.
- Claims are cautious, current, and not misleading.
- The page reads like a useful guide, not a sales funnel.
- No recommendation is presented as sponsored or affiliate-backed.

**Evidence so far:**
- `python3 scripts/check_outbound_links.py` checks current external links.
- Latest run returned 200 for 9 outbound links.

---

## IN PROGRESS



### V1-011 — Keep launch board current

**Owner:** Adam
**Next action:** Update this file whenever work status changes, especially after commits or blockers are resolved.

**Acceptance criteria:**
- Tasks are grouped by actual state.
- Blockers are explicit and actionable.
- Review-needed work is easy for Ray to inspect.
- Closed tasks include evidence or a clear deferral decision.

**Evidence:** This Kanban rewrite.

---

## BLOCKED

### V1-002 — Connect GitHub repo and production branch

**Owner:** Ray + Adam
**Blocker:** No Git remote is configured locally yet.

**Next action:** Ray provides or creates the GitHub repo/remote; then Adam can add remote, push, and verify branch setup.

**Acceptance criteria:**
- GitHub remote is configured locally.
- `production` branch is documented and exists.
- A push to the production branch can trigger deployment after Netlify is connected.
- Non-production changes do not automatically publish unless Ray explicitly enables previews later.

**Evidence so far:**
- Dedicated production branch should be `production`.
- Local repo currently has no configured remote.

### V1-003 — Create and connect Netlify project

**Owner:** Ray + Adam
**Blocker:** Requires GitHub remote and Netlify project access/setup.

**Next action:** Connect Netlify to the GitHub repo.

**Recommended settings:**
- Framework preset: none / static site
- Build command: none
- Publish directory: repository root (`.`)
- Production branch: `production`
- Branch deploys / deploy previews: disabled for now, so public deploys come only from `production`

**Acceptance criteria:**
- Public preview URL loads over HTTPS.
- CSS, JS, images, audio, favicon, and legal pages load without 404s.
- Deployment does not depend on this laptop being online.

**Evidence so far:**
- `_headers`, `netlify.toml`, `robots.txt`, and `404.html` are in place.
- Local static server smoke tests passed.

### V1-004 — Final domain and metadata pass

**Owner:** Ray + Adam
**Blocker:** Final production domain is unknown.

**Next action:** Ray chooses the production domain; Adam replaces placeholder metadata.

**Acceptance criteria:**
- No `https://findingcalm.parent/` placeholder remains in launch files.
- Canonical URL points to the final production domain.
- Open Graph/Twitter image URLs point to the final production domain.
- Shared homepage preview shows a reasonable title, description, and image.

**Evidence so far:**
- Placeholder locations are known in `index.html` and legal pages.

### V1-005 — Complete legal pages with real details

**Owner:** Ray
**Blocker:** Requires real operator/controller/contact/hosting details.

**Next action:** Ray provides the legal/operator details or chooses how to handle legal review.

**Acceptance criteria:**
- Imprint contains required real operator/contact details.
- Privacy policy names the real controller and host.
- Privacy policy accurately states analytics are deferred, unless Ray changes that decision.
- Disclosure page accurately says there are no affiliate links, paid placements, or sponsorships.

**Evidence so far:**
- Legal page structure exists.
- Current disclosure/privacy copy matches no-affiliate V1 reality.

### V1-012 — Production smoke test and rollback confirmation

**Owner:** Adam
**Blocker:** Requires deployed production or preview URL.

**Next action:** After Netlify deploys, run final production smoke checks and confirm rollback path.

**Acceptance criteria:**
- Homepage returns HTTP 200.
- Legal pages return HTTP 200.
- CSS/JS/audio assets return HTTP 200.
- Audio plays after a user click/tap.
- Netlify deployment points to the expected commit SHA.
- Rollback path is confirmed in Netlify.

**Evidence so far:**
- `docs/launch-checklist.md` includes production smoke test and rollback instructions.

---

## REVIEW NEEDED


### V1-017 — Audio sampler launch hardening

**Owner:** Ray / Adam review
**What changed:** Hardened the homepage audio sampler against stale async starts, added a simple accessible starting state, and made failed audio-buffer loads retryable in the same page session.

**Acceptance criteria:**
- Rapidly tapping different audio cards keeps only the latest selected sample active.
- Stale async Web Audio/fallback starts cannot overwrite or stop a newer active sample.
- Failed audio-buffer loads are evicted from the cache so a retry can succeed later in the same page session.
- `python3 scripts/smoke_test.py` passes.
- `python3 scripts/check_outbound_links.py` is run if the network allows it; environment-related failures are documented if it cannot complete.

**Evidence:**
- `assets/js/main.js` now checks request freshness before activating playback.
- `assets/js/main.js` evicts rejected audio-buffer promises from the cache.
- `python3 scripts/smoke_test.py` passes.

### V1-018 — Netlify static deploy preparation

**Owner:** Ray / Adam review
**What changed:** Added a minimal `netlify.toml` for a no-build static deploy and updated deployment docs/checklists so Netlify is the primary V1 deployment path without backend work.

**Acceptance criteria:**
- Netlify can publish the repository root with no build command.
- Security/cache headers match the existing static-hosting intent.
- Deployment docs identify the remaining real blockers: Git remote/Netlify connection, final domain, and legal details.

**Evidence:**
- `netlify.toml` is present.
- `docs/deployment-prep.md` and `docs/launch-checklist.md` document Netlify settings.
- The local checkout has only the `work` branch and no configured remote, so `chore/netlify-deployment` could not be inspected here.

### V1-015 — Dark mode readability and component consistency

**Owner:** Ray review
**What changed:** Added dark-mode CSS overrides for Tailwind text/background/border utility colors so headings, body copy, cards, warnings, recommendation areas, FAQ, nav, and footer stay readable without changing bright mode.

**Acceptance criteria:**
- Hero headline, body copy, cards, warnings, recommendation sections, FAQ, and footer are readable in dark mode.
- Dark mode feels consistent across components instead of mixing very bright cards with nearly invisible headings.
- Bright mode remains visually unchanged.
- Screenshots from tired-parent mobile reading context no longer show low-contrast section headings.

**Evidence:**
- Screenshots from Ray showed low-contrast dark-mode headings/body text and inconsistent bright cards.
- `python3 scripts/smoke_test.py` passes.
- Local static server serves updated CSS.

### V1-016 — Section navigation and shareable anchors

**Owner:** Ray review
**What changed:** Added a sticky horizontal section navigation and stable anchors for Start, Basics, Use cases, Sounds, Choose, Shortlist, and FAQ.

**Acceptance criteria:**
- Visitors can jump to key sections from near the top of the page.
- Key sections have stable URL anchors that can be shared.
- Navigation works on mobile and desktop without making the page feel cluttered.
- Existing primary CTA still works.

**Evidence:**
- Anchor URLs checked locally: `#basics`, `#use-cases`, `#sampler`, `#decision-guide`, `#recommendations`, `#faq`.
- `python3 scripts/smoke_test.py` passes.

### V1-001 — No-affiliate V1 trust posture

**Owner:** Ray review
**What changed:** Removed sponsored/affiliate behavior and changed public copy to state that the site currently has no affiliate links, paid placements, sponsorships, or commission links.

**Acceptance criteria:**
- A visitor can clearly understand that the site is not monetized through affiliate links.
- No outbound recommendation link contains affiliate/tracking partner parameters.
- Legal/disclosure page matches actual V1 behavior.
- Main page copy does not feel like a sales funnel.

**Evidence:**
- `rel="sponsored"` removed from recommendation links.
- Smoke test blocks old affiliate-launch wording from returning.
- `python3 scripts/check_outbound_links.py` checks current outbound links.

### V1-010 — Launch checklist and rollback runbook

**Owner:** Ray review
**What changed:** Added `docs/launch-checklist.md` with deployment setup, QA, production smoke test, and rollback path.

**Acceptance criteria:**
- Checklist is clear enough to follow step by step.
- Rollback path is understandable.
- QA commands match actual scripts in the repo.
- Ray has reviewed and approved V1 before public sharing.

**Evidence:**
- `docs/launch-checklist.md`
- `scripts/smoke_test.py`
- `scripts/check_outbound_links.py`

### V1-013 — Static hosting support files and QA tooling

**Owner:** Ray review
**What changed:** Added `_headers`, `404.html`, `robots.txt`, smoke test, and outbound link checker for static hosting.

**Acceptance criteria:**
- Static hosting support files are appropriate for V1.
- Smoke/link scripts are useful and not overengineered.
- README documents the commands clearly.

**Evidence:**
- `python3 scripts/smoke_test.py` passes.
- `python3 scripts/check_outbound_links.py` passes.
- Local static server served homepage, legal pages, support files, assets, and audio.

### V1-014 — Scenario image performance optimization

**Owner:** Ray review
**What changed:** Converted five large scenario images from PNG to optimized progressive JPEG and added lazy/async loading to below-the-fold images.

**Acceptance criteria:**
- Visual quality remains acceptable.
- Page feels lighter/faster.
- Image references resolve correctly.

**Evidence:**
- Scenario image group reduced from about 7.2 MB to about 0.55 MB.
- `python3 scripts/smoke_test.py` passes.

---

## CLOSED

### V1-006 — Analytics decision for V1

**Owner:** Ray
**Decision:** Deferred for V1 unless Ray explicitly changes this before launch.

**Acceptance criteria:**
- Analytics decision is documented.
- Privacy/disclosure copy does not claim analytics are active.
- Event hooks may remain in code but should stay disabled by default.

**Evidence:**
- README, privacy page, launch checklist, and this board document analytics as deferred.

