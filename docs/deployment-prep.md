# Deployment prep notes

Last updated: 2026-05-01

This project is now close to a credible public V1, but it still has a few real launch blockers that depend on final domain and legal details.

## What is already good enough for a static V1
- Plain `index.html`
- Local CSS, JavaScript, images, and audio files under `assets/`
- Additional legal pages under `legal/`
- No backend or database requirements
- Clearer recommendation framing, safety language, and no-affiliate V1 disclosure placement
- Basic SEO/publication metadata added directly in the page
- Analytics event hooks prepared in JavaScript without forcing a provider yet

## Current launch blockers
- Replace the placeholder canonical domain `https://findingcalm.parent/` with the real production domain everywhere.
- Complete the imprint with real operator details.
- Complete the privacy policy with the real data controller, host, and analytics provider details.
- V1 decision: no affiliate links, paid placements, or sponsorship links. Re-check that this remains true before publishing.
- Re-verify outbound links one final time before publishing.

## Recommended analytics approach for V1
Recommended default: **defer analytics for V1** unless Ray explicitly wants usage data from day one. If enabled, use Plausible, Netlify Analytics, or self-hosted Umami.

Why:
- lightweight and privacy-conscious
- no complex consent banner pressure in the simplest cookieless setup
- enough for an early content site
- fits the static architecture

Prepared event hooks in `assets/js/main.js`:
- `audio_play`
- `audio_stop`
- `outbound_click`

Suggested first metrics to care about:
- which sample sounds are played most
- which recommendation links get clicked
- whether people reach recommendation rows and interact with them

Current V1 choice: analytics are deferred unless Ray decides otherwise before launch. If analytics are added later, update the privacy page in the same change.

## Recommended host
### Netlify
Best fit for V1.

Why:
- static hosting is first-class
- very simple Git-based deploys
- automatic HTTPS and global CDN
- deploy previews are easy to use
- easy to publish only the public site files, not the whole repo
- no backend complexity to manage

## Clean launch path
1. Push the repo to GitHub and confirm the remote is connected.
2. Create a Netlify site connected to the repo.
3. Use the selected production branch, defaulting to `main` unless Ray chooses `production`.
4. Deploy with:
   - build command: `python3 scripts/build_netlify_dist.py`
   - publish directory: `dist`
5. Attach the real custom domain.
6. Ensure HTTPS is active.
7. Replace all placeholder canonical/OG URLs with the final domain.
8. Fill legal pages with final real-world details.
9. Keep analytics disabled for V1 unless Ray explicitly enables a privacy-friendly provider.
10. Re-test on mobile and desktop.
11. Publish.

## Final pre-launch checklist
- [ ] real domain chosen and connected
- [ ] canonical URL updated
- [ ] Open Graph image URL updated if needed
- [ ] favicon displays correctly
- [ ] imprint completed
- [ ] privacy page completed
- [ ] disclosure confirms no affiliate links, paid placements, or sponsorship links in V1
- [ ] all outbound links rechecked
- [ ] audio samples load and play on mobile
- [ ] recommendation rows feel usable on a small screen
- [ ] final spelling/copy sweep done
- [x] analytics decision made: deferred for V1 unless Ray explicitly changes it

## Optional but sensible after launch
- add a custom social preview image instead of reusing the hero image
- move away from CDN Tailwind to a compiled local stylesheet for production stability
- add lightweight structured data later if the site expands into multiple articles or comparison content
- add a tiny smoke test that checks asset and link references
- consider Netlify Forms or Edge Functions only if the site later needs them
