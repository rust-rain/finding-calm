import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { aggregate, deviceFrom, eventKey, languageFrom, LINKS, REASONS, SAMPLES, SECTIONS, shouldIgnore, sourceFrom } from '../netlify/lib/events.mjs';
import { storeName } from '../netlify/lib/store.mjs';

const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1';
const headers = (extra = {}) => new Headers({ 'user-agent': IPHONE, 'accept-language': 'de-DE,de;q=0.9', ...extra });
const now = new Date('2026-12-24T02:15:00Z');
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('builds a key without time of day, IP or user agent', () => {
  const key = eventKey({ event: 'audio-play', label: 'brown-noise', source: 'WhatsApp' }, { headers: headers(), country: 'DE', now });
  assert.equal(key, '2026-12-24/audio-play/brown-noise/whatsapp/phone/de/DE');
});

test('rejects unknown events, labels and prototype keys', () => {
  const context = { headers: headers(), now };
  for (const body of [null, 'x', {}, { event: 'nope', label: 'home' }, { event: 'view', label: 'other' }, { event: 'constructor', label: 'name' }]) {
    assert.equal(eventKey(body, context), null);
  }
});

test('a hostile source cannot add key segments', () => {
  const key = eventKey({ event: 'view', label: 'home', source: '../a/b?<script>' + 'x'.repeat(500) }, { headers: headers(), country: 'x/y', now });
  assert.equal(key.split('/').length, 7);
  assert.equal(key.split('/')[3], 'other');
  assert.equal(eventKey({ event: 'view', label: 'home', source: '///' }, { headers: headers(), now }).split('/')[3], 'other');
});

test('stores only known source names, never free text', () => {
  const expected = { '': 'direct', WhatsApp: 'whatsapp', 'www.google.de': 'google', 'www.google.co.uk': 'google', 'l.facebook.com': 'facebook', 't.co': 'x', 'old.reddit.com': 'reddit', 'anna-schmidt': 'other', 'anna.example.com': 'other', 'google.evil.example': 'other', 'x.test': 'other', constructor: 'other' };
  for (const [value, source] of Object.entries(expected)) assert.equal(sourceFrom(value), source, value);
  assert.deepEqual(aggregate(['2026-12-24/view/home/anna-schmidt/phone/de/DE/1']).source, { other: 1 });
});

test('respects do-not-track signals and ignores bots', () => {
  assert.equal(shouldIgnore(headers()), false);
  assert.equal(shouldIgnore(headers({ dnt: '1' })), true);
  assert.equal(shouldIgnore(headers({ 'sec-gpc': '1' })), true);
  assert.equal(shouldIgnore(headers({ 'user-agent': 'Googlebot/2.1' })), true);
  assert.equal(shouldIgnore(new Headers()), true);
});

test('reads device and language coarsely', () => {
  assert.equal(deviceFrom(IPHONE), 'phone');
  assert.equal(deviceFrom('Mozilla/5.0 (Linux; Android 15; Pixel 9) Mobile Safari'), 'phone');
  assert.equal(deviceFrom('Mozilla/5.0 (Linux; Android 15; SM-X910) Safari'), 'tablet');
  assert.equal(deviceFrom('Mozilla/5.0 (Windows NT 10.0; Win64; x64)'), 'desktop');
  assert.equal(languageFrom('uk-UA,uk;q=0.9'), 'uk');
  assert.equal(languageFrom('*'), 'unknown');
});

test('aggregates keys and counts dimensions per view only', () => {
  const stats = aggregate([
    '2026-12-24/view/home/direct/phone/de/DE/1',
    '2026-12-24/view/home/whatsapp/phone/en/US/2',
    '2026-12-24/audio-play/brown-noise/direct/phone/de/DE/3',
    'garbage',
  ]);
  assert.equal(stats.views, 2);
  assert.deepEqual(stats.days, { '2026-12-24': 2 });
  assert.deepEqual(stats.events['audio-play'], { 'brown-noise': 1 });
  assert.deepEqual(stats.language, { de: 1, en: 1 });
});

test('only production writes to the real store', () => {
  assert.equal(storeName({ deploy: { context: 'production' } }), 'events');
  assert.equal(storeName({ deploy: { context: 'deploy-preview' } }), 'events-preview');
  assert.equal(storeName({}), 'events-preview');
});

test('everything the page can send is accepted by the server, and nothing is left over', () => {
  const found = (pattern) => [...html.matchAll(pattern)].map((match) => match[1]).sort();
  assert.deepEqual(found(/data-track-link="([^"]+)"/g), [...LINKS].sort());
  assert.deepEqual(found(/data-sample="([^"]+)"/g), [...SAMPLES].sort());
  assert.deepEqual(found(/data-reason="([^"]+)"/g), [...REASONS].sort());
  for (const id of SECTIONS) assert.match(html, new RegExp(`id="${id}"`));
  const external = html.match(/<a href="https:\/\/[^"]+"/g).length;
  assert.equal(external, LINKS.length, 'every external link needs data-track-link');
});
