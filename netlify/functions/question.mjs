import { randomUUID } from 'node:crypto';
import { getStore } from '@netlify/blobs';
import { cleanQuestion, DAILY_LIMIT, questionKey } from '../lib/questions.mjs';
import { storeName } from '../lib/store.mjs';

const MAX_BODY_LENGTH = 4000;

export default async (request, context) => {
  // Browsers do not let other websites send this type to us, so their forms cannot fill the box.
  if (!request.headers.get('content-type')?.startsWith('application/json')) return new Response('JSON only', { status: 415 });

  const raw = await request.text();
  if (raw.length > MAX_BODY_LENGTH) return new Response('Too large', { status: 413 });

  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return new Response('Invalid JSON', { status: 400 });
  }

  // People do not see this field. Bots that fill it get the normal answer and nothing is stored.
  if (body?.website) return new Response(null, { status: 204 });

  const text = cleanQuestion(body?.question);
  if (!text) return new Response('Not a usable question', { status: 400 });

  const store = getStore(storeName(context, 'questions'));
  const key = questionKey(text, randomUUID().slice(0, 8));
  const { blobs } = await store.list({ prefix: key.slice(0, 11) });
  if (blobs.length >= DAILY_LIMIT) return new Response('Full for today', { status: 503 });

  await store.set(key, text);
  return new Response(null, { status: 204 });
};

export const config = {
  path: '/api/question',
  method: 'POST',
  // Netlify did not enforce this on a preview (28 December 2026), so DAILY_LIMIT is what we rely on.
  rateLimit: { windowLimit: 5, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
