# QA Subagent 2 — audio/js findings

## Confirmed bugs
- **Top-level `localStorage` read can crash startup** in browsers/environments that throw on storage access (privacy mode, blocked cookies, some embedded contexts). It happens before any fallback/try-catch, so the whole theme/audio script can fail to initialize.
- **Rapid audio switching can overlap playback**. `toggleCard()` awaits `startSeamlessLoop(card)` before it marks a card active, so a second click during fetch/decode can let the first request finish late and start its own loop anyway.

## Improvements
- **Evict failed audio-buffer cache entries**. `loadAudioBuffer()` caches the promise forever, so one transient fetch/decode failure stays broken until refresh.
- **Add a loading/disabled state while a sample is starting** to reduce double-taps and make the async audio setup clearer to users.
- **Harden theme persistence** with guarded storage reads/writes so theme toggle still works when storage is unavailable.

## Needs browser verification
- Verify storage-restricted/private browsing behavior for the theme toggle and initial page load.
- Verify rapid tap/click behavior on audio cards in a real browser; the async race is visible in code, but the exact UX impact should be confirmed.
- Verify screen-reader output for the audio cards (`role="button"`, `aria-pressed`, live status text) and the theme toggle state changes.

## Evidence
- `assets/js/main.js:4-5` reads `window.localStorage` at module load.
- `assets/js/main.js:17-19` and `38-42` update theme button state/label; `47-48` also rereads storage on system-theme changes.
- `assets/js/main.js:128-140` caches audio fetch/decode promises without clearing failures.
- `assets/js/main.js:228-251` starts seamless loop playback asynchronously and assigns `activePlayback` only after `await`s.
- `assets/js/main.js:264-282` only sets `activeCard` after playback starts, so an in-flight earlier click can win late.
- `index.html:225-260` shows the sampler semantics: live status region, `role="button"` cards, `aria-pressed` managed in JS, and three local audio sources.
- Audio asset checks: `file` reports `white-noise-fan.wav` and `ocean-waves-loop.wav` as mono 22.05 kHz PCM WAVs, and `gentle-rain-custom.mp3` as 44.1 kHz MP3; the WAV samples are each 10.0s long.
