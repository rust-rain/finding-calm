# Newsletter

The form is built and tested, but **production leaves it out** until three settings exist in Netlify. The build log says which one is missing.

## Switching it on (about 15 minutes, free up to 100 subscribers)

1. Create an account at [buttondown.com](https://buttondown.com). Choose the user name `finding-calm` or similar.
2. In Buttondown: accept the [data processing agreement](https://buttondown.com/legal/data-processing-agreement), add name and postal address to the email footer, leave double opt-in **on**, and switch open and click tracking **off**. The privacy page promises this.
3. In Netlify, *Project configuration → Environment variables*: `NEWSLETTER_USERNAME` (only the user name), `IMPRINT_ADDRESS` (lines separated by `;`), `IMPRINT_EMAIL`.
4. Trigger a deploy, subscribe with your own address, click the link in the email, and check that you are on the list.

**Why Buttondown:** confirmation by email is the default, the form needs no secret key, and no own domain is needed for sending. **Drawback:** a US company and only 100 free subscribers. MailerLite (Ireland, EU servers, 250 free) is the alternative once there is an own domain; the list can be moved.

## Rules

- At most one email a month. If there is nothing worth saying, none.
- Every claim follows [claims.md](claims.md). No medical advice.
- Links to our page end in `?from=email`.
- End with one real question. Replies are the best thing the newsletter can bring.

## Draft of the first email

> **Subject: How loud is your white noise, really?**
>
> Hello,
>
> thank you for being one of the first. One short email, at most once a month. That is the deal.
>
> **Worth knowing.** Researchers measured eight sound machines and six phone apps. At full volume and 10 cm away, as if inside the crib, 9 of 14 were louder than 85 decibels, a limit made for adults at work. From 30 cm away, none was. At the lowest volume, none was at any distance. ([Hong et al., 2021](https://pubmed.ncbi.nlm.nih.gov/33992973/))
>
> **What to do tonight.** Put the phone or machine as far from the bed as the room allows, start at the lowest volume, and set a timer.
>
> **What we do not know.** Nobody has followed babies for years to see what quiet, normal use does. If someone tells you they know, ask for the study.
>
> **One question for you.** What was the hardest part of your last bad night? Just reply. I read every answer.
>
> Rustam, Finding Calm
