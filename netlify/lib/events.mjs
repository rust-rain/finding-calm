// Pure logic for the anonymous event counter. No I/O here, so it can be tested with `npm test`.
//
// One event is stored as one key, and the key holds everything we know about it:
//   2026-12-24/audio-play/brown-noise/whatsapp/phone/de/DE/<page view id>
// The page view id is a random number that the open page makes up and keeps only in memory. It shows which
// events belong to the same page view. Reloading the page makes a new one, so it cannot recognise a visitor.

export const SECTIONS = ['basics', 'use-cases', 'sampler', 'faq', 'next', 'newsletter', 'decision-guide', 'recommendations'];
export const SAMPLES = ['white-noise', 'ocean-waves', 'brown-noise'];
export const REASONS = ['settling', 'household-noise', 'choosing', 'safety', 'curious'];
export const QUESTIONS = [
  'q-works', 'q-colic', 'q-sleep-quality', 'q-hearing', 'q-development', 'q-sids', 'q-ask-first', 'q-loud', 'q-where', 'q-how-long',
  'q-habit', 'q-too-loud', 'q-radiation', 'q-wakes', 'q-stop', 'q-colour', 'q-start', 'q-necessary', 'q-who', 'q-money',
];
// Ideas that do not exist yet. The page says so. See docs/learning-plan.md.
export const IDEAS = ['loudness-list', 'quiet-app', 'seven-evenings', 'none'];
export const PRICE_ANSWERS = ['paid', 'free', 'no'];
export const WISHES = ['yes', 'no'];
export const TIMES = ['30s', '2min', '5min'];
export const LINKS = [
  'citation-aap-crying',
  'citation-aap-news',
  'citation-aap-safe-sleep',
  'citation-colic-trial',
  'citation-fan-2008',
  'citation-machines-2021',
  'citation-pink-noise-2026',
  'citation-rats-2003',
  'citation-review-2026',
  'citation-soothing-trial',
  'citation-toddlers-noise',
  'citation-aap-noise',
  'citation-machine-loudness',
  'citation-review-2020',
  'citation-review-2024',
  'citation-review-2025',
  'citation-newborn-trial',
  'citation-toddlers-2005',
  'citation-waking-2012',
  'citation-routine-2009',
  'citation-routine-2017',
  'citation-who-listening',
  'citation-mri-2015',
  'citation-cdc-hearing',
  'citation-phones-2024',
  'citation-phones-rats-2025',
  'citation-phones-rats-2026',
  'spotify-white-noise-baby-sleep',
  'spotify-clean-white-noise-10-hours',
  'spotify-fan-sounds-for-sleep',
  'spotify-womb-sounds',
  'white-noise-lite-ios',
  'white-noise-lite-android',
  'deep-sleep-ios',
  'deep-sleep-android',
  'white-noise-baby-ios',
  'lectrofan-evo-amazon',
  'dohm-nova-amazon',
  'rohm-product-page',
];

// Only these names are ever stored as a source. Anything else, such as a person's name in a link
// or a private address, becomes "other" before it reaches the store.
export const SOURCES = [
  'direct', 'other', 'whatsapp', 'telegram', 'signal', 'instagram', 'facebook', 'reddit', 'linkedin', 'youtube', 'x',
  'google', 'bing', 'duckduckgo', 'ecosia', 'github', 'email', 'friends', 'family', 'forum', 'flyer', 'test',
];
const SOURCE_HOSTS = { 't.co': 'x', 'x.com': 'x', 'twitter.com': 'x', 't.me': 'telegram', 'youtu.be': 'youtube', 'lnkd.in': 'linkedin', 'wa.me': 'whatsapp' };

const ALLOWED_LABELS = {
  view: ['home'],
  section: SECTIONS,
  'audio-play': SAMPLES,
  'audio-minute': SAMPLES,
  'outbound-click': LINKS,
  reason: REASONS,
  question: QUESTIONS,
  time: TIMES,
  idea: IDEAS,
  price: IDEAS.filter((idea) => idea !== 'none').flatMap((idea) => PRICE_ANSWERS.map((answer) => `${idea}-${answer}`)),
  'email-wish': WISHES,
  signup: ['sent'],
};

// From "opened the page" to "gave us something": each step costs the visitor more than the one before.
const STEPS = {
  opened: ([event]) => event === 'view',
  stayed: ([event, label]) => event === 'time' && label === '30s',
  'took-part': ([event]) => ['audio-play', 'question', 'reason', 'outbound-click', 'idea', 'email-wish'].includes(event),
  'wants-an-idea': ([event, label]) => event === 'idea' && label !== 'none',
  'wants-email': ([event, label]) => event === 'email-wish' && label === 'yes',
  'would-pay': ([event, label]) => event === 'price' && label.endsWith('-paid'),
  'asked-for-email': ([event]) => event === 'signup',
};

const BOT_PATTERN = /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|curl|wget|python|axios|node/i;
const DIMENSIONS = ['source', 'device', 'language', 'country'];

