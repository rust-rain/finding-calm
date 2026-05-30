# Finding Calm Website Test Plan

## 1. Purpose
This test plan covers QA for the **Finding Calm** V1 website: a static educational landing page about baby white noise with audio samples, recommendation links, legal pages, and basic analytics hooks.

Goal: verify the site is safe to launch, functionally correct, content-consistent, mobile-friendly, and free of obvious regressions.

## 2. Project understanding summary
Current site characteristics based on repo review:
- Static site with `index.html` as the main landing page
- Supporting pages: `404.html`, `legal/privacy.html`, `legal/disclosure.html`, `legal/imprint.html`
- Key interactive features:
  - light/dark theme toggle with localStorage persistence
  - jump navigation to sections
  - audio sampler with 3 local sound previews
  - outbound recommendation links to Spotify, app stores, Amazon, and vendor sites
  - analytics event hooks for outbound clicks and audio events
- Existing QA scripts:
  - `python3 scripts/smoke_test.py`
  - `python3 scripts/check_outbound_links.py`

## 3. Test objectives
- Confirm all core pages load and render correctly
- Validate key user flows on desktop and mobile
- Verify audio sampler behavior and accessibility basics
- Ensure outbound links, legal links, and internal navigation work
- Catch broken assets, console/runtime errors, and content issues before launch
- Verify launch blockers are clearly identified when they are not testable yet

## 4. Scope

### In scope
- Homepage content and layout
- Section navigation and anchor links
- Theme toggle behavior
- Audio sample playback behavior
- Recommendation cards and outbound links
- Legal pages and 404 page
- Metadata basics (title, description, canonical, OG/Twitter, favicon)
- Responsive behavior on common viewport sizes
- Basic accessibility checks
- Browser console sanity
- Existing smoke and outbound-link scripts

### Out of scope
- Backend/API testing (none in V1)
- User accounts, forms, payments, authentication (not present)
- Full legal approval of wording/content
- Production analytics validation before a real analytics provider is configured
- SEO performance beyond basic technical sanity

## 5. Risks and focus areas
High-risk or launch-sensitive areas:
- Audio playback differences across browsers/devices
- Mobile layout issues on narrow screens
- External recommendation links changing or breaking
- Placeholder legal/domain details going live by mistake
- Theme toggle persistence or contrast issues in dark mode
- CDN dependency on Tailwind/fonts availability

## 6. Test environments

### Browsers
Minimum manual coverage:
- Chrome (desktop)
- Firefox (desktop)
- Safari or WebKit-based browser if available
- Chrome on Android
- Safari on iPhone

### Viewports
- Desktop: 1440px+
- Laptop: 1280px
- Tablet: 768px
- Mobile: 390px / 375px

### Test setup
- Local server: `python3 -m http.server 4173 --bind 127.0.0.1`
- Pre-check scripts:
  - `python3 scripts/smoke_test.py`
  - `python3 scripts/check_outbound_links.py`

## 7. Test approach

### A. Automated pre-checks
Run on every release candidate:
1. `python3 scripts/smoke_test.py`
2. `python3 scripts/check_outbound_links.py`

Expected result: both pass with no missing assets, no broken internal references, and no blocked affiliate wording.

### B. Manual functional testing

#### 1. Homepage load and structure
- Verify homepage returns 200
- Verify hero section, main sections, recommendation blocks, FAQ, and footer are visible
- Verify no broken images/icons/styles
- Verify no overlap or clipped text on desktop/mobile

#### 2. Navigation
- Verify top home button returns to homepage start
- Verify jump-nav links scroll to the correct sections:
  - Start
  - Basics
  - Use cases
  - Sounds
  - Choose
  - Shortlist
  - FAQ
- Verify anchor navigation still works after page refresh with hash

#### 3. Theme toggle
- Verify light mode is default unless system or saved preference says otherwise
- Verify toggle switches between light/dark mode
- Verify icon, aria-label, and `aria-pressed` state update correctly
- Verify selected theme persists after refresh via localStorage
- Verify system theme changes apply when no saved preference exists

#### 4. Audio sampler
For each sample: White Noise, Ocean Waves, Gentle Rain
- Verify audio starts on click/tap
- Verify audio can be stopped by clicking the active card again
- Verify keyboard activation works with Enter and Space
- Verify only one sample plays at a time
- Verify status text updates appropriately
- Verify playback failure is handled without breaking the page
- Verify audio works after browser autoplay restrictions are satisfied by user interaction

#### 5. Recommendation links
- Verify each outbound recommendation link opens correctly
- Verify links intended to open in a new tab actually do so
- Verify no obviously wrong destinations or mislabeled links
- Verify outbound click tracking hooks do not break navigation

