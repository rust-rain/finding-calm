// Pure logic for the anonymous question box. No I/O here, so it can be tested with `npm test`.
// Stored are only the text and the day: 2026-12-28/my-baby-wakes-when-3f9a0c12.txt

export const MIN_LENGTH = 5;
export const MAX_LENGTH = 300;
export const KEEP_DAYS = 90;
// Far more than we expect. It keeps a flood of spam from filling the store.
export const DAILY_LIMIT = 100;
const DAY_MS = 24 * 60 * 60 * 1000;

/** Returns the cleaned question, or null when it is not a usable text. */
export function cleanQuestion(value) {
  if (typeof value !== 'string') return null;
  // Control and invisible formatting characters are never part of a question.
  const text = value.replace(/[\p{Cc}\p{Cf}\s]+/gu, ' ').trim();
  return text.length >= MIN_LENGTH && text.length <= MAX_LENGTH && /\p{L}/u.test(text) ? text : null;
}

/** The first words are part of the name, because the list in Netlify shows only names. */
export function questionKey(text, id, now = new Date()) {
  const words = text.normalize('NFKD').toLowerCase().replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]+/gu, '-');
  const start = [...words].slice(0, 60).join('').replace(/^-|-$/g, '');
  return `${now.toISOString().slice(0, 10)}/${start}-${id}.txt`;
}

/** Up to `count` random free places of the day, from 0 to DAILY_LIMIT - 1. */
export function freePlaces(taken, count, random = Math.random) {
  const free = Array.from({ length: DAILY_LIMIT }, (_, place) => String(place)).filter((place) => !taken.includes(place));
  return Array.from({ length: Math.min(count, free.length) }, () => free.splice(Math.floor(random() * free.length), 1)[0]);
}

/** Keys of questions that have been stored for KEEP_DAYS days or more. */
export function expiredKeys(keys, now = new Date()) {
  const today = Date.parse(now.toISOString().slice(0, 10));
  return keys.filter((key) => today - Date.parse(key.slice(0, 10)) >= KEEP_DAYS * DAY_MS);
}
