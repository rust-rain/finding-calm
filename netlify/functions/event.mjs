import { randomUUID } from 'node:crypto';
import { getStore } from '@netlify/blobs';
import { eventKey, pageViewId, shouldIgnore } from '../lib/events.mjs';
import { storeName } from '../lib/store.mjs';

const MAX_BODY_BYTES = 512;

export default async (request, context) => {
  // Always answer the same way for ignored visitors, so nothing on the page depends on it.
  if (shouldIgnore(request.headers)) return new Response(null, { status: 204 });

  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) return new Response('Too large', { status: 413 });

  let body;
  try {
    body = JSON.parse(text);
  } catch {
    return new Response('Invalid JSON', { status: 400 });
  }

  const key = eventKey(body, { headers: request.headers, country: context.geo?.country?.code });
  if (!key) return new Response('Unknown event', { status: 400 });

  await getStore(storeName(context)).set(`${key}/${pageViewId(body) || randomUUID()}`, '1');
  return new Response(null, { status: 204 });
};

export const config = {
  path: '/api/event',
  method: 'POST',
  rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
