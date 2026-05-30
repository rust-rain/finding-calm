# Finding Calm Improvements Backlog

Use this file for non-defect improvements, polish ideas, UX refinements, and nice-to-have changes that come out of QA.

---

## IMP-001 — Increase touch target sizes in jump nav and CTA chips
- **Priority:** high
- **Area:** navigation / recommendation cards
- **Type:** UX / accessibility
- **Suggestion:** Increase padding and/or minimum height for jump-nav chips and small outbound CTA pills to better approach 44px touch targets on phones.
- **Why it helps:** Reduces mis-taps and makes the page more comfortable for tired parents using one hand on mobile.
- **Evidence:** `assets/css/styles.css:267-306`, `index.html:316-332`, `index.html:408-423`, `index.html:475-489`
- **Owner:** Adam
- **Status:** open

## IMP-002 — Add a loading/disabled state while audio is starting
- **Priority:** medium
- **Area:** audio sampler
- **Type:** UX / accessibility
- **Suggestion:** Show a clear loading/starting state and temporarily suppress repeated taps while a sample is fetching/decoding.
- **Why it helps:** Makes the async behavior clearer and reduces the chance of rapid interaction causing confusing playback results.
- **Evidence:** `assets/js/main.js:228-282`
- **Owner:** Adam
- **Status:** needs-retest

## IMP-003 — Evict failed audio-cache entries after fetch/decode failure
- **Priority:** medium
- **Area:** audio sampler
- **Type:** reliability / maintainability
- **Suggestion:** If an audio buffer load fails, remove the cached failed promise so a retry can succeed without a full page refresh.
- **Why it helps:** Prevents transient network/decode failures from becoming sticky for the whole session.
- **Evidence:** `assets/js/main.js:128-140`
- **Owner:** Adam
- **Status:** needs-retest

## IMP-004 — Standardize outbound CTA wording
- **Priority:** medium
- **Area:** recommendations
- **Type:** content / UX
- **Suggestion:** Use one consistent pattern for external CTA labels. The Rohm link label `View product` is less specific than the other destination-based labels.
- **Why it helps:** Improves scanability and trust by making link destinations more obvious.
- **Evidence:** `index.html` recommendation CTA labels; Rohm currently uses `View product`
- **Owner:** Adam
- **Status:** open

## IMP-005 — Improve horizontal-scroll affordances on mobile
- **Priority:** medium
- **Area:** use-cases / recommendation sections
- **Type:** UX
- **Suggestion:** Consider stronger visual cues for horizontal carousels and possibly `overscroll-behavior-x: contain`.
- **Why it helps:** Makes sideways scrolling more discoverable and reduces awkward scroll chaining on touch devices.
- **Evidence:** `index.html:316-332`, `index.html:408-423`, `index.html:475-489`
- **Owner:** Adam
- **Status:** open

## IMP-006 — Harden theme persistence for storage-restricted contexts
- **Priority:** medium
- **Area:** theme toggle
- **Type:** reliability
- **Suggestion:** Wrap storage reads/writes in guards and fall back cleanly when storage is unavailable.
- **Why it helps:** Makes theme behavior more robust in privacy-restricted browsers and embedded contexts.
- **Evidence:** `assets/js/main.js:4-5`, `17-19`, `38-42`, `47-48`
- **Owner:** Adam
- **Status:** open
