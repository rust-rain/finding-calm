# Finding Calm V1 launch checklist

Use this as the final human-readable launch runbook. The repo is a static site, so the goal is a boring GitHub → hosting-provider deploy with no laptop dependency.

## 1. Before connecting deployment

- [ ] Confirm the GitHub repository URL.
- [ ] Confirm the production branch, default recommendation: `main`.
- [ ] Confirm the final production domain.
- [ ] Complete imprint/operator details.
- [ ] Complete privacy-controller details.
- [ ] Decide whether analytics stay deferred for V1. Current recommendation: defer.

## 2. Cloudflare Pages setup

Recommended V1 settings:

- Framework preset: none / static site
- Build command: none
- Build output directory: `/`
- Production branch: `main` unless Ray chooses `production`
- Preview deployments: enabled for non-production branches / pull requests if available

Acceptance check:

- [ ] First Cloudflare Pages deployment succeeds.
- [ ] Homepage loads on the generated Pages URL.
- [ ] Legal pages load.
- [ ] CSS, JavaScript, images, and audio files load.
- [ ] HTTPS is active.

## 3. Domain and metadata

- [ ] Connect the final custom domain.
- [ ] Replace `https://findingcalm.parent/` placeholders in canonical, Open Graph, Twitter image, legal pages, and docs intended for launch.
- [ ] Confirm shared link preview shows the correct title, description, and image.
- [ ] Confirm favicon displays.

## 4. Legal and trust

- [ ] Imprint has real required operator/contact details.
- [ ] Privacy policy names the real host and controller.
- [ ] Disclosure says V1 has no affiliate links, paid placements, sponsorships, or commission links.
- [ ] Footer/legal links work from homepage and legal pages.

## 5. Final QA

Run locally from repo root:

```bash
python3 scripts/smoke_test.py
python3 scripts/check_outbound_links.py
python3 -m http.server 4173 --bind 127.0.0.1
```

Then check:

- [ ] Homepage on desktop.
- [ ] Homepage on mobile viewport.
- [ ] Audio play/pause for all three samples.
- [ ] Only one audio sample plays at a time.
- [ ] Recommendation links open in new tabs.
- [ ] `python3 scripts/check_outbound_links.py` returns successful responses for all external links.
- [ ] No visible affiliate/sponsored wording except the disclosure that V1 has none.
- [ ] Browser console has no obvious runtime errors during normal use.

## 6. Production smoke test after deploy

- [ ] Homepage returns HTTP 200.
- [ ] `/legal/privacy.html`, `/legal/disclosure.html`, and `/legal/imprint.html` return HTTP 200.
- [ ] `assets/css/styles.css` and `assets/js/main.js` return HTTP 200.
- [ ] Audio files return HTTP 200 and play after a user click/tap.
- [ ] Cloudflare Pages deployment points to the expected commit SHA.

## 7. Rollback

If production looks broken:

1. Open Cloudflare Pages project deployments.
2. Select the last known-good deployment.
3. Use Cloudflare Pages rollback/promote controls to restore it.
4. If needed, revert the bad Git commit locally and push a fix to the production branch.
5. Re-run the production smoke test.

## Current blockers

- Git remote is not configured locally yet.
- Cloudflare Pages project is not connected yet.
- Final production domain is unknown.
- Imprint/controller/legal details are still missing.
