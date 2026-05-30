# V1-017 — Audio sampler launch hardening

**Status:** implemented; pending real browser/mobile review.

## Goal
Make the homepage audio sampler safe enough for final mobile/browser QA by preventing stale async playback from overlapping with the latest user choice and by making transient audio-load failures recoverable without a full page refresh.

## Why now
The site is otherwise close to a static V1, but audio is the most trust-sensitive interactive feature. A tired parent rapidly tapping samples should never hear overlapping or orphaned playback.

## Scope
- Keep the implementation frontend-only in `assets/js/main.js`.
- Do not add backend services, analytics providers, auth, payments, or new dependencies.
- Do not change deployment setup in this ticket.

## Acceptance criteria
- Rapidly tapping different audio cards keeps only the latest selected sample active.
- Stale async Web Audio/fallback starts cannot overwrite or stop a newer active sample.
- Failed audio-buffer loads are evicted from the cache so a retry can succeed later in the same page session.
- Optional: while a sample is starting, the UI exposes a simple accessible "Starting…" state without blocking keyboard access.
- `python3 scripts/smoke_test.py` passes.
- `python3 scripts/check_outbound_links.py` is run if the network allows it; environment-related failures are documented if it cannot complete.

## Suggested implementation notes
- Thread the current request token through the async start path, or perform a token check before assigning any new active playback object.
- Avoid a stale request calling the global `stopCurrentAudio()` in a way that can stop newer playback.
- Wrap `loadAudioBuffer()` cache promises so a rejected promise deletes its own `src` entry.
- Keep copy calm and minimal; no new product claims.

## Manual verification for Adam/Ray
After implementation, run a real browser pass:
- Tap sample A, then immediately sample B, then sample C.
- Confirm only the latest sample is audible.
- Tap the active sample again and confirm it stops.
- Repeat once in a mobile viewport and once in private/incognito mode if available.
