# Responsive/UI QA Report — Subagent 3

## Confirmed bugs
- **Global body top padding is applied on pages without the fixed header** (`body { padding-top: 4rem; }`). This creates an unnecessary top gap on `404.html` and legal pages, where there is no fixed header to offset.
- **Mobile tap targets are too small in the jump nav and carousel CTAs.** `.jump-nav a` uses `font-size: 0.78rem` and `padding: 0.45rem 0.8rem`, and the recommendation chips use `text-xs` + `py-1.5`, which likely falls below the recommended 44px touch target.

## Improvements
- Add `min-height`/larger padding to the section chips and outbound CTA pills so they are easier to tap on phones.
- Consider `overscroll-behavior-x: contain` on the horizontal carousels to reduce scroll chaining on mobile.
- Add a stronger visual cue for horizontal scrolling beyond the repeated "Swipe sideways →" label.

## Needs browser verification
- Sticky header + sticky jump-nav overlap on small iPhone/Android viewports, especially with browser chrome visible.
- Horizontal carousels: swipe behavior, snap feel, and whether cards/CTAs remain comfortably reachable with one thumb.
- Dark mode: confirm contrast/readability for overlaid images and colored pills on actual devices.
- Legal/404 pages: confirm the extra body top padding looks intentional or should be removed per-page.

## Evidence
- `assets/css/styles.css:42-49` — global `body { padding-top: 4rem; }`
- `assets/css/styles.css:267-306` — sticky jump nav plus small chip sizing
- `index.html:115-123` — jump nav links
- `index.html:316-332`, `index.html:408-423`, `index.html:475-489` — horizontal carousels and small CTA pills
- `404.html:1-13` and `legal/privacy.html:1-20` — pages without the fixed header still inherit the body padding
