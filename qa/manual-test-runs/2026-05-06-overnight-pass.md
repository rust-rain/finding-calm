# Finding Calm Overnight QA Pass — 2026-05-06

## Scope
This overnight pass covered a repo-based manual-functional preflight using focused QA sub-reviews for:
- navigation and structure
- audio / JavaScript behavior
- responsive and UI risks
- content / legal / outbound-link consistency

This was a **strong autonomous QA pass**, not a full real-browser/device certification run.

## What was covered
### Confirmed by script or file inspection
- smoke test
- outbound-link check
- page structure and internal links
- legal/disclosure file presence
- metadata review
- JavaScript logic review for theme and audio behavior
- CSS/markup review for responsive/UI risks

### Still needing browser/device verification
- jump-nav behavior with sticky/fixed header
- rapid audio interaction in real browsers
- storage-restricted/private-mode startup behavior
- touch ergonomics and sticky overlap on mobile
- dark mode contrast on actual devices
- deployed 404 behavior on final host

## Command evidence
- `python3 scripts/smoke_test.py` → passed
- `python3 scripts/check_outbound_links.py` → passed

## Confirmed bugs
1. **BUG-001 — Hero headline missing a space**
   - Low
   - `index.html:132`

2. **BUG-002 — Unhandled localStorage access can break JS startup**
   - High
   - `assets/js/main.js:4-5`, `47-48`

3. **BUG-003 — Rapid audio switching can lead to overlapping playback**
   - High
   - `assets/js/main.js:228-251`, `264-282`

4. **BUG-004 — Extra top gap on legal and 404 pages**
   - Medium
   - `assets/css/styles.css:42-49`

5. **BUG-005 — Placeholder production URLs remain in launch metadata**
   - High / blocked for launch
   - `index.html:10,16,17,22`

6. **BUG-006 — Legal pages are not yet complete for public launch**
   - High / blocked for launch
   - `legal/privacy.html`, `legal/imprint.html`

## Improvements captured
- Increase touch target sizes in jump nav and CTA chips
- Add loading/disabled state while audio is starting
- Evict failed audio-cache entries after failure
- Standardize outbound CTA wording
- Improve horizontal-scroll affordances on mobile
- Harden theme persistence fallback behavior

See:
- `qa/bugs.md`
- `qa/improvements.md`

## Per-subagent reports
- `qa/manual-test-runs/subagent-1-navigation-structure.md`
- `qa/manual-test-runs/subagent-2-audio-js.md`
- `qa/manual-test-runs/subagent-3-responsive-ui.md`
- `qa/manual-test-runs/subagent-4-content-legal-links.md`

## Release posture after this pass
### Current launch blockers
- Final production domain is still placeholder in metadata
- Privacy/imprint are still incomplete for public launch

### Highest-priority technical fixes
- Guard `localStorage` access
- Fix async audio race / overlap risk
- Remove unnecessary top gap on legal/404 pages

## Recommended next step
Do one real browser pass after fixes:
- desktop Chrome/Firefox
- mobile viewport check
- quick private/incognito sanity check
- audio interaction sanity check with rapid switching
