# V1 Structure Prompt for pro-white-noise

Please improve the current pro-white-noise website structure and trust flow based on the completed persona review.

## Context

- Repo: `/home/adam-stark/Desktop/code/pro-white-noise`
- Local preview: `http://192.168.2.215:4173`
- Persona file: `/home/adam-stark/Desktop/code/pro-white-noise/persona.md`
- Persona review report: `/home/adam-stark/Desktop/code/pro-white-noise/docs/pro-white-noise-persona-review.md`

## Goal

Do the first concrete V1 improvement pass focused on structure, trust, and clarity.

This is **not** the stage for real final product curation yet.
The goal is to make the page feel credible, clear, and decision-useful before real curated product recommendations are inserted.

## Main problem to solve

Right now, the upper half of the site builds trust reasonably well, but the lower recommendation layer spends trust the page has not yet earned.

So the job is to align the whole page to one level of credibility.

## What to change

### 1. Make the hero more explicit
Keep the calm emotional tone, but make the page promise clearer in plain language.

The hero should quickly communicate that the page helps parents:
- understand what baby white noise is
- try it safely
- decide whether an app or a sound machine makes sense

### 2. Strengthen the app vs machine decision section
Turn this into a real decision-support block rather than a soft conceptual section.

It should help visitors answer:
- when a phone app is enough
- when a dedicated machine is better
- what tradeoffs matter tonight vs long-term

Prefer simple practical language like:
- choose an app if...
- choose a machine if...

### 3. Remove or replace the current placeholder curation layer
The current recommendation section should no longer imply confident curation if the site has not earned that yet.

Replace the current placeholder “Curated Picks” concept with one of these:
- a “How to choose” section
- a short “App or machine?” decision guide
- a temporary holding section that honestly says product shortlist comes after structured product testing/research

Do **not** leave a fake or demo-looking curation layer in place.

### 4. Replace the footer CTA
The current footer CTA weakens authority and trust.

Replace it with something neutral, aligned, and credible.

### 5. Add a compact FAQ or safe-use checklist
Add a small trust-building section that helps answer practical parent questions without overloading the page.

Good candidates:
- how loud should white noise be?
- where should I place the device?
- should I start with an app or machine?
- what should I listen for in a sample?

Keep it compact and useful.

## Constraints

- Do not do a full redesign
- Do not make the page longer just for the sake of adding content
- Do not add fluffy marketing language
- Keep the current emotional calmness, but reduce vagueness where it hurts trust
- Prefer practical clarity over poetic softness when those conflict
- Keep Anna as the primary persona, David as the practical decision-check, and Miriam as the trust/wording standard
- Consider light/dark mode only when it affects readability, trust, or clarity

## Deliverable

Please make the structural/copy changes directly in the repo and commit them in small clear commits with detailed commit messages and bodies.

Also provide a short summary covering:
- what was changed
- why it improves persona fit
- what should still come next before V1 is complete

## Acceptance criteria

The result should satisfy all of the following:
- the hero is clearer about the page’s practical value
- the app vs machine section helps real decision-making
- no obviously placeholder “curated picks” layer remains
- the footer no longer harms authority
- a compact FAQ or safe-use checklist improves trust
- the page feels more credible end-to-end without requiring a redesign

## Working style

- If the work is large enough, spawn a subagent
- Keep progress transparent
- Send progress updates roughly every 2 minutes or after each commit
- If blocked on something non-critical, make the best reasonable choice and continue
