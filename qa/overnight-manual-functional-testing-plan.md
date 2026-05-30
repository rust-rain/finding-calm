# Finding Calm Overnight Manual Functional Testing Plan

## Purpose
This plan describes how I would run the **manual functional QA pass overnight** with multiple `gpt-5.4-mini` subagents, what each agent would own, what can be done autonomously, what remains truly manual/device-dependent, and where bugs/improvements should be recorded.

## Reality check first
"Manual functional testing" normally means interacting with the site in real browsers and viewports.

So there are **two layers** here:
1. **Autonomous overnight QA** — everything I can do without waking Ray
2. **True manual/browser/device verification** — the final click-through checks in actual browsers/devices

Given the current tool setup in this session, I can do a strong autonomous QA pass now, prepare the manual checklist, and record findings cleanly. If a browser-capable runtime is available in a child session, I can extend that into near-manual browser testing as part of the overnight run.

## Recommended overnight strategy
Use **one orchestrator + 4 focused `gpt-5.4-mini` subagents**.

### Orchestrator (main agent)
Owns:
- start local server
- assign focused QA tasks
- collect findings
- deduplicate issues
- classify findings into bug vs improvement vs launch blocker
- update repo QA artifacts
- produce a morning summary for Ray

### Subagent 1 — Navigation and page-structure QA
Checks:
- homepage structure against the test plan
- anchor targets and section IDs
- legal-page presence and link consistency
- 404 page behavior paths that can be verified statically
- metadata completeness and internal consistency

Expected outputs:
- list of functional bugs
- list of content/structure concerns
- evidence lines/files

### Subagent 2 — Audio and JavaScript behavior QA
Checks:
- audio control logic in `assets/js/main.js`
- one-audio-at-a-time behavior
- keyboard interaction logic
- ARIA state updates
- failure handling paths
- analytics hooks related to audio and outbound clicks

Expected outputs:
- likely runtime risks
- browser compatibility concerns
- accessibility concerns
- suggested manual verification points

### Subagent 3 — Responsive/UI-risk QA
Checks:
- markup and CSS structure for likely mobile issues
- fixed/sticky navigation overlap risks
- carousel/horizontal scroll behavior risks
- dark mode / light mode consistency risk areas
- image and content-density concerns

Expected outputs:
- probable viewport-specific defects
- UI polish improvements
- priority list for morning browser verification

### Subagent 4 — Content, legal, and outbound-link QA
Checks:
- recommendation link labeling vs destination consistency
- trust/disclosure consistency
- placeholder legal/domain details
- launch-blocking text/content mismatches
- README, launch checklist, and QA plan alignment

Expected outputs:
- launch blockers
- content issues
- improvement suggestions

## If browser-capable child sessions are available
If I can use a browser-capable runtime overnight, I would add a second phase:

### Browser phase A — Desktop pass
Run through:
- Chrome-like browser
- Firefox-like browser if available
- desktop viewport and laptop viewport

Test:
- page load
- anchor navigation
- theme toggle
- audio sampler interaction
- outbound link behavior
- console sanity

### Browser phase B — Mobile simulation pass
Run through:
- mobile viewport presets
- touch-style interaction on audio cards and nav
- scroll behavior
- sticky header overlap
- readability and tap targets

### Browser phase C — Accessibility spot-check
Run through:
- keyboard-only navigation
- focus visibility
- aria/live-region behavior
- semantic heading flow

## What I would do overnight, step by step

### Phase 1 — Preparation
1. Start the local static server
2. Re-run:
   - `python3 scripts/smoke_test.py`
   - `python3 scripts/check_outbound_links.py`
3. Create or refresh QA working files
4. Spawn the focused subagents

### Phase 2 — Parallel autonomous QA
Each subagent works from a tightly scoped brief and writes back:
- findings
- severity
- evidence
- repro idea
- recommendation

I would tell them explicitly:
- do not duplicate findings already reported by another agent
- distinguish **bug**, **improvement**, and **launch blocker**
- prefer concrete evidence over speculation
- mark uncertain findings as **needs browser verification**

### Phase 3 — Triage and consolidation
I would merge findings into a single triage pass:
- remove duplicates
- combine same-root-cause issues
- assign severity
- separate true defects from polish suggestions

