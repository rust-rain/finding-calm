# Recommendation Pass Prompt for pro-white-noise

Please read the uploaded research reports fully and use them as the primary source material for the next recommendation-content pass for the `pro-white-noise` site.

## Repo context

- Repo: `/home/adam-stark/Desktop/code/pro-white-noise`
- Current site structure has already been revised to improve trust, clarity, and the app-vs-machine decision flow
- The next step is to replace the current temporary recommendation holding layer with real, credible recommendation content based on the research

## Important product and content direction

This website is built to help tired parents quickly understand baby white noise, try the idea safely, and make a calm, trustworthy decision about whether to use an app or a dedicated sound machine.

Keep the recommendation layer selective and practical. Do not turn it into a noisy roundup.

Use lightweight tags on recommendations where helpful, such as:
- best app to try first
- more features
- best machine for most parents
- travel-friendly

Prefer this tag style over multiplying sections unless the research clearly justifies more structure.

You may check the previous git history for the earlier recommendation-card structure if that helps preserve continuity with the prior design direction.

## Your task

Create the next V1 recommendation pass for the site.

### Goals

Use the uploaded research to produce recommendation content that feels:
- credible
- calm
- practical
- clearly structured
- genuinely useful for tired parents making a decision

This is **not** about stuffing in many products.
It is about making the recommendation layer feel truly earned, selective, and trustworthy.

## What to produce

Please do all of the following:

### 1. Review the research and extract the strongest shortlist
Build a recommendation structure for a small number of high-confidence picks, likely including:
- app to try first
- app with more features if justified
- dedicated machine for most parents
- portable/travel machine if supported by the research
- any additional category only if clearly justified

Avoid padding. Fewer better picks is preferable.

### 2. Define explicit recommendation logic
Before writing site copy, decide and briefly document:
- why each selected recommendation made the shortlist
- what criteria were used
- what tradeoffs matter most for parents
- where the evidence is strong vs weak
- any uncertainties or cases where confidence is limited

### 3. Implement the recommendation content directly in the repo
Update the site so the current temporary holding/recommendation area becomes a real recommendation section.

The final structure should support:
- continuity from the app-vs-machine decision section
- a small number of real recommendations
- tag-based “best for” framing on each recommendation where helpful
- honest limitations where needed

### 4. Preserve persona fit
Keep:
- Anna as primary persona
- David as decision-quality check
- Miriam as trust and wording standard

That means:
- no affiliate-fluff tone
- no fake certainty
- no exaggerated claims
- no bloated comparison table unless clearly helpful
- no overlong blocks of text

### 5. Add trust where needed
If useful, include compact recommendation notes such as:
- why we picked this
- who it is best for
- when not to choose it
- what to try first if unsure

## Constraints

- Do not do a full redesign
- Do not add fake ratings or invented scoring
- Do not present weak research as strong certainty
- Do not overpopulate the page with too many recommendations
- Prefer concise, high-trust recommendation cards/blocks over noisy comparison layouts
- Keep the site visually and tonally aligned with the current version

## Deliverables

Please:
1. update the repo directly
2. commit in small, clear commits with detailed commit messages and bodies
3. use selective staging so each commit contains only the intended hunks
4. provide a short summary covering:
   - what recommendations were selected
   - why
   - what tradeoffs shaped the choices
   - what should still be improved later

## Working style

- Read all uploaded files fully before changing the site
- If something is ambiguous, make the best reasonable decision and continue
- If the work is large enough, spawn a subagent
- Keep progress transparent
- Prefer selective staging so each commit contains only the intended hunks
