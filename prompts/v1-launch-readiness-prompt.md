# V1 Launch Readiness Prompt for pro-white-noise

Please perform the next major step for the `pro-white-noise` project: a launch-readiness pass focused on making the site credible, safe, measurable, and ready for public deployment.

## Context

- Repo: `/home/adam-stark/Desktop/code/pro-white-noise`
- Local preview: `http://192.168.2.215:4173`
- Persona file: `/home/adam-stark/Desktop/code/pro-white-noise/persona.md`
- Persona review: `/home/adam-stark/Desktop/code/pro-white-noise/docs/pro-white-noise-persona-review.md`
- The recommendation layer has recently been upgraded from placeholders to a real curated shortlist with verified outbound links and improved mobile card layout.

## Goal

Do a practical V1 launch-readiness pass.

The purpose is **not** to redesign the website again.
The purpose is to identify and fix the highest-priority issues that would block or weaken a first real public launch.

## Main questions to answer

1. Is the site now credible enough to be publicly launched?
2. What legal / disclosure / trust issues still need fixing?
3. What SEO / metadata / analytics gaps remain?
4. What mobile UX or QA issues are still important before launch?
5. What is the cleanest path from current local prototype to public V1?

## Scope

Focus on these six areas:

### 1. Trust and disclosure audit
Review the full current site and identify whether any wording, link treatment, product framing, or CTA behavior still reduces trust.

Check especially:
- affiliate disclosure clarity
- product recommendation honesty
- whether any wording still feels overclaimed, vague, or too promotional
- whether the page clearly communicates what it is and what it is not

### 2. Legal readiness
Review the existing legal/disclosure pages and the main page for launch-readiness.

Check:
- privacy page completeness for an eventual live site
- disclosure page adequacy
- imprint completeness / placeholders
- what still must be filled with real business/legal details before launch

### 3. SEO and metadata
Audit and improve the basic publication layer.

At minimum consider:
- page title
- meta description
- Open Graph tags
- social preview behavior
- favicon handling
- canonical URL placeholder
- whether structured data should be added now or later

Implement the high-value basics directly if appropriate.

### 4. Analytics and measurement
Decide what should be in place for V1.

Review / recommend:
- whether analytics should be added now
- a privacy-conscious default choice if applicable
- what events matter most:
  - audio play
  - outbound recommendation clicks
  - key CTA interactions

If implementation is appropriate and low-risk, add the necessary structure or placeholders.
If not, document the best deployment-ready recommendation clearly.

### 5. Mobile QA and UX readiness
Review the current site as a mobile-first product.

Check:
- recommendation row usability
- audio playback behavior
- dark mode / light mode clarity where relevant
- readability
- spacing / hierarchy
- broken states or obvious polish issues

Fix the highest-value issues if they are straightforward.

### 6. Deployment readiness
Define the cleanest path to public release.

Produce a practical launch path covering:
- recommended static host
- domain connection steps
- HTTPS expectation
- legal details still needed from Ray
- analytics / env / config needs if any
- final pre-launch checklist

## Constraints

- Do not do a major redesign
- Do not reopen persona exploration unless necessary for launch judgment
- Prefer concrete launch-blocking fixes over speculative improvement ideas
- Keep the site calm, trustworthy, and mobile-first
- Preserve the stronger recommendation layer unless a real issue justifies changes
- Be honest about what can be fixed now versus what still depends on Ray’s real business/legal details

## Working style

- If helpful, spawn a subagent
- Keep progress transparent
- Send progress updates roughly every 2 minutes or after each commit
- If implementation is possible, do not stop at analysis only
- Use small detailed commits with clear commit bodies

## Deliverables

1. A short launch-readiness review
2. Direct repo improvements where appropriate
3. A concise list of remaining human-input blockers before public launch
4. A recommended step-by-step public deployment path

## Acceptance criteria

The result should make the project meaningfully closer to public launch by doing some combination of the following:
- improving disclosure / trust clarity
- strengthening legal readiness
- adding or preparing SEO basics
- clarifying analytics approach
- fixing important mobile QA issues
- documenting a clear deployment path

By the end, we should be able to answer:
- what is already good enough for V1
- what must still change before public launch
- what Ray must personally provide or decide