### Phase 4 — Persist findings in the repo
I would record the results in a structured way so nothing gets lost overnight.

## Where bugs and improvements should go
I do **not** want QA findings scattered randomly across memory files or chat.

### Recommended structure

#### 1. `qa/manual-test-runs/`
Use for timestamped test-run reports.

Example:
- `qa/manual-test-runs/2026-05-06-overnight-pass.md`

Contents:
- environment
- scope covered
- what was automated vs browser-verified
- summary of findings
- blocked items
- next morning follow-ups

#### 2. `qa/bugs.md`
Use as the **current open defects register** for this repo.

Each bug entry should contain:
- ID (`BUG-001`)
- title
- severity (`critical/high/medium/low`)
- status (`open/verified/fixed/needs-retest/blocked`)
- page/area
- steps to reproduce
- expected result
- actual result
- evidence
- owner

This gives one stable place to see active defects.

#### 3. `qa/improvements.md`
Use for **non-defect polish and enhancement ideas**.

Examples:
- copy clarity
- better spacing
- improved tap target sizes
- stronger CTA wording
- visual consistency tweaks

These should not pollute the bug list.

#### 4. `tasks.md`
Use the existing Kanban as the **decision/status layer**, not the full bug database.

Recommended rule:
- serious confirmed defects that affect launch readiness become task cards in `tasks.md`
- broader QA artifacts stay in `qa/`
- launch blockers remain in `BLOCKED`
- non-blocking improvements go to `OPEN` or `REVIEW NEEDED`

That gives a clean split:
- `qa/` = evidence and detailed findings
- `tasks.md` = prioritized execution board

## Classification rules

### Bug
Something is wrong relative to expected behavior.
Examples:
- audio does not stop correctly
- anchor link lands in the wrong place
- theme toggle state is incorrect
- mobile layout breaks interaction

### Improvement
Something works but could be better.
Examples:
- dark mode could have better contrast
- recommendation cards could scan faster on mobile
- FAQ spacing could be clearer

### Launch blocker
A bug or gap that should stop public release.
Examples:
- broken audio on major browser
- legal page missing
- placeholder legal/domain text still live
- broken critical navigation

## Severity model
- **Critical** — page/function unusable or misleading enough to stop release immediately
- **High** — major user flow broken or strong launch risk
- **Medium** — noticeable issue, workaround exists
- **Low** — polish or minor inconsistency

## Morning deliverables I would hand Ray
By the time Ray wakes up, I would want to have:
1. a timestamped overnight QA report in `qa/manual-test-runs/`
2. an updated `qa/bugs.md`
3. an updated `qa/improvements.md`
4. any serious findings reflected in `tasks.md`
5. a short morning summary in chat:
   - what was tested
   - what is confirmed
   - what still needs true browser/device verification
   - what blocks launch

## Practical limitation to be explicit about
Without live browser/device interaction, I can do a **strong pre-manual QA pass**, but I should label some findings as:
- `confirmed by inspection`
- `confirmed by script`
- `likely risk, needs browser verification`

That honesty matters. I do not want to pretend static inspection is the same as real user interaction.

## Best next setup for overnight QA on this repo
My recommendation:
1. keep the existing automated scripts
2. add the QA tracking files listed above
3. use multiple `gpt-5.4-mini` subagents for parallel analysis and triage
4. if possible, add a browser-capable child runtime for the real interaction pass
5. keep the final launch decision gated on at least one real browser/mobile verification pass

## Recommended immediate repo additions
If we want this to become a repeatable workflow, I should add:
- `qa/bugs.md`
- `qa/improvements.md`
- `qa/manual-test-runs/` (folder)
- optionally `qa/templates/bug-template.md`

## Short version
Overnight, I would run this like a small QA team:
- one lead orchestrator
- four focused `gpt-5.4-mini` testers
- one shared bug/improvement structure in `qa/`
- only promote serious confirmed items into `tasks.md`
- clearly separate confirmed bugs from likely risks and polish ideas

That would let me make real progress while Ray sleeps, without faking certainty where only a real browser/device pass can confirm behavior.
