# QA Subagent 4 — Content / legal / outbound-link review

## Confirmed bugs
- **[high] Launch blocker:** placeholder production URLs are still present in canonical / OG / Twitter metadata (`https://findingcalm.parent/`). This must be replaced before launch.
- **[high] Launch blocker:** legal completeness is still not final. `legal/privacy.html` still requires real controller/host details, and `legal/imprint.html` is still a placeholder instead of a publishable imprint.

## Improvements
- Standardize outbound CTA wording. Most external links use destination-based labels like **Open in Spotify** / **View on Amazon**, but the Rohm link is only **View product**; a more specific label would scan better.
- Consider making all external CTA labels follow one pattern (e.g. **Open Spotify playlist**, **Open App Store**, **Open Google Play**, **Open manufacturer site**) for clearer consistency.

## Needs browser verification
- Visual check that the generic **View product** CTA still reads clearly in the rendered card layout on mobile and desktop.
- Final launch-browser check after placeholder metadata is replaced, to confirm preview / canonical metadata and legal-link presentation are correct.

## Evidence
- `python3 scripts/smoke_test.py` → passed.
- `python3 scripts/check_outbound_links.py` → passed for 17 outbound links.
- `index.html:10, 16, 17, 22, 525, 555, 584-586`
- `legal/privacy.html:8, 19-44, 52`
- `legal/disclosure.html:8, 19-38`
- `legal/imprint.html:8, 18, 38, 40`
- `docs/launch-checklist.md:35, 41, 43, 90`
