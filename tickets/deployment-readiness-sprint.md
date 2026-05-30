# Deployment-readiness sprint — next small tasks

This is the recommended short sprint to get Finding Calm ready for a preview/production deployment in a few hours. Keep the list intentionally small and reviewable.

## 1. Audio sampler launch hardening
- **Status:** implemented in this sprint; pending Adam/Ray browser review.
- **Ticket:** `tickets/v1-017-audio-sampler-hardening.md`
- **Why:** Audio is the main interactive feature and the highest-value technical risk before mobile QA.
- **Done when:** rapid sample switching cannot overlap/orphan audio, failed audio loads can be retried, and smoke tests pass.

## 2. Deployment provider reconciliation
- **Why:** Ray asked whether the existing Netlify deployment branch should be reused or merged.
- **Current local finding:** this checkout only has the `work` branch and no configured Git remote, so `chore/netlify-deployment` cannot be inspected or merged from this environment yet.
- **Execution:** added a tiny fresh `netlify.toml` because the branch/ref is unavailable locally and Ray asked to execute the sprint now.
- **Recommendation:** if the old Netlify branch becomes available later, compare it against this config and merge only boring static-hosting changes such as redirects/headers/docs that do not add backend/services/dependencies.
- **Done when:** Netlify is connected to GitHub and the generated preview URL passes smoke checks.

## 3. Final domain and legal placeholder pass
- **Status:** still blocked on Ray/legal details; not changed in this sprint.
- **Why:** the site should not be publicly launched with placeholder canonical URLs or incomplete imprint/privacy details.
- **Blocked on:** Ray providing final domain, operator/contact details, controller details, and host/provider choice.
- **Done when:** `findingcalm.parent` placeholders are replaced, privacy/imprint pages are complete enough for the chosen jurisdiction, and disclosure still confirms no affiliate/sponsored links.

## 4. Final browser/device QA and launch smoke
- **Status:** pending after preview URL exists.
- **Why:** repo checks are useful, but the remaining risks are browser/device behavior: mobile layout, audio gestures, sticky navigation, dark mode, console errors, and deployed 404 behavior.
- **Done when:** Adam/Ray verify desktop + mobile viewport, all three audio samples, one-at-a-time playback, legal/footer links, and deployed static asset/audio responses.
