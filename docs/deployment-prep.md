# Deployment prep notes

Last updated: 2026-04-26

This project is now close to a credible public V1, but it still has a few real launch blockers that depend on final domain and legal details.

## What is already good enough for a static V1
- Plain `index.html`
- Local CSS, JavaScript, images, and audio files under `assets/`
- Additional legal pages under `legal/`
- No backend or database requirements
- Clearer recommendation framing, safety language, and affiliate disclosure placement
- Basic SEO/publication metadata added directly in the page
- Analytics event hooks prepared in JavaScript without forcing a provider yet

## Current launch blockers
- Replace the placeholder canonical domain `https://findingcalm.parent/` with the real production domain everywhere.
- Complete the imprint with real operator details.
- Complete the privacy policy with the real data controller, host, and analytics provider details.
- Decide whether affiliate links are actually live at launch and confirm the disclosure copy matches reality.
- Re-verify outbound links one final time before publishing.

## Recommended analytics approach for V1
Recommended default: **Plausible** or **self-hosted Umami**, only if Ray actually wants usage data from day one.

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

If analytics are not essential on day one, the cleanest move is to launch with no analytics first and add Plausible later together with a small privacy-policy update.

## Recommended host
### Cloudflare Pages
Best fit for V1.

Why:
- static hosting is first-class
- easy Git-based deploys
- global CDN and HTTPS by default
- custom domain setup is straightforward
- no backend complexity to manage

## Clean launch path
1. Push the repo to GitHub.
2. Create a Cloudflare Pages project connected to the repo.
3. Deploy with:
   - build command: none
   - output directory: `/`
4. Attach the real custom domain.
5. Ensure HTTPS is active.
6. Replace all placeholder canonical/OG URLs with the final domain.
7. Fill legal pages with final real-world details.
8. Optionally add Plausible or Umami and update the privacy page accordingly.
9. Re-test on mobile and desktop.
10. Publish.

## Final pre-launch checklist
- [ ] real domain chosen and connected
- [ ] canonical URL updated
- [ ] Open Graph image URL updated if needed
- [ ] favicon displays correctly
- [ ] imprint completed
- [ ] privacy page completed
- [ ] disclosure matches actual affiliate behavior
- [ ] all outbound links rechecked
- [ ] audio samples load and play on mobile
- [ ] recommendation rows feel usable on a small screen
- [ ] final spelling/copy sweep done
- [ ] analytics decision made

## Optional but sensible after launch
- add a custom social preview image instead of reusing the hero image
- move away from CDN Tailwind to a compiled local stylesheet for production stability
- add lightweight structured data later if the site expands into multiple articles or comparison content
- add a tiny smoke test that checks asset and link references