#### 6. Legal and trust pages
- Verify `legal/privacy.html`, `legal/disclosure.html`, and `legal/imprint.html` load
- Verify legal pages link back to home
- Verify footer/legal links work from homepage and legal pages
- Verify placeholder legal text is clearly identified and tracked as a launch blocker, not missed in QA

#### 7. 404 page
- Open a non-existent route
- Verify 404 page appears
- Verify it is readable/styled correctly
- Verify back-to-home link works
- Verify `noindex,follow` meta is present

#### 8. Metadata and technical sanity
- Verify page title and description are correct
- Verify canonical URL is present
- Verify Open Graph/Twitter metadata exists
- Verify favicon loads
- Verify robots.txt loads
- Verify `_headers` file is present for deployment

### C. Responsive and visual QA
- Check all major sections on desktop, tablet, and mobile
- Confirm cards, audio controls, and text blocks remain readable
- Confirm horizontal scrolling in the use-cases carousel behaves acceptably on touch devices
- Check spacing, alignment, and image cropping in light and dark mode
- Confirm sticky/fixed header does not hide important anchored content

### D. Accessibility QA (basic release-level)
- Keyboard-only navigation through interactive elements
- Visible focus states on links, cards, and theme toggle
- Reasonable heading hierarchy
- Alt text present for meaningful images
- Audio controls have understandable labels/states
- Screen-reader live region updates for audio status
- Check color contrast for core text, buttons, and cards in both themes

### E. Console and runtime QA
- Open DevTools console during normal use
- Verify no obvious runtime errors during:
  - page load
  - theme switching
  - audio playback
  - outbound-link clicking

## 8. Suggested test cases

### Smoke
- ST-01 Homepage loads successfully
- ST-02 Legal pages load successfully
- ST-03 Required CSS/JS/audio/image assets load
- ST-04 No broken internal links
- ST-05 Outbound link checker passes

### Functional
- FN-01 Jump nav links target correct sections
- FN-02 Theme toggle changes theme correctly
- FN-03 Theme preference persists after refresh
- FN-04 Each audio sample plays
- FN-05 Only one audio sample plays at a time
- FN-06 Active audio sample stops on second activation
- FN-07 Audio cards work by keyboard
- FN-08 Outbound recommendation links navigate correctly
- FN-09 Footer legal links work
- FN-10 404 page displays and recovers to home

### Responsive/UI
- UI-01 Hero layout remains clean on mobile
- UI-02 Use-case cards remain readable and scrollable
- UI-03 Recommendation cards remain usable on mobile
- UI-04 Fixed header does not obstruct content/navigation

### Accessibility
- AX-01 Theme toggle is keyboard accessible
- AX-02 Audio cards are keyboard accessible
- AX-03 Focus states are visible
- AX-04 Images have meaningful alt text
- AX-05 Live status text updates for audio events

## 9. Defect severity guidance
- **Critical:** homepage or legal pages fail to load; audio/script crashes page; major broken navigation
- **High:** audio does not work on major browsers; mobile layout is badly broken; external links are wrong/broken; legal links missing
- **Medium:** theme persistence broken; minor layout clipping; metadata issues; isolated console warnings/errors
- **Low:** copy polish issues; minor spacing inconsistencies; non-blocking visual defects

## 10. Entry criteria
- Release candidate is available locally or on preview URL
- Required assets committed
- Smoke scripts runnable
- Intended legal and content changes for the candidate are included

## 11. Exit criteria / release recommendation
Recommend launch only if:
- Smoke test passes
- Outbound-link test passes
- No critical or high defects remain open
- Core manual checks pass on desktop and mobile
- No obvious console/runtime issues remain
- Legal/domain placeholders are either completed or explicitly marked as blockers preventing launch

## 12. Known current blockers from repo review
These should be tracked separately from normal QA defects because they block public release readiness:
- Final production domain not confirmed
- GitHub remote / deployment connection not finalized
- Imprint details incomplete
- Privacy controller/host details incomplete
- Analytics provider not finalized for production

## 13. Recommended QA workflow for this repo
1. Run automated scripts
2. Test locally in desktop browsers
3. Test mobile responsive views
4. Run a short production/preview smoke test after deploy
5. Record defects with page, browser, viewport, repro steps, expected result, actual result, severity, and screenshot/video

## 14. Minimum release sign-off checklist
- [ ] `scripts/smoke_test.py` passes
- [ ] `scripts/check_outbound_links.py` passes
- [ ] Homepage verified on desktop
- [ ] Homepage verified on mobile
- [ ] Theme toggle verified
- [ ] All 3 audio samples verified
- [ ] Only one audio sample plays at once
- [ ] Legal pages verified
- [ ] 404 page verified
- [ ] No critical/high defects open
- [ ] Launch blockers reviewed and resolved or explicitly accepted
