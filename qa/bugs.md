# Finding Calm Bug Register

Use this file for confirmed or suspected defects found during QA.

## Status values
- open
- needs-retest
- verified
- fixed
- blocked

## Severity values
- critical
- high
- medium
- low

---

## BUG-001 — Hero headline is missing a space
- **Status:** fixed (2026-12-23: the space is in the markup since May)
- **Severity:** low
- **Area:** homepage hero copy
- **Environment:** all browsers / all viewports (markup issue)
- **Summary:** The hero H1 currently renders `joywith` instead of `joy with`.
- **Steps to reproduce:**
  1. Open `index.html`
  2. Read the main hero headline
- **Expected result:** Headline reads `More calm and joy with your baby.`
- **Actual result:** Current markup `More calm and joy<br />with your baby.` produces `joywith`.
- **Evidence:** `index.html:132`
- **Owner:** Adam
- **Notes:** Cosmetic but user-visible on first screen.

## BUG-002 — Unhandled localStorage access can break JS startup
- **Status:** fixed (2026-12-23: storage access is guarded; retested)
- **Severity:** high
- **Area:** theme toggle / global JS initialization
- **Environment:** storage-restricted or privacy-restricted browser contexts
- **Summary:** `window.localStorage.getItem()` is called at module load without a guard, which can throw in some environments and prevent the theme/audio script from initializing.
- **Steps to reproduce:**
  1. Open the site in a browser context that blocks or throws on storage access
  2. Load the page
- **Expected result:** Page loads and theme/audio features degrade gracefully even if storage is unavailable.
- **Actual result:** Script can fail before initialization completes.
- **Evidence:** `assets/js/main.js:4-5`, `assets/js/main.js:47-48`
- **Owner:** Adam
- **Notes:** Needs browser verification in a restricted storage context, but the code risk is clear.

## BUG-003 — Rapid audio switching can lead to overlapping playback
- **Status:** fixed (2026-12-23: rapid switching retested in Chrome, one sample plays)
- **Severity:** high
- **Area:** audio sampler
- **Environment:** likely reproducible in real browsers during rapid interaction
- **Summary:** Async startup of one sample can complete after a later click, allowing stale playback to start and overlap with the newer sample.
- **Steps to reproduce:**
  1. Open the homepage
  2. Rapidly click/tap different audio cards before the first sample fully starts
- **Expected result:** Only the most recently selected sample should play.
- **Actual result:** Earlier in-flight playback can win late and start anyway, causing overlap.
- **Evidence:** `assets/js/main.js:228-251`, `assets/js/main.js:264-282`
- **Owner:** Adam
- **Notes:** Code was hardened in the V1-017 sprint; still requires real browser/mobile rapid-tap verification before marking fixed.

## BUG-004 — Extra top gap on legal and 404 pages
- **Status:** fixed (2026-12-23: the top offset only applies to the page with the fixed header)
- **Severity:** medium
- **Area:** legal pages / 404 layout
- **Environment:** all browsers / all viewports
- **Summary:** Global body top padding is applied even on pages that do not use the fixed homepage header.
- **Steps to reproduce:**
  1. Open `404.html` or any page under `legal/`
  2. Inspect the top spacing before the main content
- **Expected result:** Pages without the fixed header should not inherit unnecessary top offset.
- **Actual result:** A visible extra top gap appears.
- **Evidence:** `assets/css/styles.css:42-49`, `404.html:1-13`, `legal/privacy.html:1-20`
- **Owner:** Adam
- **Notes:** Confirm visual impact in-browser; structurally confirmed from CSS.

## BUG-005 — Placeholder production URLs remain in launch metadata
- **Status:** fixed (2026-12-23: the build sets the real address)
- **Severity:** high
- **Area:** SEO / social metadata / launch readiness
- **Environment:** production launch
- **Summary:** Canonical / OG / Twitter metadata still use the placeholder domain `https://findingcalm.parent/`.
- **Steps to reproduce:**
  1. Open `index.html`
  2. Inspect canonical and social metadata URLs
- **Expected result:** Metadata should use the final production domain.
- **Actual result:** Placeholder production URLs remain.
- **Evidence:** `index.html:10,16,17,22`
- **Owner:** Ray + Adam
- **Notes:** Known launch blocker until final domain is chosen.

## BUG-006 — Legal pages are not yet complete for public launch
- **Status:** open (2026-12-23: texts are final; postal address and email are still missing, see tasks.md V1-020)
- **Severity:** high
- **Area:** legal / compliance / launch readiness
- **Environment:** production launch
- **Summary:** Privacy and imprint pages still contain placeholder or incomplete operator/controller/hosting details.
- **Steps to reproduce:**
  1. Open `legal/privacy.html` and `legal/imprint.html`
  2. Review controller, host, and imprint content
- **Expected result:** Publishable legal pages with real required details.
- **Actual result:** Pages still contain placeholders / incomplete details.
- **Evidence:** `legal/privacy.html:19-44,52`, `legal/imprint.html:18,38,40`
- **Owner:** Ray
- **Notes:** Known launch blocker; not a code bug, but a release-blocking defect.
