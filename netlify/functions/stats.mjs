import { getStore } from '@netlify/blobs';
import { aggregate } from '../lib/events.mjs';
import { storeName } from '../lib/store.mjs';

export default async (request, context) => {
  const { blobs } = await getStore(storeName(context)).list();

  return Response.json(
    { generatedAt: new Date().toISOString(), ...aggregate(blobs.map((blob) => blob.key)) },
    {
      headers: {
        'X-Robots-Tag': 'noindex',
        'Cache-Control': 'public, max-age=0, must-revalidate',
        'Netlify-CDN-Cache-Control': 'public, max-age=60',
      },
    },
  );
};

export const config = {
  path: '/api/stats',
  method: 'GET',
  rateLimit: { windowLimit: 30, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
