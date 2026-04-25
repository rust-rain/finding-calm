# Deployment prep notes

Last updated: 2026-04-25

This project is still a local prototype, but it is close to a small static-site V1.

## What is already compatible with static hosting
- Plain `index.html`
- Local CSS, JavaScript, images, and audio files under `assets/`
- Additional legal pages under `legal/`
- No backend or database requirements

## Pre-launch checklist
- Replace recommendation placeholders on the landing page with researched real products/apps.
- Re-verify all product names, prices, subscription terms, and platform support before publishing.
- Add a final affiliate/disclosure review if monetized outbound links are introduced.
- Compress images and audio if page weight becomes a concern.
- Add favicon, social preview image, and final metadata.
- Review copy for medical-risk language and ensure guidance stays informational, not diagnostic.
- Add analytics only if actually needed, and update privacy language if that happens.

## Static hosting options
### Cloudflare Pages
- Best fit if the site stays fully static and you want easy CDN delivery.
- Deploy by connecting the repo and setting the output directory to the repo root.
- No build command is strictly required for the current version.

### Netlify
- Also a good fit for drag-and-drop or Git-based deploys.
- Publish directory can stay as the repository root.
- Good option if forms or redirects are added later.

### Vercel
- Works fine for static hosting even though it is often used for framework apps.
- Keep deployment simple: treat the repo as static files with no build step unless a future toolchain is added.

## Local verification assumptions
Current local preview assumption is:

```bash
python3 -m http.server 4173 --bind 0.0.0.0
```

Then open `http://localhost:4173`.

## Nice next steps after V1
- Add a tiny smoke-test script that checks all referenced local assets exist.
- Consider replacing CDN Tailwind usage with a compiled local stylesheet for production stability.
- Create final comparison-table content blocks driven from researched data files instead of hardcoded placeholder cards.
