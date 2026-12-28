import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { cleanQuestion, DAILY_LIMIT, expiredKeys, freePlaces, KEEP_DAYS, MAX_LENGTH, MIN_LENGTH, questionKey } from '../netlify/lib/questions.mjs';
import { storeName } from '../netlify/lib/store.mjs';

const now = new Date('2026-12-28T23:15:00Z');
const read = (name) => readFileSync(new URL(`../${name}`, import.meta.url), 'utf8');

test('cleans a question and refuses what is not one', () => {
  assert.equal(cleanQuestion('  Is a fan\n\n okay?\u200b '), 'Is a fan okay?');
  assert.equal(cleanQuestion('Можно ли шум ночью?'), 'Можно ли шум ночью?');
  assert.equal(cleanQuestion('x'.repeat(MAX_LENGTH)).length, MAX_LENGTH);
  for (const value of [undefined, null, 5, {}, '', 'hi', '     ', '?????', '12345', 'x'.repeat(MAX_LENGTH + 1)]) assert.equal(cleanQuestion(value), null);
});

test('the name holds the day and the first words, and cannot add folders', () => {
  assert.equal(questionKey('Ist Rauschen für Zwillinge okay?', 'abcd1234', now), '2026-12-28/ist-rauschen-fur-zwillinge-okay-abcd1234.txt');
  assert.equal(questionKey('../../events/<b>x', 'id', now), '2026-12-28/events-b-x-id.txt');
  // Netlify allows 600 bytes for a name.
  assert.ok(Buffer.byteLength(questionKey('漢'.repeat(300), 'abcd1234', now)) < 600);
});

test('questions are deleted after 90 days, not before', () => {
  const key = (daysAgo) => `${new Date(now - daysAgo * 86_400_000).toISOString().slice(0, 10)}/a-1.txt`;
  assert.equal(KEEP_DAYS, 90);
  assert.deepEqual(expiredKeys([key(0), key(89), key(90), key(400)], now), [key(90), key(400)]);
});

test('offers only free places of the day', () => {
  const all = Array.from({ length: DAILY_LIMIT }, (_, place) => String(place));
  assert.deepEqual(freePlaces(all, 5), []);
  assert.deepEqual(freePlaces(all.slice(1), 5), ['0']);
  assert.equal(new Set(freePlaces([], 5)).size, 5);
  assert.ok(all.includes(freePlaces([], 1, () => 0.9999)[0]));
});

test('questions have their own store', () => {
  assert.equal(storeName({ deploy: { context: 'production' } }, 'questions'), 'questions');
  assert.equal(storeName({ deploy: { context: 'deploy-preview' } }, 'questions'), 'questions-preview');
});

test('page, privacy policy and server agree on the limits', () => {
  const field = read('index.html').match(/<textarea[^>]*>/)[0];
  assert.match(field, new RegExp(`minlength="${MIN_LENGTH}"`));
  assert.match(field, new RegExp(`maxlength="${MAX_LENGTH}"`));
  assert.match(read('index.html'), new RegExp(`after ${KEEP_DAYS} days`));
  assert.match(read('legal/privacy.html'), new RegExp(`after ${KEEP_DAYS} days`));
});
