# QA Subagent 1 — Navigation & Structure

## Confirmed bugs
- **BUG-001 — Hero headline copy is missing a space**
  - `index.html:132` renders `More calm and joy<br />with your baby.` which displays as “More calm and joywith your baby.” in the current markup.

## Improvements
- None identified from file-only review.

## Needs browser verification
- Jump-nav anchor behavior with the fixed header (`#top`, `#basics`, `#use-cases`, `#sampler`, `#decision-guide`, `#recommendations`, `#faq`).
- Dark-mode toggle and audio sample controls in `assets/js/main.js`.
- Deployed 404 routing behavior on the final host/CDN.

## Evidence
- `index.html:115-123` has a complete page-section nav and all targets exist in the document.
- `index.html:132-138` contains the hero headline copy issue.
- `index.html:583-586` links to all three legal pages.
- `legal/privacy.html`, `legal/imprint.html`, `legal/disclosure.html` all exist and have titles/canonicals.
- `404.html:6-16` has `noindex` and a home link.
- `python3 scripts/smoke_test.py` passed: internal refs and required assets checked OK.
