# Persona Review Prompt for pro-white-noise

Please perform a persona-based review of the current pro-white-noise website by spawning a single subagent that evaluates the site across all three personas defined in `persona.md`.

## Context

- Repo: `/home/adam-stark/Desktop/code/pro-white-noise`
- Persona file: `/home/adam-stark/Desktop/code/pro-white-noise/persona.md`
- Current local preview: `http://192.168.2.215:4173`
- Current goal: do not implement changes yet unless needed for inspection; first evaluate whether the current structure, copy, trust flow, and recommendation framing are already good enough from the perspective of the personas.

## What I want

Use one subagent, not three separate ones. The goal is a comparative review across all personas, not three isolated reports.

The subagent should evaluate the website for all personas in `persona.md` and produce a concise but thoughtful decision document with the following sections:

## 1. Persona-by-persona review

For each persona:
- first impression
- what works well
- what feels weak, confusing, unconvincing, or unnecessary
- whether this persona would trust the site
- whether this persona would try the audio
- whether this persona would move toward app vs machine recommendations

## 2. Cross-persona tensions

- What helps one persona but may hurt another
- Where the site is trying to serve too many needs at once
- Whether one persona should clearly become the primary optimization target

## 3. Assessment of current structure

- Is the current page structure already good enough?
- If not, what should change in structure or ordering?
- Which sections are too early, too late, too weak, or too strong?

## 4. Copy and trust implications

- What should change in the hero, science, safety/disclaimer, sampler intro, and recommendation framing
- Which copy changes would improve trust across all three personas
- Which wording currently feels too vague, too generic, or too demo-like

## 5. Product / recommendation implications

- Based on the personas, what kinds of apps and machines should likely be featured later
- What recommendation style best fits these personas:
  - quick shortlist
  - “best for” categories
  - app vs machine decision guide
  - budget vs premium split
- Which persona most strongly drives future product strategy

## 6. Priority recommendations

- Top 5 most important improvements before moving into real product curation
- Separate:
  - high-confidence changes
  - open questions needing human decision

## Important constraints

- Do not produce fluffy marketing language
- Be concrete, comparative, and decision-useful
- Prefer specific critique over generic praise
- If possible, inspect the current repo files directly in addition to the running site
- If needed, create a markdown report in the repo (for example under `docs/`) and commit it with a detailed commit message
- Send progress updates every ~2 minutes or after each commit
- If a subagent is spawned, keep transparency high and report back clearly

## Light mode / dark mode note

There is both a light and dark presentation of the website. This review does **not** need to become a full visual design audit, but it **should** consider light/dark mode when it materially affects:
- readability
- trust
- emotional tone
- clarity of key blocks like safety guidance, sampler interactions, and recommendation framing

So: consider mode differences when they influence persona response, but keep the main focus on structure, trust flow, copy, and recommendation logic.

## Desired outcome

A practical persona-driven review that helps us decide:
- whether the current structure is good enough
- which persona should be primary
- what copy / trust changes come next
- how future product recommendations should be shaped