/** Maps a `?from=` name or a referring host to one of SOURCES. */
export function sourceFrom(value) {
  if (typeof value !== 'string' || !value) return 'direct';
  const name = value.toLowerCase();
  if (SOURCES.includes(name)) return name;
  const host = name.replace(/^(www|m|l|lm|out|old)\./, '');
  if (Object.hasOwn(SOURCE_HOSTS, host)) return SOURCE_HOSTS[host];
  // google.de, google.co.uk, web.whatsapp.com: the name in front of the ending counts.
  const withoutEnding = host.replace(/\.(?:com?\.[a-z]{2}|com|org|net|[a-z]{2})$/, '');
  if (withoutEnding === host) return 'other';
  const site = withoutEnding.split('.').pop();
  return SOURCES.indexOf(site) > 1 ? site : 'other';
}

export function deviceFrom(userAgent = '') {
  if (/ipad|tablet|android(?!.*mobile)/i.test(userAgent)) return 'tablet';
  if (/mobi|iphone|android/i.test(userAgent)) return 'phone';
  return 'desktop';
}

export function languageFrom(acceptLanguage = '') {
  const match = /^\s*([a-z]{2,3})\b/i.exec(acceptLanguage);
  return match ? match[1].toLowerCase() : 'unknown';
}

/** True when the browser asks not to be tracked, or the caller is an automated client. */
export function shouldIgnore(headers) {
  if (headers.get('dnt') === '1' || headers.get('sec-gpc') === '1') return true;
  const userAgent = headers.get('user-agent') || '';
  return !userAgent || BOT_PATTERN.test(userAgent);
}

/** The id the page sent, or null when it is missing or malformed (for example from an old cached script). */
export function pageViewId(body) {
  return typeof body?.view === 'string' && /^[0-9a-f]{16}$/.test(body.view) ? `v${body.view}` : null;
}

/** Returns the storage key without its random id, or null when the event is not one we know. */
export function eventKey(body, { headers, country, now = new Date() }) {
  if (!body || typeof body !== 'object') return null;
  if (!Object.hasOwn(ALLOWED_LABELS, body.event)) return null;
  if (!ALLOWED_LABELS[body.event].includes(body.label)) return null;

  return [
    now.toISOString().slice(0, 10),
    body.event,
    body.label,
    sourceFrom(body.source),
    deviceFrom(headers.get('user-agent') || ''),
    languageFrom(headers.get('accept-language') || ''),
    /^[A-Z]{2}$/.test(country || '') ? country : 'unknown',
  ].join('/');
}

function increment(target, key) {
  target[key] = (target[key] || 0) + 1;
}

/**
 * The range in which the true share probably lies (95% Wilson interval), in percent.
 * With few visitors it is wide, which is the point: 1 of 10 can mean anything from 2% to 40%.
 */
export function shareRange(part, whole) {
  if (!whole) return null;
  const z = 1.96;
  const share = part / whole;
  const base = 1 + (z * z) / whole;
  const middle = share + (z * z) / (2 * whole);
  const spread = z * Math.sqrt((share * (1 - share)) / whole + (z * z) / (4 * whole * whole));
  return [Math.max(0, (middle - spread) / base), Math.min(1, (middle + spread) / base)].map((value) => Math.round(value * 100));
}

/** Counts how many page views reached each step. Our own tests and events without a page view id are left out. */
export function journey(keys) {
  const views = new Map();
  for (const key of keys) {
    const [, event, label, source, , , , id] = key.split('/');
    if (!/^v[0-9a-f]{16}$/.test(id || '') || source === 'test') continue;
    if (!views.has(id)) views.set(id, { source: sourceFrom(source), steps: new Set() });
    for (const [step, matches] of Object.entries(STEPS)) if (matches([event, label])) views.get(id).steps.add(step);
  }

  const opened = [...views.values()].filter((view) => view.steps.has('opened'));
  const summary = (list) => Object.keys(STEPS).map((step) => {
    const count = list.filter((view) => view.steps.has(step)).length;
    return { step, count, range: shareRange(count, list.length) };
  });
  const sources = [...new Set(opened.map((view) => view.source))].sort();
  return { all: summary(opened), bySource: Object.fromEntries(sources.map((source) => [source, summary(opened.filter((view) => view.source === source))])) };
}

/** Turns stored keys into totals. */
export function aggregate(keys) {
  const result = { views: 0, days: {}, events: {}, source: {}, device: {}, language: {}, country: {} };

  for (const key of keys) {
    const [day, event, label, ...rest] = key.split('/');
    if (!Object.hasOwn(ALLOWED_LABELS, event) || rest.length !== 5) continue;

    result.events[event] ??= {};
    increment(result.events[event], label);

    if (event === 'view') {
      result.views += 1;
      increment(result.days, day);
      DIMENSIONS.forEach((dimension, index) => {
        const value = rest[index];
        increment(result[dimension], dimension === 'source' ? sourceFrom(value) : value);
      });
    }
  }

  result.journey = journey(keys);
  return result;
}
