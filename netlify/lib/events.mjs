// Pure logic for the anonymous event counter. No I/O here, so it can be tested with `npm test`.
//
// One event is stored as one key, and the key holds everything we know about it:
//   2026-12-24/audio-play/brown-noise/whatsapp/phone/de/DE/<random id>
// The random id only keeps two equal events apart. It is made on the server and never sent to the visitor.

export const SECTIONS = ['basics', 'use-cases', 'sampler', 'decision-guide', 'recommendations', 'faq'];
export const SAMPLES = ['white-noise', 'ocean-waves', 'brown-noise'];
export const REASONS = ['settling', 'household-noise', 'choosing', 'safety', 'curious'];
export const LINKS = [
  'citation-aap-noise',
  'citation-machine-loudness',
  'citation-review-2020',
  'citation-review-2024',
  'citation-review-2025',
  'citation-newborn-trial',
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

  return result;
}
