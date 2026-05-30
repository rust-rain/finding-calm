# pro-white-noise

Static website prototype for the selected "Finding Calm" baby white-noise landing page.

## Structure

- `index.html` — main landing page
- `assets/css/styles.css` — shared local styles for the site and legal pages
- `assets/js/main.js` — local JavaScript entry point
- `assets/images/` — local images for the main page
- `assets/audio/` — local audio files for the sampler
- `legal/` — privacy, disclosure, and imprint pages
- `404.html` and `robots.txt` — static hosting support files
- `netlify.toml` — Netlify build config
- `scripts/build_netlify_dist.py` — copies public files into `dist/` for Netlify
- `docs/` — research, deployment notes, and project docs
- `qa/` — QA plans, findings, and manual-review notes
- `TASKS.md` — short implementation checklist for v1

## Run locally

From the project directory:

```bash
python3 -m http.server 4173 --bind 0.0.0.0
```

Then open:

- `http://localhost:4173`
- or from Ray's local network: `http://192.168.2.215:4173`

## Current status

This is a near-launch static V1. The selected design is the baseline, local audio previews are wired up, researched recommendation cards are in place, and the site now includes stronger disclosure language, legal-page structure, metadata basics, favicon support, and analytics event hooks.

A few real launch blockers still remain before public release:
- final production domain
- GitHub remote connected to the deployment service
- completed imprint details
- completed privacy-controller / host / analytics details
- final verification of outbound links

## Research and planning docs

- `docs/research-apps.md` — real app shortlist and tradeoff notes
- `docs/research-products.md` — real sound-machine shortlist and tradeoff notes
- `docs/research-spotify-playlists.md` — Spotify playlist shortlist and caveats
- `docs/deployment-prep.md` — static-hosting and pre-launch checklist

## QA / smoke test

From the repo root:

```bash
python3 scripts/smoke_test.py
python3 scripts/check_outbound_links.py
```

The smoke test checks required static assets, internal file references, and old affiliate/sponsored launch wording. The outbound-link check verifies external recommendation/CDN links still return successful responses. See `docs/launch-checklist.md` for the final deployment runbook.

## Planned deployment direction

Recommended V1 deployment: Netlify connected to GitHub. Publish from the `main` branch unless Ray chooses a separate `production` branch. Build command: `python3 scripts/build_netlify_dist.py`. Publish directory: `dist`. The `_headers` file adds basic security headers and long-lived asset caching for Netlify.
