# Netlify deployment runbook for Finding Calm

This repo is a static site. Netlify is a good fit because the deploy path is simple: GitHub push → Netlify build/deploy → HTTPS + CDN.

## Recommended settings
- Site type: static site
- Build command: `python3 scripts/build_netlify_dist.py`
- Publish directory: `dist`
- Production branch: `main` unless Ray chooses `production`
- Deploy previews: enabled
- Custom domain: add later once Ray confirms the final domain

## What this repo already has
- `index.html`, legal pages, `404.html`, `robots.txt`
- local CSS/JS/audio/images under `assets/`
- `_headers` for security and caching
- smoke test and outbound-link checker

## Deploy steps
1. Push the repo to GitHub.
2. In Netlify, choose **Add new site** → **Import an existing project**.
3. Connect the GitHub repo.
4. Set build command to none.
5. Set publish directory to `dist`.
6. Deploy.
7. Check the generated Netlify URL.
8. Attach the final custom domain when Ray chooses it.
9. Update canonical / OG / Twitter URLs to the final domain before public launch.
10. Fill in imprint and privacy details before public launch.

## Post-deploy checks
- Homepage loads over HTTPS.
- Legal pages load.
- Audio samples play after a click/tap.
- Outbound links work.
- No console errors during normal use.
- Build output does not expose `docs/`, `qa/`, `prompts/`, or other repo-only files.

## Rollback
If a bad deploy goes live:
1. Open Netlify deploy history.
2. Restore the last known-good deploy.
3. Or revert the Git commit and push a fix.
4. Re-run smoke checks.

## Notes
- Keep analytics deferred unless Ray explicitly wants them.
- Avoid adding Netlify features like Forms or Functions unless the site actually needs them.
- For this V1, the win is boring reliability, not platform cleverness.
