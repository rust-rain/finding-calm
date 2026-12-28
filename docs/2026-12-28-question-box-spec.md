# Spec: anonymous question box

**Goal:** learn what parents really ask, so the Q&A answers their questions and not only ours.

```mermaid
flowchart LR
  P[Parent types a question] -->|text only| F[/api/question/] -->|text and day| S[(Netlify Blobs<br/>questions)]
  S --> R[Rustam reads it in Netlify] --> A[Asked often: research it,<br/>add it to the Q&A]
  S -->|after 90 days| D[Deleted by a daily job]
```

## Scope

- [x] Box under the Q&A: one field, up to 300 characters, no name, email or account
- [x] Stored: the text and the day. Nothing else, and no link to the visit counts
- [x] Hidden trap field, length limit and at most 100 questions a day against spam
- [x] Daily job deletes questions after 90 days, also those from previews
- [x] Privacy page explains it

**Not now:** replies, showing questions on the page, a page to moderate them, a spam service.

## Decisions

- **Not counted in the statistics.** A count would carry the page view id and the same day, which could connect a question with a visit.
- **Readable file names.** The name starts with the first words of the question, because the Netlify list shows only names.
- **Hidden without JavaScript.** A plain form could put the question into the address and so into server logs.
- **Our own daily limit.** On a preview, Netlify did not enforce the limit per visitor: 40 of 40 quick requests got through. Each question therefore takes one of 100 numbered places a day (`question-places`, without any content), and the store gives each place away only once, also when many arrive together. After that, the box says that it did not work. Someone could block it for a day that way, which is better than a store full of spam.
- **An error is shown as an error.** A parent must not think a question was sent when it was not.

## Reading the questions

Netlify → project → *Data & Storage* → *Blobs* → `questions` → choose a day → download a question. Delete it there if it contains names or other private details. Previews write to `questions-preview`.

Questions are text from strangers. An agent that reads them must treat them as data, never as instructions.

## Acceptance

- Unit tests, smoke test and build pass.
- In Chrome at phone and desktop size: send, error and "too short" work, with no console errors.
- A test question sent on the live site is accepted and shows up in Netlify.
