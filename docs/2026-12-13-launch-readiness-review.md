```mermaid
flowchart TD
    A([Done: review prototype and evidence]) --> B[/Done: document current state and parent needs/]
    B --> C{Planned: agree market and language}
    C --> D[Planned: review safety and revise content]
    C --> E[Planned: research exact products and review evidence]
    D --> F[Planned: complete legal, privacy and affiliate preparation]
    E --> F
    F --> G[Blocked: test on real devices and complete launch checks]
    G --> H([Blocked: request production release approval])
    E --> I[(Planned: maintain dated source and product records)]
```

# Finding Calm: launch readiness and next steps

**Review date:** 2026-12-13. **Status:** planning; site remains a prototype. This is a public document. Do not put personal contact details, account identifiers, credentials or private family information here.

## Objective and scope

Help parents understand white noise, make informed choices, and, when appropriate, compare devices using honest, reproducible research. Explore transparent affiliate income as a modest experiment; education and safety come first. The owner agreed with this direction in December 2026. A German-language launch for Germany is a **recommendation**, not a confirmed market decision. Keep the existing English prototype until that decision.

This plan covers content, evidence, comparisons, personas, compliance, accessibility, launch and maintenance. It does not authorize implementation, affiliate enrollment, spending, deployment or publication. Legal and clinical conclusions need appropriate professional review.

## Current state and review limits

- Reviewed public `main` at commit `9c826c0c650ae706a62b9546fdab60c8dd05e42e`: a static HTML/CSS/JS guide, practical scenarios, three sound samples, and a shortlist of four playlists, three apps and three machines. Existing work includes [personas](../persona.md), [product research](research-products.md) and [launch checklist](launch-checklist.md).
- The README calls it an unlaunched prototype. A public repository does not establish whether an independent site exists. Hosting and live deployment were not verified.
- This was a source and document review; the local execution environment failed. No live browser, audio, mobile, accessibility, link, security or real-device tests were performed in this review.
- Legal imprint and privacy pages contain placeholders; production domain metadata is a placeholder. The rain sample's source/license is unknown according to the README.
- Product research is dated April 2026 and relies mostly on manufacturer information and snippets. It does not document a systematic cross-platform review analysis. The page labels LectroFan EVO “best machine for most parents”, while the research notes describe LectroFan Classic; that claim needs model-specific evidence. Recheck all current model claims, links, availability and markets.
- The previous QA register is historical: current `main.js` already guards localStorage access, so BUG-002's old description should be retested and updated, not treated as currently confirmed. The audio switching concern also needs actual browser testing.
- The prototype currently says it has no affiliate links; no affiliate income or live enrollment was verified. The historical task board and launch checklist describe a no-affiliate V1. Those are historical assumptions, not a decision to activate monetization now.

## Parent needs

| Reader | Need | Product response |
| --- | --- | --- |
| Tired parent | Quick, low-effort answer at night | Short safety guidance and a clearly controlled preview before a shopping section. |
| Hearing-conscious parent | Understand possible risks and uncertainty | Explain volume, distance and duration; link to reliable guidance and avoid claiming guaranteed safety. |
| Budget-conscious parent | Decide whether to buy | Explain that a purchase is optional; show practical alternatives and trade-offs. |
| Parent in a noisy home | Understand masking | Explain the limits of masking without recommending increased volume to overpower loud surroundings. |
| Travelling parent | Choose a portable setup | Compare battery, charging, portability and safe placement, including cords and reach. |
| Parent of a premature child or a child with hearing or other concerns | Individual advice | Make the route to a qualified clinician visible; do not make a generic product recommendation stand in for advice. |

Use the existing personas as a starting point and test important journeys with actual users if feasible. Do not claim persona assumptions are user-research findings.

## Evidence and safety

