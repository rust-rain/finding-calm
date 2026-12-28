# Finding Calm

A small, honest guide to baby white noise. It explains what white noise may help with, how parents actually use it at home, lets you try three sample sounds, and ends with a short list of apps, playlists and machines. No affiliate links, no sponsors, no cookies. Visits are counted without identifying anyone.

**Live since December 2026:** <https://precious-dango-692642.netlify.app>. What changed for the launch, and why, is in [the launch spec](docs/2026-12-23-v1-launch-spec.md). What visitors do is public too: [the counts](https://precious-dango-692642.netlify.app/stats/).

> **Not medical advice.** The site is an educational guide. If your baby was premature, has hearing concerns, or sleep stays difficult, ask a clinician. The site says this too, in several places.

## Why I built it

When our little one arrived, we found out that she falls asleep almost at once when she hears white noise. It felt like a small miracle, and I wanted to tell every tired parent I know. So I built a website about it.

## One of my first agentic projects

This was one of my first projects to try agentic engineering, and the first one I built almost entirely from my phone. Mobile-first development, in the literal sense: I talked to my agent through OpenClaw, which was all I had set up back then. The design began in Google Stitch, Google's AI design tool (the first commit is named after it). From there it grew in small steps, between April 25 and May 30, 2026. While I worked on it the project was called `pro-white-noise`.

## Why it did not launch in May

For half a year it was a **finished prototype, not a launched product**. Before launch I noticed that I would have to look much harder at the evidence: how safe white noise really is for babies (how loud, how long, how close to the crib) and which products deserve a recommendation. The first excitement had also faded. And the project showed me how powerful agents are, so I decided to spend my limited time on more important projects.

For the launch in December 2026 the evidence was checked again. Two of the four citations named the wrong authors, one machine was described wrongly as portable, and several pictures broke the page's own safety advice. All of that is corrected. Still open: nobody with medical training has reviewed the page, and the products have not been tested. The history is exactly as it happened. The early commits still show the official product images I first used for the recommendation cards. Before publishing I replaced them with my own illustrations and tidied a few local details in the docs, which is why the newest commits are from December.

## What is in it

- **A one-page guide:** why white noise may help, how parents use it in real life (three everyday scenes), a sound sampler, a decision guide (playlist, app or machine?), and a shortlist.
- **A Q&A for critical parents:** 20 questions, each saying how good the evidence is. Every claim and its source is in [docs/claims.md](docs/claims.md).
- **An anonymous question box:** parents send what is missing. Only the text and the day are stored, and deleted after 90 days.
- **A question back:** which of three ideas should exist, and would you pay for it? What the answers are for is in the [learning plan](docs/learning-plan.md).
- **A sound sampler** with three loops (fan, ocean, brown noise). Only one plays at a time.
- **A small shortlist:** 4 Spotify playlists, 3 apps, 3 sound machines. Each one comes with a trade-off, because nothing is perfect for every family.
- **Light and dark mode**, and a layout made for phones, because that is where tired parents read it at 2 a.m. (Checked in Chrome at phone and desktop sizes, not yet on a real iPhone.)
- **A disclosure page** that states how recommendations are chosen and that there is no monetization.
- **Sources** for the claims about noise and sleep (PubMed and the American Academy of Pediatrics).

It is plain HTML, CSS and JavaScript. A small build script compiles the styles and copies only the public files. Small Netlify Functions count events, return the totals, and take in and later delete parents’ questions.

## Run it

```bash
npm install
npm run build
python3 -m http.server 4173 --directory dist
```

Then open <http://localhost:4173>.

The counting only works on Netlify; locally the page simply ignores the missing endpoint. The checks:

```bash
npm test                               # event counting, and every link on the page is countable
python3 scripts/smoke_test.py          # files exist, internal links resolve, no affiliate wording
python3 scripts/check_outbound_links.py  # external recommendation links still answer
```

How to publish, read the counts and roll back is in [docs/launch-checklist.md](docs/launch-checklist.md).

## How it was built

I use this repo as a small case study for working with agents on a product, not only on code. The useful part is less the site and more the way of working, which you can read in the files:

- **Personas before pixels.** `persona.md` describes a few fictional parents (the exhausted night-feeder, the pragmatic working parent). Copy and recommendation choices were reviewed against them. The reports are in `docs/`.
- **Research with sources, then a decision.** `docs/research-*.md` hold the research behind every recommendation, including the prices that were visible when I looked. The research prompts are in `prompts/`.
- **Prompts are part of the project.** The briefs I gave the agents (structure, launch readiness, recommendation pass, image scenes) are kept in `prompts/`, so the work can be repeated and criticised.
- **Parallel review.** For QA, several focused reviewers each took one area (navigation, audio and JavaScript, responsive UI, content and legal links). Their notes are in `qa/manual-test-runs/`.
- **Honest about what was not tested.** The overnight QA pass says openly that it was a repo-based check and not a certification on real devices. Real-device testing is still an open task in `tasks.md`.
- **Cheap, deterministic checks.** The smoke test and the link checker catch the boring mistakes, such as a missing file or the word "affiliate" slipping back in.
- **A small Kanban in a file.** `tasks.md` is the source of truth: every task has an owner, a next step and acceptance criteria, and "review needed" means I look at it before it closes.

## Pictures, sounds and names

- **Code and text:** MIT, see [LICENSE](LICENSE).
- **Hero and "how to use" pictures:** AI-generated. They show no real people. The scene descriptions are in `prompts/how-to-use-scenarios.md`.
- **Product and app cards:** simple illustrations I drew as SVG. They are **not** official product photos (the earliest commits used those, see above). Product, app and playlist names belong to their owners, and I am not affiliated with any of them.
- **Sounds:** three short synthetic 10-second loops. `scripts/generate_brown_noise.py` makes the brown noise. An earlier version had a rain recording of unknown origin, which was removed.
- **Fonts:** see [assets/fonts/README.md](assets/fonts/README.md).

## Next

See [tasks.md](tasks.md).

## Reuse it

It is a static page, so fork it and change the words. Edit `index.html` for the content, `persona.md` and `prompts/` for your own audience, and keep the disclosure page honest. If you build something calm for tired parents from it, I would be glad to hear about it.
