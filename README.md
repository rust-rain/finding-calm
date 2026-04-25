# pro-white-noise

Static website prototype for the selected "Finding Calm" baby white-noise landing page.

## Structure

- `index.html` — main landing page
- `assets/css/styles.css` — shared local styles for the site and legal pages
- `assets/js/main.js` — local JavaScript entry point
- `assets/images/` — local images for the main page
- `assets/audio/` — local audio files for the sampler
- `legal/` — privacy, disclosure, and imprint pages
- `docs/` — research and project notes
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

This is still a local prototype. The selected Stitch design is now the baseline, local audio previews are wired up, and the landing page now includes visible prototype/disclaimer messaging. Recommendation cards on the main page are still intentionally placeholders until they are swapped with researched real products.

## Research and planning docs

- `docs/research-apps.md` — real app shortlist and tradeoff notes
- `docs/research-products.md` — real sound-machine shortlist and tradeoff notes
- `docs/deployment-prep.md` — static-hosting and pre-launch checklist

## Planned deployment direction

This repo is being prepared for simple static deployment later via Cloudflare Pages, Netlify, or Vercel. For the current prototype, the repo root can be published directly as a static site with no required build step.