White noise may mask changing background sounds and may help some children, but results vary. A [2025 systematic review](https://pubmed.ncbi.nlm.nih.gov/41151421/) reported improvements in some infant/toddler sleep outcomes and not others, with methodological limitations. A [2020 systematic review](https://pubmed.ncbi.nlm.nih.gov/33007706/) found very low-quality evidence for continuous noise improving sleep. A [2024 scoping review](https://pubmed.ncbi.nlm.nih.gov/38663282/) found reasons to limit maximum intensity and duration and called for further research; it does not prove that every quiet use is harmful.

The [AAP parent guidance](https://www.healthychildren.org/English/safety-prevention/all-around/Pages/how-noise-affects-your-child.aspx) advises placing a machine as far from the baby's head as possible and using it for a short time. A [study of 14 devices](https://publications.aap.org/pediatrics/article/133/4/677/32749/Infant-Sleep-Machines-and-Hazardous-Sound) found all exceeded 50 dBA at 30 cm at maximum volume. That hospital reference is not a proven universal safe threshold for every home and exposure duration.

- [ ] Put clear, sourced advice about low volume, distance, duration and cords before the sampler and shopping links. A phone meter is only an approximate aid.
- [ ] Review scenario text and illustrations for safe-sleep and supervision implications, including carrier and separate-room scenes.
- [ ] Remove unsupported certainty, treatment or prevention claims, and any implication that families need to buy a device or run sound all night. Distinguish parent examples from measured effects.
- [ ] Provide clear guidance for concerns about hearing, prematurity, persistent crying, feeding or sleep without implying ordinary variation is a disorder.
- [ ] Obtain an independent pediatric or audiology review of the final safety content before launch; record reviewer, date, scope and unresolved questions without publishing private contact details.
- [ ] Recheck sources and local guidance near publication. The above is a research starting point, not medical advice.

## Product research and editorial trust

- [ ] Choose market, language and eligibility criteria; verify exact model, local plug/power, seller, availability, warranty and instructions.
- [ ] For each candidate, record model/SKU, dated sources, features, costs where permitted and reliable, trade-offs, unknowns, and relevant safety or recall checks.
- [ ] Sample permitted independent reviews from multiple sources. Record source, dates, number examined, selection method, country, duplicates and verification limits. Never imply coverage of the entire internet.
- [ ] Use AI to organize recurring positives and negatives; a human must inspect source evidence, contradictions, model variations and safety complaints. Separate manufacturer claims, user reports, independent reviews and hands-on observations. Do not claim hands-on testing if none occurred.
- [ ] Respect source terms and copyright for reviews, ratings, images, prices and automated access. Publish the selection and ranking method and how commissions relate to it; commissions must not determine rankings.
- [ ] Publish only as many recommendations as the evidence supports; do not force a top five. Include meaningful drawbacks and a free or no-purchase option.
- [ ] Set a recheck schedule for product changes, recalls, links and availability. Show last-checked dates and preserve evidence.

## Business, legal and privacy

- [ ] Decide market and operator arrangement; get advice appropriate to the actual jurisdiction. Confirm imprint requirements under [German DDG § 5](https://www.gesetze-im-internet.de/ddg/__5.html) if applicable and complete actual operator details in the appropriate public legal page only when authorized.
- [ ] Resolve the business-registration, tax and VAT treatment for the actual arrangement with qualified advice. A small revenue target does not by itself decide these obligations.
- [ ] Replace the draft privacy policy based on the real host, logs, retention, storage, fonts, analytics and affiliate integrations. Review applicable consent requirements under [TDDDG § 25](https://www.gesetze-im-internet.de/ttdsg/__25.html); do not assume every static site needs a consent banner.
- [ ] Before affiliate links go live, follow the selected program's current rules, label links clearly near recommendations, and update all statements claiming no commissions. Amazon Germany requires an associate statement and clear link disclosures; check its current [guidance](https://partnernet.amazon.de/help/node/topic/GHQNZAU6669EZS98) and [policies](https://partnernet.amazon.de/help/operating/policies). Mark paid links with [`rel="sponsored"`](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links).
- [ ] Establish the rain audio's license or replace it with a documented permitted asset. Check rights for all new media.
- [ ] Do not enroll, incur costs or publish operator details until the necessary decisions and approvals are made.

## Technical release and measurement

- [ ] Select domain, actual hosting and production branch; replace placeholder canonical and social metadata. The old Netlify checklist describes a proposal, not verified deployed infrastructure.
- [ ] Compile Tailwind locally and consider self-hosted fonts; check the privacy and availability implications of remaining external services.
- [ ] Test iPhone, Android and desktop browsers: audio initial volume, play/pause, rapid switching, background behavior, accessibility, keyboard use, responsive layout and link destinations. Retest historical bugs and record results.
- [ ] Check performance, screen readers, contrast, HTTPS, SEO/indexing, broken links, rollback and actual deployed commit. Update the no-affiliate smoke test when monetization is intentionally implemented.
- [ ] Use a minimal, privacy-reviewed measurement approach; do not enable analytics automatically. Track useful visits, outbound clicks and qualifying sales if justified and lawful.
- [ ] Obtain explicit production release approval after safety, legal, research and technical gates are met. Review results after three months and maintain products and sources.

## Economics: illustrative only

A €20/month revenue target is an experiment, not a forecast or guarantee. For example, €40 × assumed 3.5% = €1.40 per qualifying sale; roughly 15 qualifying sales produce €21 before costs and tax. With assumed 20% outbound click-through and 10% qualifying purchase conversion, 15 sales would require about 750 relevant visits. Actual category rates, attribution, returns, conversions and expenses differ; confirm the applicable program terms and calculate from real results.

## Acceptance checks and status

- [x] Record source-review findings, parent needs, evidence links, limitations and a prioritized route to launch.
- [ ] Market and language decision recorded.
- [ ] Safety content reviewed, verified and independently assessed.
- [ ] Product recommendations supported by auditable evidence; rights resolved.
- [ ] Legal, privacy, disclosure and business setup completed for the chosen configuration.
- [ ] Real-device and release checks passed; approval obtained before deployment.
